#!/usr/bin/env node
/**
 * Build the standalone Cloudflare build of the M-CUBE CMMS from the WordPress
 * plugin, without touching a line of the app itself except the storage and
 * sign-in seams.
 *
 *   vendor/mcube-cmms-1.51.0/          the original plugin, kept as-is
 *   tools/patches/*.txt                the exact replacements (reviewable diffs)
 *   public/assets/app.js               patched bundle
 *   public/assets/app.css              mcube.css + standalone shell
 *   public/index.html                  the SPA shell (from templates/app.php)
 *
 * Every patch is asserted: if M-CUBE ships 1.52.0 and a seam has moved, the build
 * fails loudly instead of silently producing a half-patched app.
 *
 *   node tools/build-app.mjs [--plugin vendor/mcube-cmms-1.51.0]
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

/* fileURLToPath, not .pathname: on Windows .pathname starts with "/C:/" and
 * every path built from it comes out as "C:\C:\..." */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const pluginArg = args.indexOf('--plugin');
const pluginDir = path.resolve(root, pluginArg >= 0 ? args[pluginArg + 1] : 'vendor/mcube-cmms-1.51.0');

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, data) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
  const kb = (Buffer.byteLength(data) / 1024).toFixed(1);
  console.log(`  wrote ${path.relative(root, p)} (${kb} KB)`);
};

const patch = (name) => read(path.join(root, 'tools/patches', name));

const pluginVersion = (() => {
  const m = read(path.join(pluginDir, 'mcube-cmms.php')).match(/Version:\s*([0-9.]+)/);
  return m ? m[1] : 'unknown';
})();

console.log(`M-CUBE CMMS plugin ${pluginVersion} → Cloudflare build`);

/* ------------------------------------------------------------------ app.js */

let js = read(path.join(pluginDir, 'admin/js/mcube.js'));
const report = [];

/** Replace a unique literal. */
function replaceOnce(label, find, replacement) {
  const count = js.split(find).length - 1;
  if (count !== 1) throw new Error(`patch "${label}": expected 1 match, found ${count}`);
  js = js.replace(find, () => replacement);
  report.push(label);
}

/** Replace a literal that appears an expected number of times (spots that repeat). */
function replaceEverywhere(label, find, replacement, expected) {
  const count = js.split(find).length - 1;
  if (count !== expected) throw new Error(`patch "${label}": expected ${expected} matches, found ${count}`);
  js = js.split(find).join(replacement);
  report.push(`${label} (×${expected})`);
}

/** Replace everything between two markers (the end marker is kept). */
function replaceRegion(label, startMarker, endMarker, replacement) {
  const start = js.indexOf(startMarker);
  if (start < 0) throw new Error(`patch "${label}": start marker not found`);
  if (js.indexOf(startMarker, start + 1) >= 0) throw new Error(`patch "${label}": start marker is not unique`);
  const end = js.indexOf(endMarker, start);
  if (end < 0) throw new Error(`patch "${label}": end marker not found`);
  js = js.slice(0, start) + replacement + js.slice(end);
  report.push(label);
}

/* 1. the R2/Worker transport, inserted next to the persistence section */
replaceOnce(
  'cloud layer',
  'const STORE_VERSION = 1;\n',
  'const STORE_VERSION = 1;\n\n' + patch('01-cloud-layer.js.txt'),
);

/* 2. sign-in state → server sessions (keeps demo mode behind CLOUD.mode) */
replaceRegion(
  'server auth',
  '/* ---------- sign-in state ------------------------------------------------------',
  'function authErrShow(msg){',
  patch('02-auth-block.js.txt'),
);

/* 3. the sign-in card no longer advertises the demo password when a server exists */
replaceOnce(
  'sign-in note',
  `    <div class="auth-note">A new account starts on a <b>temporary password</b> that an admin texts to you.
      After signing in you will be asked to choose your own password before you can use the app.<br>
      Demo: any staff username with <b>\${esc(AUTH_TEMP_PW)}</b>.</div>
`,
  patch('03-signin-note.html.txt'),
);

