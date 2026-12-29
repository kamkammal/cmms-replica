/**
 * Authentication for the standalone M-CUBE CMMS.
 *
 * The WordPress plugin "signed in" in the browser: a temporary password
 * (Temp@2026) was hard-coded in the JS and passwords were kept in the same
 * localStorage blob as the maintenance data. That cannot survive a public site,
 * so accounts now live in R2 and every API call is gated by a signed session
 * cookie:
 *
 *   auth/users.json                      → { version, users: { <username>: record } }
 *   record = { username, name, staff, role, salt, hash, iterations,
 *              mustChange, epoch, createdAt, updatedAt }
 *
 * Passwords are PBKDF2-SHA256 with a per-user random salt. Sessions are HMAC
 * signed (stateless) and carry the user's `epoch`, which is bumped on every
 * password change so old cookies stop working immediately.
 */

import {
  dec,
  enc,
  fail,
  fromBase64,
  fromBase64Url,
  isHttps,
  json,
  parseCookies,
  randomBytes,
  readJson,
  setCookie,
  timingSafeEqual,
  toBase64,
  toBase64Url,
} from './util.js';

export const USERS_KEY = 'auth/users.json';

/**
 * Two authentication modes, because Cloudflare has two free ones:
 *
 *   AUTH_MODE=password  (default) — accounts in R2, PBKDF2 in the Worker.
 *                        Needs PBKDF2_ITERATIONS tuned to the plan's CPU budget.
 *   AUTH_MODE=access    — Cloudflare Access (Zero Trust) signs the user in and the
 *                        Worker just reads the verified identity header. No
 *                        password hashing, so it fits the free plan easily and is
 *                        stronger than anything we could hand-roll. Access is free
 *                        for up to 50 users, but needs a domain on the account.
 */
export function authMode(env) {
  return String(env.AUTH_MODE || 'password').toLowerCase() === 'access' ? 'access' : 'password';
}

/** Cloudflare Access adds these headers after it has authenticated the visitor. */
function accessIdentity(request, env) {
  const email = String(request.headers.get('Cf-Access-Authenticated-User-Email') || '').trim().toLowerCase();
  if (!email) return null;
  const local = email.split('@')[0];
  return {
    username: email,
    email,
    name: local.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    staff: accessStaff(env, email, local),
    position: '',
    dept: '',
    role: accessRole(env, email),
    mustChange: false,
    epoch: 1,
    viaAccess: true,
  };
}

/**
 * Map an Access email to a row in the app's own staff register, so the header and
 * the "reported by" fields show the real person. Either form works:
 *   STAFF_MAP = 'tan.weiming@m-cube.com.my=weiming.tan,suresh@m-cube.com.my=suresh.k'
 * Without an entry the local part is used (tan.weiming@… → tan.weiming).
 */
function accessStaff(env, email, local) {
  const raw = String(env.STAFF_MAP || '').trim();
  if (!raw) return local;
  try {
    const pairs = raw.startsWith('{') ? Object.entries(JSON.parse(raw)) : raw.split(',').map((p) => p.split('='));
    for (const [key, value] of pairs) {
      const k = String(key || '').trim().toLowerCase();
      const v = String(value || '').trim();
      if (!v) continue;
      if (k === email || k === local) return v;
    }
  } catch {
    /* a malformed map must not lock anyone out — fall through to the local part */
  }
  return local;
}

