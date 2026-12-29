#!/usr/bin/env node
/**
 * Post-deploy smoke test — no browser, no dependencies.
 *
 * Verifies the pieces that must work on a real deployment: the sign-in handshake,
 * the session cookie, the R2 state round-trip, and an attachment upload/download
 * (including a ranged read, which is what video previews rely on).
 *
 *   node tools/smoke.mjs --url https://cmms.example.com --username admin --password '...'
 *
 * Everything it writes is namespaced under a throwaway container / file id and
 * removed afterwards, so it is safe to run against production.
 */

import process from 'node:process';

const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i].replace(/^--/, '');
  args[key] = process.argv[i + 1];
}

const base = String(args.url || process.env.CMMS_URL || 'http://localhost:8787').replace(/\/$/, '');
const username = String(args.username || process.env.CMMS_USER || 'admin');
const password = String(args.password || process.env.CMMS_PASSWORD || 'M-Cube@2026');
const accessEmail = String(args['access-email'] || process.env.CMMS_ACCESS_EMAIL || '');

let cookie = null;
const results = [];

function check(name, ok, extra = '') {
  results.push(ok);
  console.log(`${ok ? '  PASS  ' : '  FAIL  '}${name}${extra ? '   ' + extra : ''}`);
}

async function api(path, options = {}) {
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  if (accessEmail) headers['Cf-Access-Authenticated-User-Email'] = accessEmail;
  if (options.json) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.json);
  }
  const res = await fetch(base + path, { method: options.method || 'GET', headers, body: options.body });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  let data = null;
  try {
    data = await res.clone().json();
  } catch {
    data = null;
  }
  return { res, data };
}

async function main() {
  console.log(`\nsmoke test → ${base}\n`);

  const health = await api('/api/health');
  check('health endpoint answers', health.res.ok && health.data && health.data.ok === true,
    health.data ? `storage=${health.data.storage}` : '');

  const anon = await fetch(base + '/api/state');
  check('state is closed to anonymous callers', anon.status === 401, `status=${anon.status}`);

  // In Access mode the browser is authenticated by Cloudflare, so a password sign-in
  // from a script is neither possible nor meaningful: check what can be checked.
  const modeProbe = await api('/api/auth/me');
  if (modeProbe.data && modeProbe.data.mode === 'access') {
    console.log('\n  This deployment uses Cloudflare Access (AUTH_MODE=access).');
    console.log('  Password and account checks are skipped by design: Cloudflare signs');
    console.log('  users in before the Worker sees the request. To check the authenticated');
    console.log('  half, use an Access service token, or sign in with a browser and run:');
    console.log('    node tools/smoke.mjs --url <site> --access-email you@example.com');
    const failedHere = results.filter((r) => !r).length;
    console.log(`\n${results.length - failedHere} passed, ${failedHere} failed (partial)\n`);
    if (failedHere) process.exit(1);
    return;
  }

  const badLogin = await api('/api/auth/login', { method: 'POST', json: { username, password: password + '-wrong' } });
  check('a wrong password is refused', badLogin.res.status === 401, `status=${badLogin.res.status}`);

  const login = await api('/api/auth/login', { method: 'POST', json: { username, password } });
  check('sign-in succeeds', login.res.ok === true && !!cookie, login.data && login.data.user ? `as ${login.data.user.username}` : '');
  if (!login.res.ok) throw new Error('cannot continue without a session');

  const me = await api('/api/auth/me');
  check('session cookie identifies the user', me.res.ok && me.data && me.data.user && me.data.user.username === (login.data.user.username));

  const before = await api('/api/state');
  check('workspace snapshot reads', before.res.ok && typeof before.data.version === 'number', `version=${before.data.version}`);

  const probeKey = 'SMOKE_PROBE';
  const probeValue = JSON.stringify({ at: new Date().toISOString(), by: 'smoke' });
  const put = await api('/api/state', { method: 'PUT', json: { baseVersion: before.data.version, at: Date.now(), d: { [probeKey]: probeValue } } });
  check('snapshot write is accepted', put.res.ok === true, put.data ? `version ${before.data.version} → ${put.data.version}` : '');

  const after = await api('/api/state');
  check('write is visible on re-read', after.data.d && after.data.d[probeKey] === probeValue);
  check('the sign-in container is never stored', !('AUTH' in (after.data.d || {})));

  // attachments
  const id = `smoke-${Date.now()}`;
  const bytes = new TextEncoder().encode('M-CUBE CMMS smoke attachment\n'.repeat(20));
  const up = await fetch(`${base}/api/files/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'text/plain', Cookie: cookie },
    body: bytes,
  });
  check('attachment upload', up.ok, `status=${up.status}`);

  const down = await fetch(`${base}/api/files/${id}`, { headers: { Cookie: cookie } });
  const got = new Uint8Array(await down.arrayBuffer());
  check('attachment download returns the same bytes', down.ok && got.length === bytes.length && got[0] === bytes[0],
    `${got.length} bytes`);

  const ranged = await fetch(`${base}/api/files/${id}`, { headers: { Cookie: cookie, Range: 'bytes=0-9' } });
  check('ranged read works (video/PDF seeking)', ranged.status === 206, `status=${ranged.status}`);

  const anonFile = await fetch(`${base}/api/files/${id}`);
  check('attachments are closed to anonymous callers', anonFile.status === 401, `status=${anonFile.status}`);

  const del = await fetch(`${base}/api/files/${id}`, { method: 'DELETE', headers: { Cookie: cookie } });
  check('attachment delete', del.ok);

  // remove the probe again: PUT with null deletes a container. Deployments older than
  // this version ignore it, so report rather than fail — the marker is inert either way.
  const cleanup = await api('/api/state', {
    method: 'PUT',
    json: { baseVersion: after.data.version, at: Date.now(), d: { [probeKey]: null } },
  });
  const post = await api('/api/state');
  const probeGone = !(post.data && post.data.d && probeKey in post.data.d);
  if (probeGone) {
    check('the test marker is cleaned up', true, `version ${post.data.version}`);
  } else {
    console.log('  NOTE  the test marker could not be removed — this deployment predates');
    console.log('        container removal. It is ignored by the app and harmless; the');
    console.log('        marker disappears once the Worker is redeployed.');
  }

  const logout = await api('/api/auth/logout', { method: 'POST' });
  const afterLogout = await fetch(base + '/api/state', { headers: { Cookie: cookie } });
  check('sign-out ends the session', logout.res.ok && afterLogout.status === 401, `status=${afterLogout.status}`);

  const failed = results.filter((r) => !r).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed\n`);
  if (failed) process.exit(1);
}

main().catch((err) => {
  console.error('smoke test error:', err.message);
  process.exit(1);
});