/* 3b. the change-password checklist follows the server's policy, not a hard-coded 8 */
// both the forced change-password screen and the in-app profile modal
replaceEverywhere(
  'password rules text',
  '      <li data-rule="len"><span class="tick"></span>At least 8 characters</li>',
  '      <li data-rule="len"><span class="tick"></span>At least ${cloudMinPw} characters</li>',
  2,
);
replaceEverywhere(
  'password rules check',
  'len:n.length >= 8,',
  'len:n.length >= cloudMinPw,',
  2,
);
replaceOnce(
  'password field hint',
  'placeholder="At least 8 characters"',
  'placeholder="At least ${cloudMinPw} characters"',
);


/* ---- 17. clean-sheet patch: remove figures and personas that were typed into the
   templates rather than read from the workspace (dashboard, profile, import log) ---- */
function replacePair(label, base) {
  replaceOnce(label, patch(`${base}.old.txt`), patch(`${base}.new.txt`));
}
replacePair('dashboard: PPM compliance figure', '17a-ppm-donut');
replacePair('dashboard: overdue asset line', '17b-overdue-note');
replacePair('dashboard: invented activity feed', '17c-today-feed');
replacePair('dashboard: fixed date on the feed', '17d-today-date');
replacePair('documents: prepared-by name', '17e-prepared-by');
replacePair('assets: invented import history', '17f-recent-imports');
replacePair('fallback persona', '17g-pm-user');
replacePair('dashboard subtitle fallback', '17h-sub-fallback');
replacePair('profile sheet: demo persona and stats', '17i-profile-sheet');
replacePair('header: stray separator when role is blank', '17j-header-role');

/* helpers for the patches above (appended, hoisted) */
js = js + patch('17z-clean-helpers.js.txt');

/* ---- 18. the "Add New Staff" button was a toast with no write behind it ---- */
replacePair('Add New Staff: real save', '18a-staff-add');
replacePair('Add New Staff: second entry point', '18b-create-staff');
js = js + patch('18z-staff-helpers.js.txt');

/* ---- 19. staff records: delete, live NRIC format, multi-site access, empty User ID ---- */
replacePair('Add New Staff: User ID starts empty', '19a-user-id-empty');
replacePair('Add New Staff: User System Site multi-select', '19b-multi-site');
replacePair('Add New Staff: multi-site hint', '19c-site-hint');
replacePair('Edit Staff: delete button', '19d-delete-button');
replacePair('Edit Staff: save actually persists', '19e-sp-save-persists');
replacePair('Edit Staff: delete handlers', '19f-delete-cases');
replacePair('Staff records: id fallback (helper)', '19g-staff-key-helper');
replacePair('Staff records: id fallback (delete button)', '19h-delete-button-key');
replacePair('Staff records: id fallback (preview base)', '19i-preview-base-key');
replacePair('Staff records: id fallback (list rows)', '19j-list-href-key');
replacePair('Staff records: id fallback (save route)', '19k-save-hash-key');
js = js + patch('19z-staff-edit-helpers.js.txt');

/* ---- 20. staff records: photo, unique username / user id, trimmed edit form ---- */
replacePair('Edit Staff: photo holder + button under it', '20a-edit-hero');
replacePair('Edit Staff: drop Telegram ID row', '20b-edit-remove-telegram');
replacePair('Edit Staff: drop Reporting Manager row', '20c-edit-remove-manager');
replacePair('Preview: drop Reporting Manager row', '20d-preview-remove-manager');
replacePair('Preview: drop Telegram ID row', '20e-preview-remove-telegram');
replacePair('Preview: hero shows the photo', '20g-preview-hero-photo');
replacePair('Edit staff: refuse a duplicate username on save', '20h-save-fields');
replacePair('Edit staff: stop writing the removed fields', '20i-save-drop-fields');
replacePair('Edit staff: photo action', '20j-photo-case');
replaceEverywhere('Contact & Employment heading', 'Contact &amp; employment', 'Contact &amp; Employment', 4);
js = js + patch('20z-staff-photo-unique.js.txt');

