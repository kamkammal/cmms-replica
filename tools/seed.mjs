#!/usr/bin/env node
/**
 * Start a CMMS workspace from a clean sheet.
 *
 * Empties every business list — staff, work orders, assets, schedules, documents,
 * alerts, logs — while leaving the Settings screens' own configuration alone (sites,
 * departments, positions, access tiers, statuses, flows, columns…).
 *
 *   node tools/seed.mjs --url https://site --admin admin --admin-password '…' --dry-run
 *   node tools/seed.mjs --url https://site --admin admin --admin-password '…' --yes
 *   node tools/seed.mjs --url … --yes --staff my-team.json        # load your own staff
 *   node tools/seed.mjs --url … --yes --clear-settings-lists      # also drop demo clients,
 *                                                                # checklist templates, categories
 *
 * Always writes a backup of the current workspace to disk before changing anything, so a
 * wrong run is one `--restore` away.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

/* ---------------------------------------------------------------- args */
const argv = process.argv.slice(2);
const args = { _: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) {
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) args[key] = true;
    else { args[key] = next; i++; }
  } else args._.push(a);
}

const base = String(args.url || process.env.CMMS_URL || 'http://localhost:8787').replace(/\/$/, '');
const adminUser = String(args.admin || process.env.CMMS_ADMIN || 'admin');
const adminPass = String(args['admin-password'] || process.env.CMMS_ADMIN_PASSWORD || 'M-Cube@2026');
const dryRun = !!args['dry-run'];
const yes = !!args.yes;
const alsoSettings = !!args['clear-settings-lists'];
const staffFile = args.staff ? String(args.staff) : null;
const backupPath = String(args.backup || `seed-backup-${new Date().toISOString().slice(0, 10)}.json`);
const restorePath = args.restore ? String(args.restore) : null;

/* ---------------------------------------------------------------- http */
let cookie = '';
async function api(pathname, options = {}) {
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(base + pathname, {
    method: options.method || 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const setCookies = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [res.headers.get('set-cookie')].filter(Boolean);
  for (const c of setCookies) {
    const m = /(mcube_session=[^;]+)/.exec(c);
    if (m) cookie = m[1];
  }
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text }; }
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `HTTP ${res.status}`;
    throw new Error(`${pathname}: ${msg}`);
  }
  return data;
}

/* ------------------------------------------------- what gets emptied
 * Everything the app treats as a business record. Values are the shape to write back:
 * 'array' → [], 'set' → {"__set":[]}, 'records' → an object whose every list is emptied,
 * 'map' → {}.
 * Settings-owned configuration is deliberately absent: SET_*, GS_*, AL_*, ACC_*,
 * ACCESS_TIERS, MODULES, PERM_SECTIONS, SITES, LOCATIONS, DEPARTMENTS, POSITIONS, FREQS,
 * PM_ST*, FLOW*, ST, TYPE_META, OPTION_SETS, TASKS/TASK_POOL, TASK_TYPES, SF_*, *_COLS,
 * *_TABS, VIEWS, DEFAULT_SEC, CRUMB_*, TOG_DEFAULTS, TINT_*, EMP_TYPES, METERS, CL_*,
 * PM_GRPS, PM_LOCS, PM_SITES, PM_SECS, PM_DAYS, PM_SCHEDS, PM_SLA_*, PM_ACTION_KIDS.
 */
const CLEAR = {
  /* people */
  STAFF: '[]',
  PM_TECHS: '[]',
  /* work orders — preventive and corrective */
  WOS: '[]',
  PM_ROWS: '[]',
  PM_ORDER: '[]',
  PM_BOOK: '{"__set":[]}',
  CM_BOOK: '{"__set":[]}',
  /* assets and the schedules hanging off them */
  ASSETS: '[]',
  ASSET_ROWS: '[]',
  ASSET_META: '{}',
  ASSET_LOGS: '{}',
  SCHEDULES: '[]',
  /* documents — DOC_META is deliberately absent: its `list` properties ARE the WIRS/WCRS
     arrays, so emptying those empties the document screens too. Writing DOC_META would
     replace the type definitions (key/label/blurb) and break those screens. */
  WCRS: '[]',
  WIRS: '[]',
  MC_REFS: '[]',
  /* logs, alerts and the attention feed (keys kept, rows emptied) */
  ALERTS: '[]',
  ATTENTION: '{"action":[],"soon":[],"tidy":[]}',
  AUDIT: '[]',
  ADMIN_LOG: '[]',
  STAFF_ACTIVITY: '[]',
  RECENT_CHANGES: '[]',
  SET_LOGS: '[]',
  PM_LOG: '{}',
};