function accessRole(env, email) {
  const list = String(env.ADMIN_EMAILS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (!list.length) return 'admin'; // Access decides who may enter; no list → full trust
  return list.includes(email) ? 'admin' : 'member';
}
export const SESSION_COOKIE = 'mcube_session';
const SESSION_TTL = 60 * 60 * 12; // 12 hours
// 150k ≈ 33 ms of CPU, comfortable on Workers Paid (30 s budget) and impossible on
// Workers Free (10 ms), where 10k ≈ 2.3 ms leaves room for the rest of the request.
const DEFAULT_ITERATIONS = 10000;

/* Only *failed* sign-ins count against the budget, and a success clears it, so a
   busy day of real logins can never lock an office out. Per-isolate and best
   effort by design — Cloudflare Rate Limiting / WAF is the durable control. */
const FAIL_WINDOW_MS = 60_000;
const FAIL_MAX = 10;
const failedLogins = new Map();

function loginBlocked(ip) {
  const rec = failedLogins.get(ip);
  if (!rec) return 0;
  if (Date.now() - rec.first > FAIL_WINDOW_MS) {
    failedLogins.delete(ip);
    return 0;
  }
  if (rec.count < FAIL_MAX) return 0;
  return Math.max(1, Math.ceil((rec.first + FAIL_WINDOW_MS - Date.now()) / 1000));
}
function noteLoginFailure(ip) {
  const rec = failedLogins.get(ip);
  const now = Date.now();
  if (!rec || now - rec.first > FAIL_WINDOW_MS) failedLogins.set(ip, { first: now, count: 1 });
  else rec.count++;
  if (failedLogins.size > 5000) failedLogins.clear();
}
function clearLoginFailures(ip) {
  failedLogins.delete(ip);
}

/* ---------------- user records ---------------- */

function iterationsOf(env) {
  const n = Number(env.PBKDF2_ITERATIONS || DEFAULT_ITERATIONS);
  return Number.isFinite(n) && n >= 50000 ? Math.floor(n) : DEFAULT_ITERATIONS;
}

async function pbkdf2(password, saltBytes, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations },
    key,
    256,
  );
  return toBase64(new Uint8Array(bits));
}

async function hashPassword(password, { iterations = DEFAULT_ITERATIONS, salt = null } = {}) {
  const saltBytes = salt ? fromBase64(salt) : randomBytes(16);
  return {
    salt: toBase64(saltBytes),
    hash: await pbkdf2(password, saltBytes, iterations),
    iterations,
  };
}

/** Read the user table. Returns { data, etag }; a missing object reads as empty. */
export async function loadUsers(env) {
  const obj = await env.STATE_BUCKET.get(USERS_KEY);
  if (!obj) return { data: { version: 0, users: {} }, etag: null };
  try {
    const data = JSON.parse(await obj.text());
    if (!data || typeof data !== 'object' || !data.users) return { data: { version: 0, users: {} }, etag: obj.etag };
    return { data, etag: obj.etag };
  } catch {
    return { data: { version: 0, users: {} }, etag: obj.etag };
  }
}

/** Write the user table back, retrying on a concurrent write. */
export async function saveUsers(env, data) {
  let etag = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    const current = await env.STATE_BUCKET.get(USERS_KEY);
    etag = current ? current.etag : null;
    const next = { ...data, version: (data.version || 0) + 1, updatedAt: new Date().toISOString() };
    const opts = {
      httpMetadata: { contentType: 'application/json; charset=utf-8' },
      ...(etag ? { onlyIf: { etagMatches: etag } } : {}),
    };
    const res = await env.STATE_BUCKET.put(USERS_KEY, JSON.stringify(next, null, 2), opts);
    if (res) {
      data.version = next.version;
      data.updatedAt = next.updatedAt;
      return true;
    }
  }
  return false;
}

/**
 * First run: create the workspace admin from the environment so the site is not
 * locked out. Set ADMIN_USERNAME / ADMIN_PASSWORD as Worker secrets.
 */