/* ---- 21. Staff Detail Logs: real change history + date pickers ---- */
replacePair('Edit staff: log every changed field', '21b-save-logs');
replaceRegion('Staff Detail Logs', 'function spLogData(s){', 'function staffPreview(userId, view){', patch('21a-logs-region.js.txt'));
js = js + patch('21z-staff-logs-helpers.js.txt');

/* ---- 22. Administration > Logs: every staff add / edit / delete ---- */
replacePair('Admin logs: synced activity container', '22a-activity-container');
replacePair('Admin logs: page driven by real activity', '22b-admin-logs-region');
replacePair('Admin logs: refresh keeps the count honest', '22c-refresh-log-list');

/* ---- 26. Work Order Templates rebuilt from the client's CHECKLIST_All.xlsx ----
   The Category tab is gone, and the four lists (Checklist, Task, Task Types,
   Multiple Options) are filled from tools/tpl-data.js instead of the plugin's
   demo generators. */
replacePair('WO templates: drop the Category list, page and handlers', '26a-cat-block');
replacePair('WO templates: no Category tab', '26b-wo-tabs');
replacePair('WO templates: no Category panel', '26c-wo-panel');
replacePair('WO templates: no category actions', '26d-cat-cases');
replacePair('WO templates: no category page-size handler', '26e-cat-size');
replacePair('WO templates: no category search handler', '26f-cat-q');
replacePair('WO templates: category list out of the synced state (1)', '26g-store-refs-1');
replacePair('WO templates: category list out of the synced state (2)', '26h-store-refs-2');
replacePair('WO templates: drop the generated demo checklists', '26i-seed-off');
replacePair('WO templates: template pickers no longer need site-less rows', '26j-npm-tpls');
replacePair('WO templates: pick a default checklist by site', '26k-po-tpl');
replacePair('WO templates: New PM keeps the option set of a picked task', '26l-npm-pick');
replacePair('WO templates: category list out of the store bindings', '26o-store-assign');
replacePair('WO templates: category list out of the static seed', '26p-static-seed');
replacePair('WO templates: a new checklist row starts on an answerable type', '26m-tpl-default');
replacePair('WO templates: the task list is searchable and paged', '26q-task-list');
replacePair('WO templates: task list pager', '26r-tk-page');
replacePair('WO templates: task list search box', '26s-tk-q');
replacePair('WO templates: page subtitle without categories', '26t-subtitle');

/* ---- 27. Task Types: "Used in" counts checklist rows, not task names ---- */
replacePair('Task types: usage is counted from the checklists', '27b-tt-helper');
replacePair('Task types: the usage column reads the new count', '27a-tt-usage');

/* ---- 28. Assets > List: the Import / Export dropdown ---- */
replacePair('Assets list: Import / Export menu state', '28b-ie-state');
replacePair('Assets list: Import / Export dropdown replaces the disabled button', '28a-ie-button');
replacePair('Assets list: Import / Export menu actions', '28c-ie-cases');

/* ---- 29. Assets > List: Export filters the list and writes a real .xlsx ---- */
replacePair('Assets export: route the export actions', '29a-ex-route');
replacePair('Assets export: the sheet search boxes', '29b-ex-input');
replacePair('Assets export: Export opens the sheet', '29c-ie-pick');
js = js + patch('29z-assets-export.js.txt');

/* ---- 30. Assets > List: Add Asset In Bulk (read the client's own .xlsx) ---- */
replacePair('Assets bulk import: Import -> Add Asset In Bulk opens the picker', '30a-bulk-pick');
js = js + patch('30z-assets-bulk-import.js.txt');
js = js + patch('35z-assets-replace.js.txt');
js = js + patch('42z-filter-dialog.js.txt');
js = js + patch('44a-al-chips.js.txt');
js = js + patch('45c-al-pills.js.txt');
js = js + patch('49a-range-picker.js.txt');
js = js + patch('50a-list-dress.js.txt');

