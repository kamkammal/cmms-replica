#!/usr/bin/env node
/**
 * Account administration for the M-CUBE CMMS site.
 *
 * Accounts live in R2 (auth/users.json) behind the admin API, so this CLI is just
 * a small API client: it signs in as an administrator and calls /api/admin/users.
 * It works the same against `npm run dev` and against the deployed Worker.
 *
 *   node tools/users.mjs list
 *   node tools/users.mjs add     --username suresh.k --name "Suresh Kumar" --staff suresh.k --password 'Welcome@2026!'
 *   node tools/users.mjs update  --username suresh.k --staff suresh.k --name "Suresh Kumar"
 *   node tools/users.mjs reset   --username suresh.k --password 'Another@2026!'
 *   node tools/users.mjs disable --username suresh.k
 *   node tools/users.mjs enable  --username suresh.k
 *
 * Options:
 *   --url       site base URL          (default $CMMS_URL or http://localhost:8787)
 *   --admin     admin username         (default $CMMS_ADMIN or admin)
 *   --password  admin password         (default $CMMS_ADMIN_PASSWORD)
 *   --role      admin | member         (default member)
 *   --staff     username in the app's STAFF register, used for the header/profile
 */

import process from 'node:process';

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) out[key] = true;
      else {
        out[key] = next;
        i++;
      }
    } else out._.push(a);
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const command = args._[0] || 'list';
const base = String(args.url || process.env.CMMS_URL || 'http://localhost:8787').replace(/\/$/, '');
const adminUser = String(args.admin || process.env.CMMS_ADMIN || 'admin');
// the *administrator's* password (not the --password given to add/reset)
const adminPass = String(process.env.CMMS_ADMIN_PASSWORD || args['admin-password'] || 'M-Cube@2026');

let cookie = null;

async function api(path, options = {}) {
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  if (options.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(base + path, { ...options, headers, body: options.body ? JSON.stringify(options.body) : undefined });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const message = (data && data.error) || `${res.status} ${res.statusText}`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function signIn() {
  await api('/api/auth/login', { method: 'POST', body: { username: adminUser, password: adminPass } });
}

function describe(u) {
  const flags = [u.role, u.disabled ? 'disabled' : 'active', u.mustChange ? 'temp-password' : 'password-set'];
  return `  ${u.username.padEnd(18)} ${String(u.name).padEnd(24)} staff:${String(u.staff).padEnd(16)} ${flags.join(' · ')}`;
}

async function main() {
  await signIn();

  if (command === 'list') {
    const { users } = await api('/api/admin/users');
    console.log(`\n${users.length} account${users.length === 1 ? '' : 's'} on ${base}\n`);
    users.forEach((u) => console.log(describe(u)));
    console.log('');
    return;
  }

  if (command === 'add') {
    const username = args.username;
    const password = args.password;
    if (!username || !password) throw new Error('add needs --username and --password');
    const { user } = await api('/api/admin/users', {
      method: 'POST',
      body: {
        username,
        password,
        name: args.name || username,
        staff: args.staff || username,
        position: args.position || '',
        dept: args.dept || '',
        role: args.role === 'admin' ? 'admin' : 'member',
        mustChange: args['no-must-change'] ? false : true,
      },
    });
    console.log(`created ${user.username} (${user.role})${user.mustChange ? ' — must change password at first sign-in' : ''}`);
    return;
  }

  if (['update', 'set'].includes(command)) {
    if (!args.username) throw new Error('update needs --username');
    const body = {};
    ['name', 'staff', 'position', 'dept', 'role'].forEach((field) => {
      if (args[field] !== undefined) body[field] = args[field];
    });
    if (!Object.keys(body).length) throw new Error('update needs at least one of --name --staff --position --dept --role');
    const { user } = await api('/api/admin/users/' + encodeURIComponent(args.username), { method: 'POST', body });
    console.log(`updated ${user.username} — ${user.name} · staff:${user.staff}${user.role === 'admin' ? ' · admin' : ''}`
      + `${body.role ? ' (any open session will be asked to sign in again)' : ''}`);
    return;
  }

  if (['reset', 'disable', 'enable'].includes(command)) {
    if (!args.username) throw new Error(`${command} needs --username`);
    if (command === 'reset' && !args.password) throw new Error('reset needs --password');
    const body = {};
    if (command === 'reset') body.password = args.password;
    if (command === 'disable') body.status = 'disabled';
    if (command === 'enable') body.status = 'active';
    const { user } = await api('/api/admin/users/' + encodeURIComponent(args.username), { method: 'POST', body });
    console.log(`${command} ok — ${user.username} (${user.role})${user.mustChange ? ' temp password' : ''}`);
    return;
  }

  throw new Error(`unknown command "${command}" — try list, add, reset, disable, enable`);
}

main().catch((err) => {
  console.error('error:', err.message);
  process.exit(1);
});