export async function ensureSeedAdmin(env) {
  const { data } = await loadUsers(env);
  if (Object.keys(data.users).length) return data;
  const username = String(env.ADMIN_USERNAME || 'admin').toLowerCase();
  const password = String(env.ADMIN_PASSWORD || 'M-Cube@2026');
  const { salt, hash, iterations } = await hashPassword(password, { iterations: iterationsOf(env) });
  data.users[username] = {
    username,
    name: String(env.ADMIN_NAME || 'Workspace Administrator'),
    staff: String(env.ADMIN_STAFF || 'weiming.tan'),
    position: 'Administrator',
    dept: 'Administration',
    role: 'admin',
    salt,
    hash,
    iterations,
    // production default: force the seed password to be replaced on first sign-in
    mustChange: String(env.ADMIN_MUST_CHANGE ?? '1') !== '0',
    epoch: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await saveUsers(env, data);
  return data;
}

export function publicUser(rec) {
  return {
    username: rec.username,
    name: rec.name || rec.username,
    staff: rec.staff || rec.username,
    position: rec.position || '',
    dept: rec.dept || '',
    role: rec.role || 'member',
    mustChange: !!rec.mustChange,
  };
}

/* ---------------- sessions ---------------- */

async function hmac(env, value) {
  const secret = env.SESSION_SECRET;
  if (!secret) throw new Error('SESSION_SECRET is not configured');
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(value));
  return toBase64Url(new Uint8Array(sig));
}

async function signSession(env, payload) {
  const body = toBase64Url(enc.encode(JSON.stringify(payload)));
  return `${body}.${await hmac(env, body)}`;
}

async function verifySession(env, token) {
  if (!token || token.indexOf('.') < 0) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = await hmac(env, body);
  if (!timingSafeEqual(sig, expected)) return null;
  let payload;
  try {
    payload = JSON.parse(dec.decode(fromBase64Url(body)));
  } catch {
    return null;
  }
  if (!payload || !payload.u || !payload.x || payload.x < Math.floor(Date.now() / 1000)) return null;
  return payload;
}

export async function issueSession(env, request, rec) {
  const token = await signSession(env, {
    u: rec.username,
    e: rec.epoch || 1,
    x: Math.floor(Date.now() / 1000) + SESSION_TTL,
    t: Date.now(),
  });
  return setCookie(SESSION_COOKIE, token, { maxAge: SESSION_TTL, secure: isHttps(request) });
}

export function clearSessionCookie(request) {
  return setCookie(SESSION_COOKIE, '', { maxAge: 0, secure: isHttps(request) });
}

/**
 * Resolve the signed-in user for a request.
 * Returns { rec } on success or { response } with the 401 to send back.
 */
export async function requireUser(env, request) {
  if (authMode(env) === 'access') {
    const rec = accessIdentity(request, env);
    if (!rec) return { response: fail(401, 'Sign in through Cloudflare Access to continue.', { code: 'access_required' }) };
    return { rec };
  }

  const cookies = parseCookies(request);
  const payload = await verifySession(env, cookies[SESSION_COOKIE]);
  if (!payload) return { response: fail(401, 'Sign in to continue.', { code: 'unauthenticated' }) };

  const { data } = await loadUsers(env);
  const rec = data.users[payload.u];
  if (!rec) return { response: fail(401, 'This account no longer exists.', { code: 'unauthenticated' }) };
  if ((rec.epoch || 1) !== payload.e) {
    return { response: fail(401, 'Your password changed — sign in again.', { code: 'stale_session' }) };
  }
  return { rec };
}

export async function requireAdmin(env, request) {
  const who = await requireUser(env, request);
  if (who.response) return who;
  if (who.rec.role !== 'admin') return { response: fail(403, 'Administrator access is required.') };
  return who;
}

/* ---------------- routes ---------------- */