/* ---- 42. Filter: one centred dialog (Filter -> Apply Filter) for the three lists ---- */
replacePair('Filter dialog: Assets > List opens it', '42a-al-filter-open');
replacePair('Filter dialog: Assets > List applies it', '42b-al-apply');
replacePair('Filter dialog: Assets > List filters on location and section', '42c-al-rows');
replacePair('Filter dialog: Assets bulk status follows the pills', '42d-al-bulk-target');
replacePair('Filter dialog: Assets Filter button shows the dot', '42e-al-filter-btn');
replacePair('Filter dialog: the register keeps its filter box', '42k-al-state');
replacePair('Filter dialog: Preventive > List opens it', '42f-pm-open');
replacePair('Filter dialog: Preventive > List applies it', '42g-pm-apply');
replacePair('Filter dialog: Preventive rows accept multi-picks', '42h-pm-base');
replacePair('Filter dialog: Preventive chips show every pick', '42l-pm-chips');
replacePair('Filter dialog: Corrective > List opens it', '42i-cm-open');
replacePair('Filter dialog: Corrective rows accept multi-picks', '42j-cm-filtered');
replacePair('Filter dialog: Corrective chips show every pick', '42m-cm-chips');
replacePair('Filter dialog: Corrective applies it', '42n-cm-apply');

/* ---- 44. the four lists read alike: Assets shows the Filtered Values chips, and every
        list filters the Asset Number the register shows (not the asset group, not the
        asset name); Schedule Type is the list maintained in Settings ---- */
replaceOnce('Assets > List shows the Filtered Values chips', '    <div class="al-sub">',
  '    ${alChips()}\n    <div class="al-sub">');
replacePair('Filter fields: Preventive filters the asset number', '44b-pm-base');
replacePair('Filter fields: Preventive chip shows the asset number', '44c-pm-chips');
replacePair('Filter fields: Corrective filters the asset number', '44d-cm-filtered');

/* ---- 45. Assets > List wears the same clothes as Preventive / Corrective: the tab group
        with counts and the light-blue menu button, and the emerald table band ---- */
replacePair('Assets > List tabs look like the other registers', '45a-al-bar');
replacePair('Assets > List table band', '45b-al-table');

/* ---- 48. Assets > List ends like Preventive / Corrective: the plain footer line and the
        same pagination, instead of a grey rounded band hanging under the register ---- */
replacePair('Assets > List footer follows Preventive', '48a-al-foot');
replacePair('Assets > List pagination follows Preventive', '48b-al-pager');
/* ---- round 50: one list dress for the whole site (Preventive register = default) ---- */
replaceOnce('List dress: dress the view after every render',
  "  $('#view').innerHTML = fn ? fn() : dashboardOverview();\n",
  "  $('#view').innerHTML = fn ? fn() : dashboardOverview();\n  try{ lstDress(); }catch(_e){}\n");

/* ---- 49. one calendar range picker for the whole app ---- */
replaceEverywhere('Range fields: the three report pages', patch('49b-report-range.old.txt'),
  "${fld('Date range', rgpHtml('report:' + (location.hash || '#/'))) }", 3);
replacePair('Range fields: Assets > <asset> > Maintenance', '49c-maint-range');
replacePair('Range fields: Preventive > Forecast > Generate', '49d-fcg-range');

/* ---- 41. every asset link carries the number percent-encoded, so a number or a name
        with a bracket, a space or a slash still opens the right asset ---- */
replacePair('Asset links: dashboard search result', '41a-asset-link-search');
replacePair('Asset links: work order detail dash', '41b-asset-link-dash');
replacePair('Asset links: PM warning line', '41c-asset-link-warn');
replacePair('Asset links: due-soon row', '41d-asset-row-due');
replacePair('Asset links: assets overview row', '41e-asset-row-overview');