/* Only with --clear-settings-lists: demo master data that lives on Settings screens but
 * would otherwise sit in your dropdowns. Structure/config is never touched. */
const SETTINGS_LISTS = {
  MC_CLIENTS: '[]',
  MC_ROWS: '{}',
  TEMPLATES: '[]',
  CATEGORY_ROWS: '[]',
  CAT_NAMES: '[]',
  TASKS: '[]',
  TASK_POOL: '[]',
};

const count = (raw) => {
  try {
    const v = JSON.parse(raw);
    if (Array.isArray(v)) return v.length;
    if (v && Array.isArray(v.__set)) return v.__set.length;
    if (v && typeof v === 'object') {
      const arrays = Object.values(v).filter(Array.isArray);
      if (arrays.length) return arrays.reduce((n, a) => n + a.length, 0); // rows held, not keys
      return Object.keys(v).length;
    }
    return 0;
  } catch { return 0; }
};

/* ---------------------------------------------------------------- staff */
/** Build a staff row from the shipped shape, so every field the app expects exists. */
function staffRow(template, input) {
  const t = template || {};
  const row = {
    name: input.name,
    nick: input.nick || String(input.name || '').split(' ')[0],
    username: input.username || String(input.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '.'),
    nric: input.nric || '',
    userId: input.userId || input['user id'] || '',
    site: input.site || t.site || 'HQ',
    dept: input.dept || t.dept || '',
    position: input.position || t.position || '',
    email: input.email || '',
    contact: input.contact || '',
    emergency: input.emergency || '',
    gender: input.gender || '',
    emp: input.emp || 'Permanent',
    status: input.status || 'Active',
    tier: input.tier || t.tier || 'Technician',
    access: Array.isArray(input.access) ? input.access : (input.sites ? String(input.sites).split(/[;,]/).map((s) => s.trim()).filter(Boolean) : (t.access || [])),
    dateJoin: input.dateJoin || input['date join'] || new Date().toISOString().slice(0, 10),
  };
  /* carry over any remaining template fields (photo, signature slot, flags…) */
  for (const k of Object.keys(t)) if (!(k in row)) row[k] = t[k];
  return row;
}

async function loadStaffFile(file) {
  const text = await readFile(file, 'utf8');
  const ext = path.extname(file).toLowerCase();
  if (ext === '.json') {
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : (parsed.staff || []);
  }
  /* simple CSV: first line is the header */
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  const head = lines.shift().split(',').map((h) => h.trim());
  return lines.map((line) => {
    const cells = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"').trim());
    const row = {};
    head.forEach((h, i) => { if (cells[i]) row[h] = cells[i]; });
    return row;
  });
}