export async function handleAuth(request, env, url) {
  const path = url.pathname.replace(/^\/api/, '');

  if (path === '/auth/me' && request.method === 'GET') {
    const mode = authMode(env);
    const who = await requireUser(env, request);
    const minPassword = who.response ? minPasswordLength(iterationsOf(env)) : minPasswordLength(who.rec.iterations || iterationsOf(env));
    if (who.response) return json({ ok: true, mode, minPassword, user: null });
    return json({ ok: true, mode, minPassword, user: publicUser(who.rec) });
  }

  if (authMode(env) === 'access') {
    if (path === '/auth/login' || path === '/auth/password') {
      return fail(409, 'This workspace signs in through Cloudflare Access, not with a CMMS password.');
    }
    if (path.startsWith('/admin/users')) {
      return fail(409, 'Accounts are managed by Cloudflare Access. Add or remove people in Zero Trust → Access → Applications.');
    }
    if (path === '/auth/logout' && request.method === 'POST') {
      // Access owns the session; hand the browser to Cloudflare's logout
      return json({ ok: true, mode: 'access', logoutUrl: '/cdn-cgi/access/logout' });
    }
  }

  if (path === '/auth/login' && request.method === 'POST') {
    const ip = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || 'local';
    const blockedFor = loginBlocked(ip);
    if (blockedFor) return fail(429, `Too many failed attempts. Try again in ${blockedFor}s.`);

    const body = await readJson(request);
    if (!body || !body.username || !body.password) return fail(400, 'Enter your username and password.');

    const username = String(body.username).trim().toLowerCase();
    let { data } = await loadUsers(env);
    if (!Object.keys(data.users).length) data = await ensureSeedAdmin(env);

    const rec = data.users[username];
    const generic = 'That username and password do not match an account.';
    if (!rec) {
      // burn comparable time so a missing account is not obviously faster
      await pbkdf2(String(body.password), randomBytes(16), iterationsOf(env));
      noteLoginFailure(ip);
      return fail(401, generic);
    }

    const candidate = await pbkdf2(String(body.password), fromBase64(rec.salt), rec.iterations || iterationsOf(env));
    if (!timingSafeEqual(candidate, rec.hash)) {
      noteLoginFailure(ip);
      return fail(401, generic);
    }

    if (rec.status === 'disabled') return fail(403, 'This account is switched off. Ask an administrator.');

    clearLoginFailures(ip);
    return json({ ok: true, user: publicUser(rec) }, 200, { 'Set-Cookie': await issueSession(env, request, rec) });
  }

  if (path === '/auth/logout' && request.method === 'POST') {
    return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie(request) });
  }

  if (path === '/auth/password' && request.method === 'POST') {
    const who = await requireUser(env, request);
    if (who.response) return who.response;
    const body = await readJson(request) || {};
    const oldPw = String(body.oldPassword || '');
    const newPw = String(body.newPassword || '');

    const candidate = await pbkdf2(oldPw, fromBase64(who.rec.salt), who.rec.iterations || iterationsOf(env));
    if (!timingSafeEqual(candidate, who.rec.hash)) return fail(400, 'That is not your current password.');
    const problem = passwordProblem(newPw, minPasswordLength(who.rec.iterations || iterationsOf(env)));
    if (problem) return fail(400, problem);
    if (newPw === oldPw) return fail(400, 'Choose a password that is different from the old one.');

    const { data } = await loadUsers(env);
    const rec = data.users[who.rec.username];
    if (!rec) return fail(401, 'This account no longer exists.');
    const next = await hashPassword(newPw, { iterations: rec.iterations || iterationsOf(env) });
    rec.salt = next.salt;
    rec.hash = next.hash;
    rec.mustChange = false;
    rec.epoch = (rec.epoch || 1) + 1;
    rec.updatedAt = new Date().toISOString();
    if (!(await saveUsers(env, data))) return fail(503, 'Could not save the new password. Try again.');
    return json({ ok: true, user: publicUser(rec) }, 200, { 'Set-Cookie': await issueSession(env, request, rec) });
  }

  /* -------- account administration (admins only) -------- */

  if (path === '/admin/users' && request.method === 'GET') {
    const who = await requireAdmin(env, request);
    if (who.response) return who.response;
    const { data } = await loadUsers(env);
    return json({
      ok: true,
      users: Object.values(data.users).map((r) => ({ ...publicUser(r), createdAt: r.createdAt, updatedAt: r.updatedAt, disabled: r.status === 'disabled' })),
    });
  }

  if (path === '/admin/users' && request.method === 'POST') {
    const who = await requireAdmin(env, request);
    if (who.response) return who.response;
    const body = await readJson(request) || {};
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!/^[a-z0-9][a-z0-9._-]{1,40}$/.test(username)) return fail(400, 'Username must be 2–41 characters: a–z, 0–9, dot, dash or underscore.');
    const problem = body.mustChange === false ? null : passwordProblem(password, minPasswordLength(iterationsOf(env)));
    if (problem) return fail(400, problem);

    const { data } = await loadUsers(env);
    if (data.users[username]) return fail(409, 'That username already exists.');
    const hashed = await hashPassword(password, { iterations: iterationsOf(env) });
    data.users[username] = {
      username,
      name: String(body.name || username),
      staff: String(body.staff || username), // username in the app's STAFF register
      position: String(body.position || ''),
      dept: String(body.dept || ''),
      role: body.role === 'admin' ? 'admin' : 'member',
      salt: hashed.salt,
      hash: hashed.hash,
      iterations: hashed.iterations,
      mustChange: body.mustChange !== false,
      epoch: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (!(await saveUsers(env, data))) return fail(503, 'Could not save the account. Try again.');
    return json({ ok: true, user: publicUser(data.users[username]) }, 201);
  }

  /* reset a password / switch an account off */
  if (path.startsWith('/admin/users/') && request.method === 'POST') {
    const who = await requireAdmin(env, request);
    if (who.response) return who.response;
    const username = decodeURIComponent(path.slice('/admin/users/'.length)).toLowerCase();
    const body = await readJson(request) || {};
    const { data } = await loadUsers(env);
    const rec = data.users[username];
    if (!rec) return fail(404, 'No such account.');

    if (body.status === 'disabled' || body.status === 'active') {
      rec.status = body.status === 'disabled' ? 'disabled' : 'active';
      rec.epoch = (rec.epoch || 1) + 1; // kick any open session
    }
    /* identity fields: which person this account is. Changing these never touches the
       password, so a mis-mapped account can be fixed without issuing a new one. */
    if (typeof body.name === 'string' && body.name.trim()) rec.name = body.name.trim();
    if (typeof body.staff === 'string' && body.staff.trim()) rec.staff = body.staff.trim();
    if (typeof body.position === 'string') rec.position = body.position.trim();
    if (typeof body.dept === 'string') rec.dept = body.dept.trim();

    // a role change must take effect in any open browser, so it forces a fresh sign-in
    if (body.role === 'admin' || body.role === 'member') {
      if (rec.role !== body.role) {
        rec.role = body.role;
        rec.epoch = (rec.epoch || 1) + 1;
      }
    }

    if (body.password) {
      const problem = passwordProblem(String(body.password), minPasswordLength(rec.iterations || iterationsOf(env)));
      if (problem) return fail(400, problem);
      const hashed = await hashPassword(String(body.password), { iterations: rec.iterations || iterationsOf(env) });
      rec.salt = hashed.salt;
      rec.hash = hashed.hash;
      rec.mustChange = body.mustChange !== false;
      rec.epoch = (rec.epoch || 1) + 1;
    }
    rec.updatedAt = new Date().toISOString();
    if (!(await saveUsers(env, data))) return fail(503, 'Could not update the account. Try again.');
    return json({ ok: true, user: publicUser(rec) });
  }

  return null;
}

/**
 * Password policy, tied to how expensive the hash is. A cheap hash (the free-plan
 * budget) buys strength back by demanding a longer password: length is the part an
 * attacker cannot precompute.
 */
export function passwordProblem(pw, minLength = 8) {
  if (!pw) return 'Choose a password.';
  if (pw.length < minLength) return `Use at least ${minLength} characters.`;
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw) || !/[0-9]/.test(pw)) return 'Mix upper case, lower case and at least one number.';
  return null;
}

function minPasswordLength(iterations) {
  return iterations < 50000 ? 12 : 8;
}

/** Used by the CLI helper to talk to the same hashing as the Worker. */
export async function hashForCli(password, iterations = DEFAULT_ITERATIONS) {
  return hashPassword(password, { iterations });
}