/* ---- 31. an asset number in the address bar is percent-encoded ---- */
replacePair('Assets: decode the asset number in the route (detail, edit, logs, schedule)', '31b-asset-route');
replacePair('Assets: the Detail crumb does not encode an encoded number twice', '31c-crumb');
replacePair('Assets: Delete matches the register loosely and saves', '31d-delete-asset');
replaceOnce('decodeSeg helper', "let lastRoute = {mod:'dashboard', sec:'overview', param:null};", patch('31a-decode-seg.new.txt').trimEnd());

/* ---- 32. an asset may not be named with quotes or brackets, and may not repeat ---- */
replacePair('New Asset: quotes/brackets refused, a duplicate marks the field it matches', '32a-an-checks');
replacePair('New Asset: Add checks both fields before writing', '32b-an-add');
replacePair('Edit Asset: Update checks both fields, ignoring the asset itself', '32c-an-update');

/* ---- 33. the list must show every asset in the register ---- */
replacePair('Assets list: the demo trim is deleted outright', '33b-trim-guard');
replacePair('Assets list: the one-per-site helper goes with it', '33e-drop-keep-one');
replacePair('Assets list: a row is put back for every asset missing from the list', '33c-heal-rows');
replacePair('Assets list: boot heals the list instead of trimming it', '33d-boot-heal');

/* ---- 34. the demo scaffolding goes: no PM trim, no invented rows, no demo.html ---- */
replacePair('Preventive: the one-per-site demo trim is deleted', '34a-pm-trim');
replacePair('Preventive: boot no longer calls it', '34b-pm-boot');
replacePair('Assets list: the 12,587 invented rows are no longer generated', '34c-demo-rows');
replacePair('Assets list: the invented total goes with them', '34d-al-total');
replacePair('Assets list: … and out of the module exports', '34e-al-total-export');
replacePair('Preventive: the 6,556 invented rows are no longer generated', '34f-demo-pm-rows');
js = js + patch('28z-assets-io.js.txt');

/* the four master lists now come from the sheet, not from the bundle */
replaceRegion(
  'WO templates: task types from the sheet',
  'const TASK_TYPES = [',
  '\nconst METERS',
  "const TASK_TYPES = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TASK_TYPES)\n  ? MCUBE_TPL.TASK_TYPES.slice() : [];\n",
);
replaceRegion(
  'WO templates: multiple option sets from the sheet',
  'const OPTION_SETS = [',
  '\n\n/* ---------------- checklist templates',
  "const OPTION_SETS = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.OPTION_SETS)\n  ? MCUBE_TPL.OPTION_SETS.slice() : [];\n",
);
replaceRegion(
  'WO templates: checklists from the sheet',
  'const TEMPLATES = [',
  '\n\n/* ---------------- assets (MCUBE-F-OE01)',
  "const TEMPLATES = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TEMPLATES)\n  ? MCUBE_TPL.TEMPLATES.slice() : [];\n",
);
replaceRegion(
  'WO templates: task library from the sheet',
  'const TASK_POOL = [',
  '\n\n/* a task is {t:type-id',
  'const TASK_POOL = [];\n',
);
replaceRegion(
  'WO templates: tasks from the sheet',
  'let TASKS = TASK_POOL.map',
  '\n\n/* ---------- checklist list',
  "let TASKS = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TASKS)\n  ? MCUBE_TPL.TASKS.slice() : [];\n",
);

/* one re-seed per data version, run as soon as the shared workspace arrives */
replacePair('WO templates: re-seed once the workspace is loaded', '26n-store-apply');
js = js + patch('26z-tpl-seed.js.txt');

/* 4. writes go to the browser cache *and* to R2 */
replaceOnce(
  'store write',
  'function storeWrite(payload){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(payload)); return true; }catch(e){ return false; } }\n',
  patch('04-store-write.js.txt'),
);

/* 4b. storeSave hands the plain delta map to the writer (not the gzipped blob) */
replaceOnce(
  'store save call',
  '    if(storeWrite(payload)){',
  '    if(storeWrite(payload, snap.d)){',
);