/* ---------------------------------------------------------------- main */
async function main() {
  console.log(`\nclean sheet → ${base}\n`);

  if (restorePath) {
    const dump = JSON.parse(await readFile(restorePath, 'utf8'));
    await api('/api/auth/login', { method: 'POST', body: { username: adminUser, password: adminPass } });
    const now = await api('/api/state');
    const put = await api('/api/state', { method: 'PUT', body: { baseVersion: now.version, at: Date.now(), d: dump.d } });
    console.log(`restored ${Object.keys(dump.d).length} containers — version ${now.version} → ${put.version}`);
    return;
  }

  await api('/api/auth/login', { method: 'POST', body: { username: adminUser, password: adminPass } });
  const me = await api('/api/auth/me');
  const state = await api('/api/state');
  const d = state.d || {};

  const plan = { ...CLEAR, ...(alsoSettings ? SETTINGS_LISTS : {}) };

  /* staff to load, if any */
  let nextStaff = null;
  if (staffFile) {
    if (!existsSync(staffFile)) throw new Error(`no such staff file: ${staffFile}`);
    const rows = await loadStaffFile(staffFile);
    if (!rows.length) throw new Error('the staff file has no rows');
    let template = null;
    try { const cur = JSON.parse(d.STAFF || '[]'); template = cur[0] || null; } catch { template = null; }
    nextStaff = rows.map((r) => staffRow(template, r));
    console.log(`staff file: ${rows.length} row${rows.length === 1 ? '' : 's'} from ${path.basename(staffFile)}`);
  } else if (args['add-me']) {
    let template = null;
    try { const cur = JSON.parse(d.STAFF || '[]'); template = cur[0] || null; } catch { template = null; }
    nextStaff = [staffRow(template, {
      name: me.user.name,
      username: me.user.staff || me.user.username,
      position: template ? template.position : '',
      dept: template ? template.dept : '',
      email: '',
    })];
    console.log(`staff register: just you (${nextStaff[0].name} / ${nextStaff[0].username})`);
  }

  /* report */
  console.log('\nemptying:');
  const changes = {};
  let touched = 0;
  for (const [key, empty] of Object.entries(plan)) {
    const before = d[key];
    if (key === 'STAFF' && nextStaff) {
      const n = count(before || '[]');
      changes[key] = JSON.stringify(nextStaff);
      console.log(`  ${key.padEnd(16)} ${String(n).padStart(4)} → ${nextStaff.length}`);
      touched++;
      continue;
    }
    /* The workspace stores only what differs from the demo data shipped in the app, so a
       container with no delta still shows demo rows. An empty value must be written
       regardless — that is what overrides them. */
    const n = before === undefined ? 'demo' : String(count(before));
    changes[key] = empty;
    console.log(`  ${key.padEnd(16)} ${n.padStart(4)} → 0`);
    touched++;
  }
  if (!touched) console.log('  (nothing listed)');

  const kept = [
    ['Settings → sites', 'SET_SITES'], ['Settings → departments', 'SET_DEPARTMENTS'],
    ['Settings → positions', 'SET_POSITIONS'], ['Settings → access tiers', 'ACCESS_TIERS'],
    ['Settings → problem categories', 'CATEGORY_ROWS'], ['Settings → checklist templates', 'TEMPLATES'],
    ['Settings → clients', 'MC_CLIENTS'],
  ].filter(([, k]) => !(k in plan) && d[k] !== undefined);
  if (kept.length) {
    console.log('\nkept (Settings):');
    kept.forEach(([label, k]) => console.log(`  ${label.padEnd(28)} ${String(count(d[k])).padStart(4)}`));
  }

  if (!touched) return;
  if (dryRun) { console.log('\ndry run — nothing was written. Re-run with --yes to apply.\n'); return; }
  if (!yes) { console.log('\nnot applied. Add --yes to write these changes (or --dry-run to just look).\n'); return; }

  /* backup first — always */
  const stamp = new Date().toISOString();
  await writeFile(backupPath, JSON.stringify({ savedAt: stamp, url: base, version: state.version, d }, null, 1));
  console.log(`\nbackup written: ${path.resolve(backupPath)}  (restore with --restore ${path.basename(backupPath)})`);

  const put = await api('/api/state', { method: 'PUT', body: { baseVersion: state.version, at: Date.now(), d: changes } });
  console.log(`written: version ${state.version} → ${put.version}, ${put.accepted} container(s) accepted`);

  /* verify */
  const after = await api('/api/state');
  const bad = Object.keys(changes).filter((k) => count(after.d[k] || 'null') > (k === 'STAFF' && nextStaff ? nextStaff.length : 0));
  if (bad.length) {
    console.log(`\nWARNING: still holding data: ${bad.join(', ')}`);
    process.exitCode = 1;
  } else {
    console.log('verified: every listed container is empty');
  }
  console.log('\nnext: open the site, sign in, and add your first asset or work order.\n');
}

main().catch((err) => {
  console.error('\n' + err.message + '\n');
  process.exit(1);
});