/* 5. loads are gated by the session and hydrated from R2 */
replaceOnce(
  'store load',
  `async function storeLoad(){
  let raw=null;
  try{ raw = localStorage.getItem(STORE_KEY); }catch(e){ return false; }
`,
  patch('05-store-load.js.txt'),
);

/* 6. the unload overlay must reach R2 as well */
replaceOnce(
  'store flush',
  '    try{ localStorage.setItem(STORE_TAIL, JSON.stringify({v:STORE_VERSION, at:Date.now(), d})); }catch(e){}\n',
  patch('06-store-flush.js.txt'),
);

/* 7. console helpers + reset now talk to the workspace */
replaceRegion(
  'console helpers',
  '/* back to the demo data: mcubeStore.reset() in the console, or &mcube_reset=1 */',
  '\n/* ---------- snapshot repair ----------',
  patch('07-mcube-store.js.txt'),
);

/* 8. attachments: IndexedDB cache + R2 source of truth */
replaceRegion(
  'attachments',
  "function attPut(id,blob){return attTransaction('readwrite',store=>store.put(blob,id));}",
  'function attClose(){',
  patch('08-attachments.js.txt') + '\n',
);

/* 9–11. the three places the app calls into auth */
replaceOnce(
  'login action',
  `    case 'auth-login': {
      const u = (document.getElementById('authUser') || {}).value;
      const pw = (document.getElementById('authPw') || {}).value;
      const res = authSignIn(u, pw);
      if(res.err){ authErrShow(res.err); break; }
      authErrShow('');
      toast(res.temp ? 'Signed in with the temporary password — choose your own' : 'Signed in');
      if(!location.hash || location.hash === '#/login') location.hash = '#/dashboard/overview';
      render();
      break;
    }
`,
  patch('09-login-case.js.txt'),
);

replaceOnce(
  'change password action',
  `    case 'auth-change': {
      const o = (document.getElementById('authOld') || {}).value;
      const n = (document.getElementById('authNew') || {}).value;
      const c = (document.getElementById('authNew2') || {}).value;
      const res = authChangePw(o, n, c);
      if(res.err){ authErrShow(res.err); break; }
      authErrShow('');
      toast('Password updated — welcome back');
      location.hash = '#/dashboard/overview';
      render();
      break;
    }
`,
  patch('10-change-case.js.txt'),
);

replaceOnce(
  'profile password action',
  `    case 'up-pw-save': {
      const o = (document.getElementById('upOld') || {}).value;
      const n = (document.getElementById('upNew') || {}).value;
      const c = (document.getElementById('upNew2') || {}).value;
      const res = authChangePw(o, n, c);
      const err = document.getElementById('upPwErr');
      if(res.err){ if(err){ err.textContent = res.err; err.classList.add('on'); } break; }
      if(err){ err.textContent = ''; err.classList.remove('on'); }
      UPROF.tab = 'profile';
      renderKeepScroll(); toast('Password updated');
      break;
    }
`,
  patch('11-up-pw-case.js.txt'),
);

/* 12. the action dispatcher becomes async so it can await the Worker */
replaceOnce(
  'async dispatcher',
  `function handleAction(el){
  /* every click that touches a work order is bracketed by a snapshot, so the log
     page reports exactly what that click changed — whichever page it came from */
  const lg = pmLogBegin(el.dataset.act, el);
  try { handleActionCore(el); }
  finally { pmLogEnd(lg); }
}
function handleActionCore(el){
`,
  patch('12-actions-async.js.txt'),
);

/* ---- 53. Settings → Assets → Schedule Type learns a one-time type; New PM takes its
        Schedule Type values from that list; the Assets list grows the No Schedule button
        and the Unscheduled page behind it ---- */
replacePair('Schedule Type: a type may be one time only', '53a-as-once-panel');
replacePair('Schedule Type: Add keeps the one-time flag', '53b-as-once-add');
replacePair('Schedule Type: Update keeps the one-time flag', '53c-as-once-update');
replacePair('Schedule Type: the frequency column says "One time only"', '53d-sched-freq');
replacePair('New PM: no Generate Type field', '53e-npm-sched-list');
replacePair('New PM: Schedule Type values come from Settings', '53f-npm-sched-select');
replacePair('New PM: Schedule Type is the only required pick', '53g-npm-missing');
replacePair('New PM: the draft has no Generate Type', '53h-npm-reset');
replacePair('New PM: Create records the schedule type', '53i-npm-create-sched');
replacePair('New PM: the Schedule Type hint follows the pick', '53j-npm-gen-input');
replacePair('New PM: the hard-coded schedule list is gone', '53k-npm-sched-const');
replacePair('New PM: the store bindings drop the hard-coded list', '53l-store-refs');
replacePair('Schedule engine: a one-time type is known to the list', '53m-schTypeList-once');
replacePair('Schedule engine: a one-time type has no next date to push', '53n-schNext-once');
replacePair('Schedule engine: the asset schedule card shows a one-time type', '53o-sch-card-once');
replacePair('Schedule engine: one cycle, ever', '53p-fcCyclePair-once');
replacePair('Schedule engine: occurences carry the one-time flag', '53q-fcOcc-once');
replacePair('Schedule engine: a one-time schedule happens once', '53r-fcOcc-single');
replacePair('Schedule engine: the forecast row carries the one-time flag', '53s-fcRow-once');
replacePair('Schedule engine: a one-time schedule can be missed once', '53t-fcMissed-once');
replacePair('Schedule engine: a raised one-time schedule does not roll', '53u-fcSweep-retire');
replacePair('Schedule engine: the sweep counts retired schedules', '53v-fcSweep-decl');
replacePair('Schedule engine: a raised one-time schedule retires', '53w-fcSweep-splice');
replacePair('Schedule engine: the clock reports retired schedules', '53x-fcSweepView');
replacePair('Schedule engine: the clock line names retired schedules', '53y-fcSweepHtml');
replacePair('Schedule engine: a one-time PM records its own type', '53z-fcPmFromRow-gen');
replacePair('Schedule engine: Manual Generate retires a one-time schedule', '53aa-fcGenerateSubmit-once');
replacePair('Schedule engine: Manual Generate reports what retired', '53ab-fcGenerateSubmit-toast');
replacePair('Unscheduled: the Assets filters are one function', '53ac-al-rows');
replacePair('Unscheduled: the list of assets with no schedule', '53ad-al-rows-tail');
replacePair('Unscheduled: the bulk button deactivates', '53ae-al-bulk-target');
replacePair('Unscheduled: No Schedule sits beside Bulk Inactive', '53af-al-bulk');
replacePair('Unscheduled: no All / Active / Inactive pills', '53ag-al-body');
replacePair('Unscheduled: no QR code, no Import / Export', '53ah-al-body-right');
replacePair('Unscheduled: the bulk action repaints the page it is on', '53ai-al-bulk-repaint');
replacePair('Unscheduled: the Assets list is not the Unscheduled page', '53aj-assets-list');
replacePair('Unscheduled: the route', '53ak-views-unsched');
replacePair('Unscheduled: no Status chip', '53al-al-chips-status');
js = js + patch('53zz-unscheduled.js.txt');

/* ---- 54. Assets > List: the Filter button ends the toolbar row, and No Schedule and the
        bulk status button join it; Assets > Unscheduled: no bulk button, no one-time type
        in the rule, and Add Schedules -> Home > Assets > Unscheduled > Add Schedules ---- */
replacePair('Assets toolbar: the bulk status button moves into the row', '54a-al-bulk-buttons');
replacePair('Assets toolbar: no bulk bar under the register', '54b-al-table-bar');
replacePair('Assets toolbar: No Schedule, the bulk button, Add Schedules, then Filter', '54c-al-right');
replacePair('Assets toolbar: the buttons follow the selection', '54d-al-sync');
replacePair('Unscheduled: Add Schedules opens its page', '54e-al-addsched');
replacePair('Unscheduled: a one-time type is not a schedule', '54f-alHasSched');
replacePair('Unscheduled: the Add Schedules route', '54g-route-add');
replacePair('Schedule: one PM generator for the page and the bulk save', '54h-sch-genpm');
replacePair('Schedule: the dispatcher knows the bulk save buttons', '54i-dispatch');
replacePair('Schedule: the bulk page keeps its draft across a re-render', '54j-sch-draft-route');
js = js + patch('54zz-unscheduled-add.js.txt');

/* The app is a classic <script>, i.e. sloppy mode. (It has to be: the bundle
   declares `function refreshWo()` twice, which strict/ESM parsing rejects but a
   classic script accepts — the second definition simply wins, as in the plugin.)
   So validate it the way the browser will parse it, not as a module. */
try {
  new Function(js);
} catch (err) {
  throw new Error(`built app.js does not parse as a classic script: ${err.message}`);
}

const banner = `/* ============================================================
   M-CUBE CMMS — standalone Cloudflare build
   Generated from the WordPress plugin mcube-cmms ${pluginVersion} by
   tools/build-app.mjs. Do not edit by hand: edit the patch files in
   tools/patches/ and re-run the build.

   Patches applied: ${report.length}
   ${report.map((r) => '· ' + r).join('\n   ')}
   ============================================================ */
`;
js = banner + js;

write(path.join(root, 'public/assets/app.js'), js);

/* ----------------------------------------------------------------- app.css */

const css = [
  '/* M-CUBE CMMS — app stylesheet (from the WordPress plugin, plus the standalone shell) */',
  read(path.join(pluginDir, 'admin/css/mcube.css')),
  read(path.join(root, 'tools/standalone.css')),
].join('\n');
write(path.join(root, 'public/assets/app.css'), css);

/* -------------------------------------------------------------- config.js */

write(
  path.join(root, 'public/assets/config.js'),
  `/* Deployment switches, loaded before app.js.
   mode: 'on'  → the Worker/R2 backend (the only mode this build ships) */
window.MCUBE_CLOUD = { mode: 'on', api: '/api' };
`,
);

/* ------------------------------------------------------------ tpl-data.js */
/* the Work Order Template master data, generated from the client's sheet by
   tools/gen-tpl-data.py — loaded before app.js, which reads window.MCUBE_TPL */

const tplData = read(path.join(root, 'tools/tpl-data.js'));
write(path.join(root, 'public/assets/tpl-data.js'), tplData);

/* ------------------------------------------------------------- index.html */

const shell = read(path.join(root, 'tools/shell.html'));

const template = read(path.join(pluginDir, 'templates/app.php'));
const markupStart = template.indexOf('?>');
if (markupStart < 0) throw new Error('templates/app.php: no closing PHP tag found');
const appMarkup = template
  .slice(markupStart + 2)
  .replace(/\?>\s*$/, '')
  .trim();

const wrappedMarkup = `<div id="mcube-app" class="mcube-app mcube-app-embed">\n${appMarkup}\n</div>`;

/* every asset reference carries the build tag: the static assets are cached, and a
 * browser must never pair a new index.html with the previous deploy's stylesheet —
 * that is how a fixed list keeps looking broken after an update. */
const buildTag = (read(path.join(root, 'src/index.js')).match(/build:\s*'([^']+)'/) || [])[1] || 'dev';
const asset = (p) => p + '?v=' + encodeURIComponent(buildTag);

const indexHtml = shell
  .replace('<!--MCUBE HEAD-->', `<link rel="stylesheet" href="${asset('/assets/app.css')}">`)
  .replace('<!--MCUBE APP MARKUP-->', wrappedMarkup)
  .replace(
    '<!--MCUBE SCRIPTS-->',
    `<script src="${asset('/assets/config.js')}"></script>\n<script src="${asset('/assets/tpl-data.js')}"></script>\n<script src="${asset('/assets/app.js')}"></script>`,
  );

write(path.join(root, 'public/index.html'), indexHtml);

console.log(`\n${report.length} patches applied cleanly.`);
