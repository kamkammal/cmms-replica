/* ============================================================
   M-CUBE CMMS — standalone Cloudflare build
   Generated from the WordPress plugin mcube-cmms 1.51.0 by
   tools/build-app.mjs. Do not edit by hand: edit the patch files in
   tools/patches/ and re-run the build.

   Patches applied: 184
   · cloud layer
   · server auth
   · sign-in note
   · password rules text (×2)
   · password rules check (×2)
   · password field hint
   · dashboard: PPM compliance figure
   · dashboard: overdue asset line
   · dashboard: invented activity feed
   · dashboard: fixed date on the feed
   · documents: prepared-by name
   · assets: invented import history
   · fallback persona
   · dashboard subtitle fallback
   · profile sheet: demo persona and stats
   · header: stray separator when role is blank
   · Add New Staff: real save
   · Add New Staff: second entry point
   · Add New Staff: User ID starts empty
   · Add New Staff: User System Site multi-select
   · Add New Staff: multi-site hint
   · Edit Staff: delete button
   · Edit Staff: save actually persists
   · Edit Staff: delete handlers
   · Staff records: id fallback (helper)
   · Staff records: id fallback (delete button)
   · Staff records: id fallback (preview base)
   · Staff records: id fallback (list rows)
   · Staff records: id fallback (save route)
   · Edit Staff: photo holder + button under it
   · Edit Staff: drop Telegram ID row
   · Edit Staff: drop Reporting Manager row
   · Preview: drop Reporting Manager row
   · Preview: drop Telegram ID row
   · Preview: hero shows the photo
   · Edit staff: refuse a duplicate username on save
   · Edit staff: stop writing the removed fields
   · Edit staff: photo action
   · Contact & Employment heading (×4)
   · Edit staff: log every changed field
   · Staff Detail Logs
   · Admin logs: synced activity container
   · Admin logs: page driven by real activity
   · Admin logs: refresh keeps the count honest
   · WO templates: drop the Category list, page and handlers
   · WO templates: no Category tab
   · WO templates: no Category panel
   · WO templates: no category actions
   · WO templates: no category page-size handler
   · WO templates: no category search handler
   · WO templates: category list out of the synced state (1)
   · WO templates: category list out of the synced state (2)
   · WO templates: drop the generated demo checklists
   · WO templates: template pickers no longer need site-less rows
   · WO templates: pick a default checklist by site
   · WO templates: New PM keeps the option set of a picked task
   · WO templates: category list out of the store bindings
   · WO templates: category list out of the static seed
   · WO templates: a new checklist row starts on an answerable type
   · WO templates: the task list is searchable and paged
   · WO templates: task list pager
   · WO templates: task list search box
   · WO templates: page subtitle without categories
   · Task types: usage is counted from the checklists
   · Task types: the usage column reads the new count
   · Assets list: Import / Export menu state
   · Assets list: Import / Export dropdown replaces the disabled button
   · Assets list: Import / Export menu actions
   · Assets export: route the export actions
   · Assets export: the sheet search boxes
   · Assets export: Export opens the sheet
   · Assets bulk import: Import -> Add Asset In Bulk opens the picker
   · Filter dialog: Assets > List opens it
   · Filter dialog: Assets > List applies it
   · Filter dialog: Assets > List filters on location and section
   · Filter dialog: Assets bulk status follows the pills
   · Filter dialog: Assets Filter button shows the dot
   · Filter dialog: the register keeps its filter box
   · Filter dialog: Preventive > List opens it
   · Filter dialog: Preventive > List applies it
   · Filter dialog: Preventive rows accept multi-picks
   · Filter dialog: Preventive chips show every pick
   · Filter dialog: Corrective > List opens it
   · Filter dialog: Corrective rows accept multi-picks
   · Filter dialog: Corrective chips show every pick
   · Filter dialog: Corrective applies it
   · Assets > List shows the Filtered Values chips
   · Filter fields: Preventive filters the asset number
   · Filter fields: Preventive chip shows the asset number
   · Filter fields: Corrective filters the asset number
   · Assets > List tabs look like the other registers
   · Assets > List table band
   · Assets > List footer follows Preventive
   · Assets > List pagination follows Preventive
   · List dress: dress the view after every render
   · Range fields: the three report pages (×3)
   · Range fields: Assets > <asset> > Maintenance
   · Range fields: Preventive > Forecast > Generate
   · Asset links: dashboard search result
   · Asset links: work order detail dash
   · Asset links: PM warning line
   · Asset links: due-soon row
   · Asset links: assets overview row
   · Assets: decode the asset number in the route (detail, edit, logs, schedule)
   · Assets: the Detail crumb does not encode an encoded number twice
   · Assets: Delete matches the register loosely and saves
   · decodeSeg helper
   · New Asset: quotes/brackets refused, a duplicate marks the field it matches
   · New Asset: Add checks both fields before writing
   · Edit Asset: Update checks both fields, ignoring the asset itself
   · Assets list: the demo trim is deleted outright
   · Assets list: the one-per-site helper goes with it
   · Assets list: a row is put back for every asset missing from the list
   · Assets list: boot heals the list instead of trimming it
   · Preventive: the one-per-site demo trim is deleted
   · Preventive: boot no longer calls it
   · Assets list: the 12,587 invented rows are no longer generated
   · Assets list: the invented total goes with them
   · Assets list: … and out of the module exports
   · Preventive: the 6,556 invented rows are no longer generated
   · WO templates: task types from the sheet
   · WO templates: multiple option sets from the sheet
   · WO templates: checklists from the sheet
   · WO templates: task library from the sheet
   · WO templates: tasks from the sheet
   · WO templates: re-seed once the workspace is loaded
   · store write
   · store save call
   · store load
   · store flush
   · console helpers
   · attachments
   · login action
   · change password action
   · profile password action
   · async dispatcher
   · Schedule Type: a type may be one time only
   · Schedule Type: Add keeps the one-time flag
   · Schedule Type: Update keeps the one-time flag
   · Schedule Type: the frequency column says "One time only"
   · New PM: no Generate Type field
   · New PM: Schedule Type values come from Settings
   · New PM: Schedule Type is the only required pick
   · New PM: the draft has no Generate Type
   · New PM: Create records the schedule type
   · New PM: the Schedule Type hint follows the pick
   · New PM: the hard-coded schedule list is gone
   · New PM: the store bindings drop the hard-coded list
   · Schedule engine: a one-time type is known to the list
   · Schedule engine: a one-time type has no next date to push
   · Schedule engine: the asset schedule card shows a one-time type
   · Schedule engine: one cycle, ever
   · Schedule engine: occurences carry the one-time flag
   · Schedule engine: a one-time schedule happens once
   · Schedule engine: the forecast row carries the one-time flag
   · Schedule engine: a one-time schedule can be missed once
   · Schedule engine: a raised one-time schedule does not roll
   · Schedule engine: the sweep counts retired schedules
   · Schedule engine: a raised one-time schedule retires
   · Schedule engine: the clock reports retired schedules
   · Schedule engine: the clock line names retired schedules
   · Schedule engine: a one-time PM records its own type
   · Schedule engine: Manual Generate retires a one-time schedule
   · Schedule engine: Manual Generate reports what retired
   · Unscheduled: the Assets filters are one function
   · Unscheduled: the list of assets with no schedule
   · Unscheduled: the bulk button deactivates
   · Unscheduled: No Schedule sits beside Bulk Inactive
   · Unscheduled: no All / Active / Inactive pills
   · Unscheduled: no QR code, no Import / Export
   · Unscheduled: the bulk action repaints the page it is on
   · Unscheduled: the Assets list is not the Unscheduled page
   · Unscheduled: the route
   · Unscheduled: no Status chip
   · Assets toolbar: the bulk status button moves into the row
   · Assets toolbar: no bulk bar under the register
   · Assets toolbar: No Schedule, the bulk button, Add Schedules, then Filter
   · Assets toolbar: the buttons follow the selection
   · Unscheduled: Add Schedules opens its page
   · Unscheduled: a one-time type is not a schedule
   · Unscheduled: the Add Schedules route
   · Schedule: one PM generator for the page and the bulk save
   · Schedule: the dispatcher knows the bulk save buttons
   · Schedule: the bulk page keeps its draft across a re-render
   ============================================================ */
/* ============================================================
   M-CUBE CMMS — clickable mockup built from the CMMS manuals
   (MCUBE-F-OE13, MCUBE-P-OE02..05, MCUBE-M-OE14).
   Single file, no dependencies. Data is hard-coded.
   ============================================================ */

/* ---------------- reference data ---------------- */
/* the real day, so every stamp and every "today" comparison follows the clock */
const TODAY = (()=>{ const d = new Date(), p = n=>String(n).padStart(2,'0');
  return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()); })();
const DOW = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MON_LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function todayLong(){ const d = new Date(TODAY + 'T00:00:00');
  return DOW[d.getDay()] + ', ' + d.getDate() + ' ' + MON_LONG[d.getMonth()] + ' ' + d.getFullYear(); }
const SITES = [
  {code:'HQ',      name:'HQ',              client:'M-Cube Engineering Sdn Bhd', addr:'No. 29, Jalan 22/5, Seksyen 22, 40300 Shah Alam'},
  {code:'SUNWAY',  name:'SUNWAY',          client:'Sunway Property Management', addr:'Sunway Tower, Petaling Jaya'},
  {code:'KLCC',    name:'KLCC',            client:'KLCC Property Holdings',     addr:'Kuala Lumpur City Centre'},
  {code:'PHKL',    name:'PHKL',            client:'PHKL',                       addr:'Jalan Pahang, Kuala Lumpur'},
  {code:'JC',      name:'JOHNSON CONTROL', client:'Johnson Controls (M) Sdn Bhd', addr:'Shah Alam, Selangor'},
  {code:'PERNAS',  name:'PERNAS',          client:'Perbadanan Nasional Berhad', addr:'Jalan Tun Razak, Kuala Lumpur'}
];
const siteOf  = c => SITES.find(s=>s.code===c) || {code:c,name:c,client:'—'};
const SITE_CODES = SITES.map(s=>s.code);
const LOCATIONS = {
  HQ:['Generator Room','Server Room','Switch Room','Level 1','Level 2'],
  SUNWAY:['Level 12','Level 5','Plant Room','Roof','Lift Motor Room'],
  KLCC:['Level 21','Pump Room','Lift Motor Room','Roof','Level 3'],
  PHKL:['Level 5','Level 3','Plant Room','Roof'],
  JC:['Plant Room','Chiller Hall','Compressor Room'],
  PERNAS:['Level 3','Meeting Room','Plant Room','Roof']
};
const SECTIONS = ['East Wing','West Wing','North Wing','Office','Common Area','Pump Room','Tower Deck','Switch Room'];

/* ---------------- status model (per work-order type) ---------------- */
const ST = {
  newassign:{l:'NEW / ASSIGN', c:'p-brand'},
  open:     {l:'OPEN',         c:'p-info'},
  attend:   {l:'ATTEND',       c:'p-brand'},
  action:   {l:'ACTION',       c:'p-purple'},
  approve:  {l:'APPROVE',      c:'p-brand'},
  progress: {l:'IN-PROGRESS',  c:'p-warn'},
  hold:     {l:'ON-HOLD',      c:'p-muted'},
  draft:    {l:'DRAFT',        c:'p-muted'},
  published:{l:'PUBLISHED',    c:'p-info'},
  verify:   {l:'VERIFY',       c:'p-info'},
  confirm:  {l:'CONFIRM',      c:'p-purple'},
  ack:      {l:'ACKNOWLEDGED', c:'p-ok'},
  quoted:   {l:'QUOTED',       c:'p-ok'},
  cancel:   {l:'CANCELLED',    c:'p-bad'}
};
const FLOW = {
  PM:      ['newassign','open','progress','verify','confirm','ack'],
  CM:      ['attend','action','progress','verify','confirm','ack'],
  SCM:     ['approve','action','progress','verify','confirm','ack'],
  PROJECT: ['approve','action','progress','verify','confirm','ack'],
  WIR:     ['draft','published','verify','confirm','quoted'],
  WCR:     ['draft','published','verify','confirm','ack']
};
const FLOW_NOTE = {
  hold:'rescheduled / access denied',
  draft:'saved mid-execution',
  cancel:'duplicate or wrong issuance'
};
const TYPE_META = {
  PM:      {l:'PM',       c:'p-info',   full:'Preventive Maintenance'},
  CM:      {l:'CM',       c:'p-bad',    full:'Corrective / Breakdown'},
  SCM:     {l:'SCM',      c:'p-purple', full:'Scheduled Corrective Maintenance'},
  PROJECT: {l:'PROJECT',  c:'p-brand',  full:'Project'},
  WIR:     {l:'WIR',      c:'p-brand',  full:'Work Inspection Report'},
  WCR:     {l:'WCR',      c:'p-purple', full:'Work Completion Report'}
};
const CATEGORIES = ['Air Conditioning','Electrical','Plumbing','Civil','Fire Protection','Vertical Transport','Mechanical'];
const FREQS = ['Weekly','Fortnightly','Monthly','Bi-Monthly','Quarterly','Triannually','Half-Yearly','Yearly'];

/* ---------------- checklist task types (CHECKLIST TASK REFERENCES) ---------------- */
const TASK_TYPES = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TASK_TYPES)
  ? MCUBE_TPL.TASK_TYPES.slice() : [];

const METERS = ['OT 1 Humidity','Temperature','Off-Coil Temperature'];
const OPTION_SETS = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.OPTION_SETS)
  ? MCUBE_TPL.OPTION_SETS.slice() : [];


/* ---------------- checklist templates ---------------- */
const TEMPLATES = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TEMPLATES)
  ? MCUBE_TPL.TEMPLATES.slice() : [];


/* ---------------- assets (MCUBE-F-OE01) ---------------- */
const ASSETS = [
  {no:'SUNWAY-AHU-012', name:'AHU Level 12 East',      site:'SUNWAY', loc:'Level 12', sec:'East Wing',  group:'AHU',  type:'Contractual',     status:'Active', make:'Trane',      model:'CLCP-14', serial:'TR-448192', fn:'Cooling', fc:'SUNWAY-AHU-MONTHLY-JUNE 23', tpl:'SUNWAY-AHU-MIS'},
  {no:'SUNWAY-CHWP-007',name:'Chilled Water Pump 7',    site:'SUNWAY', loc:'Plant Room', sec:'Pump Room', group:'CHWP', type:'Contractual',     status:'Active', make:'Grundfos',   model:'NB80-200', serial:'GF-778120', fn:'CHW supply', fc:'SUNWAY-CWP-MONTHLY-JUNE 23', tpl:'SUNWAY-AHU-MIS'},
  {no:'SUNWAY-CT-002',  name:'Cooling Tower 2',         site:'SUNWAY', loc:'Roof',      sec:'Tower Deck', group:'CT',   type:'Contractual',     status:'Active', make:'Marley',     model:'NC-8412',  serial:'ML-118842', fn:'Heat rejection', fc:'SUNWAY-CT-QUARTERLY-JUNE 23', tpl:'SUNWAY-CT-MIS'},
  {no:'KLCC-AHU-021',   name:'AHU Level 21',            site:'KLCC',   loc:'Level 21',  sec:'Office',     group:'AHU',  type:'Contractual',     status:'Active', make:'Trane',      model:'CLCP-16',  serial:'TR-551903', fn:'Cooling', fc:'KLCC-AHU-MONTHLY-JUNE 23', tpl:'KLCC-AHU-MIS'},
  {no:'KLCC-FP-004',    name:'Fire Pump 4 (Jockey)',    site:'KLCC',   loc:'Pump Room', sec:'Pump Room',  group:'FIRE', type:'Contractual',     status:'Active', make:'Grundfos',   model:'NB65-200', serial:'GF-220417', fn:'Fire protection', fc:'KLCC-FIRE-MONTHLY-JUNE 23', tpl:'KLCC-AHU-MIS'},
  {no:'KLCC-LIFT-002',  name:'Lift Car B',              site:'KLCC',   loc:'Lift Motor Room', sec:'Roof', group:'LIFT', type:'Non-Contractual', status:'Active', make:'Otis',       model:'Gen2',     serial:'OT-990213', fn:'Vertical transport', fc:'KLCC-LIFT-MONTHLY-JUNE 23', tpl:''},
  {no:'PERNAS-FCU-033', name:'FCU (CHW) Meeting Room',  site:'PERNAS', loc:'Meeting Room', sec:'Level 3', group:'FCU',  type:'Contractual',     status:'Active', make:'Daikin',     model:'FWW-08',   serial:'DK-330188', fn:'Cooling', fc:'PERNAS-FCU-MONTHLY-JUNE 23', tpl:'PERNAS-FCU-CA'},
  {no:'PHKL-AHU-005',   name:'AHU Level 5',             site:'PHKL',   loc:'Level 5',   sec:'East Wing',  group:'AHU',  type:'Contractual',     status:'Active', make:'Trane',      model:'CLCP-10',  serial:'TR-118340', fn:'Cooling', fc:'PHKL-AHU-MONTHLY-JUNE 23', tpl:'KLCC-AHU-MIS'},
  {no:'JC-CHILLER-001', name:'Chiller Plant 1',         site:'JC',     loc:'Chiller Hall', sec:'Plant Room', group:'CHILLER', type:'Non-Contractual', status:'Active', make:'Carrier', model:'30XA-252', serial:'CR-771244', fn:'Cooling', fc:'JC-CHILLER-QUARTERLY-JUNE 23', tpl:'SUNWAY-CT-MIS'},
  {no:'HQ-GEN-001',     name:'Genset 500 kVA',          site:'HQ',     loc:'Generator Room', sec:'Common Area', group:'GEN', type:'Contractual', status:'Active', make:'Caterpillar', model:'C15', serial:'CT-550192', fn:'Standby power', fc:'HQ-GEN-MONTHLY-JUNE 23', tpl:'HQ-GEN-MIS'},
  {no:'HQ-DB-001',      name:'Main Switch Board',       site:'HQ',     loc:'Switch Room', sec:'Common Area', group:'ELEC', type:'Contractual',  status:'Active', make:'Schneider',  model:'Prisma P', serial:'SC-114477', fn:'Power distribution', fc:'HQ-ELEC-YEARLY-JUNE 23', tpl:''},
  {no:'SUNWAY-DB-002',  name:'Distribution Board L2',   site:'SUNWAY', loc:'Level 5',   sec:'Common Area', group:'ELEC', type:'Contractual',    status:'In-Active', make:'Schneider', model:'Prisma P', serial:'SC-224418', fn:'Power distribution', fc:'SUNWAY-ELEC-YEARLY-JUNE 23', tpl:''},
  {no:'KLCC-CWP-003',   name:'Condenser Water Pump 3',  site:'KLCC',   loc:'Plant Room', sec:'Pump Room', group:'CWP',  type:'Contractual',     status:'Active', make:'KSB',        model:'Etanorm 065', serial:'KS-664401', fn:'CW supply', fc:'KLCC-CWP-MONTHLY-JUNE 23', tpl:'KLCC-AHU-MIS'},
  {no:'PERNAS-AHU-011', name:'AHU Level 3 West',        site:'PERNAS', loc:'Level 3',   sec:'West Wing',  group:'AHU',  type:'Contractual',     status:'Active', make:'Trane',      model:'CLCP-12',  serial:'TR-882210', fn:'Cooling', fc:'PERNAS-AHU-MONTHLY-JUNE 23', tpl:'SUNWAY-AHU-MIS'},
  /* the asset the client's Detail screenshot uses — kept so that number opens the same record */
  {no:'ACSU-B-5-3A-01',  name:'ACSU Block B Level 5',   site:'SUNWAY', loc:'SUNMED RESIDENCE', sec:'BLOCK B, LEVEL 5', group:'WALL MOUNTED (DX)', type:'Contractual', status:'Active', make:'Daikin', model:'RAC-SX13CD', serial:'R110A', fn:'Cooling', fc:'SUNWAY-ACSU-MONTHLY-JUNE 23', tpl:'', acq:'2022-06-29'}
];
const assetOf = no => ASSETS.find(a=>a.no===no) || {no, name:no, site:'—', loc:'—', sec:'—', group:'—', type:'—', status:'—'};

/* PM schedules maintained per asset (Preventive → Forecast/Schedule) */
const SCHEDULES = [
  {asset:'SUNWAY-AHU-012',  task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-10', next:'2026-12-10', tpl:'SUNWAY-AHU-MIS', assign:'Ahmad Faizal'},
  {asset:'SUNWAY-CHWP-007', task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-09', next:'2026-12-09', tpl:'SUNWAY-AHU-MIS', assign:'Ahmad Faizal'},
  {asset:'SUNWAY-CT-002',   task:'Quarterly PPM',     freq:'Quarterly',   last:'2026-09-14', next:'2026-12-14', tpl:'SUNWAY-CT-MIS',  assign:'Rajesh Menon'},
  {asset:'KLCC-AHU-021',    task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-12', next:'2026-12-12', tpl:'KLCC-AHU-MIS',   assign:'Suresh Kumar'},
  {asset:'KLCC-FP-004',     task:'Weekly PPM',        freq:'Weekly',      last:'2026-12-01', next:'2026-12-08', tpl:'KLCC-AHU-MIS',   assign:'Nurul Ain'},
  {asset:'PERNAS-FCU-033',  task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-15', next:'2026-12-15', tpl:'PERNAS-FCUE-CA', assign:'Nurul Ain'},
  {asset:'PHKL-AHU-005',    task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-22', next:'2026-11-30', tpl:'KLCC-AHU-MIS',   assign:''},
  {asset:'JC-CHILLER-001',  task:'Quarterly PPM',     freq:'Quarterly',   last:'2026-09-20', next:'2026-12-20', tpl:'SUNWAY-CT-MIS',  assign:'Suresh Kumar'},
  {asset:'HQ-GEN-001',      task:'Monthly load test', freq:'Monthly',     last:'2026-11-18', next:'2026-12-18', tpl:'HQ-GEN-MIS',     assign:'Rajesh Menon'},
  {asset:'KLCC-CWP-003',    task:'Monthly PPM',       freq:'Monthly',     last:'2026-11-05', next:'2026-12-05', tpl:'KLCC-AHU-MIS',   assign:''}
];

/* ---------------- work orders (MCUBE-F-OE13) ---------------- */
const WOS = [
  /* PM — Planned Preventive Maintenance */
  {no:'PM-2026-0151', type:'PM', status:'newassign', site:'SUNWAY', asset:'SUNWAY-AHU-012', title:'AHU Level 12 East — Monthly PPM', cat:'Air Conditioning', assign:'', plan:'2026-12-10'},
  {no:'PM-2026-0150', type:'PM', status:'open',      site:'SUNWAY', asset:'SUNWAY-CHWP-007', title:'Chilled Water Pump 7 — Monthly PPM', cat:'Mechanical', assign:'Ahmad Faizal', plan:'2026-12-09'},
  {no:'PM-2026-0149', type:'PM', status:'progress',  site:'KLCC',   asset:'KLCC-AHU-021', title:'AHU Level 21 — Monthly PPM', cat:'Air Conditioning', assign:'Suresh Kumar', plan:'2026-12-08', timer:'1 h 12 m', signed:false},
  {no:'PM-2026-0148', type:'PM', status:'verify',    site:'SUNWAY', asset:'SUNWAY-CT-002', title:'Cooling Tower 2 — Quarterly PPM', cat:'Air Conditioning', assign:'Rajesh Menon', plan:'2026-12-07', timer:'3 h 40 m', signed:true, media:{before:2, after:2}, attach:true, video:true},
  {no:'PM-2026-0147', type:'PM', status:'confirm',   site:'PERNAS', asset:'PERNAS-FCU-033', title:'FCU Meeting Room — Monthly PPM', cat:'Air Conditioning', assign:'Nurul Ain', plan:'2026-12-05', timer:'1 h 05 m', signed:true, attach:true},
  {no:'PM-2026-0146', type:'PM', status:'ack',       site:'HQ',     asset:'HQ-GEN-001', title:'Genset 500 kVA — Monthly load test', cat:'Mechanical', assign:'Rajesh Menon', plan:'2026-12-02', timer:'2 h 20 m', signed:true, attach:true},
  {no:'PM-2026-0145', type:'PM', status:'hold',      site:'PHKL',   asset:'PHKL-AHU-005', title:'AHU Level 5 — Monthly PPM', cat:'Air Conditioning', assign:'Ahmad Faizal', plan:'2026-11-30', remarks:'Reschedule to 12 Dec 2026, 10:00 — room in use. Reschedule ticket uploaded to Picture 1.'},
  {no:'PM-2026-0144', type:'PM', status:'draft',     site:'SUNWAY', asset:'SUNWAY-CHWP-007', title:'Chilled Water Pump 7 — Quarterly PPM', cat:'Mechanical', assign:'Ahmad Faizal', plan:'2026-12-08', timer:'0 h 48 m'},
  {no:'PM-2026-0143', type:'PM', status:'open',      site:'JC',     asset:'JC-CHILLER-001', title:'Chiller Plant 1 — Monthly PPM', cat:'Air Conditioning', assign:'', plan:'2026-12-11'},
  {no:'PM-2026-0142', type:'PM', status:'verify',    site:'KLCC',   asset:'KLCC-FP-004', title:'Fire Pump 4 — Weekly PPM', cat:'Fire Protection', assign:'Nurul Ain', plan:'2026-12-08', timer:'0 h 55 m', signed:true, attach:true},
  /* CM — Corrective / breakdown */
  {no:'CM-2026-0193', reportedBy:'Facility Desk — Sunway', type:'CM', status:'attend',   site:'SUNWAY', asset:'SUNWAY-CHWP-007', title:'Chilled water pump 7 — no flow to AHU 12', cat:'Mechanical', breakdown:'2026-12-08', assign:'', createdAt:'2026-12-08T07:50:00', desc:'Operator reports pump tripped at 07:50, no flow at AHU-12.'},
  {no:'CM-2026-0192', reportedBy:'Nurul Ain', type:'CM', status:'open',   createdAt:'2026-12-07T09:10:00', site:'KLCC',   asset:'KLCC-FP-004', title:'Fire pump 4 fails auto-start test', cat:'Fire Protection', breakdown:'2026-12-07', assign:'Nurul Ain', findings:'Jockey pump starts on pressure drop, main pump does not energise. Controller shows phase failure.'},
  {no:'CM-2026-0191', reportedBy:'Suresh Kumar', type:'CM', status:'progress', createdAt:'2026-12-06T10:05:00', site:'KLCC',   asset:'KLCC-AHU-021', title:'AHU 21 water leakage at drain pan', cat:'Air Conditioning', breakdown:'2026-12-06', assign:'Tan Wei Ming', findings:'Drain pan overflow, drain line partially choked.', timer:'2 h 05 m'},
  {no:'CM-2026-0190', reportedBy:'Client — Level 3 tenant', type:'CM', status:'hold',     createdAt:'2026-12-04T14:20:00', site:'PERNAS', asset:'PERNAS-FCU-033', title:'FCU abnormal noise — access denied', cat:'Air Conditioning', breakdown:'2026-12-04', assign:'Nurul Ain', findings:'Room occupied by client, access denied at 14:20.', remarks:'Reschedule to 09 Dec 2026, 09:00 — tenant to confirm.'},
  {no:'CM-2026-0189', reportedBy:'Suresh Kumar', type:'CM', status:'verify',   createdAt:'2026-12-05T08:30:00', doneAt:'2026-12-05T09:10:00', site:'JC',     asset:'JC-CHILLER-001', title:'Chiller 1 high condenser pressure trip', cat:'Air Conditioning', breakdown:'2026-12-05', assign:'Suresh Kumar', findings:'Condenser tubes fouled, approach 4.8 °C.', action:'Cleaned condenser tubes, topped up refrigerant, reset.', timer:'5 h 30 m', signed:true, media:{reported:2, before:3, after:2}, attach:true, video:true},
  {no:'CM-2026-0188', reportedBy:'Lift helpdesk — KLCC', type:'CM', status:'confirm',  createdAt:'2026-12-03T11:00:00', doneAt:'2026-12-03T14:30:00', site:'KLCC',   asset:'KLCC-LIFT-002', title:'Lift car B door sensor intermittent', cat:'Vertical Transport', breakdown:'2026-12-03', assign:'Tan Wei Ming', findings:'Door edge sensor loose, intermittent open circuit.', action:'Re-terminated sensor wiring, tested 30 cycles.', timer:'3 h 10 m', signed:true, attach:true},
  {no:'CM-2026-0187', reportedBy:'HQ control room', type:'CM', status:'ack',      createdAt:'2026-11-28T09:15:00', doneAt:'2026-11-28T09:40:00', site:'HQ',     asset:'HQ-DB-001', title:'Main switch board nuisance trip', cat:'Electrical', breakdown:'2026-11-28', assign:'Rajesh Menon', findings:'Earth leakage relay tripped on circuit 7.', action:'Isolated faulty circuit, replaced RCCB.', timer:'4 h 00 m', signed:true, attach:true},
  {no:'CM-2026-0186', reportedBy:'Ahmad Faizal', type:'CM', status:'attend',   createdAt:'2026-12-08T08:10:00', site:'PHKL',   asset:'PHKL-AHU-005', title:'AHU 5 abnormal vibration', cat:'Air Conditioning', breakdown:'2026-12-08', assign:'', desc:'Client logged complaint at 08:10 — vibration on fan section.'},
  {no:'CM-2026-0185', reportedBy:'Suresh Kumar', type:'CM', status:'ack',      createdAt:'2026-11-20T13:00:00', doneAt:'2026-11-20T19:15:00', site:'SUNWAY', asset:'SUNWAY-CT-002', title:'Cooling tower 2 fan belt broken', cat:'Air Conditioning', breakdown:'2026-11-20', assign:'Rajesh Menon', findings:'Belt snapped, pulley worn.', action:'Replaced belt and pulley, tensioned.', timer:'6 h 15 m', signed:true, attach:true},
  /* SCM — scheduled corrective */
  {no:'SCM-2026-0038', type:'SCM', status:'approve',  site:'KLCC',   asset:'KLCC-AHU-021', title:'AHU 21 coil replacement', cat:'Air Conditioning', assign:'', wir:'WIR-2026-0023', finding:'F-2026-0114', quote:'QT-2026-0188', po:'PO-KLCC-77120', so:'SO-2026-0421', scope:'Replace AHU 21 cooling coil including refrigerant recovery, pressure test and recommissioning.', duration:'5', targetStart:'2026-12-15', targetEnd:'2026-12-19'},
  {no:'SCM-2026-0037', type:'SCM', status:'action',   site:'SUNWAY', asset:'SUNWAY-CT-002', title:'Cooling tower fill media replacement', cat:'Air Conditioning', assign:'Rajesh Menon', wir:'WIR-2026-0022', finding:'F-2026-0109', quote:'QT-2026-0181', po:'PO-SW-44102', scope:'Replace fill media and drift eliminators on tower 2.', duration:'3', targetStart:'2026-12-10', targetEnd:'2026-12-12'},
  {no:'SCM-2026-0036', type:'SCM', status:'progress', site:'PERNAS', asset:'PERNAS-FCU-033', title:'FCU motor replacement (3 units)', cat:'Air Conditioning', assign:'Nurul Ain', wir:'WIR-2026-0021', finding:'F-2026-0102', quote:'QT-2026-0175', po:'PO-PN-33119', scope:'Replace 3 FCU fan motors with bearings.', duration:'2', timer:'4 h 20 m'},
  {no:'SCM-2026-0035', type:'SCM', status:'verify',   site:'JC',     asset:'JC-CHILLER-001', title:'Condenser tube cleaning & eddy current test', cat:'Air Conditioning', assign:'Suresh Kumar', wir:'WIR-2026-0020', finding:'F-2026-0098', quote:'QT-2026-0169', po:'PO-JC-81004', scope:'Mechanical cleaning of condenser tubes plus eddy current test with report.', duration:'4', timer:'9 h 15 m', signed:true, attach:true},
  {no:'SCM-2026-0034', type:'SCM', status:'confirm',  site:'KLCC',   asset:'KLCC-FP-004', title:'Fire pump controller replacement', cat:'Fire Protection', assign:'Nurul Ain', wir:'WIR-2026-0023', finding:'F-2026-0095', quote:'QT-2026-0163', po:'PO-KLCC-77088', scope:'Replace fire pump controller, test auto-start and alarm.', duration:'2', timer:'6 h 00 m', signed:true, attach:true},
  {no:'SCM-2026-0033', type:'SCM', status:'ack',      site:'SUNWAY', asset:'SUNWAY-CHWP-007', title:'Pump mechanical seal replacement', cat:'Mechanical', assign:'Ahmad Faizal', wir:'WIR-2026-0022', finding:'F-2026-0091', quote:'QT-2026-0158', po:'PO-SW-44071', scope:'Replace mechanical seal 32 mm, alignment check and run test.', duration:'1', timer:'4 h 45 m', signed:true, attach:true},
  /* PROJECT */
  {no:'PRJ-2026-0007', type:'PROJECT', status:'approve',  site:'HQ',   asset:'HQ-DB-001', title:'Switch room earth leakage monitoring upgrade', cat:'Electrical', assign:'', desc:'Install 6-channel earth leakage monitoring with Modbus output.', duration:'21'},
  {no:'PRJ-2026-0006', type:'PROJECT', status:'progress', site:'KLCC', asset:'KLCC-AHU-021', title:'AHU 21 VSD retrofit — phase 1', cat:'Air Conditioning', assign:'Suresh Kumar', desc:'Retrofit VSD on AHU 21 supply fan, phase 1 of 2.', duration:'14', timer:'18 h 30 m'}
];

/* ---------------- WIR / WCR (report documents) ---------------- */
const WIRS = [
  {no:'WIR-2026-0024', status:'draft',     site:'KLCC',   client:'KLCC Property Holdings', asset:'KLCC-AHU-021', title:'AHU 21 coil condition inspection', date:'2026-12-07', by:'Suresh Kumar', procedure:'Visual and instrument inspection of coil, drain pan and casing.', lines:2},
  {no:'WIR-2026-0023', status:'published', site:'KLCC',   client:'KLCC Property Holdings', asset:'KLCC-FP-004', title:'Fire pump controller inspection', date:'2026-12-06', by:'Nurul Ain', procedure:'Inspect controller, simulate auto-start and alarm.', lines:3},
  {no:'WIR-2026-0022', status:'verify',    site:'SUNWAY', client:'Sunway Property Management', asset:'SUNWAY-CT-002', title:'Cooling tower structural & fill condition', date:'2026-12-05', by:'Rajesh Menon', procedure:'Inspect basin, structure, fill media and drift eliminators.', lines:4, signed:true},
  {no:'WIR-2026-0021', status:'confirm',   site:'PERNAS', client:'Perbadanan Nasional Berhad', asset:'PERNAS-FCU-033', title:'FCU motor condition appraisal', date:'2026-12-02', by:'Nurul Ain', procedure:'Condition appraisal of 3 FCU fan motors.', lines:3, signed:true},
  {no:'WIR-2026-0020', status:'quoted',    site:'JC',     client:'Johnson Controls (M) Sdn Bhd', asset:'JC-CHILLER-001', title:'Condenser tube eddy current inspection', date:'2026-11-28', by:'Suresh Kumar', procedure:'Eddy current test on condenser tubes with report.', lines:4, signed:true, quote:'QT-2026-0169'}
];
const WCRS = [
  {no:'WCR-2026-0016', status:'draft',   site:'SUNWAY', client:'Sunway Property Management', asset:'SUNWAY-CHWP-007', title:'Pump mechanical seal replacement', date:'2026-12-08', by:'Ahmad Faizal', wir:'WIR-2026-0022', scope:'Replace seal, alignment and run test.', lines:2},
  {no:'WCR-2026-0015', status:'verify',  site:'KLCC',   client:'KLCC Property Holdings', asset:'KLCC-FP-004', title:'Fire pump controller replacement', date:'2026-12-06', by:'Nurul Ain', wir:'WIR-2026-0023', scope:'Replace controller, test auto-start and alarm.', lines:3, signed:true},
  {no:'WCR-2026-0014', status:'confirm', site:'KLCC',   client:'KLCC Property Holdings', asset:'KLCC-AHU-021', title:'AHU 21 drain pan rectification', date:'2026-12-04', by:'Suresh Kumar', wir:'WIR-2026-0024', scope:'Clear drain line, flush pan, test.', lines:2, signed:true},
  {no:'WCR-2026-0013', status:'ack',     site:'HQ',     client:'M-Cube Engineering Sdn Bhd', asset:'HQ-GEN-001', title:'Genset battery replacement', date:'2026-11-30', by:'Rajesh Menon', wir:'—', scope:'Replace 2 × 12 V batteries and test auto-start.', lines:2, signed:true},
  {no:'WCR-2026-0012', status:'ack',     site:'SUNWAY', client:'Sunway Property Management', asset:'SUNWAY-CT-002', title:'Cooling tower fan belt replacement', date:'2026-11-22', by:'Rajesh Menon', wir:'—', scope:'Replace belt and pulley, tension and align.', lines:3, signed:true}
];

/* ---------------- staff & access ---------------- */
const STAFF = [
  {name:'Tan Wei Ming',  nick:'Wei Ming', username:'weiming.tan',  nric:'880214-14-5521', userId:'HQ-004',     site:'HQ',     dept:'Operation',          position:'Executive',         email:'tan.weiming@m-cube.com.my',  contact:'012-336 8841', emergency:'012-336 8842', gender:'Male',   emp:'Permanent', status:'Active', tier:'Executive',         access:['HQ','SUNWAY','KLCC','PHKL','JC','PERNAS'], dateJoin:'2020-10-14', dateConfirm:'2020-12-14', contractEnd:'', division:'Operation (MST)', category:'Executive'},
  {name:'Farah Idris',   nick:'Farah',    username:'farah.idris',  nric:'910506-10-6630', userId:'HQ-011',     site:'HQ',     dept:'Quality & Systems',  position:'Executive',         email:'farah.idris@m-cube.com.my',  contact:'012-880 2241', emergency:'012-880 2242',   gender:'Female', emp:'Permanent', status:'Active', tier:'Executive',         access:['HQ','SUNWAY','KLCC','PHKL','JC','PERNAS'], dateJoin:'2021-03-01', dateConfirm:'2021-05-01', contractEnd:'', division:'Quality & Systems', category:'Executive'},
  {name:'Suresh Kumar',  nick:'Suresh',   username:'suresh.k',     nric:'870911-08-4412', userId:'SUNWAY-012', site:'SUNWAY', dept:'Operation',          position:'Senior Technician', email:'suresh.k@m-cube.com.my',     contact:'016-887 1320', emergency:'016-887 1321',  gender:'Male',   emp:'Permanent', status:'Active', tier:'Technician',        access:['SUNWAY'], dateJoin:'2019-07-22', dateConfirm:'2019-09-22', contractEnd:'', division:'Operation (SMC)', category:'Technical'},
  {name:'Ahmad Faizal',  nick:'Faizal',   username:'ahmad.faizal', nric:'950322-14-7710', userId:'SUNWAY-021', site:'SUNWAY', dept:'Operation',          position:'Technician',        email:'ahmad.faizal@m-cube.com.my', contact:'017-224 5510', emergency:'017-224 5511',  gender:'Male',   emp:'Permanent', status:'Active', tier:'Technician',        access:['SUNWAY','PHKL'], dateJoin:'2022-01-10', dateConfirm:'2022-03-10', contractEnd:'', division:'Operation (SMC)', category:'Technical'},
  {name:'Rajesh Menon',  nick:'Rajesh',   username:'rajesh.m',     nric:'900118-10-3325', userId:'SUNWAY-033', site:'SUNWAY', dept:'Operation',          position:'Technician',        email:'rajesh.m@m-cube.com.my',     contact:'019-772 4418', emergency:'019-772 4419',  gender:'Male',   emp:'Contract',  status:'Active', tier:'Technician',        access:['SUNWAY','PERNAS'], dateJoin:'2024-04-01', dateConfirm:'', contractEnd:'2027-03-31', division:'Operation (SMC)', category:'Technical'},
  {name:'Nurul Ain',     nick:'Nurul',    username:'nurul.ain',    nric:'980704-14-1148', userId:'PERNAS-008', site:'PERNAS', dept:'Operation',          position:'Technician',        email:'nurul.ain@m-cube.com.my',    contact:'013-441 9902', emergency:'013-441 9903',   gender:'Female', emp:'Contract',  status:'Active', tier:'Technician',        access:['PERNAS','KLCC'], dateJoin:'2023-11-01', dateConfirm:'', contractEnd:'2026-09-29', division:'Operation (PNS)', category:'Technical'},
  {name:'Lim Chee Kong', nick:'CK',       username:'lim.ck',       nric:'020215-10-8843', userId:'KLCC-014',   site:'KLCC',   dept:'Operation',          position:'Intern Technician', email:'lim.ck@gmail.com',           contact:'016-330 5512', emergency:'016-330 5513',         gender:'Male',   emp:'Intern',    status:'Active', tier:'Intern Technician', access:['KLCC'], dateJoin:'2025-08-04', dateConfirm:'', contractEnd:'2026-11-30', division:'Operation (KLCC)', category:'Intern'},
  {name:'Akmal Faiz bin Abdul Rahim', nick:'Akmal', username:'AkmalFaiz', nric:'940903146239', userId:'MCE087626', site:'HQ', dept:'Quality & System Development', position:'Engineer', email:'akmalFaiz.ar@gmail.com', contact:'01161777845', emergency:'', gender:'Male', emp:'Contract', status:'Active', tier:'Engineer', access:['HQ','JC','KLCC','PHKL','SUNWAY'], dateJoin:'2026-10-12', dateConfirm:'', contractEnd:'', division:'Quality & System Development', category:'Engineer'},
  {name:'En. Razif Hamzah', nick:'Razif', username:'razif.hamzah', nric:'—',             userId:'KLCC-001',   site:'KLCC',   dept:'Building Management', position:'Building Manager', email:'razif.hamzah@klcc.com.my',   contact:'03-2382 1234', emergency:'—',                    gender:'Male',   emp:'Client',    status:'Active', tier:'Client',            access:['KLCC'], dateJoin:'2024-01-15', dateConfirm:'', contractEnd:'', division:'Client', category:'Client'}
];

/* ---------- sign-in state ------------------------------------------------------
   The plugin signed in entirely in the browser: a temporary password (Temp@2026)
   was hard-coded here and each user's password hash sat in the same localStorage
   blob as the maintenance data. A public site cannot do that, so the standalone
   build authenticates against the Worker (/api/auth/login): PBKDF2 on the server,
   an HttpOnly signed session cookie, and nothing about a password in the browser.

   CLOUD.mode === 'off' still falls back to the plugin's own sign-in path, but this
   build ships with the Worker backend only. */
const AUTH_TEMP_PW = 'Temp@2026';
const AUTH = { user:'', temp:false, pwd:{}, at:'', ghost:null };

function authStaff(){
  if(!AUTH.user) return null;
  const found = STAFF.find(s=>s.username === AUTH.user);
  if(found) return found;
  /* an account may exist without a row in the demo staff register: the Worker
     sends the display fields with the session, so fall back to those */
  return AUTH.ghost || null;
}
function authHash(pw){
  /* demo mode only — never used when a server session is in play */
  try{ return btoa(unescape(encodeURIComponent('mcube|' + pw))); }
  catch(err){ return 'p' + String(pw).length + '_' + String(pw).slice(-3); }
}
function authPwOk(username, pw){
  const saved = AUTH.pwd[username];
  if(saved) return saved === authHash(pw);
  return pw === AUTH_TEMP_PW;                 /* the temporary password the admin sent */
}
function authHasOwnPw(username){ return !!AUTH.pwd[username]; }

async function authSignIn(user, pw){
  const name = String(user || '').trim().toLowerCase();
  if(!name) return {err:'Enter your username.'};
  if(!String(pw || '')) return {err:'Enter your password.'};

  if(CLOUD_ON && cloudAuthMode === 'access'){
    return {err:'This workspace signs in through Cloudflare Access — reload the page and sign in there.'};
  }
  if(CLOUD_ON){
    let res, data;
    try{
      res = await cloudFetch('/auth/login', { method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ username:name, password:String(pw) }) });
      data = await res.json().catch(()=>({}));
    }catch(err){
      return {err:'Cannot reach the CMMS server. Check your connection and try again.'};
    }
    if(!res.ok){
      if(res.status === 429) return {err:(data && data.error) || 'Too many attempts — wait a minute and try again.'};
      return {err:(data && data.error) || 'Sign-in failed.'};
    }
    cloudApplyUser(data.user);
    storeSoon();
    /* reload: boot() then loads the shared workspace before the app paints */
    return {ok:true, temp:!!(data.user && data.user.mustChange), reload:true};
  }

  /* ---- demo mode (no server) ---- */
  const s = STAFF.find(x=>String(x.username).toLowerCase() === name);
  if(!s) return {err:'That username is not on the staff register.'};
  if(String(s.status) !== 'Active') return {err:'This account is not active — ask an admin to switch it back on.'};
  if(!authPwOk(s.username, pw)) return {err:'Wrong password. Check the temporary password your admin sent you.'};
  AUTH.user = s.username;
  AUTH.temp = !authHasOwnPw(s.username);      /* still on the temporary password */
  AUTH.at = new Date().toISOString();
  storeSoon();
  return {ok:true, temp:AUTH.temp};
}

async function authChangePw(oldPw, newPw, confirmPw){
  if(!String(newPw || '')) return {err:'Choose a new password.'};
  if(newPw !== confirmPw) return {err:'The two new passwords do not match.'};
  if(newPw.length < cloudMinPw) return {err:'Use at least ' + cloudMinPw + ' characters.'};
  if(!/[A-Z]/.test(newPw) || !/[a-z]/.test(newPw) || !/[0-9]/.test(newPw))
    return {err:'Mix upper case, lower case and at least one number.'};

  if(CLOUD_ON){
    let res, data;
    try{
      res = await cloudFetch('/auth/password', { method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ oldPassword:String(oldPw || ''), newPassword:String(newPw) }) });
      data = await res.json().catch(()=>({}));
    }catch(err){ return {err:'Cannot reach the CMMS server. Try again.'}; }
    if(!res.ok) return {err:(data && data.error) || 'The password could not be changed.'};
    cloudApplyUser(data.user || Object.assign({}, cloudUser || {}, { mustChange:false }));
    return {ok:true, reload:true};
  }

  const s = authStaff();
  if(!s) return {err:'Your session ended — sign in again.'};
  if(!authPwOk(s.username, oldPw)) return {err:'That is not your current password.'};
  if(newPw === oldPw) return {err:'Pick a password that is different from the temporary one.'};
  AUTH.pwd[s.username] = authHash(newPw);
  AUTH.temp = false;
  AUTH.at = new Date().toISOString();
  storeSoon();
  return {ok:true};
}

function authSignOut(){
  if(CLOUD_ON){
    /* the session is an HttpOnly cookie, so only the server can clear it; then
       drop the cached workspace so the next person on this browser sees nothing */
    cloudSigningOut = true;
    cloudQueued = null;
    try{ localStorage.removeItem(STORE_KEY); localStorage.removeItem(STORE_TAIL); }catch(err){}
    cloudFetch('/auth/logout', { method:'POST' }).catch(()=>null).then(async (res)=>{
      /* Cloudflare Access owns the session in that mode: follow its logout address */
      let logoutUrl = '';
      try{ const d = await res.json(); logoutUrl = (d && d.logoutUrl) || ''; }catch(err){}
      if(logoutUrl){ location.href = logoutUrl; return; }
      setTimeout(()=>location.reload(), 60);
    });
    return;
  }
  AUTH.user = ''; AUTH.temp = false; AUTH.at = '';
  try{ closeUserMenu(); }catch(err){}
  try{ storeSoon(); }catch(err){}
  try{ location.hash = '#/login'; }catch(err){}
  render();
}

/* the automated UI suites sign themselves in: ?mcube_login=off switches this off,
   ?mcube_login=auto forces it. A real browser never takes this path — and with a
   server session it is switched off entirely, because the cookie decides. */
function authAutoStart(){
  if(CLOUD_ON) return;
  if(AUTH.user) return;
  let q = '';
  try{ q = new URLSearchParams(location.search || '').get('mcube_login') || ''; }catch(err){}
  if(q === 'off') return;
  if(q !== 'auto' && navigator.webdriver !== true) return;
  const s = STAFF.find(x=>x.username === 'weiming.tan') || STAFF[0];
  if(!s) return;
  AUTH.user = s.username; AUTH.temp = false; AUTH.at = new Date().toISOString();
}
function authErrShow(msg){
  const e = document.getElementById('authErr');
  if(!e) return;
  e.textContent = msg || '';
  e.classList.toggle('on', !!msg);
  const card = document.getElementById('authCard');
  if(card && msg){ card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
}
function closeUserMenu(){
  const m = document.getElementById('userMenu');
  if(m) m.classList.remove('show');
  const b = document.getElementById('userBtn');
  if(b) b.setAttribute('aria-expanded', 'false');
}
function authInitials(name){
  return String(name || '?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
}
function syncHeaderUser(){
  const s = authStaff();
  if(!s) return;
  const set = (id, txt)=>{ const e = document.getElementById(id); if(e) e.textContent = txt; };
  set('uAvatar', authInitials(s.name));
  set('uName', s.name);
  set('uRole', [s.position, s.dept].filter(x => x && String(x).trim()).join(' · ') || (AUTH.user || ''));
  set('uMenuName', s.name);
  set('uMenuMail', s.email);
}

/* ---------- administration reference data ---------- */
const SITE_LABEL = {HQ:'M-Cube Headquarters (HQ)', SUNWAY:'Sunway Medical Centre (SMC)', KLCC:'Suria KLCC', PHKL:'PHKL', JC:'Johnson Controls (JC)', PERNAS:'Perbadanan Nasional (PERNAS)'};
const siteLabel = c => SITE_LABEL[c] || (siteOf(c).name||c);
const internalStaff = () => STAFF.filter(s=>s.tier!=='Client');
const DEPARTMENTS = ['Operation','Operation (MST)','Operation (KLCC)','Operation (SMC)','Operation (PHKL)','Operation (PNS)','Quality & Systems','Sales & Marketing','Client','Other'];
const POSITIONS = ['None','Technician','Senior Technician','Intern Technician','Engineer','Senior Engineer','Executive','Assistant Operation Manager','Operation Manager','Head of Site','Sales Engineer','Client'];
const EMP_TYPES = ['Contract','Intern','Permanent','Part-Time'];
const NA_TABS = [['action','Action now',62],['soon','Soon',8],['tidy','Tidy up',2]];
const ATTENTION = {
  action:[
    ['MUHAMMAD FIRDAUS BIN MOHAMAD SOFI','Technician','2023-05-30','Contract ended on 30 May 2023 but staff is still Active'],
    ['AHMAD HAFIDZI BIN ABDUL SOMAD','Engineer','2023-09-07','Contract ended on 07 Sep 2023 but staff is still Active'],
    ['MUHAMMAD FARIS BIN AHMAD ZAINUDDIN','Engineer','2023-09-29','Contract ended on 29 Sep 2023 but staff is still Active'],
    ['MUHAMMAD AZRISH BIN MOHD HISAM','Intern (Technical)','2023-10-13','Contract ended on 13 Oct 2023 but staff is still Active'],
    ['MUHAMMAD DANISH HAIKAL BIN AZIZUL','Intern (Technical)','2023-10-13','Contract ended on 13 Oct 2023 but staff is still Active'],
    ['MUHAMMAD ZARIF MIRZA BIN HASHIM','Intern (Technical)','2023-10-13','Contract ended on 13 Oct 2023 but staff is still Active'],
    ['Nurul Ain','Technician','2026-09-29','Contract ended on 29 Sep 2026 but staff is still Active'],
    ['Lim Chee Kong','Intern Technician','2026-11-30','Contract ended on 30 Nov 2026 but staff is still Active']
  ],
  soon:[
    ['RAJESH A/L MUNIANDY','Technician','2026-12-27','Contract ends on 27 Dec 2026 — 19 days left'],
    ['SITI NURHALIZA BINTI OMAR','Engineer','2027-01-04','Contract ends on 04 Jan 2027 — 27 days left'],
    ['MUHAMMAD HAZIQ BIN ROSLAN','Intern (Technical)','2027-01-15','Contract ends on 15 Jan 2027 — 38 days left']
  ],
  tidy:[
    ['AHMAD SYAFIQ BIN JAMAL','Technician','—','Department is blank — reporting and full-list exports will skip this record'],
    ['NUR AQILAH BINTI ZULKIFLI','Technician','—','Position is blank — job assignment dropdowns show the record without a role']
  ]
};
const ADMIN_LOG = [
  {who:'M.Azhar', act:"Edit his/her information on user's page :", lines:['Update Digital Signature'], at:'08/12/2026 · 09:41 AM'},
  {who:'Wan.Alif', act:"Edit his/her information on user's page :", lines:['Update Digital Signature'], at:'08/12/2026 · 09:41 AM'},
  {who:'M.Harith', act:'Update Azhar.Safaai Password', lines:[], at:'08/12/2026 · 09:36 AM'},
  {who:'M.Harith', act:'Edit Azhar.Safaai Information :', lines:['Nickname from Azhar.Safaai to Mohd.Azhar'], at:'08/12/2026 · 09:34 AM'},
  {who:'M.Harith', act:'Edit Wan.Alif Information :', lines:['Department from Operation (KLCC) to Operation (SMC)','Site from Suria KLCC to Sunway Medical Centre (SMC)','Email from WANNORALIF77@GMAIL.COM to WANNORALIF77@GMAIL.COM','Change Additional Info'], at:'08/12/2026 · 09:10 AM'},
  {who:'M.Harith', act:'Update Azhar.Safaai Password', lines:[], at:'08/12/2026 · 09:08 AM'},
  {who:'Wan.Alif', act:"Change the Password on user's profile page", lines:[], at:'07/12/2026 · 05:03 PM'},
  {who:'M.Harith', act:'Added a new user NURUL AIN BINTI ZAINAL', lines:['Position Technician · Department Operation (PNS)','Contract end 29/09/2026'], at:'07/12/2026 · 04:02 PM'},
  {who:'M.Harith', act:'Added a new user LIM CHEE KONG', lines:['Position Intern Technician · Department Operation (KLCC)'], at:'07/12/2026 · 03:59 PM'},
  {who:'Suresh.K', act:'Set user as Non-worker :', lines:['ASSET VENDOR — GENTING LANE SDN BHD'], at:'07/12/2026 · 11:22 AM'},
  {who:'Farah.I', act:'Export staff register to CSV', lines:['301 active records · 62 contracts ending'], at:'07/12/2026 · 10:15 AM'},
  {who:'Wan.Alif', act:'Change Access Control for user M.Harith', lines:['Admin Access granted','Audit Trail granted'], at:'06/12/2026 · 04:48 PM'}
];
const RECENT_CHANGES = [
  ["M.Azhar","Edit his/her information on user's page : · Update Digital Signature","08/12/2026 · 09:41 AM"],
  ["Wan.Alif","Edit his/her information on user's page : · Update Digital Signature","08/12/2026 · 09:41 AM"],
  ['M.Harith','Update Azhar.Safaai Password','08/12/2026 · 09:36 AM'],
  ['M.Harith','Edit Azhar.Safaai Information : · Nickname from Azhar.Safaai to Mohd.Azhar','08/12/2026 · 09:34 AM'],
  ['M.Harith','Edit Wan.Alif Information : · Department from Operation (KLCC) to Operation (SMC)','08/12/2026 · 09:10 AM'],
  ['M.Harith','Update Azhar.Safaai Password','08/12/2026 · 09:08 AM']
];

const ACCESS_TIERS = [
  {tier:'Technician / Intern Technician (Operation)', modules:['Dashboard','Preventive','Corrective','Assets (view)'], note:'Other modules disabled entirely.'},
  {tier:'Executive / Intern Executive and above (Operation)', modules:['Dashboard','Preventive','Corrective','Assets','SCM / Project','WIR','WCR','Administration / Settings / Admin Access (per rights)'], note:'Modules limited by module rights.'},
  {tier:'Client', modules:['My site documents only (WIR / WCR verify)'], note:'Other modules disabled entirely. Account only issued where the site is not shared.'}
];

const AUDIT = [
  {at:'08 Dec 09:41', user:'Suresh Kumar', act:'Timer started', obj:'PM-2026-0149', det:'Start timer on AHU Level 21 monthly PPM', mod:'preventive'},
  {at:'08 Dec 09:12', user:'Nurul Ain',    act:'Status changed', obj:'PM-2026-0142', det:'IN-PROGRESS → VERIFY (checklist complete, signed)', mod:'preventive'},
  {at:'08 Dec 08:55', user:'Rajesh Menon', act:'Verified', obj:'WIR-2026-0022', det:'External signature captured — client: En. Razif Hamzah', mod:'wir'},
  {at:'08 Dec 08:30', user:'Tan Wei Ming', act:'Confirmed', obj:'PM-2026-0147', det:'VERIFY → CONFIRM', mod:'preventive'},
  {at:'07 Dec 17:22', user:'Nurul Ain',    act:'Attended', obj:'CM-2026-0192', det:'ATTEND → ACTION; findings recorded', mod:'corrective'},
  {at:'07 Dec 16:04', user:'Farah Idris',  act:'Approved', obj:'SCM-2026-0038', det:'Quotation QT-2026-0188 verified, PO PO-KLCC-77120 received', mod:'scm'},
  {at:'07 Dec 15:10', user:'Suresh Kumar', act:'Checklist', obj:'PM-2026-0148', det:'6 of 17 tasks completed — CT-002 quarterly', mod:'preventive'},
  {at:'07 Dec 11:47', user:'Tan Wei Ming', act:'Assigned', obj:'PM-2026-0150', det:'Assigned to Ahmad Faizal', mod:'preventive'},
  {at:'06 Dec 14:20', user:'System',       act:'WO generated', obj:'PM-2026-0151', det:'Generated from schedule SUNWAY-AHU-012 (Monthly, next 10 Dec)', mod:'preventive'},
  {at:'06 Dec 10:02', user:'Rajesh Menon', act:'Published', obj:'WCR-2026-0016', det:'Report published, awaiting signature', mod:'wcr'}
];

const ALERTS = [
  {t:'3 work orders need assignment', s:'PM-2026-0151 · PM-2026-0143 · CM-2026-0193', ic:'user', tint:'tint-brand', go:'#/preventive/list'},
  {t:'2 documents awaiting client verification', s:'WIR-2026-0022 · WCR-2026-0015', ic:'pen', tint:'tint-purple', go:'#/wir/pending'},
  {t:'PHKL-AHU-005 PPM is 8 days overdue', s:'Last done 22 Nov, next due 30 Nov', ic:'cal', tint:'tint-bad', go:'#/preventive/forecast'},
  {t:'CM-2026-0193 is unassigned and 4 h old', s:'Chilled water pump 7 — no flow', ic:'alert', tint:'tint-bad', go:'#/corrective/list'},
  {t:'SCM-2026-0038 awaiting approval', s:'RM 18,400 · PO-KLCC-77120', ic:'clip', tint:'tint-warn', go:'#/scm/pending'},
  {t:'4 PPM jobs due this week at SUNWAY', s:'AHU-012 · CHWP-007 · CT-002', ic:'clock', tint:'tint-warn', go:'#/preventive/forecast'}
];

/* ---------------- UI state ---------------- */
const TOG_DEFAULTS = {'pw-upper':false,'pw-special':false,'pw-number':false,'pw-force':false,
  'bf-on':false,'bf-mail':false,'bf-mail-admins':false,'ss-new':false,'ss-takeover':false,'iu-delete':false};
const STATE = {
  disabled: new Set(),
  expanded: new Set(),
  tog: Object.assign({}, TOG_DEFAULTS),
  gsec: 'password',
  gsQ: '',
  gsNo: null,
  woTab: 'template',
  welcomeHtml: null,
  woFilter:{q:'', type:'all', status:'all', site:'all'},
  checklist:{},
  verifyToken:null
};

/* module registry — single source of nav */
const MODULES = [
  {id:'dashboard',  group:'top',        label:'Dashboard',    icon:'grid',   required:true, badge:()=>pendingActions(),
   sections:[['overview','Overview'],['wos','Work Orders'],['assets','Assets'],['docs','Documents'],['all','All']]},
  {id:'preventive', group:'operations', label:'Preventive',   icon:'cal',    required:true, badge:()=>WOS.filter(w=>w.type==='PM'&&['newassign','open'].includes(w.status)).length,
   sections:[['overview','Overview'],['new','New PM'],['list','List'],['forecast','Forecast / Schedule'],['report','Report']]},
  {id:'corrective', group:'operations', label:'Corrective',   icon:'wrench', required:true, badge:()=>WOS.filter(w=>w.type==='CM'&&w.status==='attend').length,
   sections:[['overview','Overview'],['new','New CM'],['list','List'],['report','Report']]},
  {id:'assets',     group:'operations', label:'Assets',       icon:'layers', required:true,
   sections:[['overview','Overview'],['list','Asset List'],['new','New Asset'],['summary','Summary'],['report','Report']]},
  {id:'scm',        group:'operations', label:'SCM / Project',icon:'clip',   required:false, experimental:true, badge:()=>WOS.filter(w=>['SCM','PROJECT'].includes(w.type)&&w.status==='approve').length,
   sections:[['overview','Overview'],['new','New Work Request'],['pending','Pending'],['report','Report']]},
  {id:'wir',        group:'operations', label:'WIR',          icon:'file',   required:false, experimental:true, badge:()=>WIRS.filter(w=>w.status==='verify').length,
   sections:[['overview','Overview'],['new','New WIR'],['pending','Pending'],['report','Report']]},
  {id:'wcr',        group:'operations', label:'WCR',          icon:'pen',    required:false, experimental:true, badge:()=>WCRS.filter(w=>w.status==='verify').length,
   sections:[['overview','Overview'],['new','New WCR'],['pending','Pending'],['report','Report']]},
  {id:'administration', group:'system', label:'Administration', icon:'users', required:true,
   sections:[['overview','Overview'],['staff','Staff Records'],['new-staff','Add New Staff'],['logs','Logs']]},
  {id:'settings',   group:'system',     label:'Settings',     icon:'cog',    required:true,
   sections:[['overview','Overview'],['general','General Setting'],['administration','Administration'],
             ['notification','Notification'],['rules','Rules & Automations'],['preventive','Preventive'],
             ['corrective','Corrective'],['assets','Assets'],
             ['sparepart','Spare Part'],['mcube','MCUBE Setting']]},
  {id:'access',     group:'system',     label:'Admin Access', icon:'shield', required:true,
   sections:[['overview','Module Rights']]}
];

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const icon = (id, cls='i') => '<svg class="'+cls+'"><use href="#i-'+id+'"/></svg>';
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtDate(iso){ if(!iso||iso==='—') return iso||'—'; const p=iso.split('-'); if(p.length<3) return iso; return parseInt(p[2],10)+' '+MON[parseInt(p[1],10)-1]+' '+p[0]; }
function fmtShort(iso){ const p=iso.split('-'); return parseInt(p[2],10)+' '+MON[parseInt(p[1],10)-1]; }
function daysFrom(iso){ return Math.round((Date.parse(iso+'T00:00:00') - Date.parse(TODAY+'T00:00:00'))/86400000); }
function dueLabel(iso){
  const d = daysFrom(iso);
  if(d < 0)  return {txt:Math.abs(d)+' d overdue', cls:'p-bad'};
  if(d === 0)return {txt:'Due today', cls:'p-warn'};
  if(d <= 7) return {txt:'In '+d+' d', cls:'p-muted'};
  return {txt:fmtShort(iso), cls:'p-muted'};
}
const initials = n => (n||'?').split(' ').filter(w=>w&&!w.includes('.')).slice(0,2).map(w=>w[0]).join('').toUpperCase();
function avatar(n){ return '<span class="avatar">'+esc(initials(n))+'</span>'; }
function whoCell(n){
  if(!n) return '<span class="pill p-muted"><span class="d"></span>Unassigned</span>';
  return '<span class="who">'+avatar(n)+'<span>'+esc(n)+'</span></span>';
}
function typePill(t){ const m = TYPE_META[t]||{l:t,c:'p-muted'}; return '<span class="pill '+m.c+'">'+m.l+'</span>'; }
function stPill(s){ const m = ST[s]||{l:s,c:'p-muted'}; return '<span class="pill '+m.c+'"><span class="d"></span>'+m.l+'</span>'; }
function toast(msg){
  const el = document.createElement('div');
  el.className='toast'; el.innerHTML = icon('check')+'<span>'+esc(msg)+'</span>';
  $('#toasts').appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity .3s,transform .3s'; el.style.opacity='0'; el.style.transform='translateY(8px)'; setTimeout(()=>el.remove(),320); }, 2800);
}
const pendingActions = () => WOS.filter(w=>['newassign','attend','approve'].includes(w.status)).length
                            + WIRS.filter(w=>w.status==='verify').length + WCRS.filter(w=>w.status==='verify').length;
const openWos = () => WOS.filter(w=>!['ack','quoted','cancel'].includes(w.status));

/* flow bar for a work order's own lifecycle */
function flowBar(type, status){
  const spine = FLOW[type] || FLOW.PM;
  const idx = spine.indexOf(status);
  const side = (status==='hold'||status==='draft') ? status : null;
  const closed = status==='ack'||status==='quoted';
  const steps = spine.map((s,i)=>{
    let cls = 'step';
    if(idx>=0){ if(i<idx) cls+=' done'; else if(i===idx) cls+=' now'; }
    else if(closed) cls+=' done';
    return `<span class="${cls}"><span class="n">${i+1}</span>${ST[s].l}</span>`;
  }).join('<span class="arw">›</span>');
  const sideChip = side ? `<span class="arw">·</span><span class="step now"><span class="n">!</span>${ST[side].l}</span>` : '';
  return `<div class="flow">${steps}${sideChip}</div>`;
}

const CRUMB_HOME = '#/dashboard/overview';
const CRUMB_LINK = {
  'Dashboard':'#/dashboard/overview', 'Preventive':'#/preventive/overview', 'Corrective':'#/corrective/overview',
  'SCM / Project':'#/scm/overview', 'WIR':'#/wir/overview', 'WCR':'#/wcr/overview', 'Assets':'#/assets/overview',
  'Administration':'#/administration/overview', 'Admin Access':'#/access/overview', 'Settings':'#/settings/overview'
};
/* every level above the current page resolves to a real page so the trail can be walked upwards */
function crumbHref(label, i, parts, cur){
  const first = parts[0];
  if(i===0) return CRUMB_LINK[label] || '#/'+cur.mod+'/overview';
  if(first==='Settings'){
    if(label==='Overview') return '#/settings/overview';
    if(label==='Administration') return '#/settings/administration/position';
    if(label==='General Setting') return '#/settings/general/welcome';
    if(label==='MCUBE Setting') return '#/settings/mcube/client';
  }
  if(first==='Administration' && label==='Staff Records') return '#/administration/staff';
  /* on the Edit Asset page, "Detail" walks back to the asset it came from */
  if(label==='Detail' && cur.sec==='edit' && cur.param) return '#/asset/' + encodeURIComponent(decodeSeg(cur.param));
  if(label==='List') return cur.mod==='dashboard' ? '#/dashboard/wos' : '#/'+cur.mod+'/list';
  if(label==='Overview') return '#/'+cur.mod+'/overview';
  return CRUMB_LINK[first] || CRUMB_HOME;
}
function crumbTrail(parts, cur){
  const items = [['Home', CRUMB_HOME]];
  (parts||[]).forEach((c,i)=>{
    const last = i === parts.length-1;
    items.push([c, last ? null : crumbHref(c, i, parts, cur)]);
  });
  return items;
}
function crumbHtml(items){
  return items.map(([c,h],i)=>{
    const sep = i ? `<span>${icon('chev','i')}</span>` : '';
    return sep + (h ? `<span><a href="${h}">${esc(c)}</a></span>` : `<b>${esc(c)}</b>`);
  }).join('');
}
/* image-100 style — house icon for Home, levels split by "/" (Edit Asset only) */
function crumbSlash(items){
  return items.map(([c,h],i)=>{
    if(i===0)
      return `<span class="crumb-item"><a href="${h}" data-crumb="Home" title="Home">${icon('home','i')}<i class="crumb-txt">Home</i></a></span>`;
    const sep = `<i class="crumb-sep" aria-hidden="true">/</i>`;
    return sep + (h ? `<span class="crumb-item"><a href="${h}">${esc(c)}</a></span>` : `<b>${esc(c)}</b>`);
  }).join('');
}
function pageHead(o){
  const crumb = (o.crumbStyle==='slash'?crumbSlash:crumbHtml)(crumbTrail(o.crumb||[], currentRoute()));
  return `<div class="page">
    <div class="crumb" style="gap:2px">${crumb}</div>
    <div class="page-head"><div><h1>${o.title}</h1>${o.sub?`<p>${o.sub}</p>`:''}</div>
      <div class="head-actions">${o.actions||''}</div></div>
    ${o.tabs||''}${o.body||''}</div>`;
}
function kpi(o){
  return `<a class="kpi" href="${o.href||'#'}">
    <span class="kpi-ic ${o.tint}">${icon(o.icon)}</span>
    <span style="min-width:0"><span class="kpi-n">${o.value}</span>
    <span class="kpi-l" style="display:block">${esc(o.label)}</span>
    ${o.sub?`<span class="kpi-sub">${o.sub}</span>`:''}</span></a>`;
}
function donut(pct, label, col='#1668e3'){
  const r=34,c=2*Math.PI*r,off=c*(1-pct/100);
  return `<div style="display:flex;align-items:center;gap:16px">
    <svg width="88" height="88" viewBox="0 0 88 88" style="flex:0 0 auto">
      <circle cx="44" cy="44" r="${r}" fill="none" stroke="#eef2f7" stroke-width="9"/>
      <circle cx="44" cy="44" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 44 44)"/>
      <text x="44" y="49" text-anchor="middle" font-size="17" font-weight="750" fill="#0e1b2c">${pct}%</text></svg>
    <div style="font-size:12px;color:var(--muted);line-height:1.45">${label}</div></div>`;
}
function barChart(vals, labels){
  const max = Math.max(...vals,1);
  return `<div class="chart-bars">${vals.map(v=>`<div class="b" style="height:${Math.max(4,v/max*100)}%" title="${v}"></div>`).join('')}</div>
    <div class="chart-x">${labels.map(l=>`<span>${esc(l)}</span>`).join('')}</div>`;
}
function mediaGrid(list, opts={}){
  return `<div class="media">${list.map(m=>`<div class="m">${icon('cam')}${m.star?`<span class="star">${m.star}</span>`:''}<span style="position:absolute;bottom:4px;left:6px">${esc(m.label||'')}</span></div>`).join('')}
    <div class="m" style="border-style:dashed;background:var(--surface-2);cursor:pointer" data-act="upload">${icon('plus')}</div></div>`;
}

/* ---------------- shell ---------------- */
let lastNavKey = '';
function renderSidebar(){
  const r = currentRoute();
  const activeMod = r.mod==='wo'?'corrective': r.mod==='asset'?'assets': r.mod;
  const key = activeMod+'|'+(r.sec||'');
  if(key !== lastNavKey){ lastNavKey = key; if(activeMod) STATE.expanded.add(activeMod); }
  const item = m=>{
    const active = activeMod===m.id, open = STATE.expanded.has(m.id);
    const count = m.badge ? m.badge() : 0;
    const flag = count>0 ? `<span class="count ${m.id==='corrective'?'alert':''}">${count}</span>`
                         : (m.experimental?`<span class="exp-pill">EXP</span>`:'');
    const secs = m.sections.map(([id,label])=>{
      const [sid, spar] = String(id).split('/');
      const on = active && r.sec===sid && (spar ? r.param===spar : !r.param);
      return `<a class="nav-sec ${on?'active':''}" href="#/${m.id}/${id}">${label}</a>`;
    }).join('');
    return `<div class="nav-group">
      <button type="button" class="nav-mod ${active?'active':''}" data-act="nav-toggle" data-mod="${m.id}" aria-expanded="${open}">
        ${icon(m.icon)}<span class="nav-lbl" style="flex:1">${m.label}</span>${flag}
        <svg class="i chev" style="transform:${open?'rotate(90deg)':'none'}"><use href="#i-chev"/></svg></button>
      ${open?`<div class="nav-sections">${secs}</div>`:''}</div>`;
  };
  const GROUPS = [['top',''],['operations','Operations'],['system','System']];
  const html = GROUPS.map(([g,label])=>{
    const items = MODULES.filter(m=>(m.group||'top')===g && (m.required||!STATE.disabled.has(m.id)));
    if(!items.length) return '';
    return (label?`<div class="nav-head">${label}</div>`:'') + items.map(item).join('');
  }).join('');
  const toggles = MODULES.filter(m=>m.experimental).map(m=>`
    <div class="flag-row"><span>${m.label}</span>
      <button class="switch ${STATE.disabled.has(m.id)?'':'on'}" data-act="toggle-mod" data-mod="${m.id}" aria-label="Toggle ${m.label}"></button></div>`).join('');
  $('#sidebar').innerHTML = html + `<div class="side-foot">
    <div class="flag-row" style="padding-bottom:2px"><span style="font-weight:700;color:#7b90a8;letter-spacing:.06em;font-size:10px">MODULES (DEMO)</span></div>
    ${toggles}
    <div style="font-size:10.5px;color:#5c728a;line-height:1.45;margin-top:8px">Feature flags — off means nav, routes and endpoints disappear; data stays.</div>
    <div id="buildTag" style="font-size:10px;color:#4a6076;margin-top:8px;letter-spacing:.04em">M&#8209;CUBE CMMS · v1.40.0</div></div>`;
  const n = pendingActions();
  const badge = $('#alertCount'); if(badge) badge.textContent = String(n);
}
function openSheet(title, html, wide){
  $('#sheetTitle').textContent = title;
  $('#sheetBody').innerHTML = html;
  $('#sheet').classList.add('show'); $('#sheet').classList.toggle('wide', !!wide); $('#overlay').classList.add('show');
}
function closeSheet(){
  $('#sheet').classList.remove('show'); $('#overlay').classList.remove('show'); $('#sidebar').classList.remove('show');
}
function openAlerts(){
  const rows = ALERTS.map(a=>`<a class="list-item" href="${a.go}" data-act="closesheet">
    <span class="li-ic ${a.tint}">${icon(a.ic)}</span>
    <span class="li-main"><b>${esc(a.t)}</b><span>${esc(a.s)}</span></span>${icon('chev','i')}</a>`).join('');
  openSheet('Notifications', `<div style="margin:-18px -18px 0">${rows}</div>`);
}
function openProfile(){
  const s = (typeof authStaff === 'function' ? authStaff() : null) || {};
  const signedIn = (typeof AUTH !== 'undefined' && AUTH && AUTH.user) ? AUTH.user : '';
  const name = s.name || pmUser() || signedIn || 'Signed in';
  const role = [s.position, s.dept].filter(Boolean).join(' · ') || (signedIn ? 'Signed in as ' + signedIn : '');
  const sites = Array.isArray(s.access) && s.access.length ? s.access
    : (typeof SITES !== 'undefined' ? SITES.map(x => x.code || x) : []);
  const mine = (typeof WOS !== 'undefined' ? WOS : []).filter(w => w.assign && w.assign === name);
  const done = mine.filter(w => ['confirm','ack'].includes(w.status)).length;
  const pmMine = mine.filter(w => w.type === 'PM');
  const onTime = pmMine.length ? Math.round(pmMine.filter(w => ['verify','confirm','ack'].includes(w.status)).length / pmMine.length * 100) + '%' : '—';
  openSheet('My profile', `
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:18px">
      <span class="avatar lg">${esc(initials(name))}</span>
      <div><div style="font-size:16px;font-weight:750">${esc(name)}</div>
      <div class="muted" style="font-size:12.5px">${esc(role)}</div>
      <div style="margin-top:6px;display:flex;gap:6px"><span class="pill ${s.status === 'Inactive' ? 'p-muted' : 'p-ok'}"><span class="d"></span>${esc(s.status || 'Active')}</span>${s.userId ? `<span class="pill p-brand">${esc(s.userId)}</span>` : ''}</div></div>
    </div>
    <dl class="kv">
      <dt>Sign-in</dt><dd style="font-weight:500">${esc(signedIn || '—')}</dd>
      <dt>Email</dt><dd style="font-weight:500">${esc(s.email || '—')}</dd>
      <dt>Contact</dt><dd>${esc(s.contact || '—')}</dd>
      <dt>Department</dt><dd>${esc(s.dept || '—')}</dd>
      <dt>Employment</dt><dd>${esc(s.emp || '—')}</dd>
      <dt>Accessibility</dt><dd style="font-weight:500">${esc(s.tier || '—')}</dd>
      <dt>System sites</dt><dd style="font-weight:500">${sites.length ? esc(sites.join(' · ')) : '—'}</dd>
    </dl>
    <div class="sect-title">Assigned to me</div>
    <div class="grid g-3" style="gap:10px">
      <div class="card card-b" style="padding:11px"><div class="kpi-n" style="font-size:19px">${mine.length}</div><div class="kpi-l">Open work orders</div></div>
      <div class="card card-b" style="padding:11px"><div class="kpi-n" style="font-size:19px">${onTime}</div><div class="kpi-l">PPM completed</div></div>
      <div class="card card-b" style="padding:11px"><div class="kpi-n" style="font-size:19px">${done}</div><div class="kpi-l">Confirmed</div></div>
    </div>
    ${s.username ? '' : '<div class="note note-info" style="margin-top:14px">This login is not linked to a staff record yet, so the fields above stay empty until one exists. Add yourself under Administration → Staff Records.</div>'}
    <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:18px" data-act="close">Close</button>`);
}
function openTier(){
  openSheet('User accessibility', `
    <p class="muted" style="font-size:12.5px;margin-bottom:12px">Accessibility is set by staff tier. Two of the three tiers have every other module disabled entirely.</p>
    ${ACCESS_TIERS.map(t=>`<div class="card" style="margin-bottom:10px;padding:12px 13px">
      <div style="font-size:12.5px;font-weight:700;margin-bottom:6px">${esc(t.tier)}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">${t.modules.map(m=>`<span class="pill p-muted">${esc(m)}</span>`).join('')}</div>
      <div class="muted" style="font-size:11px">${esc(t.note)}</div></div>`).join('')}
    <div class="note note-info" style="margin-top:14px">${icon('lock')}<span>Your tier: <b>Executive / Intern Executive and above (Operation)</b> — modules further limited by module rights and by the System Sites granted in Admin Access.</span></div>`);
}

/* ---------------- sign-in screens ---------------- */
function authMark(){
  return `<span class="auth-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
    stroke-linejoin="round"><path d="M12 2.6l8.4 4.7v9.4L12 21.4 3.6 16.7V7.3L12 2.6z"/><path d="M3.6 7.3L12 12l8.4-4.7M12 12v9.4"/></svg></span>`;
}
function renderSignIn(){
  document.body.classList.add('auth-mode');
  const host = document.getElementById('authHost');
  if(!host) return;
  host.hidden = false;
  host.innerHTML = `<div class="auth-card" id="authCard">
    <div class="auth-brand">${authMark()}<div><b>M-CUBE</b><span>CMMS</span></div></div>
    <h1>Sign in</h1>
    <p class="auth-sub">Use the username and the temporary password your admin sent you.</p>
    <label class="auth-f"><span>Username</span>
      <input id="authUser" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="e.g. weiming.tan"></label>
    <label class="auth-f"><span>Password</span>
      <div class="pw-wrap"><input id="authPw" type="password" autocomplete="current-password" placeholder="••••••••">
        <button type="button" class="pw-eye" data-act="pw-eye" data-for="authPw" aria-label="Show password">${icon('eye','i')}</button></div></label>
    <div class="auth-err" id="authErr"></div>
    <button class="auth-go" data-act="auth-login">${icon('lock','i')}Sign in</button>
    <div class="auth-note">${cloudAuthMode === 'access'
      ? 'This workspace signs you in through <b>Cloudflare Access</b>. If you can read this card, your Access session has ended — reload the page to sign in again.'
      : (CLOUD_ON
        ? 'Accounts are issued by your CMMS administrator. A new account starts on a <b>temporary password</b>; you will be asked to choose your own before the app opens.'
        : 'Demo build (no server): any staff username with <b>' + esc(AUTH_TEMP_PW) + '</b>.')}</div>
  </div>`;
  setTimeout(()=>{ const u = document.getElementById('authUser'); if(u && !u.value) u.focus(); }, 60);
}
function renderChangePw(){
  document.body.classList.add('auth-mode');
  const host = document.getElementById('authHost');
  if(!host) return;
  const s = authStaff();
  host.hidden = false;
  host.innerHTML = `<div class="auth-card" id="authCard">
    <div class="auth-brand">${authMark()}<div><b>M-CUBE</b><span>CMMS</span></div></div>
    <h1>Change your password</h1>
    <p class="auth-sub">${esc(s ? s.name : 'Signed in')} — you are still on the temporary password.
      Choose your own before going any further.</p>
    <div class="auth-banner">This step is compulsory: the app stays locked until your own password is set.</div>
    <label class="auth-f"><span>Temporary password</span>
      <div class="pw-wrap"><input id="authOld" type="password" autocomplete="current-password" placeholder="The one you were texted">
        <button type="button" class="pw-eye" data-act="pw-eye" data-for="authOld" aria-label="Show password">${icon('eye','i')}</button></div></label>
    <label class="auth-f"><span>New password</span>
      <div class="pw-wrap"><input id="authNew" type="password" autocomplete="new-password" placeholder="Choose a password">
        <button type="button" class="pw-eye" data-act="pw-eye" data-for="authNew" aria-label="Show password">${icon('eye','i')}</button></div></label>
    <label class="auth-f"><span>Confirm new password</span>
      <div class="pw-wrap"><input id="authNew2" type="password" autocomplete="new-password" placeholder="Type it again">
        <button type="button" class="pw-eye" data-act="pw-eye" data-for="authNew2" aria-label="Show password">${icon('eye','i')}</button></div></label>
    <ul class="auth-rules" id="authRules">
      <li data-rule="len"><span class="tick"></span>At least ${cloudMinPw} characters</li>
      <li data-rule="case"><span class="tick"></span>Upper and lower case letters</li>
      <li data-rule="num"><span class="tick"></span>At least one number</li>
      <li data-rule="same"><span class="tick"></span>Both new passwords match</li>
    </ul>
    <div class="auth-err" id="authErr"></div>
    <button class="auth-go" data-act="auth-change">${icon('check','i')}Update password and continue</button>
    <div class="auth-foot"><button class="auth-link" data-act="logout">Sign out instead</button>
      <span class="auth-link" style="text-decoration:none;cursor:default">Signed in as ${esc(s ? s.username : '')}</span></div>
  </div>`;
  authRulesPaint();
  setTimeout(()=>{ const o = document.getElementById('authOld'); if(o) o.focus(); }, 60);
}
function authRulesPaint(){
  const nEl = document.getElementById('authNew'), cEl = document.getElementById('authNew2');
  if(!nEl) return;
  const n = nEl.value || '', c = cEl ? (cEl.value || '') : '';
  const rules = {len:n.length >= cloudMinPw, case:/[A-Z]/.test(n) && /[a-z]/.test(n), num:/[0-9]/.test(n),
                 same:!!n && n === c};
  Object.keys(rules).forEach(k=>{
    const li = document.querySelector('[data-rule="' + k + '"]');
    if(li) li.classList.toggle('ok', !!rules[k]);
  });
}

/* ---------------- tables ---------------- */
function woRows(list){
  if(!list.length) return `<tr><td colspan="9"><div class="empty">No work orders match these filters.</div></td></tr>`;
  return list.map(w=>{
    const a = assetOf(w.asset);
    const dateIso = w.plan||w.breakdown||w.targetEnd||'';
    const d = dateIso ? dueLabel(dateIso) : null;
    return `<tr data-href="#/wo/${w.no}" class="${w.status==='hold'?'row-warnm':''}">
      <td class="mono" style="font-weight:650">${w.no}</td>
      <td>${typePill(w.type)}</td>
      <td><span class="t-title">${esc(w.title)}</span><span class="t-sub">${esc(a.no)} · ${esc(a.name)}</span></td>
      <td><span class="t-sub" style="margin:0;color:var(--ink-2);font-weight:600">${esc(siteOf(w.site).name)}</span><span class="t-sub">${esc(a.loc)} / ${esc(a.sec)}</span></td>
      <td>${stPill(w.status)}</td>
      <td>${whoCell(w.assign)}</td>
      <td>${d?`<span class="pill ${d.cls}">${d.txt}</span>`:'<span class="muted">—</span>'}</td>
      <td class="muted">${w.timer?`<span class="mono">${w.timer}</span>`:'—'}</td>
    </tr>`;
  }).join('');
}
function woTable(list){
  return `<div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>WO No.</th><th>Type</th><th>Work / Asset</th><th>System Site / Location</th><th>Status</th><th>Assigned</th><th>Date</th><th>Timer</th></tr></thead>
    <tbody>${woRows(list)}</tbody></table></div>`;
}
function applyWoFilter(base){
  const f = STATE.woFilter;
  return (base||WOS).filter(w=>{
    if(f.type!=='all' && w.type!==f.type) return false;
    if(f.status==='open'   && ['ack','quoted','cancel'].includes(w.status)) return false;
    if(f.status==='verify' && !['verify','confirm'].includes(w.status)) return false;
    if(f.status==='hold'   && w.status!=='hold') return false;
    if(f.status!=='all' && f.status!=='open' && f.status!=='verify' && f.status!=='hold' && w.status!==f.status) return false;
    if(f.site!=='all' && w.site!==f.site) return false;
    if(f.q){
      const hay = (w.no+' '+w.title+' '+w.asset+' '+siteOf(w.site).name+' '+(w.assign||'')).toLowerCase();
      if(!hay.includes(f.q.toLowerCase())) return false;
    }
    return true;
  });
}
function woToolbar(count){
  const f = STATE.woFilter;
  return `<div class="toolbar">
    <div style="position:relative;flex:1;min-width:170px;max-width:250px">
      <input class="inp-mini" style="height:32px;padding-left:30px;width:100%" placeholder="WO no., asset, site…" data-filter="q" value="${esc(f.q)}">
      <span style="position:absolute;left:9px;top:7px;color:var(--muted)">${icon('search','i')}</span></div>
    <select class="inp-mini" data-filter="type">
      <option value="all">All types</option>
      ${Object.keys(TYPE_META).map(k=>`<option value="${k}" ${f.type===k?'selected':''}>${TYPE_META[k].l}</option>`).join('')}</select>
    <select class="inp-mini" data-filter="status">
      <option value="all">All statuses</option><option value="open" ${f.status==='open'?'selected':''}>Open (any)</option>
      <option value="verify" ${f.status==='verify'?'selected':''}>Verify / Confirm</option>
      <option value="hold" ${f.status==='hold'?'selected':''}>On-Hold</option></select>
    <select class="inp-mini" data-filter="site">
      <option value="all">All sites</option>${SITES.map(s=>`<option value="${s.code}" ${f.site===s.code?'selected':''}>${s.name}</option>`).join('')}</select>
    <span class="muted" id="woCount" style="font-size:11.5px;margin-left:auto;white-space:nowrap">${count} result${count===1?'':'s'}</span>
    <button class="btn btn-sm" data-act="export">${icon('dl')}Export</button></div>`;
}

/* ---------------- dashboard ---------------- */
function dashTabs(active){
  const items=[['overview','Overview'],['wos','Work Orders'],['assets','Assets'],['docs','Documents'],['all','All']];
  return `<div class="tabs">${items.map(([id,l])=>{
    const n = id==='wos'?openWos().length : id==='docs'?(WIRS.length+WCRS.length) : id==='assets'?ASSETS.filter(a=>a.status==='Active').length : 0;
    return `<a class="tab ${active===id?'active':''}" href="#/dashboard/${id}">${l}${n?`<span class="n">${n}</span>`:''}</a>`;
  }).join('')}</div>`;
}
function queueItem(ic, tint, title, sub, buttons){
  return `<div class="list-item">
    <span class="li-ic ${tint}">${icon(ic)}</span>
    <span class="li-main"><b>${esc(title)}</b><span>${sub}</span></span>
    <span class="li-act">${buttons}</span></div>`;
}
function actionQueue(){
  const needAssign = WOS.filter(w=>['newassign','attend'].includes(w.status));
  const needApprove = WOS.filter(w=>w.status==='approve');
  const needVerify = [...WIRS,...WCRS].filter(d=>d.status==='verify');
  const grp = (label,n,rows,go,col) => `
    <div style="padding:4px 0 0">
      <div style="display:flex;align-items:center;gap:8px;padding:8px 16px 6px">
        <span style="font-size:10.5px;font-weight:750;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)">${label}</span>
        <span class="pill ${col}" style="height:18px;font-size:10.5px">${n}</span>
        <a class="link" style="margin-left:auto;font-size:11.5px" href="${go}">View all ${icon('arrow','i')}</a></div>
      ${rows}</div>`;
  return `<div class="card">
    <div class="card-h"><h3>Waiting for action</h3><span class="pill p-brand" style="height:20px">${pendingActions()}</span>
      <div class="right"><span class="sub">Assign · approve · verify</span></div></div>
    <div class="card-b flush">
      ${grp('Needs assignment / attendance', needAssign.length,
        needAssign.slice(0,4).map(w=>queueItem('user','tint-brand', w.no+' · '+w.title,
          `${siteOf(w.site).name} · ${w.asset} · ${ST[w.status].l}`, `<button class="btn btn-sm" data-act="assign" data-no="${w.no}">${w.type==='CM'?'Attend':'Assign'}</button>`)).join(''), '#/preventive/list','p-brand')}
      ${grp('Needs approval', needApprove.length,
        needApprove.map(w=>queueItem('clip','tint-warn', w.no+' · '+w.title,
          `${esc(w.quote||'No quotation')} · ${esc(w.po||'No PO')}`, `<button class="btn btn-sm btn-ok" data-act="wo-status" data-no="${w.no}" data-to="action">Approve</button>`)).join(''), '#/scm/pending','p-warn')}
      ${grp('Awaiting client verification', needVerify.length,
        needVerify.map(d=>queueItem('pen','tint-purple', d.no+' · '+d.title,
          `${esc(d.client)} · ${d.asset}`, `<button class="btn btn-sm" data-act="verify-link" data-no="${d.no}">Verify link</button>`)).join(''), '#/wir/pending','p-purple')}
    </div></div>`;
}
function forecastCard(){
  const due = SCHEDULES.filter(s=>daysFrom(s.next)<=7).sort((a,b)=>a.next<b.next?-1:1);
  return `<div class="card">
    <div class="card-h"><h3>PPM due this week</h3><span class="pill p-info" style="height:20px">${due.length}</span>
      <div class="right"><a class="link" href="#/preventive/forecast">Schedule ${icon('arrow','i')}</a></div></div>
    <div class="card-b flush">
      ${due.map(s=>{const a=assetOf(s.asset);const d=dueLabel(s.next);return `
        <a class="list-item" href="#/asset/${encodeURIComponent(a.no)}">
          <span class="li-ic ${d.cls==='p-bad'?'tint-bad':'tint-info'}">${icon('cal')}</span>
          <span class="li-main"><b>${esc(a.name)}</b><span>${esc(siteOf(a.site).name)} · ${esc(s.task)} · ${esc(s.assign||'unassigned')}</span></span>
          <span class="pill ${d.cls}">${d.txt}</span></a>`;}).join('')}
    </div></div>`;
}
function holdCard(){
  const hold = WOS.filter(w=>w.status==='hold');
  return `<div class="card">
    <div class="card-h"><h3>On-hold / rescheduled</h3><span class="pill p-muted" style="height:20px">${hold.length}</span></div>
    <div class="card-b flush">${hold.map(w=>`
      <a class="list-item" href="#/wo/${w.no}">
        <span class="li-ic tint-warn">${icon('pause')}</span>
        <span class="li-main"><b>${w.no} · ${esc(w.title)}</b><span>${esc(w.remarks||'Rescheduled — access denied')}</span></span>
        <span class="pill p-muted">${ST.hold.l}</span></a>`).join('')}</div></div>`;
}
function dashboardOverview(){
  const overdue = SCHEDULES.filter(s=>daysFrom(s.next)<0).length;
  const body = `
    <div class="grid g-4" style="margin-bottom:14px">
      ${kpi({value:pendingActions(), label:'Waiting for action', icon:'clock', tint:'tint-brand', href:'#/dashboard/wos',
        sub:`<span class="pill p-warn" style="height:17px;font-size:10.5px">${WOS.filter(w=>w.status==='approve').length} approvals</span><span class="pill p-purple" style="height:17px;font-size:10.5px">${WIRS.filter(w=>w.status==='verify').length+WCRS.filter(w=>w.status==='verify').length} verify</span>`})}
      ${kpi({value:SCHEDULES.filter(s=>daysFrom(s.next)>=0&&daysFrom(s.next)<=7).length, label:'PPM due this week', icon:'cal', tint:'tint-info', href:'#/preventive/forecast'})}
      ${kpi({value:overdue, label:'PPM overdue', icon:'alert', tint:'tint-bad', href:'#/preventive/list', sub:`${overdueNote()}`})}
      ${kpi({value:openWos().length, label:'Open work orders', icon:'clip', tint:'tint-purple', href:'#/dashboard/wos'})}
    </div>
    <div class="grid g-side" style="margin-bottom:14px">
      ${actionQueue()}
      <div class="stack">${forecastCard()}${holdCard()}</div>
    </div>
    <div class="grid g-3">
      <div class="card"><div class="card-h"><h3>PPM compliance</h3><div class="right"><span class="sub">Last 30 days</span></div></div>
        <div class="card-b">${ppmDonut()}</div></div>
      <div class="card"><div class="card-h"><h3>WO by type</h3><div class="right"><span class="sub">Open</span></div></div>
        <div class="card-b">${barChart(['CM','PM','SCM','PROJECT'].map(t=>WOS.filter(w=>w.type===t&&!['ack','quoted','cancel'].includes(w.status)).length), ['CM','PM','SCM','PRJ'])}</div></div>
      <div class="card"><div class="card-h"><h3>Today</h3><div class="right"><span class="sub">${todayShort()}</span></div></div>
        <div class="card-b" style="padding:14px 16px"><div class="timeline">
          ${todayFeed()}
        </div></div></div>
    </div>`;
  return pageHead({crumb:['Dashboard','Overview'], title:'Dashboard',
    sub: todayLong() + ' · ' + ((authStaff() || {}).name || pmUser()) + ' · ' + SITES.length + ' system sites',
    actions:`<a class="btn" href="#/preventive/forecast">${icon('cal')}Schedule</a><a class="btn btn-primary" href="#/corrective/new">${icon('plus')}New CM</a>`,
    tabs:dashTabs('overview'), body});
}
const span_ok = () => '#0e9f6e';
function dashboardWos(){
  const list = applyWoFilter();
  const body = `
    <div class="grid g-4" style="margin-bottom:14px">
      ${kpi({value:WOS.filter(w=>w.status==='newassign'||w.status==='attend').length, label:'Need assignment', icon:'user', tint:'tint-brand'})}
      ${kpi({value:WOS.filter(w=>w.status==='progress').length, label:'In progress', icon:'play', tint:'tint-warn'})}
      ${kpi({value:WOS.filter(w=>w.status==='verify').length, label:'Awaiting verification', icon:'shield', tint:'tint-info'})}
      ${kpi({value:WOS.filter(w=>w.status==='hold').length, label:'On hold', icon:'pause', tint:'tint-muted'})}
    </div>
    <div class="card"><div class="card-h"><h3>All work orders</h3><div class="right"><span class="sub">PM · CM · SCM · Project — one table</span></div></div>
      ${woToolbar(list.length)}<div id="woTableHost">${woTable(list)}</div></div>`;
  return pageHead({crumb:['Dashboard','Work Orders'], title:'Work orders', sub:'Every type uses the same MCUBE-F-OE13 record — the module only changes the status lifecycle.',
    actions:`<a class="btn btn-primary" href="#/corrective/new">${icon('plus')}New CM</a>`,
    tabs:dashTabs('wos'), body});
}
function dashboardAssets(){
  const bySite = SITES.map(s=>({...s, n:ASSETS.filter(a=>a.site===s.code).length}));
  const body = `
    <div class="grid g-4" style="margin-bottom:14px">
      ${kpi({value:ASSETS.length, label:'Assets (sample)', icon:'layers', tint:'tint-brand', href:'#/assets/list'})}
      ${kpi({value:ASSETS.filter(a=>a.status==='Active').length, label:'Active', icon:'check', tint:'tint-ok'})}
      ${kpi({value:ASSETS.filter(a=>a.status==='In-Active').length, label:'In-Active', icon:'x', tint:'tint-muted'})}
      ${kpi({value:ASSETS.filter(a=>a.type==='Contractual').length, label:'Contractual', icon:'clip', tint:'tint-info'})}
    </div>
    <div class="grid g-side">
      <div class="card"><div class="card-h"><h3>Assets by system site</h3><div class="right"><a class="link" href="#/assets/summary">Summary ${icon('arrow','i')}</a></div></div>
        <div class="card-b flush">${bySite.map(s=>`<a class="list-item" href="#/assets/list">
          <span class="li-ic tint-brand">${icon('clip')}</span>
          <span class="li-main"><b>${esc(s.name)}</b><span>${esc(s.client)}</span></span>
          <b style="font-size:12.5px">${s.n}</b></a>`).join('')}</div></div>
      <div class="stack">
        <div class="card"><div class="card-h"><h3>By asset group</h3></div><div class="card-b">
          ${barChart(['AHU','FCU','CHWP','CT','FIRE','ELEC'].map(g=>ASSETS.filter(a=>a.group===g).length), ['AHU','FCU','CHWP','CT','FIRE','ELEC'])}</div></div>
        <div class="card"><div class="card-h"><h3>Contract type</h3></div><div class="card-b">${donut(Math.round(ASSETS.filter(a=>a.type==='Contractual').length/ASSETS.length*100),'Contractual assets — non-contractual units still receive corrective work but no PPM schedule.')}</div></div>
      </div>
    </div>`;
  return pageHead({crumb:['Dashboard','Assets'], title:'Assets', sub:'System Site → Location → Section → Asset. User access is granted at System Site level.',
    tabs:dashTabs('assets'), body});
}
function dashboardDocs(){
  const row = (d, kind) => `<tr>
      <td class="mono" style="font-weight:650">${d.no}</td>
      <td>${typePill(kind)}</td>
      <td><span class="t-title">${esc(d.title)}</span><span class="t-sub">${esc(d.asset)}</span></td>
      <td>${esc(d.client)}</td>
      <td>${stPill(d.status)}</td>
      <td>${whoCell(d.by)}</td>
      <td>${d.status==='verify'?`<button class="btn btn-sm btn-primary" data-act="verify-link" data-no="${d.no}">Verify link</button>`:
           `<a class="btn btn-sm" href="#/${kind==='WIR'?'wir':'wcr'}/pending">Open</a>`}</td></tr>`;
  return pageHead({crumb:['Dashboard','Documents'], title:'Documents',
    sub:'WIR and WCR follow their own status path: DRAFT → PUBLISHED → VERIFY → CONFIRM → QUOTED / ACKNOWLEDGED.',
    tabs:dashTabs('docs'),
    body:`<div class="card" style="margin-bottom:14px"><div class="card-h"><h3>Work Inspection Reports</h3>
        <div class="right"><a class="link" href="#/wir/pending">All WIR ${icon('arrow','i')}</a></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>WIR No.</th><th>Type</th><th>Title / Asset</th><th>Client</th><th>Status</th><th>Prepared by</th><th></th></tr></thead>
      <tbody>${WIRS.map(d=>row(d,'WIR')).join('')}</tbody></table></div></div>
      <div class="card"><div class="card-h"><h3>Work Completion Reports</h3>
        <div class="right"><a class="link" href="#/wcr/pending">All WCR ${icon('arrow','i')}</a></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>WCR No.</th><th>Type</th><th>Title / Asset</th><th>Client</th><th>Status</th><th>Prepared by</th><th></th></tr></thead>
      <tbody>${WCRS.map(d=>row(d,'WCR')).join('')}</tbody></table></div></div>`});
}
function dashboardAll(){
  return pageHead({crumb:['Dashboard','All'], title:'Everything', sub:'Cross-module activity, newest first.',
    tabs:dashTabs('all'),
    body:`<div class="grid g-side"><div class="card">
      <div class="card-h"><h3>Activity feed</h3><div class="right"><span class="sub">All modules</span></div></div>
      <div class="card-b flush">${AUDIT.map(a=>`<div class="feed">${avatar(a.user)}
        <div style="min-width:0;flex:1"><div style="font-size:12.5px"><b>${esc(a.user)}</b> <span class="muted">${esc(a.act)}</span> <b>${esc(a.obj)}</b></div>
        <div style="font-size:11px;color:var(--muted)">${esc(a.det)}</div></div>
        <div style="font-size:10.5px;color:var(--muted);white-space:nowrap">${esc(a.at)}</div></div>`).join('')}</div></div>
      <div class="stack">${forecastCard()}${holdCard()}</div></div>`});
}

/* ---------------- work order detail ---------------- */
function checklistFor(no){
  const w = WOS.find(x=>x.no===no) || WOS[0];
  const tpl = TEMPLATES.find(t=>t.code===(assetOf(w.asset).tpl)) || TEMPLATES[0];
  return tpl;
}
function taskRow(no, task, i, marks){
  const v = marks[i];
  if(task.t==='subtitle') return `<div style="padding:11px 16px 4px;font-size:10.5px;font-weight:750;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);background:var(--surface-2);border-top:1px solid var(--line-2)">${esc(task.x)}</div>`;
  if(task.t==='description') return `<div style="padding:9px 16px;font-size:12px;color:var(--ink-2);line-height:1.5">${icon('arrow')} ${esc(task.x)}</div>`;
  if(task.t==='break') return `<div style="padding:8px 16px;border-top:1px dashed #cbd7e6;border-bottom:1px dashed #cbd7e6;background:#fbfdff;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#9fb0c4;text-align:center">page break</div>`;
  if(task.t==='tick'){
    return `<div class="ck-item"><span class="li-ic ${v?'tint-ok':'tint-brand'}" style="width:26px;height:26px">${icon('check')}</span>
      <span class="ck-title">${esc(task.x)}</span>
      <button class="seg" style="padding:0"><button class="${v?'on pass':''}" data-act="mark" data-wo="${no}" data-i="${i}" data-v="1" style="min-width:62px">Tick if done</button></button></div>`;
  }
  if(task.t==='number'||task.t==='meter'){
    return `<div class="ck-item"><span class="li-ic tint-info" style="width:26px;height:26px">${icon(task.t==='meter'?'gauge':'chart')}</span>
      <span class="ck-title">${esc(task.x)}${task.t==='meter'?`<small>meter – ${esc(task.unit||'reading')}</small>`:''}</span>
      <input class="inp-mini" style="width:92px" placeholder="0.0" value="${v?esc(v):''}" data-act="field" data-wo="${no}" data-i="${i}">
      <span class="muted" style="font-size:11px;width:26px">${esc(task.unit||'')}</span></div>`;
  }
  if(task.t==='text'){
    return `<div class="ck-item"><span class="li-ic tint-brand" style="width:26px;height:26px">${icon('pen')}</span>
      <span class="ck-title">${esc(task.x)}</span>
      <input class="inp-mini" style="width:200px" placeholder="Type here…" value="${v?esc(v):''}" data-act="field" data-wo="${no}" data-i="${i}"></div>`;
  }
  if(task.t==='option'){
    const set = OPTION_SETS.find(o=>o.name===task.opt) || OPTION_SETS[0];
    const multi = set.mode==='Multi';
    const chosen = multi ? String(v||'').split('|').filter(Boolean) : [v];
    return `<div class="ck-item" style="align-items:flex-start">
      <span class="li-ic tint-purple" style="width:26px;height:26px">${icon('layers')}</span>
      <span class="ck-title" style="padding-top:4px">${esc(task.x)}<small>${esc(set.name)} · ${set.mode}-select</small></span>
      <div class="chips" style="justify-content:flex-end;max-width:56%">
        ${set.options.map(op=>{
          const on = multi ? chosen.includes(op) : v===op;
          return `<button class="chip ${on?(multi?'multi':'on'):''}" data-act="option" data-wo="${no}" data-i="${i}" data-v="${esc(op)}" data-multi="${multi?1:0}">${esc(op)}</button>`;
        }).join('')}
      </div></div>`;
  }
  return '';
}
function woDetail(no){
  const w = WOS.find(x=>x.no===no) || WOS[0];
  const a = assetOf(w.asset);
  const tpl = checklistFor(no);
  if(!STATE.checklist[no]) STATE.checklist[no] = (w.status==='progress'&&w.type==='PM') ? {2:{v:'1'},3:{v:'Good/ Acceptable'},5:{v:'62'},9:{v:'23.4'}} : {};
  const marks = {};
  Object.keys(STATE.checklist[no]||{}).forEach(k=>{ const o=STATE.checklist[no][k]; marks[k]=o&&o.v!==undefined?o.v:o; });
  const done = Object.keys(marks).length;
  const ver = STATE.clientVerified && STATE.clientVerified[no];
  const isDoc = false;

  const actions = [];
  if(w.status==='newassign') actions.push(`<button class="btn btn-primary" data-act="assign" data-no="${no}">${icon('user')}Assign</button>`);
  if(w.status==='attend') actions.push(`<button class="btn btn-primary" data-act="attend-sheet" data-no="${no}">${icon('check')}Attend</button>`);
  if(w.status==='open'||w.status==='action'||w.status==='draft'||w.status==='hold')
    actions.push(`<button class="btn btn-primary" data-act="wo-status" data-no="${no}" data-to="progress">${icon('play')}Start / In-Progress</button>`);
  if(w.status==='progress'){
    actions.push(`<button class="btn" data-act="wo-status" data-no="${no}" data-to="draft">Save as draft</button>`);
    actions.push(`<button class="btn" data-act="wo-status" data-no="${no}" data-to="hold">On-Hold</button>`);
    actions.push(`<button class="btn btn-ok" data-act="wo-status" data-no="${no}" data-to="verify">${icon('check')}Complete</button>`);
  }
  if(w.status==='verify') actions.push(`<button class="btn" data-act="verify-link" data-no="${no}">${icon('pen')}External Signature</button>`);
  if(w.status==='verify'||w.status==='confirm')
    actions.push(`<button class="btn btn-primary" data-act="wo-status" data-no="${no}" data-to="${w.status==='verify'?'confirm':'ack'}">${icon('shield')}${w.status==='verify'?'Confirm':'Acknowledge'}</button>`);
  if(!['ack','cancel'].includes(w.status)) actions.push(`<button class="btn" data-act="cancel-wo" data-no="${no}">Cancel WO</button>`);
  actions.push(`<button class="btn" data-act="print">${icon('file')}Print ${w.type==='PM'?'PPM form':'WO'}</button>`);

  const details = `
    <dl class="kv" style="grid-template-columns:126px 1fr">
      <dt>System Site</dt><dd>${esc(siteOf(w.site).name)}</dd>
      <dt>Location</dt><dd>${esc(a.loc)}</dd>
      <dt>Section</dt><dd>${esc(a.sec)}</dd>
      <dt>Asset</dt><dd><a class="link" href="#/asset/${encodeURIComponent(a.no)}">${esc(a.no)}</a> · ${esc(a.name)}</dd>
      <dt>Category</dt><dd>${esc(w.cat||'—')}</dd>
      <dt>${w.type==='CM'?'Breakdown date':w.type==='PM'?'Plan date':'Target complete'}</dt><dd>${fmtDate(w.plan||w.breakdown||w.targetEnd||'')}</dd>
      ${w.sla?`<dt>SLA</dt><dd>${esc(w.sla)}</dd>`:''}
      ${w.wir?`<dt>WIR No.</dt><dd class="mono">${esc(w.wir)}</dd>`:''}
      ${w.finding?`<dt>Finding No.</dt><dd class="mono">${esc(w.finding)}</dd>`:''}
      ${w.quote?`<dt>Quotation No.</dt><dd class="mono">${esc(w.quote)}</dd>`:''}
      ${w.so?`<dt>S/O No.</dt><dd class="mono">${esc(w.so)}</dd>`:''}
      ${w.po?`<dt>Client P/O No.</dt><dd class="mono">${esc(w.po)}</dd>`:''}
      ${w.duration?`<dt>Duration</dt><dd>${esc(w.duration)} day(s)</dd>`:''}
      <dt>Assigned to</dt><dd>${w.assign?whoCell(w.assign):'<span class="pill p-muted"><span class="d"></span>Unassigned</span>'}</dd>
    </dl>`;

  const media = `
    <div class="sect-title">Evidence</div>
    <div class="grid g-3" style="gap:14px">
      <div><div style="font-size:11.5px;font-weight:700;margin-bottom:6px">Picture Report</div>
        ${mediaGrid([{label:'reported 1',star:'MAIN'},{label:'reported 2'}])}</div>
      <div><div style="font-size:11.5px;font-weight:700;margin-bottom:6px">Picture Before</div>
        ${mediaGrid([{label:'before 1'},{label:'before 2'}])}</div>
      <div><div style="font-size:11.5px;font-weight:700;margin-bottom:6px">Picture After</div>
        ${mediaGrid([{label:'after 1'}])}</div>
    </div>
    <div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:14px">
      <label class="chk"><input type="checkbox" ${w.video?'checked':''}> Video ${w.type==='CM'?'(compulsory)':'(if any)'}</label>
      <label class="chk"><input type="checkbox" ${w.attach?'checked':''}> Attachment <b style="color:var(--bad)">(compulsory)</b></label>
      <span class="pill ${w.attach?'p-ok':'p-bad'}">${w.attach?'Attachment present':'Attachment missing — cannot complete'}</span>
    </div>`;

  const body = `
    <div class="card" style="margin-bottom:14px">
      <div class="card-b" style="padding:14px 16px 6px">${flowBar(w.type,w.status)}
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
          ${typePill(w.type)} ${stPill(w.status)}
          ${ver?`<span class="pill p-ok">${icon('check')} Client verified — ${esc(ver.name)} (${esc(ver.position)})</span>`:'<span class="pill p-muted">Client verification pending</span>'}
        </div>
      </div>
    </div>
    <div class="grid g-side">
      <div class="stack">
        <div class="card"><div class="card-h"><h3>Work order</h3>
          <div class="right"><span class="sub mono">MCUBE-F-OE13</span></div></div>
          <div class="card-b">
            <div style="font-size:15px;font-weight:700;margin-bottom:12px;line-height:1.4">${esc(w.title)}</div>
            ${details}
            ${w.findings?`<div class="sect-title">Findings</div><p style="font-size:12.5px;color:var(--ink-2);line-height:1.6">${esc(w.findings)}</p>`:''}
            ${w.action?`<div class="sect-title">Action taken</div><p style="font-size:12.5px;color:var(--ink-2);line-height:1.6">${esc(w.action)}</p>`:''}
            ${w.scope?`<div class="sect-title">Work scope</div><p style="font-size:12.5px;color:var(--ink-2);line-height:1.6">${esc(w.scope)}</p>`:''}
            ${w.remarks?`<div class="sect-title">Remarks (SYSFD / SYSNFD)</div><p style="font-size:12.5px;color:var(--ink-2);line-height:1.6">${esc(w.remarks)}</p>`:''}
            ${media}
            <div class="sect-title">Consumable</div>
            <input class="inp" placeholder="Consumables used (leave blank if none)" value="${w.type==='CM'?'2 × fan belt B52':''}">
          </div></div>

        ${w.type==='PM'?`<div class="card">
          <div class="card-h"><h3>Checklist</h3><span class="pill ${done>0?'p-warn':'p-muted'}" style="height:20px">${done} / ${tpl.tasks.filter(t=>!['subtitle','description','break'].includes(t.t)).length}</span>
            <div class="right"><span class="sub">${esc(tpl.code)} · ${esc(tpl.type)}</span></div></div>
          <div class="card-b flush"><div class="checklist">${tpl.tasks.map((t,i)=>taskRow(no,t,i,marks)).join('')}</div></div>
          <div style="padding:11px 16px;border-top:1px solid var(--line-2);background:var(--surface-2);display:flex;align-items:center;gap:10px">
            <span class="muted" style="font-size:11.5px">Task types come from the checklist template — Description, Number, Tick, Sub-Title, Text, Break Page, Multiple Option, Meters.</span>
            <button class="btn btn-sm" style="margin-left:auto" data-act="goto" data-href="#/settings/general/work-orders">Open template</button></div>
        </div>`:''}
      </div>

      <div class="stack">
        <div class="card"><div class="card-h"><h3>Execution</h3>
          <div class="right">${w.timer?`<span class="pill p-warn"><span class="d"></span>Running ${esc(w.timer)}</span>`:'<span class="pill p-muted">Not started</span>'}</div></div>
          <div class="card-b">
            <div style="display:flex;gap:8px;margin-bottom:12px">
              <button class="btn btn-sm" style="flex:1;justify-content:center" data-act="timer">${icon('play')}Start</button>
              <button class="btn btn-sm" style="flex:1;justify-content:center" data-act="timer">${icon('stop')}Stop</button>
            </div>
            <div class="fld"><label>Action</label><input class="inp" placeholder="Action performed" value="${esc(w.action||'')}"></div>
            <div class="fld" style="margin-top:10px"><label>Remarks (SYSFD / SYSNFD)</label>
              <textarea class="inp" placeholder="SYSFD / SYSNFD notes">${esc(w.remarks||'')}</textarea></div>
            <div class="sect-title">Signature</div>
            <div class="sigpad sm"><canvas data-sig="${no}"></canvas><div class="ph">Technician signature</div></div>
            <p class="muted" style="font-size:11px;margin-top:8px">Required before the work order can move to <b>VERIFY</b>.</p>
          </div></div>

        <div class="card"><div class="card-h"><h3>Client verification</h3></div>
          <div class="card-b">
            ${ver?`<div class="note note-ok">${icon('check')}<span><b>Verified</b> by ${esc(ver.name)} (${esc(ver.position)}) on ${esc(ver.at)} — signature captured via external link.</span></div>`
                 :`<div class="note note-info">${icon('link')}<span>Two ways to get the client to verify: <b>Verify Link</b> face-to-face on this device, or <b>Copy Verify Link</b> and send it by email / WhatsApp.</span></div>
                   <div style="display:flex;gap:8px;margin-top:12px">
                     <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="verify-link" data-no="${no}">${icon('pen')}Verify link</button>
                     <button class="btn" style="flex:1;justify-content:center" data-act="copy-verify" data-no="${no}">${icon('copy')}Copy link</button>
                   </div>`}
          </div></div>

        <div class="card"><div class="card-h"><h3>History</h3></div>
          <div class="card-b flush"><div class="card-b" style="padding:14px 16px">
            <div class="timeline">
              <div class="tl-item ok"><b>Generated ${fmtDate(w.plan||w.breakdown||'2026-12-06')}</b><span>From schedule ${esc(a.no)}</span></div>
              <div class="tl-item ${w.assign?'ok':''}"><b>${w.assign?'Assigned · '+esc(w.assign):'Awaiting assignment'}</b><span>${w.assign?'Notification sent':'No technician assigned yet'}</span></div>
              ${w.timer?`<div class="tl-item ok"><b>Timer started</b><span>Elapsed ${esc(w.timer)}</span></div>`:''}
              ${w.status==='hold'?`<div class="tl-item bad"><b>On-hold</b><span>${esc(w.remarks||'Rescheduled')}</span></div>`:''}
              ${['verify','confirm','ack'].includes(w.status)?`<div class="tl-item ok"><b>Completed</b><span>Submitted for verification</span></div>`:''}
              ${ver?`<div class="tl-item ok"><b>Client verified</b><span>${esc(ver.name)}</span></div>`:''}
              ${w.status==='ack'?`<div class="tl-item ok"><b>Acknowledged</b><span>Process ends</span></div>`:''}
            </div></div></div></div>
      </div>
    </div>`;

  return pageHead({crumb:[TYPE_META[w.type].full,'List',w.no], title:w.no,
    sub:`${esc(a.name)} · ${esc(siteOf(w.site).name)} · ${esc(a.loc)} / ${esc(a.sec)}`,
    actions:actions.join(''), body});
}

/* ---------------- assign / attend / verify sheets ---------------- */
function openAssign(no){
  const w = WOS.find(x=>x.no===no)||{};
  const cands = STAFF.filter(s=>['Technician','Intern Technician','Executive'].includes(s.tier) && (!w.site || s.access.includes(w.site)));
  openSheet((w.type==='CM'?'Attend work order · ':'Assign work order · ')+no, `
    <p class="muted" style="font-size:12.5px;margin-bottom:12px">Only staff with access to <b style="color:var(--ink)">${esc(siteOf(w.site).name)}</b> are listed — accessibility is granted per System Site.</p>
    ${cands.map(s=>`<button class="list-item" style="width:100%;border:1px solid var(--line);border-radius:9px;margin-bottom:8px;background:#fff" data-act="assign-confirm" data-no="${no}" data-who="${esc(s.name)}">
      ${avatar(s.name)}<span class="li-main"><b>${esc(s.name)}</b><span>${esc(s.position)} · ${esc(s.userId)} · ${esc(s.access.join(', '))}</span></span>
      <span class="pill ${s.status==='Active'?'p-ok':'p-warn'}">${s.status==='Active'?'Available':'Inactive'}</span></button>`).join('')}
    <div class="note note-info" style="margin-top:12px">${icon('bell')}<span>Assignment sends a notification. An unassigned work order appears in <b>Waiting for action</b> on the dashboard.</span></div>`);
}
function openAttend(no){
  const w = WOS.find(x=>x.no===no)||{};
  openSheet('Attend · '+no, `
    <div class="fld" style="margin-bottom:12px"><label>Attend date</label>
      <input class="inp" id="attendDate" value="${TODAY.split('-')[2]}/${TODAY.split('-')[1]}/${TODAY.split('-')[0]}" placeholder="dd/mm/yyyy"></div>
    <div class="fld" style="margin-bottom:12px"><label>Findings</label><textarea class="inp" placeholder="What was found on attendance — can be completed later">${esc(w.findings||'')}</textarea></div>
    <div class="fld" style="margin-bottom:12px"><label>Assign to</label><select class="inp">${STAFF.filter(s=>s.tier!=='Client').map(s=>`<option ${w.assign===s.name?'selected':''}>${s.name}</option>`).join('')}</select></div>
    <div style="font-size:11.5px;font-weight:700;margin-bottom:6px">Picture report</div>
    ${mediaGrid([{label:'attendance'}])}
    <div style="display:flex;gap:8px;margin-top:16px">
      <button class="btn" style="flex:1;justify-content:center" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="wo-status" data-no="${no}" data-to="action">${icon('check')}Attend → ACTION</button>
    </div>`);
}
function openVerifyLink(no){
  const d = [...WIRS,...WCRS,...WOS].find(x=>x.no===no)||{};
  const token = 'v/'+String(no).toLowerCase();
  openSheet('External signature · '+no, `
    <div style="padding:12px 14px;background:var(--surface-2);border:1px solid var(--line);border-radius:9px;margin-bottom:16px">
      <div style="font-size:13px;font-weight:650">${esc(d.title||no)}</div>
      <div class="muted" style="font-size:11.5px;margin-top:2px">${esc(siteOf(d.site||'HQ').name)} · ${esc(d.asset||'')}</div>
    </div>
    <div style="font-size:11.5px;font-weight:750;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Method 1 — face to face</div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;margin-bottom:16px" data-act="open-verify" data-no="${no}">
      ${icon('pen')}Verify link (open on this device)</button>
    <div style="font-size:11.5px;font-weight:750;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Method 2 — virtual</div>
    <div style="display:flex;gap:8px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:9px;background:var(--surface-2);margin-bottom:8px">
      <span class="mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">https://cmms.m-cube.com.my/${token}</span>
      <button class="btn btn-sm" data-act="copy-verify" data-no="${no}">${icon('copy')}Copy</button>
    </div>
    <button class="btn" style="width:100%;justify-content:center" data-act="copy-verify" data-no="${no}">${icon('send')}Copy &amp; share to WhatsApp / Email</button>
    <p class="muted" style="font-size:11px;margin-top:12px;line-height:1.5">The client does not need an account. The link opens a signature page showing only this document, and expires once verified.</p>`);
}

/* ---------------- preventive ---------------- */
function pmRowAction(w){
  if(w.status==='newassign'||w.status==='attend') return `<button class="btn btn-sm btn-primary" data-act="assign" data-no="${w.no}">Assign</button>`;
  if(w.status==='verify') return `<button class="btn btn-sm btn-primary" data-act="wo-status" data-no="${w.no}" data-to="confirm">Verify</button>`;
  if(w.status==='confirm') return `<button class="btn btn-sm btn-primary" data-act="wo-status" data-no="${w.no}" data-to="ack">Confirm</button>`;
  return `<a class="btn btn-sm" href="#/wo/${w.no}">Open</a>`;
}
function pmListTable(list){
  return `<div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>PM WO No.</th><th>System Site / Location</th><th>Asset No. / Asset Name</th><th>Status</th><th>Assigned</th><th>Plan date</th><th>Timer</th><th></th></tr></thead>
    <tbody>${list.length?list.map(w=>{const a=assetOf(w.asset);const d=dueLabel(w.plan);return `<tr data-href="#/wo/${w.no}" class="${w.status==='hold'?'row-warnm':''}">
      <td class="mono" style="font-weight:650">${w.no}</td>
      <td><span class="t-sub" style="margin:0;color:var(--ink-2);font-weight:600">${esc(siteOf(w.site).name)}</span><span class="t-sub">${esc(a.loc)} / ${esc(a.sec)}</span></td>
      <td><span class="t-sub" style="margin:0;font-weight:600;color:var(--ink)">${esc(a.no)}</span><span class="t-sub">${esc(a.name)}</span></td>
      <td>${stPill(w.status)}</td>
      <td>${whoCell(w.assign)}</td>
      <td><span class="pill ${d.cls}">${d.txt}</span></td>
      <td class="mono muted">${w.timer||'—'}</td>
      <td>${pmRowAction(w)}</td></tr>`;}).join(''):'<tr><td colspan="8"><div class="empty">No PPM work orders.</div></td></tr>'}</tbody></table></div>`;
}
function preventiveOverview(){
  const pm = WOS.filter(w=>w.type==='PM');
  const counts = ['newassign','open','progress','verify','confirm','hold'].map(s=>[s,pm.filter(w=>w.status===s).length]);
  const body = `
    <div class="grid g-4" style="margin-bottom:14px">
      ${kpi({value:pm.filter(w=>w.status==='newassign').length, label:'New / need assignment', icon:'user', tint:'tint-brand', href:'#/preventive/list'})}
      ${kpi({value:pm.filter(w=>w.status==='verify').length, label:'Awaiting verification', icon:'shield', tint:'tint-info', href:'#/preventive/list'})}
      ${kpi({value:SCHEDULES.filter(s=>daysFrom(s.next)<=7).length, label:'Scheduled ≤ 7 days', icon:'cal', tint:'tint-warn', href:'#/preventive/forecast'})}
      ${kpi({value:SCHEDULES.filter(s=>daysFrom(s.next)<0).length, label:'Overdue schedule', icon:'alert', tint:'tint-bad', href:'#/preventive/list'})}
    </div>
    <div class="card" style="margin-bottom:14px"><div class="card-h"><h3>PPM work orders</h3>
      <div class="right"><a class="link" href="#/preventive/list">Full list ${icon('arrow','i')}</a></div></div>
      ${pmListTable(pm.slice(0,8))}</div>
    <div class="grid g-3">
      <div class="card"><div class="card-h"><h3>Status distribution</h3></div><div class="card-b flush">
        ${counts.map(([s,n])=>`<div class="list-item"><span class="li-ic tint-brand">${icon('clip')}</span>
          <span class="li-main"><b>${ST[s].l}</b></span><b style="font-size:12.5px">${n}</b></div>`).join('')}</div></div>
      <div class="card"><div class="card-h"><h3>How PM runs</h3></div>
        <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.6">
          <p style="margin-bottom:8px">Schedule lives on the <b style="color:var(--ink)">asset</b> (frequency, last, next, checklist template). The system generates the WO ahead of the plan date with status <b style="color:var(--ink)">NEW / ASSIGN</b>.</p>
          <p style="margin:0">Technician assigns → opens → fills checklist with timer → signature → <b style="color:var(--ink)">VERIFY</b> → supervisor <b style="color:var(--ink)">CONFIRM</b> → <b style="color:var(--ink)">ACKNOWLEDGED</b>.</p></div></div>
      <div class="card"><div class="card-h"><h3>Schedule health</h3></div><div class="card-b flush">
        ${[['Assets with a schedule',SCHEDULES.length+' of '+ASSETS.length],
           ['Checklist missing',String(ASSETS.filter(a=>!a.tpl).length)],
           ['Unassigned schedule',String(SCHEDULES.filter(x=>!x.assign).length)],
           ['Due in 30 days',String(SCHEDULES.filter(x=>daysFrom(x.next)>=0&&daysFrom(x.next)<=30).length)]]
          .map(([k,v])=>`<div class="list-item"><span class="li-main"><b>${k}</b></span><b style="font-size:12.5px">${v}</b></div>`).join('')}
        <div style="padding:10px 16px"><a class="btn btn-sm" href="#/preventive/forecast" style="width:100%;justify-content:center">Open schedule</a></div>
      </div></div>
    </div>`;
  return pageHead({crumb:['Preventive','Overview'], title:'Preventive maintenance',
    sub:'Planned Preventive Maintenance (MCUBE-P-OE02) — schedule-driven, checklist-based.',
    actions:`<a class="btn" href="#/preventive/forecast">${icon('cal')}Forecast</a><a class="btn btn-primary" href="#/preventive/new">${icon('plus')}New PM</a>`, body});
}
/* ================= Preventive list — PM register (image-43 … image-46) ================= */
const PM_USER = 'Unknown user';          /* the demo's default owner of the register */
/* whoever signed in is "me" everywhere: their relevant work, their name on stamps,
   on signatures, on new work orders and in the activity logs */
function pmUser(){
  const s = (typeof authStaff === 'function') ? authStaff() : null;
  return (s && s.name) || PM_USER;
}
/* the register is seeded with work under the demo owner's name. The first time
   somebody else signs in those seeded rows become theirs, once, so the Relevant
   tab is not empty for the person who actually logged in. */
function cmClaimDemo(){
  if(typeof STATE !== 'undefined' && STATE.cmOwner) return 0;
  const me = pmUser();
  if(!me || me === PM_USER) return 0;
  let n = 0;
  WOS.filter(w=>w.type === 'CM').forEach(w=>{ if(w.assign === PM_USER){ w.assign = me; n++; } });
  if(!n) return 0;
  try{ STATE.cmOwner = me; }catch(err){}
  try{ storeSoon(); }catch(err){}
  return n;
}
function pmClaimDemo(){
  if(typeof STATE !== 'undefined' && STATE.pmOwner) return 0;
  const me = pmUser();
  if(!me || me === PM_USER) return 0;
  let n = 0;
  PM_ROWS.forEach(r=>{ if(r.st === 'assign' && r.assign === PM_USER){ r.assign = me; n++; } });
  if(!n) return 0;
  try{ STATE.pmOwner = me; }catch(err){}
  pmReorder();
  try{ storeSoon(); }catch(err){}
  return n;
}
const PM_ST = {
  assign:    {l:'Assign',      g:'active',  c:'#e5484d'},
  action:    {l:'Action',      g:'active',  c:'#7c3aed', parent:true},
  open:      {l:'Open',        g:'active',  c:'#2f77e3', parent:'action'},
  draft:     {l:'Draft',       g:'active',  c:'#7b8aa0', parent:'action'},
  hold:      {l:'On-Hold',     g:'active',  c:'#c9760a', parent:'action'},
  progress:  {l:'In-Progress', g:'active',  c:'#0891b2', parent:'action'},
  verify:    {l:'Verify',      g:'closing', c:'#0e9f6e'},
  confirm:   {l:'Confirm',     g:'closing', c:'#17a398'},
  ack:       {l:'Acknowledged',g:'closing', c:'#6b7280'},
  rejected:  {l:'Rejected',    g:'other',   c:'#b91c1c'},
  cancelled: {l:'Cancelled',   g:'other',   c:'#6b7280'}
};
const PM_ST_GROUPS = [
  ['active',  'ACTIVE',  ['assign','action']],
  ['closing', 'CLOSING', ['verify','confirm','ack']],
  ['other',   'OTHER',   ['rejected','cancelled']]
];
const PM_ACTION_KIDS = ['open','draft','hold','progress'];

const PM_SITES   = ['PHKL','JC','HQ','KLCC','SUNWAY','PERNAS'];
const PM_LOCS    = ['Block A','Block B','Block C','Block D','TOWER E','Tower 1','Tower 2','Annex Building','Car Park P1','Roof Plant Room'];
const PM_SECS    = ['Level GF','Level 1','Level 3','Level 5','Level 9','Level 12','Pediatric Ward','ICU','Meeting Room','Lobby','Kitchen','Server Room'];
const PM_GRPS    = ['FAN COIL UNIT (CHW)','AHU (CHW)','CHILLED WATER PUMP','COOLING TOWER','SPLIT UNIT (DX)','PAHU','CONDENSING UNIT (VRF)','HEAT EXCHANGER'];
const PM_SCHEDS  = ['Quarterly','Monthly','Weekly','Yearly','Half-Yearly'];
const PM_TECHS   = STAFF.filter(s=>s.tier!=='Client').map(s=>s.name);
const PM_DAYS    = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

/* the register lists work that is waiting to be handed out — a PM leaves the list
   the moment somebody works on it, so every generated row starts in Assign */
const PM_ST_CYCLE = (function(){
  const out = [];
  const add = (k,n)=>{ for(let i=0;i<n;i++) out.push(k); };
  add('assign', 93);
  return out;
})();

const PM_ROWS = (function(){
  const rows = [];
  const seed = [
    ['PM-02-038296','assign','2026-12-01','PHKL','Block D','Level GF','FAN COIL UNIT (CHW)','Isolation ED','Quarterly'],
    ['PM-02-038295','assign','2026-12-01','PHKL','Block A','Level 9','FAN COIL UNIT (CHW)','HR Department','Quarterly'],
    ['PM-02-038294','assign','2026-12-01','PHKL','Block A','Level 5','FAN COIL UNIT (CHW)','A 540','Quarterly'],
    ['PM-02-038293','assign','2026-12-01','PHKL','Block A','Level 5','FAN COIL UNIT (CHW)','A 539','Quarterly'],
    ['PM-03-049961','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-20','Quarterly'],
    ['PM-03-049960','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-19','Quarterly'],
    ['PM-03-049959','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-18','Quarterly'],
    ['PM-03-049958','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-17','Quarterly'],
    ['PM-03-049957','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-16','Quarterly'],
    ['PM-03-049956','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-15','Quarterly'],
    ['PM-03-049955','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-14','Quarterly'],
    ['PM-03-049954','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-13','Quarterly'],
    ['PM-03-049953','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-12','Quarterly'],
    ['PM-03-049952','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-11','Quarterly'],
    ['PM-03-049951','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-10','Quarterly'],
    ['PM-03-049950','assign','2026-12-01','JC','TOWER E','Pediatric Ward','FAN COIL UNIT (CHW)','FCU-TE-L6-PW2-09','Quarterly']
  ];
  seed.forEach((r,i)=>rows.push({
    id:'pm'+(i+1), no:r[0], st:r[1], plan:r[2], site:r[3], loc:r[4], sec:r[5], grp:r[6], asset:r[7],
    sched:r[8], assign:i<4?PM_USER:PM_TECHS[i%PM_TECHS.length], sla:'', time:'', reason:'', seed:true
  }));
  /* the 6,556 invented preventive rows that used to be generated here are gone: the
     register is the sixteen seeded rows plus whatever the client creates */
  return rows;
})();
const PM_BOOK = new Set(PM_ROWS.slice(0,18).map(r=>r.id).concat(PM_ROWS.slice(200,212).map(r=>r.id)));

const PMV = {tab:'relevant', status:'all', page:1, size:16, q:'', sort:null, dir:1, adv:null, menu:false};

function pmPillCount(tab){
  if(tab==='all') return PM_ROWS.length;
  if(tab==='today') return PM_ROWS.filter(r=>r.plan===TODAY).length;
  if(tab==='relevant') return PM_ROWS.filter(r=>r.assign===pmUser()).length;
  return PM_ROWS.filter(r=>PM_BOOK.has(r.id)).length;
}
function pmTabRows(){
  if(PMV.tab==='relevant') return PM_ROWS.filter(r=>r.assign===pmUser());
  if(PMV.tab==='today') return PM_ROWS.filter(r=>r.plan===TODAY);
  if(PMV.tab==='book') return PM_ROWS.filter(r=>PM_BOOK.has(r.id));
  return PM_ROWS;
}
function pmBase(){
  let rows = pmTabRows();
  const a = PMV.adv;
  if(a){
    if(a.site) rows = rows.filter(r=>flHit(r.site, a.site));
    if(a.loc)  rows = rows.filter(r=>flHit(r.loc, a.loc));
    if(a.sec)  rows = rows.filter(r=>flHit(r.sec, a.sec));
    if(a.asset)rows = rows.filter(r=>flHit(r.asset, a.asset));
    if(a.grp)  rows = rows.filter(r=>flHit(r.grp, a.grp));
    if(a.sched)rows = rows.filter(r=>flHit(r.sched, a.sched));
    if(a.from) rows = rows.filter(r=>r.plan>=a.from);
    if(a.to)   rows = rows.filter(r=>r.plan<=a.to);
  }
  return rows;
}
/* 'overdue' is no longer a status — it is the PM SLA value, offered as a filter */
function pmStatusLabel(s){
  if(s==='all') return 'All';
  if(s===PM_SLA_KEY) return PM_SLA_VAL;
  return PM_ST[s] ? PM_ST[s].l : s;
}
function pmMatchStatus(r, s){
  if(s==='all') return true;
  if(s===PM_SLA_KEY) return pmSla(r) === PM_SLA_VAL;
  if(s==='action') return PM_ST[r.st] && PM_ST[r.st].parent==='action';
  return r.st===s;
}
function pmFiltered(){
  let rows = pmBase().filter(r=>pmMatchStatus(r, PMV.status));
  const q = (PMV.q||'').trim().toLowerCase();
  if(q) rows = rows.filter(r=>(r.no+' '+r.site+' '+r.loc+' '+r.sec+' '+r.grp+' '+r.asset+' '+r.sched+' '+
    (r.assign||'')+' '+(PM_ST[r.st]?PM_ST[r.st].l:'')).toLowerCase().includes(q));
  if(PMV.sort){
    const k = PMV.sort, d = PMV.dir;
    rows = rows.slice().sort((a,b)=>{
      if(k==='idx') return (parseInt(a.id.slice(2),10) - parseInt(b.id.slice(2),10)) * d;
      const x = String(a[k]||'').toLowerCase(), y = String(b[k]||'').toLowerCase();
      return x<y ? -d : x>y ? d : 0;
    });
  }
  return rows;
}
function pmStatusCounts(){
  const base = pmBase(), out = {all:base.length};
  Object.keys(PM_ST).forEach(k=>{
    out[k] = k==='action'
      ? base.filter(r=>PM_ACTION_KIDS.includes(r.st)).length
      : base.filter(r=>r.st===k).length;
  });
  out[PM_SLA_KEY] = base.filter(r=>pmSla(r)===PM_SLA_VAL).length;
  return out;
}
/* ---- PM SLA ------------------------------------------------------------------
   A work order turns Overdue when it is still not Acknowledged / Cancelled /
   Rejected once its next cycle would have been generated: for a one-time work
   order that is one month after the planned date, for a recurring one it is the
   planned date plus its own frequency (i.e. the day the next cycle is raised). */
const PM_SLA_CLOSED = ['ack','rejected','cancelled'];
const PM_SLA_VAL    = 'Overdue';   /* the value shown in the PM SLA column   */
const PM_SLA_KEY    = 'overdue';   /* the filter key offered next to Status  */
function pmSlaDue(r){
  if(!r || !r.plan) return null;
  const d = new Date(r.plan + 'T00:00:00');
  if(isNaN(d)) return null;
  const due = new Date(d.getTime());
  if(!PM_SCHEDS.includes(r.sched)){ due.setMonth(due.getMonth() + 1); return due; }
  if(r.sched === 'Weekly') due.setDate(due.getDate() + 7);
  else due.setMonth(due.getMonth() + ({Monthly:1, Quarterly:3, 'Half-Yearly':6, Yearly:12}[r.sched] || 1));
  return due;
}
function pmSla(r){
  if(!r) return '';
  if(PM_SLA_CLOSED.includes(r.st)) return '';          /* closed work orders stop counting */
  if(r.sla === PM_SLA_VAL) return PM_SLA_VAL;          /* seeded / manually flagged */
  const due = pmSlaDue(r);
  if(!due) return '';
  return Date.parse(TODAY+'T00:00:00') > due.getTime() ? PM_SLA_VAL : '';
}
function pmDayName(iso){
  const d = new Date(Date.parse(iso+'T00:00:00'));
  return PM_DAYS[d.getDay()];
}
function pmDmy(iso){ const p = (iso||'').split('-'); return p.length===3 ? p[2]+'/'+p[1]+'/'+p[0] : iso; }
function pmShort(iso){ const p = (iso||'').split('-'); return p.length===3 ? p[2]+' '+MON[parseInt(p[1],10)-1]+' '+p[0].slice(2) : iso; }

function pmPips(){
  const tabs = [['relevant','Relevant'],['today','Today'],['all','All']];
  const out = tabs.map(([k,l])=>`<button class="pm-pill ${PMV.tab===k?'on':''}" data-act="pm-tab" data-t="${k}">${l}
      <span class="pm-cnt">${pmPillCount(k).toLocaleString('en-US')}</span></button>`).join('');
  return out + `<button class="pm-pill book ${PMV.tab==='book'?'on':''}" data-act="pm-tab" data-t="book" title="Bookmarked">
      ${icon('star')}<span class="pm-cnt">${pmPillCount('book')}</span></button>`;
}
function pmMenuHtml(){
  const c = pmStatusCounts(), open = PMV.menu;
  const leaf = (k, child) => `<button class="pm-mi ${child?'child':''} ${PMV.status===k?'on':''}" data-act="pm-status" data-s="${k}">
      <span class="pm-dot" style="background:${PM_ST[k].c}"></span><span class="pm-ml">${PM_ST[k].l}</span>
      <span class="pm-cnt sm">${c[k].toLocaleString('en-US')}</span></button>`;
  const groups = PM_ST_GROUPS.map(([g, label, items])=>`
    <div class="pm-mg">${label}</div>
    ${items.map(k=> k==='action'
      ? `<button class="pm-mi ${PMV.status===k?'on':''}" data-act="pm-status" data-s="${k}">
           <span class="pm-dot" style="background:${PM_ST[k].c}">${icon('clip','i')}</span><span class="pm-ml">${PM_ST[k].l}</span>
           <span class="pm-cnt sm">${c[k].toLocaleString('en-US')}</span></button>
         <div class="pm-kids">${PM_ACTION_KIDS.map(x=>leaf(x,true)).join('')}</div>`
      : leaf(k,false)).join('')}`).join('');
  const slaGroup = `<div class="pm-mg">PM SLA</div>
      <button class="pm-mi ${PMV.status===PM_SLA_KEY?'on':''}" data-act="pm-status" data-s="${PM_SLA_KEY}">
        <span class="pm-dot" style="background:#dc2626"></span><span class="pm-ml">Overdue</span>
        <span class="pm-cnt sm">${c[PM_SLA_KEY].toLocaleString('en-US')}</span></button>`;
  return `<div class="pm-menu ${open?'show':''}" id="pmStatusMenu">
      <button class="pm-all ${PMV.status==='all'?'on':''}" data-act="pm-status" data-s="all">
        <span>All</span><span class="pm-cnt">${c.all.toLocaleString('en-US')}</span></button>
      ${groups}
      ${slaGroup}
    </div>`;
}
function pmChips(){
  const out = [];
  const a = PMV.adv;
  if(a){
    if(flTxt(a.site))  out.push(['site','System Sites',alSiteName(a.site)]);
    if(flTxt(a.loc))   out.push(['loc','Asset Location',flTxt(a.loc)]);
    if(flTxt(a.sec))   out.push(['sec','Asset Section',flTxt(a.sec)]);
    if(flTxt(a.asset)) out.push(['asset','Asset',flTxt(a.asset)]);
    if(flTxt(a.grp))   out.push(['grp','Asset Group',flTxt(a.grp)]);
    if(flTxt(a.sched)) out.push(['sched','Schedule Type',flTxt(a.sched)]);
    if(a.from || a.to) out.push(['range','Date Range',(a.from?pmShort(a.from):'…')+' - '+(a.to?pmShort(a.to):'…')]);
  }
  if(PMV.status!=='all') out.push(['status','Status',pmStatusLabel(PMV.status)]);
  if(!out.length) return '';
  return `<div class="pm-fv"><span class="pm-fv-t">Filtered Values</span>
      <div class="pm-chips">${out.map(([k,l,v])=>`<button class="pm-chip" data-act="pm-chip" data-k="${k}">
        ${l} : ${esc(v)} <span class="x">×</span></button>`).join('')}</div></div>`;
}
function pmPager(pages){
  const out = [], add = n => out.push(`<button class="pg-n ${n===PMV.page?'on':''}" data-act="pm-page" data-p="${n}">${n}</button>`);
  out.push(`<button class="pg-nav" data-act="pm-page" data-p="${PMV.page-1}" ${PMV.page===1?'disabled':''}>Previous</button>`);
  if(pages<=7){ for(let i=1;i<=pages;i++) add(i); }
  else { [1,2,3,4,5].forEach(add); out.push('<span class="pg-gap">…</span>'); add(pages); }
  out.push(`<button class="pg-nav" data-act="pm-page" data-p="${PMV.page+1}" ${PMV.page===pages?'disabled':''}>Next</button>`);
  return out.join('');
}
function pmRegTable(){
  const rows = pmFiltered();
  const total = pmTabRows().length;
  const pages = Math.max(1, Math.ceil(rows.length/PMV.size));
  if(PMV.page > pages) PMV.page = pages;
  const start = (PMV.page-1)*PMV.size, slice = rows.slice(start, start+PMV.size);
  const ar = k => PMV.sort===k ? (PMV.dir>0?'▲':'▼') : '⇅';
  const th = (k,l,w) => `<th class="srt" data-act="pm-sort" data-k="${k}" ${w?`style="width:${w}"`:''}>${l} <span class="ar">${ar(k)}</span></th>`;
  return `<div class="tbl-wrap"><table class="tbl teal pm-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="pm-check-all"></th>
      <th style="width:44px" class="srt" data-act="pm-sort" data-k="idx"># <span class="ar">${ar('idx')}</span></th>
      ${th('no','PM No','118px')}
      ${th('st','Status','112px')}
      ${th('plan','Planned Date','104px')}
      ${th('site','System Sites','112px')}
      ${th('loc','Asset Location','116px')}
      ${th('sec','Asset Section','112px')}
      ${th('grp','Asset Group','150px')}
      ${th('asset','Asset','130px')}
      ${th('sched','Schedule Type','104px')}
      <th style="width:58px">PM SLA</th><th style="width:80px">Timeliness</th><th style="width:96px">On-Hold Reason</th>
    </tr></thead><tbody>
      ${slice.length?slice.map((r,i)=>{
        const s = PM_ST[r.st] || {l:r.st, c:'#7b8aa0'};
        return `<tr>
          <td><input type="checkbox" data-act="pm-check" data-id="${r.id}"></td>
          <td class="num">${start+i+1}</td>
          <td><a class="pm-no" href="#/preventive/report/${encodeURIComponent(r.no)}">${esc(r.no)}</a>
              <button class="pm-star ${PM_BOOK.has(r.id)?'on':''}" data-act="pm-book" data-id="${r.id}"
                title="${PM_BOOK.has(r.id)?'Remove bookmark':'Bookmark this PM'}">${icon('star','i')}</button></td>
          <td><a class="pm-st pm-st-link" style="background:${s.c}" href="${pmStatusHref(r.no, r.st)}"
                title="Open the ${esc(s.l)} page for ${esc(r.no)}">${s.parent||r.st==='open'?icon('play','i'):''}${esc(s.l)}</a></td>
          <td><span class="pm-date">${pmDmy(r.plan)}</span><span class="pm-wk">${pmDayName(r.plan)}</span></td>
          <td>${esc(r.site==='JC'?'Johnson Control':r.site)}</td>
          <td>${esc(r.loc)}</td>
          <td>${esc(r.sec)}</td>
          <td>${esc(r.grp)}</td>
          <td>${esc(r.asset)}</td>
          <td>${esc(r.sched)}</td>
          <td class="muted">${pmSla(r)?`<span class="pm-sla-val">${esc(pmSla(r))}</span>`:''}</td>
          <td class="muted">${esc(r.time||'')}</td>
          <td class="muted">${esc(r.reason||'')}</td>
        </tr>`;}).join(''):`<tr><td colspan="14"><div class="empty">No preventive work matches these filters.</div></td></tr>`}
    </tbody></table></div>
    <div class="pm-foot">
      <div>
        <div>Showing ${rows.length?start+1:0} to ${Math.min(start+PMV.size, rows.length)} of ${rows.length.toLocaleString('en-US')} entries</div>
        ${rows.length!==total?`<div class="pm-foot-2">Filtered from ${total.toLocaleString('en-US')} total entries</div>`:''}
      </div>
      <div class="pg pm-pg">${pmPager(pages)}</div>
    </div>`;
}
function pmPageHtml(){
  const label = PMV.status==='all' ? 'Status' : 'Status · '+pmStatusLabel(PMV.status);
  return `<div class="card pm-card">
    <div class="pm-bar">
      <div class="pm-left">
        <div class="pm-pills">${pmPips()}</div>
        <div class="pm-status-wrap">
          <button class="pm-pill status ${PMV.status!=='all'?'on':''}" data-act="pm-status-toggle">
            ${icon('filter')}<span>${label}</span></button>
          ${pmMenuHtml()}
        </div>
      </div>
      <button class="btn btn-sm pm-filter ${PMV.adv?'has':''}" data-act="pm-open-filter">
        ${icon('filter')}Filter${PMV.adv?'<span class="pm-fdot"></span>':''}</button>
    </div>
    <div class="pm-sla"><span class="pm-sla-dot"></span>SLA colours</div>
    ${pmChips()}
    <div class="set-toolbar" style="padding:2px 0 12px">
      <label class="set-bar">Show
        <select class="inp-mini" data-pm-size>${[16,25,50,100].map(x=>`<option ${x===PMV.size?'selected':''}>${x}</option>`).join('')}</select>
        entries</label>
      <label class="set-bar">Search:
        <input class="inp-mini" data-pm-q value="${esc(PMV.q)}" style="width:190px"></label>
    </div>
    <div id="pmReg">${pmRegTable()}</div>
  </div>`;
}
function refreshPmPage(){ const h = document.getElementById('pmPage'); if(h) h.innerHTML = pmPageHtml(); }
function refreshPmReg(){ const h = document.getElementById('pmReg'); if(h) h.innerHTML = pmRegTable(); }

function pmOpenFilter(){ flOpen('pm'); }
function pmApplyFilter(){ flApply(); }
function handlePmAct(el){
  const act = el.dataset.act;
  switch(act){
    case 'pm-tab': { PMV.tab = el.dataset.t; PMV.page = 1; PMV.menu = false; refreshPmPage(); break; }
    case 'pm-status-toggle': { PMV.menu = !PMV.menu; refreshPmPage(); break; }
    case 'pm-status': { PMV.status = el.dataset.s; PMV.page = 1; PMV.menu = false; refreshPmPage(); break; }
    case 'pm-page': { PMV.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshPmReg(); break; }
    case 'pm-sort': {
      const k = el.dataset.k;
      if(PMV.sort===k) PMV.dir = -PMV.dir; else { PMV.sort = k; PMV.dir = 1; }
      PMV.page = 1; refreshPmReg(); break;
    }
    case 'pm-book': {
      const id = el.dataset.id;
      if(PM_BOOK.has(id)) PM_BOOK.delete(id); else PM_BOOK.add(id);
      refreshPmPage();
      toast(PM_BOOK.has(id) ? 'PM bookmarked' : 'Bookmark removed');
      break;
    }
    case 'pm-chip': {
      const k = el.dataset.k;
      if(k==='status'){ PMV.status = 'all'; PMV.menu = false; }
      else if(k==='range' && PMV.adv){ PMV.adv.from = ''; PMV.adv.to = ''; if(!Object.keys(PMV.adv).some(x=>x!=='by' && PMV.adv[x])) PMV.adv = null; }
      else if(PMV.adv){ PMV.adv[k] = ''; if(!Object.keys(PMV.adv).some(x=>x!=='by' && PMV.adv[x])) PMV.adv = null; }
      PMV.page = 1; refreshPmPage(); break;
    }
    case 'pm-open-filter': pmOpenFilter(); break;
    case 'pm-apply-filter': pmApplyFilter(); break;
    case 'pm-clear-filter': {
      ['pmFSite','pmFLoc','pmFSec','pmFGrp','pmFSched','pmFFrom','pmFTo'].forEach(id=>{
        const e = document.getElementById(id); if(e) e.value = '';
      });
      break;
    }
    case 'pm-check': case 'pm-check-all': break;
    default:
      if(act.indexOf('pm-r-')===0) handlePmrAct(el);
      else if(act.indexOf('pn-')===0) handlePnAct(el);
      break;
  }
}

/* ================= Preventive report (image-47 … image-50) ================= */
const PMR_TIP = 'Here you can add updates, save a linked work order, website link, and attach files. If work order number is pasted in here, it will be saved as linked work order and can be clicked to open the work order.';
const PMR_UPDATES = {};      // pm no -> [{txt,url,file,at}]
const PMR_PICKED = {};       // pm no -> picked file name

function pmrFind(no){ return PM_ROWS.find(r=>r.no===no) || null; }
/* the coloured Status button opens the page for the PM's current stage */
function pmStatusHref(no, st){
  const base = '#/preventive/report/'+encodeURIComponent(no);
  if(st==='assign') return base+'/assign';
  if(['open','draft','hold','progress'].includes(st)) return base+'/open';
  if(st==='confirm') return base+'/confirm';
  if(st && st.indexOf('verify')===0) return base+'/verify';
  if(['ack','rejected','cancelled'].includes(st)) return base;   /* closed or rejected — the report is the record */
  return base+'/assign';
}
/* Previous / Next walk the PM numbers themselves, lowest → highest */
const PM_ORDER = PM_ROWS.map(r=>r.no).sort((a,b)=>{
  const A = a.split('-'), B = b.split('-');
  const sa = parseInt(A[1],10), sb = parseInt(B[1],10);
  if(sa !== sb) return sa - sb;
  return parseInt(A[2],10) - parseInt(B[2],10);
});
/* round 85 — one preventive per system site, on the asset the Asset List keeps for that site,
   in Assign status so it can be picked up straight away. */
/* the register's prev / next order follows the rows that are actually listed */
function pmReorder(){
  PM_ORDER.length = 0;
  PM_ROWS.map(r=>r.no).sort((a,b)=>{
    const A = a.split('-'), B = b.split('-');
    const sa = parseInt(A[1],10), sb = parseInt(B[1],10);
    if(sa !== sb) return sa - sb;
    return parseInt(A[2],10) - parseInt(B[2],10);
  }).forEach(n=>PM_ORDER.push(n));
}
/* the register keeps every work order it has, whatever stage it has reached —
   a PM that leaves Assign stays listed with its new status (round 105).
   A bookmark can still point at a row the demo seed dropped, so the set is swept. */
function pmBookSweep(){
  if(typeof PM_ROWS === 'undefined' || typeof PM_BOOK === 'undefined') return 0;
  let n = 0;
  [...PM_BOOK].forEach(id=>{ if(!PM_ROWS.some(r=>r.id===id)){ PM_BOOK.delete(id); n++; } });
  return n;
}
/* The demo shaping that used to live here — "one preventive per system site" — is gone:
   a real register is never collapsed. */
function pmrIdx(no){ return PM_ROWS.findIndex(r=>r.no===no); }
function pmrGroup(g){ return String(g||'').replace(/\s*\(.*?\)\s*/g,'').split(' ')[0].toUpperCase(); }
function pmrSite(s){ return s==='JC' ? 'Johnson Control' : s; }
function pmrDone(st){ return ['verify','confirm','ack'].includes(st); }
function pmrVerified(st){ return ['verify','confirm','ack'].includes(st); }
function pmrConfirmed(st){ return st==='ack'; }
function pmrKv(l,v){
  return `<div class="pmr-row"><span class="pmr-l">${esc(l)}</span><span class="pmr-c">:</span>
    <span class="pmr-v">${v==null||v===''?'':esc(v)}</span></div>`;
}
function pmrLogo(){
  return `<div class="pmr-logo"><span class="pmr-logo-m">M</span><span class="pmr-logo-t">M-CUBE<small>CMMS</small></span></div>`;
}
function pmrNote(){
  return `<div class="pmr-qr"><span class="pmr-qr-ic">${icon('qr')}</span>
    <small><b>Note:</b><br>QR code will be generated after work order has been confirmed.</small></div>`;
}

function pmReportPage(no, view){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  if(view==='logs') return pmReportLogs(r);
  const st = PM_ST[r.st] || {l:r.st, c:'#7b8aa0'};
  const k = PM_ORDER.indexOf(no);
  const prev = k > 0 ? pmrFind(PM_ORDER[k-1]) : null;
  const next = k >= 0 && k < PM_ORDER.length-1 ? pmrFind(PM_ORDER[k+1]) : null;
  const dis = 'disabled aria-disabled="true"';
  return `<div class="page pmr-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span><span><a href="#/preventive/overview">Preventive</a></span>
      <span>${icon('chev','i')}</span><span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span><b>Report</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Report / Preview</p></div></div>
    <div class="pmr-actions">
      <a class="btn btn-sm pmr-exit" href="#/preventive/list">${icon('chev','i')}Exit</a>
      ${r.st==='ack'
        ? `<span class="btn btn-sm pmr-statuspill" style="background:${st.c};border-color:${st.c};color:#fff">${icon('shield','i')}${esc(st.l)}</span>`
        : `<a class="btn btn-sm pmr-status" style="background:${st.c};border-color:${st.c};color:#fff"
        href="${pmStatusHref(no, r.st)}" title="Assign / status action">${icon('shield','i')}${esc(st.l)}</a>`}
      ${['rejected','cancelled','ack'].includes(r.st) ? ''
        : `<button class="btn btn-sm pmr-cancelbtn" data-act="pm-r-cancel" data-no="${esc(no)}">${icon('x','i')}Cancel</button>`}
      <button class="btn btn-sm" data-act="pm-r-edit" data-no="${esc(no)}">${icon('edit','i')}Edit</button>
      <button class="btn btn-sm" data-act="pm-r-print" data-no="${esc(no)}">${icon('file','i')}Print</button>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}/logs">${icon('clip','i')}Logs Detail</a>
      <button class="btn btn-sm" ${dis}>${icon('send','i')}Resend Notification</button>
      <button class="btn btn-sm" ${dis}>${icon('pen','i')}External Signature</button>
      <button class="btn btn-sm" ${dis}>${icon('alert','i')}Unresolved Findings</button>
      <button class="btn btn-sm" ${dis}>${icon('link','i')}Share</button>
    </div>
    <div class="pmr-nav">
      ${prev?`<a class="btn btn-sm pmr-prev" href="#/preventive/report/${encodeURIComponent(prev.no)}">${icon('chev','i')}Previous</a>`
            :`<button class="btn btn-sm pmr-prev" disabled>${icon('chev','i')}Previous</button>`}
      ${next?`<a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(next.no)}">Next${icon('chev','i')}</a>`
            :`<button class="btn btn-sm" disabled>Next${icon('chev','i')}</button>`}
    </div>
    ${pmrDoc(r)}
    <div class="pmr-side">${pmrUpdatesCard(r)}${pmrTimerCard(r)}</div>
    ${sigRecCard(r)}
  </div>`;
}

/* ---------- what the crew actually entered, phase by phase ----------
   The report never invents values: everything outside Asset Information and the
   planned dates is read back from the Open / Verify / Confirm pages. */
function pmrPoSigs(r){
  const st = PO_DATA[r.no] || {}, s = st.sigs || {};
  return {tech: s.tech || (st.sig && st.sig.data) || '', verify: s.verify || '', confirm: s.confirm || ''};
}
function pmrPoAt(r, role){
  const st = PO_DATA[r.no] || {};
  if(role==='tech' && !(st.sigs && st.sigs.tech) && !(st.sig && st.sig.data)) return '';
  return (st.stamps && st.stamps[role]) || '';
}
function pmrPoWho(r, role){
  const st = PO_DATA[r.no] || {}, sigs = pmrPoSigs(r);
  if(!sigs[role]) return '';
  return (st.who && st.who[role]) || '';
}
/* a datetime-local value printed the way the rest of the app prints stamps */
function pmrStamp(v){
  if(!v) return '';
  const d = new Date(v);
  return isNaN(d.getTime()) ? String(v) : poStamp(d);
}
/* the Working Time list is what the Performance Metrics are read from */
function pmrHoursMins(ms){
  const m = Math.max(0, Math.round(ms/60000));
  return `${Math.floor(m/60)} hour(s) ${m%60} minute(s)`;
}
function pmrSpanMs(t){
  const a = t && t.start ? new Date(t.start) : null, b = t && t.end ? new Date(t.end) : null;
  if(!a || !b || isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
  return Math.max(0, b.getTime() - a.getTime());
}
function pmrWorkingTimes(r){
  return (r.wtimes || []).filter(t=>t && (t.start || t.end || (t.workers||[]).length));
}
function pmrMetrics(r, t){
  const wts = pmrWorkingTimes(r);
  if(wts.length){
    const starts = wts.map(x=>x.start).filter(Boolean).sort();
    const ends   = wts.map(x=>x.end).filter(Boolean).sort();
    const crew = [];
    wts.forEach(x=>(x.workers||[]).forEach(n=>{ if(n && !crew.includes(n)) crew.push(n); }));
    const total = wts.reduce((a,x)=>a + pmrSpanMs(x), 0);
    return {start: pmrStamp(starts[0] || ''), end: pmrStamp(ends[ends.length-1] || ''),
            crew, spent: total ? pmrHoursMins(total) : ''};
  }
  /* nothing recorded in the list — fall back to the Open page timer */
  const crew = (t.workers || []).slice();
  return {start: t.start ? poStamp(t.start) : '', end: t.end ? poStamp(t.end) : '',
          crew, spent: (t.endMs && t.startMs) ? pmrHoursMins(t.endMs - t.startMs) : ''};
}
function pmrMins(ms){
  const mins = Math.round(ms/60000);
  return Math.floor(mins/60)+' Hours '+(mins%60)+' Minutes';
}
function pmrDoc(r){
  const st = poState(r.no), t = PO_TIMERS[r.no] || {workers:[]};
  const met = pmrMetrics(r, t);
  const d = pmDmy(r.plan);
  const sigs = pmrPoSigs(r);
  const tpl = poTpl(r);
  const pics = Object.keys(st.pics||{}).filter(k=>st.pics[k]).map(k=>({n:k, src:st.pics[k]}));
  const started = t.start ? poStamp(t.start) : '';
  const ended = t.end ? poStamp(t.end) : '';
  const spent = t.endMs && t.startMs ? pmrMins(t.endMs - t.startMs) : '';
  const who = t.workers || [];
  const sec = (ttl, ic, body) => `<section class="pmr-sec"><h4 class="pmr-h">${icon(ic)} ${esc(ttl)}</h4>${body}</section>`;
  const sigCol = (label, data, alt) => `<div class="pmr-sigcol"><div class="pmr-signame">${label}</div>
      <div class="pmr-sigline">${data?`<img class="pmr-sigimg" src="${data}" alt="${esc(alt)}">`:''}</div></div>`;
  const clRows = poTaskList(r).map(({t:t2, i}, k)=>{
    const o = (st.tasks||{})[i] || {};
    const val = o.v==null ? '' : String(o.v).split('|').map(x=>x.trim()).filter(Boolean).join(', ');
    return `<div class="pmr-cl-t">${k+1}. ${esc(t2.x)}</div><div class="pmr-cl-r">${esc(val)}</div>`;
  }).join('');
  return `<div class="pmr-doc">
    <div class="pmr-top">${pmrLogo()}${pmrNote()}</div>
    <div class="pmr-title"><h2>PREVENTIVE MAINTENANCE</h2><div class="pmr-no">${esc(r.no)}</div></div>

    ${sec('Asset Information','box', `<div class="pmr-cols">
      <div>${pmrKv('System Sites', pmrSite(r.site))}${pmrKv('Asset Location', r.loc)}${pmrKv('Asset Section', r.sec)}</div>
      <div>${pmrKv('Asset Name', r.asset)}${pmrKv('Asset No', r.asset)}${pmrKv('Group', pmrGroup(r.grp))}</div></div>`)}

    ${sec('Work Order Details','clip', `<div class="pmr-cols">
      <div>${pmrKv('Schedule Type', r.sched)}${pmrKv('Planned Date', d)}${
        pmSla(r) ? `<div class="pmr-row"><span class="pmr-l">PM SLA</span><span class="pmr-c">:</span>
          <span class="pmr-v sla-bad">${esc(pmSla(r))}</span></div>` : ''}
        ${r.gen?pmrKv('Generate Type', r.gen):''}${r.hours?pmrKv('Planned Hours', r.hours+' h'):''}
        ${r.tpl?pmrKv('Checklist Template', r.tpl):''}
        ${pmrKv('Scheduled To Start', d+' 09:00 AM')}${pmrKv('Scheduled To Finish', d+' 05:00 PM')}</div>
      <div>${pmrKv('Consumable', st.much)}${pmrKv('Remarks', st.remarks)}</div></div>`)}

    ${sec('Work Information','user', `<div class="pmr-cols">
      <div>${pmrKv('Assigned by', r.by || '')}${pmrKv('Assigned To', poAssignTo(r).join(', '))}
        ${pmrKv('Completed by', r.cmplBy || pmrPoWho(r,'tech'))}${pmrKv('Form Completed', pmrStamp(r.cmplAt) || pmrPoAt(r,'tech'))}</div>
      <div>${pmrKv('Verified by', r.verBy || pmrPoWho(r,'verify'))}${pmrKv('Verified Date', pmrStamp(r.verAt) || pmrPoAt(r,'verify'))}
        ${pmrKv('Confirmed by', r.cfrBy || pmrPoWho(r,'confirm'))}${pmrKv('Confirmed Date', pmrStamp(r.cfrAt) || pmrPoAt(r,'confirm'))}</div></div>`)}

    ${sec('Performance Metrics','gauge', `<div class="pmr-cols">
      <div>${pmrKv('Start Date', met.start)}${pmrKv('Completed Date', met.end)}
        ${pmrKv('Manpower', met.crew.length ? String(met.crew.length) : '')}${pmrKv('Worker List', met.crew.join(', '))}</div>
      <div>${pmrKv('Duration On-Hold','No Record')}${pmrKv('Time Consumed', met.spent)}
        ${pmrKv('Turnaround Time','No Record')}</div></div>`)}

    ${sec('Signatures','pen', `<div class="pmr-sigs">
      ${sigCol('Technician', sigs.tech, 'Technician signature')}
      ${sigCol('Verifier', sigs.verify, 'Verifier signature')}
      ${sigCol('Confirmer', sigs.confirm, 'Confirmer signature')}
    </div>`)}

    ${sec('Pictures','cam', pics.length
      ? `<div class="pmr-pics">${pics.map(p2=>`<figure class="pmr-pic" data-act="pm-r-lb"
           data-no="${esc(r.no)}" data-n="${esc(p2.n)}" role="button" tabindex="0"
           aria-label="Open Picture ${esc(p2.n)}"><img src="${p2.src}" alt="Picture ${esc(p2.n)}">
           <figcaption>Picture ${esc(p2.n)}</figcaption></figure>`).join('')}</div>`
      : `<div class="pmr-empty">${icon('cam')} No pictures uploaded yet.</div>`)}

    ${sec(r.no+' Checklist','clip', poTaskList(r).length
      ? `<div class="pmr-clname">Checklist Name &nbsp;:&nbsp; <b>${esc(tpl.name)}</b></div>
         <div class="pmr-cl">
           <div class="pmr-cl-h">Task</div><div class="pmr-cl-h">Result</div>
           ${clRows}
         </div>`
      : `<div class="pmr-empty">${icon('clip')} No checklist template attached to this work order.</div>`)}
  </div>`;
}

/* Signature Record — shown from the Verify stage onwards (image-70) */
function sigRecWhen(d){
  const p = n => String(n).padStart(2,'0');
  const m = (typeof MON!=='undefined' && MON[d.getMonth()]) ? MON[d.getMonth()]
          : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
  const h24 = d.getHours(), ap = h24>=12?'PM':'AM', h12 = h24%12===0?12:h24%12;
  return `${p(d.getDate())} ${m} ${d.getFullYear()} - ${p(h12)}:${p(d.getMinutes())} ${ap}`;
}
function sigRecPerson(name){
  const s = STAFF.find(x=>x.name===name);
  return {name: name || '—', role: s ? s.position : 'Technician'};
}
/* the record credits the same person Work Information prints for that step:
   Completed by / Verified by / Confirmed by — typed on the Edit page or captured at signing */
function pmrSigWho(r, role){
  if(role==='tech')   return r.cmplBy || pmrPoWho(r,'tech') || '';
  if(role==='verify') return r.verBy  || pmrPoWho(r,'verify') || '';
  return r.cfrBy || pmrPoWho(r,'confirm') || '';
}
function sigRecRows(r){
  const st = r.st, sigs = pmrPoSigs(r), rows = [];
  /* completion is signed in Open (recorded from Verify on), verification in Verify
     (recorded from Confirm on) and confirmation in Confirm (recorded once acknowledged) */
  if(pmrVerified(st))
    rows.push(['COMPLETION', pmrSigWho(r,'tech'), pmrPoAt(r,'tech'), sigs.tech]);
  if(st === 'confirm' || st === 'ack')
    rows.push(['VERIFICATION', pmrSigWho(r,'verify'), pmrPoAt(r,'verify'), sigs.verify]);
  if(st === 'ack')
    rows.push(['CONFIRMATION', pmrSigWho(r,'confirm'), pmrPoAt(r,'confirm'), sigs.confirm]);
  return rows;
}
function sigRecCard(r){
  const rows = sigRecRows(r);
  if(!rows.length) return '';
  return `<div class="card sigrec">
    <div class="card-h"><h3>${icon('shield','i')} Signature Record</h3>
      <div class="right"><span class="sigrec-badge">${rows.length} Signed</span></div></div>
    <div class="card-b"><div class="sigrec-grid sigrec-grid-${rows.length}">
      ${rows.map(([label,who,when,sig])=>{
        const p = sigRecPerson(who);
        return `<div class="sigrec-item">
        <div class="sigrec-top"><span class="sigrec-tick">${icon('check','i')}</span><span class="sigrec-l">${label}</span></div>
        <div class="sigrec-name">${esc(p.name || '—')}</div>
        <div class="sigrec-role">${esc(p.role)}</div>
        ${sig?`<div class="sigrec-sig"><img src="${sig}" alt="${esc(label)} signature"></div>`:''}
        <div class="sigrec-foot">${icon('clock','i')}${when?('Signed '+esc(when)):'Not signed yet'}</div>
      </div>`;}).join('')}
    </div></div>
  </div>`;
}

function pmrUpdatesCard(r){
  const list = PMR_UPDATES[r.no] || [];
  const picked = PMR_PICKED[r.no];
  return `<div class="card pmr-card">
    <div class="card-h"><h3>${icon('clip','i')} Updates &amp; Attachments
      <span class="pmr-tip" tabindex="0" aria-label="What can I add here?">i<span class="pmr-tipbox">${esc(PMR_TIP)}</span></span></h3></div>
    <div class="card-b">
      ${list.length?`<div class="pmr-ups">${list.map(u=>`<div class="pmr-up">
          <span class="pmr-up-dot"></span>
          <div><div class="pmr-up-t">${u.url?`<a href="${esc(u.url)}" target="_blank" rel="noopener">${esc(u.txt)}</a>`:esc(u.txt)}</div>
          <div class="pmr-up-m">${esc(u.at)}${u.file?` · ${u.fileId?`<button type="button" class="att-link" data-act="att-preview" data-id="${esc(u.fileId)}" data-name="${esc(u.file)}">${esc(u.file)}</button>`:`${esc(u.file)} <span class="att-unavailable">(re-upload to preview)</span>`}`:''}</div></div></div>`).join('')}</div>`:''}
      <input class="inp" id="pmrUpd" placeholder="Add update, link work order, or website URL…" autocomplete="off">
      <div class="pmr-urow">
        <button class="pmr-drop" data-act="pm-r-pick" data-no="${esc(r.no)}" type="button">
          <span class="pmr-drop-ic">${icon('link','i')}</span>
          <span class="pmr-drop-t">${picked?esc(picked):'Click or drag to upload'}</span></button>
        <input type="file" id="pmrFile" class="pmr-file" data-pmr-file="${esc(r.no)}" aria-label="Attach a file">
        <button class="btn btn-primary pmr-save" data-act="pm-r-save-upd" data-no="${esc(r.no)}">${icon('check','i')}Save</button>
      </div>
    </div></div>`;
}

function pmrHm(ms){
  if(!ms || ms < 0) return '—';
  const mins = Math.round(ms/60000);
  return Math.floor(mins/60)+'h '+(mins%60)+'m';
}
/* Multiple Timer — the same people the Assign page chose. Before anyone works on the
   PM the card is just the total; once it is In Progress it shows the empty timer
   skeleton; once the clock runs or a worker is on it, the real values. */
function pmrTimerCard(r){
  const wts = (r.wtimes || []).filter(x=>x && (x.start || x.end || (x.workers||[]).length));
  if(wts.length) return pmrTimerList(r, wts);
  const t = PO_TIMERS[r.no] || {workers:[]};
  const assigned = poAssignTo(r);
  const workers = assigned.length ? assigned : ((t.workers||[]).slice());
  const started = !!(t.start || t.startMs);
  const ms = poElapsed(t);
  const total = ms > 0 ? pmrHm(ms) : '—';
  const bare = (r.st === 'assign' || r.st === 'open') && !started && !(t.workers||[]).length;
  const row = n => `<div class="pmr-worker${n?'':' ghost'}">
      ${n?`<span class="avatar">${esc(initials(n))}</span>`:''}
      <span class="pmr-wn">${n?esc(n):'—'}</span>
      <span class="pmr-wminus" aria-hidden="true">−</span></div>`;
  const rows = workers.length ? workers.map(row).join('') : row('');
  return `<div class="card pmr-card pmr-timercard${bare?' bare':''}">
    <div class="card-h"><h3>${icon('clock','i')} Multiple Timer</h3></div>
    <div class="card-b">
      ${bare ? '' : `<div class="pmr-timer-h">
        <span class="pmr-timer-ic">${icon('users','i')}</span>
        <div style="flex:1;min-width:0">${rows}</div>
      </div>
      <div class="pmr-times">
        <div class="pmr-time"><span>START</span><b>${esc(poStamp(t.start) || '—')}</b></div>
        <div class="pmr-time"><span>END</span><b>${esc(poStamp(t.end) || '—')}</b></div>
      </div>`}
      <div class="pmr-total"><span>${icon('clock','i')} TOTAL TIME CONSUMED</span><b>${total}</b></div>
    </div></div>`;
}

/* the Multiple Timer is the Edit page's Working Time list, one block per entry */
function pmrWtSpan(t){
  const a = t.start ? new Date(t.start) : null, b = t.end ? new Date(t.end) : null;
  if(!a || !b || isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
  return Math.max(0, b.getTime() - a.getTime());
}
function pmrTimerList(r, wts){
  const block = (t, i) => {
    const who = (t.workers || []);
    const ms = pmrWtSpan(t), hh = ms ? pmrHm(ms) : '—';
    return `<div class="pmr-wt">
      <div class="pmr-wt-h"><span class="pmr-wt-n">Working Time ${i+1}</span>
        <span class="pmr-wt-hm">${hh}</span></div>
      <div class="pmr-times">
        <div class="pmr-time"><span>START</span><b>${esc(pmrStamp(t.start) || '—')}</b></div>
        <div class="pmr-time"><span>END</span><b>${esc(pmrStamp(t.end) || '—')}</b></div>
      </div>
      <div class="pmr-wlab">WORKER LIST</div>
      ${who.length ? who.map(n=>`<div class="pmr-worker">
          <span class="avatar">${esc(initials(n))}</span><span class="pmr-wn">${esc(n)}</span></div>`).join('')
        : `<div class="pmr-worker ghost"><span class="pmr-wn">—</span></div>`}
    </div>`;
  };
  const totalMs = wts.reduce((a,t)=>a + pmrWtSpan(t), 0);
  return `<div class="card pmr-card pmr-timercard">
    <div class="card-h"><h3>${icon('clock','i')} Multiple Timer</h3>
      <div class="right"><span class="pmr-tcount">${wts.length} Working Time${wts.length===1?'':'s'}</span></div></div>
    <div class="card-b">
      <div class="pmr-wts">${wts.map(block).join('')}</div>
      <div class="pmr-total"><span>${icon('clock','i')} TOTAL TIME CONSUMED</span>
        <b>${totalMs ? pmrHm(totalMs) : '—'}</b></div>
    </div></div>`;
}

/* ================= Preventive — the activity log behind every PM (image-1) =================
   Every action that touches a work order writes a card: who, when, from which page,
   and one line per field that actually changed — "Complete By: Empty → M.Harith".
   The diff is taken around the whole action, so a status page, the Open page and the
   Edit page all report the same way without each one having to remember to log. */
const PM_LOG = {};                 /* work order no → [{at, who, src, title, rows:[{k,from,to,kind}]}] */
const PMLV = {q:'', range:'', sort:'newest', size:15, page:1};

function pmlogAt(d){
  if(!d) return '';
  const p = n => String(n).padStart(2,'0');
  const h24 = d.getHours(), ap = h24 >= 12 ? 'PM' : 'AM', h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} · ${h12}:${p(d.getMinutes())} ${ap}`;
}
function pmlogActor(){
  const s = (typeof authStaff === 'function') ? authStaff() : null;
  return {name: s ? s.name : pmUser(), user: s ? s.username : 'system'};
}
function pmlogSrc(){
  const h = String(location.hash || '');
  if(/\/edit(\/|$)/.test(h)) return 'Web (Edit page)';
  if(/\/open(\/|$)/.test(h)) return 'Web (Open page)';
  if(/\/verify(\/|$)/.test(h)) return 'Web (Verify page)';
  if(/\/confirm(\/|$)/.test(h)) return 'Web (Confirm page)';
  if(/\/ack(\/|$)/.test(h)) return 'Web (Acknowledge page)';
  if(/\/assign(\/|$)/.test(h)) return 'Web (Assign page)';
  if(/\/report\//.test(h)) return 'Web (Report page)';
  return 'Web (List page)';
}
function pmlogVal(v){ return (v === undefined || v === null || String(v).trim() === '') ? '' : String(v); }
/* every fact a card can report, in the order the report reads them */
function pmLogFields(no){
  const r = pmrFind(no); if(!r) return null;
  const st = PO_DATA[no] || {}, tm = PO_TIMERS[no] || {};
  const sigs = st.sigs || {}, who = st.who || {}, stamps = st.stamps || {};
  const f = {};
  f['Status'] = PM_ST[r.st] ? PM_ST[r.st].l : (r.st || '');
  f['Assigned To'] = poAssignTo(r).join(', ') || pmlogVal(r.assign);
  f['Assigned By'] = pmlogVal(r.by);
  f['Planned Date'] = pmlogVal(r.plan);
  f['Schedule Type'] = pmlogVal(r.sched);
  f['Site'] = pmlogVal(r.site);
  f['Location'] = pmlogVal(r.loc);
  f['Section'] = pmlogVal(r.sec);
  f['Asset'] = pmlogVal(r.asset);
  f['Asset Group'] = pmlogVal(r.grp);
  f['Template'] = pmlogVal(r.tpl);
  f['Complete By'] = pmlogVal(r.cmplBy) || pmlogVal(who.tech);
  f['Completed Form Date'] = pmlogVal(r.cmplAt) || pmlogVal(stamps.tech);
  f['Verify By'] = pmlogVal(r.verBy) || pmlogVal(who.verify);
  f['Verify Date'] = pmlogVal(r.verAt) || pmlogVal(stamps.verify);
  f['Confirm By'] = pmlogVal(r.cfrBy) || pmlogVal(who.confirm);
  f['Confirm Date'] = pmlogVal(r.cfrAt) || pmlogVal(stamps.confirm);
  f['Sign Worker Name'] = pmlogVal(who.tech);
  f['Sign Worker Date'] = pmlogVal(stamps.tech);
  f['Sign Verifier Name'] = pmlogVal(who.verify);
  f['Sign Verifier Date'] = pmlogVal(stamps.verify);
  f['Sign Confirmer Name'] = pmlogVal(who.confirm);
  f['Sign Confirmer Date'] = pmlogVal(stamps.confirm);
  f['Sign Worker signature'] = sigs.tech ? 'Added' : '';
  f['Sign Verifier signature'] = sigs.verify ? 'Added' : '';
  f['Sign Confirmer signature'] = sigs.confirm ? 'Added' : '';
  f['Remarks'] = pmlogVal(st.remarks);
  f['Consumable'] = pmlogVal(st.much);
  f['Reason'] = pmlogVal(r.reason);
  const wts = (r.wtimes || []).filter(x=>x && (x.start || x.end));
  f['Working Time'] = wts.map(t=>poStamp(t.start ? new Date(t.start) : null) + ' → ' +
                                poStamp(t.end ? new Date(t.end) : null)).join(' | ');
  f['Workers'] = wts.map(t=>(t.workers || []).join(', ')).filter(Boolean).join(' | ') ||
                 (tm.workers || []).join(', ');
  f['Timer'] = !tm.state || tm.state === 'idle' ? '' : (tm.state === 'running' ? 'Running' : 'Stopped');
  const tasks = poTaskList(r), ans = st.tasks || {};
  let answered = 0;
  tasks.forEach(x=>{
    const v = ans[x.i];
    if(v === undefined || v === null || v === '') return;
    answered++;
    const shown = (typeof v === 'object')
      ? (v.value || v.val || v.v || (v.ok === true ? 'Yes' : v.ok === false ? 'No' : '') || 'done')
      : v;
    f['Checklist — ' + String(x.t.x || ('Item ' + (x.i + 1))).slice(0, 60)] = String(shown);
  });
  f['Checklist'] = tasks.length ? answered + '/' + tasks.length + ' answered' : '';
  const pics = Object.keys(st.pics || {}).filter(k=>st.pics[k]).length;
  f['Pictures'] = pics ? pics + ' attached' : '';
  return f;
}
/* the whole point of the report: only what moved is printed */
function pmLogDiff(before, after){
  if(!before || !after) return [];
  const rows = [];
  Object.keys(after).forEach(k=>{
    const a = pmlogVal(before[k]), b = pmlogVal(after[k]);
    if(a === b) return;
    if(k.indexOf('Sign ') === 0 && k.slice(-10) === ' signature' && !a && b === 'Added'){
      rows.push({k, kind:'note', text:'Added ' + k});
      return;
    }
    rows.push({k, from:a, to:b, kind:'diff'});
  });
  return rows;
}
function pmLogBegin(act, el){
  const pool = ['po-', 'pv-', 'pc-', 'pn-', 'edt-', 'pm-'];
  if(!act || !pool.some(p=>act.indexOf(p) === 0)) return null;
  let no = (el && el.dataset && el.dataset.no) || '';
  if(!no){
    const r = currentRoute();
    no = (r && r.param) || (typeof PO_UI !== 'undefined' && PO_UI.no) || '';
  }
  if(!no || !pmrFind(no)) return null;
  return {no, before: pmLogFields(no), src: pmlogSrc()};
}
function pmLogEnd(lg){
  if(!lg) return;
  const after = pmLogFields(lg.no);
  const rows = pmLogDiff(lg.before, after);
  if(!rows.length) return;
  const who = pmlogActor();
  const edit = lg.src === 'Web (Edit page)';
  pmLogPush(lg.no, {
    at: new Date().toISOString(), name: who.name, user: who.user, src: lg.src,
    title: (edit ? 'Edited work order ' : 'Updated work order ') + lg.no + ' :',
    rows
  });
  try{ storeSoon(); }catch(e){}
}
function pmLogPush(no, entry){
  if(!PM_LOG[no]){
    PM_LOG[no] = [];
    pmLogSeedCreated(no);          /* the first touch keeps the work order's origin */
  }
  PM_LOG[no].unshift(entry);
}
/* a work order with no history yet still gets its first card, so the page is never
   a blank sheet on a fresh demo */
function pmLogSeedCreated(no){
  const r = pmrFind(no); if(!r) return;
  const who = r.by || PM_USER;
  const staff = STAFF.find(s=>s.name === who);
  let at = r.plan ? new Date(r.plan + 'T09:00:00') : new Date();
  /* a work order can never have been created in the future */
  const nowT = new Date();
  if(at.getTime() > nowT.getTime()) at = new Date(nowT.getTime() - 60000);
  pmLogPush(r.no, {
    at: at.toISOString(), name: who, user: staff ? staff.username : who, src: 'Web (List page)',
    title: 'Created work order ' + r.no + ' :',
    rows: [
      {k:'Status', from:'', to:PM_ST[r.st] ? PM_ST[r.st].l : r.st, kind:'diff'},
      {k:'Assigned To', from:'', to:(poAssignTo(r).join(', ') || r.assign || ''), kind:'diff'},
      {k:'Assigned By', from:'', to:who, kind:'diff'},
      {k:'Planned Date', from:'', to:(r.plan || ''), kind:'diff'},
      {k:'Schedule Type', from:'', to:(r.sched || ''), kind:'diff'},
      {k:'Site', from:'', to:(r.site || ''), kind:'diff'},
      {k:'Asset', from:'', to:(r.asset || ''), kind:'diff'}
    ].filter(x=>x.to)
  });
}
function pmLogEnsure(r){
  if(!PM_LOG[r.no]){ PM_LOG[r.no] = []; pmLogSeedCreated(r.no); }
  return PM_LOG[r.no];
}
/* ---------- the page ---------- */
function pmLogFiltered(no){
  const all = (PM_LOG[no] || []).slice();
  let rows = all;
  const q = PMLV.q.trim().toLowerCase(), rg = PMLV.range.trim().toLowerCase();
  if(q) rows = rows.filter(e=>{
    const hay = [e.name, e.user, e.src, e.title, pmlogAt(new Date(e.at))]
      .concat(e.rows.map(r=>r.kind === 'note' ? r.text : (r.k + ' ' + r.from + ' ' + r.to)))
      .join(' ').toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  if(rg) rows = rows.filter(e=>{
    const d = new Date(e.at), p = n=>String(n).padStart(2,'0');
    const dd = `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`;
    return dd.indexOf(rg) >= 0 || e.at.toLowerCase().indexOf(rg) >= 0;
  });
  rows.sort((a,b)=> PMLV.sort === 'oldest' ? String(a.at).localeCompare(String(b.at))
                                           : String(b.at).localeCompare(String(a.at)));
  return rows;
}
function pmlogCard(e){
  const rows = e.rows.map(r=>{
    if(r.kind === 'note') return `<div class="pmlog-row"><span class="pmlog-ar">›</span><span>${esc(r.text)}</span></div>`;
    return `<div class="pmlog-row"><span class="pmlog-ar">›</span><span><span class="pmlog-k">${esc(r.k)}</span>:
      <span class="pmlog-old">${esc(r.from || 'Empty')}</span>
      <span class="pmlog-sep">→</span> <span class="pmlog-new">${esc(r.to || 'Empty')}</span></span></div>`;
  }).join('');
  return `<div class="pmlog-item">
    <span class="pmlog-av">${esc(initials(e.name || e.user))}</span>
    <div class="pmlog-main">
      <div class="pmlog-top">
        <div class="pmlog-l">
          <div class="pmlog-who">${esc(e.user || e.name)}</div>
          <h4>${esc(e.title)}</h4>
        </div>
        <span class="pmlog-at">${esc(pmlogAt(new Date(e.at)))}</span>
      </div>
      <div class="pmlog-src">Source: <b>${esc(e.src || 'Web')}</b></div>
      <div class="pmlog-rows">${rows}</div>
    </div>
  </div>`;
}
function pmlogListHtml(no){
  const rows = pmLogFiltered(no);
  const size = Number(PMLV.size) || 15;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  if(PMLV.page > pages) PMLV.page = pages;
  const from = rows.length ? (PMLV.page - 1) * size : 0;
  const slice = rows.slice(from, from + size);
  if(!slice.length) return {html:'', count:'No Entries', pager:''};
  const pager = pages > 1 ? `<div class="pmlog-pager">
    <button class="pmlog-pg" data-act="pmlog-page" data-n="${PMLV.page - 1}" ${PMLV.page === 1 ? 'disabled' : ''}>Prev</button>
    ${Array.from({length:pages}, (_, i)=>`<button class="pmlog-pg${PMLV.page === i + 1 ? ' on' : ''}"
      data-act="pmlog-page" data-n="${i + 1}">${i + 1}</button>`).join('')}
    <button class="pmlog-pg" data-act="pmlog-page" data-n="${PMLV.page + 1}" ${PMLV.page === pages ? 'disabled' : ''}>Next</button>
  </div>` : '';
  return {
    html: `<div class="pmlog-list">${slice.map(pmlogCard).join('')}</div>${pager}`,
    count: `Showing ${from + 1}–${from + slice.length} of ${rows.length}`
  };
}
function pmlogPaint(){
  const no = currentRoute().param;
  const box = document.getElementById('pmlogBody');
  if(!box) return;
  const out = pmlogListHtml(no);
  box.innerHTML = out.html || `<div class="pmr-logempty">
      <span class="pmr-logempty-ic">${icon('box')}</span><div>No Data Found</div></div>`;
  const cnt = document.getElementById('pmrLogCount');
  if(cnt) cnt.textContent = out.count;
}
function pmReportLogs(r){
  pmLogEnsure(r);
  const out = pmlogListHtml(r.no);
  return `<div class="page pmr-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span><span><a href="#/preventive/overview">Preventive</a></span>
      <span>${icon('chev','i')}</span><span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/report/${encodeURIComponent(r.no)}">Report</a></span><span>${icon('chev','i')}</span><b>Logs</b></div>
    <div class="page-head"><div><h1>Preventive</h1><p>Preventive Log for ${esc(r.no)}</p></div></div>
    <a class="btn btn-sm pn-back" href="#/preventive/report/${encodeURIComponent(r.no)}">${icon('chev','i')}Back</a>
    <div class="card" style="margin-top:14px">
      <div class="card-b">
        <div class="pmr-logfilters">
          <label class="pmr-lf"><span>Search</span>
            <input class="inp" id="pmrLogQ" value="${esc(PMLV.q)}" placeholder="Name, activity, or date"></label>
          <label class="pmr-lf"><span>Date Range</span>
            <input class="inp pmlog-range" id="pmrLogRange" value="${esc(PMLV.range)}" placeholder="Leave blank to show all dates"></label>
          <label class="pmr-lf"><span>Sort by</span>
            <select class="inp" id="pmrLogSort">
              <option value="newest"${PMLV.sort === 'newest' ? ' selected' : ''}>Newest first</option>
              <option value="oldest"${PMLV.sort === 'oldest' ? ' selected' : ''}>Oldest first</option></select></label>
        </div>
        <div class="pmr-logbar">
          <label class="set-bar">Per page
            <select class="inp-mini" id="pmrLogSize">
              ${[15, 25, 50].map(n=>`<option${Number(PMLV.size) === n ? ' selected' : ''}>${n}</option>`).join('')}
            </select></label>
          <span class="pmlog-chip">${icon('grid','i')}Table</span>
          <span class="pmr-logcount" id="pmrLogCount">${out.count}</span>
        </div>
        <div id="pmlogBody">${out.html || `<div class="pmr-logempty">
          <span class="pmr-logempty-ic">${icon('box')}</span><div>No Data Found</div></div>`}</div>
      </div></div></div>`;
}

/* ================= Preventive — edit PM (image-73 / image-74) ================= */
const EDT = {no:null, date:'', time:'12:00', gen:'one', sched:'', hours:'', remarks:'', consumable:'', tpl:'', tasks:[], collapsed:false,
             sigOpen:null, sigW:null, sigV:null,
             /* Details panel — it starts empty, the work order only lends its pool */
             dtBy:'', dtTo:[], dtToOpen:false, dtHours:'', dtTimes:[], dtWOpen:-1,
             /* the six workflow fields this page can now fill in */
             dtCmplBy:'', dtCmplAt:'', dtVerBy:'', dtVerAt:'', dtCfrBy:'', dtCfrAt:''};
function edtTasksFromTpl(code){
  const tpl = code ? TEMPLATES.find(t=>t.code===code) : null;
  if(!tpl) return [];
  return tpl.tasks.filter(t=>t.t!=='subtitle' && t.t!=='break').map(t=>({
    x: t.x || '', type: typeLabelFor(t.t, t.opt), attach: t.attach || ATTACH_OPTS[0],
    remark:'', date:'', file:'', showRemark:false, showDate:false, showFile:false
  }));
}
function edtLoad(r){
  if(EDT.no === r.no) return;
  const tpl = poTpl(r);
  const oneTime = !PM_SCHEDS.includes(r.sched);
  EDT.no = r.no;
  EDT.date = r.plan || '';
  EDT.time = '12:00';
  EDT.gen = oneTime ? 'one' : 'recurring';
  EDT.sched = oneTime ? '' : r.sched;
  EDT.hours = r.hours || '';
  const pst = poState(r.no);                 /* what the technician actually entered wins */
  EDT.remarks = (pst.remarks !== undefined && pst.remarks !== '') ? pst.remarks : (r.remarks || '');
  EDT.consumable = (pst.much !== undefined && pst.much !== '') ? pst.much : (r.consumable || '');
  EDT.tpl = (r.tpl !== undefined && r.tpl !== null) ? (r.tpl || '') : (tpl.code || '');
  const keepEdited = r.editTasks && (r.tpl || '') === EDT.tpl;
  EDT.tasks = (keepEdited ? r.editTasks : tpl.tasks.filter(t=>t.t!=='subtitle' && t.t!=='break')).map(t=>({
    x: t.x || '', type: t.type || typeLabelFor(t.t, t.opt), attach: t.attach || ATTACH_OPTS[0],
    remark:t.remark||'', date:t.date||'', file:t.file||'',
    showRemark:!!t.showRemark, showDate:!!t.showDate, showFile:!!t.showFile}));
  EDT.collapsed = false;
  EDT.sigOpen = null; EDT.sigW = null; EDT.sigV = null;
  EDT.dtBy = ''; EDT.dtTo = []; EDT.dtToOpen = false; EDT.dtHours = ''; EDT.dtWOpen = -1;
  EDT.dtTimes = (r.wtimes || []).map(t=>({start:t.start||'', end:t.end||'', workers:(t.workers||[]).slice()}));
  /* the six fields only ever reload what this page saved — the workflow's own
     capture stays in poState and the Report prefers whichever it finds */
  EDT.dtCmplBy = r.cmplBy || '';  EDT.dtCmplAt = r.cmplAt || '';
  EDT.dtVerBy  = r.verBy  || '';  EDT.dtVerAt  = r.verAt  || '';
  EDT.dtCfrBy  = r.cfrBy  || '';  EDT.dtCfrAt  = r.cfrAt  || '';
}
function edtNext(plan, sched){
  if(!plan || !PM_SCHEDS.includes(sched)) return '';
  const d = new Date(plan + 'T00:00:00');
  if(isNaN(d)) return '';
  if(sched==='Weekly') d.setDate(d.getDate()+7);
  else d.setMonth(d.getMonth() + ({Monthly:1, Quarterly:3, 'Half-Yearly':6, Yearly:12}[sched] || 1));
  return d.toISOString().slice(0,10);
}
function edtSchedValue(){ return EDT.gen==='one' ? 'One Time' : EDT.sched; }
/* the same PM SLA value the list column shows — derived, never stored */
function edtSlaVal(r){
  if(!r) return '—';
  if(PM_SLA_CLOSED.includes(r.st)) return '—';      /* a closed work order stops counting */
  return pmSla(r) || 'On Time';
}
function edtTaskRow(row, i){
  return `<div class="edt-task">
    <span class="npm-drag" aria-hidden="true">≡</span>
    <div class="edt-task-main">
      <textarea class="inp npm-ta" rows="2" data-edt-task="${i}"
        placeholder="Task description">${esc(row.x||'')}</textarea>
      ${typeSelectHtml(row.type, `data-edt-tasktype="${i}"`)}
      <div class="po-tools">
        <button class="po-tool ${row.showRemark?'on':''}" data-act="edt-t-remark" data-i="${i}" title="Task remarks">${icon('clip','i')}</button>
        <button class="po-tool ${row.showDate?'on':''}" data-act="edt-t-date" data-i="${i}" title="Date">${icon('clock','i')}</button>
        <button class="po-tool ${row.showFile?'on':''}" data-act="edt-t-file" data-i="${i}" title="Attachment">${icon('link','i')}</button>
      </div>
      ${row.showRemark?`<textarea class="inp edt-ta" rows="2" data-edt-trem="${i}" placeholder="Task Remarks">${esc(row.remark||'')}</textarea>`:''}
      ${row.showDate?`<input class="inp edt-ta" type="date" data-edt-tdate="${i}" value="${esc(row.date||'')}">`:''}
      ${row.showFile?`<div class="po-tfile"><input type="file" id="edtF${i}" data-edt-tuple="${i}" class="pmr-file">
        <button class="po-tfilebtn" data-act="edt-t-pick" data-i="${i}">${icon('upload','i')}${esc(row.file||'Choose file')}</button></div>`:''}
    </div>
    <button class="npm-del" data-act="edt-rmtask" data-i="${i}" title="Remove task">−</button>
  </div>`;
}
/* A stage only counts when the paperwork behind it is complete: the pair of
   fields, the signature of that phase, every checklist answer, the consumable,
   the remarks and all three pictures. Anything short of that lands in In-Progress. */
function edtJobReady(r, st){
  const list = poTaskList(r);
  const tasks = list.every(x=>{
    const o = (st.tasks || {})[x.i];
    return !!o && o.v != null && String(o.v).trim() !== '' && o.v !== '—';
  });
  const much = String(st.much || '').trim() !== '';
  const rem  = String(st.remarks || '').trim() !== '';
  const pics = [1,2,3].every(n=>!!(st.pics && st.pics[n]));
  return {tasks, much, rem, pics, all: tasks && much && rem && pics};
}
function edtStageOf(r, st){
  if(!r) return '';
  const ready = edtJobReady(r, st).all;
  const sig = st.sigs || {};
  const techOk = ready && !!(r.cmplBy && r.cmplAt && sig.tech);
  const verOk  = techOk && !!(r.verBy && r.verAt && sig.verify);
  const cfrOk  = verOk  && !!(r.cfrBy && r.cfrAt && sig.confirm);
  if(cfrOk) return 'ack';
  if(verOk) return 'confirm';
  if(techOk) return 'verify';
  return '';
}
function edtApplyStatus(r){
  if(!r) return '';
  if(['rejected','cancelled'].includes(r.st)) return '';   /* a closed work order is not reopened */
  const st = poState(r.no);
  const to = edtStageOf(r, st);
  if(to){
    if(r.st !== to) r.st = to;
    return to;
  }
  /* something was filled in, but the job is not finished — it is underway */
  const attempted = !!(r.cmplBy || r.cmplAt || r.verBy || r.verAt || r.cfrBy || r.cfrAt);
  if(attempted && r.st !== 'progress'){ r.st = 'progress'; return 'progress'; }
  return '';
}
/* Details — laid out like image-1: who assigned it and to whom on the left, the
   verifier / confirmer on the right, then planned hours and the working times.
   The panel starts empty; only the fields the client can actually edit carry state. */
function edtDetails(r){
  const pool = pnCandidates(r.site);            /* the same people the Assign page offers */
  const drow = (l, ctl) => `<div class="edt-drow"><span class="edt-dk">${esc(l)}</span><i>:</i>
      <div class="edt-dc">${ctl}</div></div>`;
  const whoSel = (key, cur) => `<select class="inp" data-edt="${key}"><option value="">--</option>
      ${pool.map(s2=>`<option value="${esc(s2.name)}"${cur===s2.name?' selected':''}>${esc(s2.name)}</option>`).join('')}
    </select>`;
  const whenInp = (key, cur) => `<input class="inp" type="datetime-local" data-edt="${key}" value="${esc(cur||'')}">`;
  const chips = (names, act, i) => names.length
    ? names.map(n=>`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(n))}</span>${esc(n)}
        <button class="pn-chip-x" data-act="${act}" data-n="${esc(n)}"${i!==undefined?` data-i="${i}"`:''} aria-label="Remove">×</button></span>`).join('')
    : `<span class="po-wempty">Nobody selected yet.</span>`;
  const rows = (chosen, pickAct, i) => pool.map(s2=>`<button class="pn-row ${chosen.includes(s2.name)?'on':''}"
      data-act="${pickAct}" data-n="${esc(s2.name)}"${i!==undefined?` data-i="${i}"`:''}>
      <span class="pn-av">${esc(initials(s2.name))}</span>
      <span class="pn-rowmain"><span class="pn-user">${esc(s2.name)}</span>
        <span class="pn-name">${esc(s2.position||'Technician')}</span></span>
      ${chosen.includes(s2.name)?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`).join('');
  return `<div class="card edt-details"><div class="card-h"><h3>${icon('file','i')} Details</h3></div><div class="card-b">
    <div class="edt-dgrid">
      <div>
        ${drow('Assigned by', `<select class="inp" data-edt="dtby"><option value="">--</option>
            ${pool.map(s2=>`<option value="${esc(s2.name)}"${EDT.dtBy===s2.name?' selected':''}>${esc(s2.name)}</option>`).join('')}
          </select>`)}
        ${drow('Assigned To', `<div class="po-workers edt-multi ${EDT.dtToOpen?'on':''}" data-act="edt-to-menu">
            ${chips(EDT.dtTo,'edt-to-remove')}
            <span class="pn-caret">${icon('down','i')}</span>
            ${EDT.dtToOpen?`<div class="pn-menu po-wmenu">${rows(EDT.dtTo,'edt-to-pick')}</div>`:''}
          </div>
          <button class="edt-suggest" data-act="edt-to-suggest">${icon('star','i')}Suggest</button>`)}
        ${drow('Completed by', whoSel('dtcmplby', EDT.dtCmplBy))}
        ${drow('Form Completed', whenInp('dtcmplat', EDT.dtCmplAt))}
      </div>
      <div>
        ${drow('Verified by', whoSel('dtverby', EDT.dtVerBy))}
        ${drow('Verified Date', whenInp('dtverat', EDT.dtVerAt))}
        ${drow('Confirmed by', whoSel('dtcfrby', EDT.dtCfrBy))}
        ${drow('Confirmed Date', whenInp('dtcfrat', EDT.dtCfrAt))}
      </div>
    </div>
    <div class="edt-dbottom">
      <div>
        ${drow('Planned Hours', `<input class="inp" data-edt="dthours" value="${esc(EDT.dtHours)}"
            placeholder="${esc(r.hours===undefined||r.hours===''?'0':String(r.hours))}" inputmode="decimal">`)}
        ${drow('Time Consumed', `<b class="edt-dval">No Record</b>`)}
      </div>
      <div class="edt-dwt">
        <button class="edt-wtadd" data-act="edt-wt-add">${icon('plus','i')}Working Time</button>
        ${EDT.dtTimes.length?`<div class="edt-wtlist">${EDT.dtTimes.map((t,i)=>`<div class="edt-wt-item">
            <button class="edt-wt-x" data-act="edt-wt-del" data-i="${i}" aria-label="Remove working time">×</button>
            <div class="edt-wt-grid">
              <label class="edt-wtf"><span>Start :</span>
                <input class="inp" type="datetime-local" data-edt-wt-start="${i}" value="${esc(t.start)}"></label>
              <label class="edt-wtf"><span>End :</span>
                <input class="inp" type="datetime-local" data-edt-wt-end="${i}" value="${esc(t.end)}"></label>
            </div>
            <div class="edt-wt-lab">Worker List :</div>
            <div class="po-workers edt-multi ${EDT.dtWOpen===i?'on':''}" data-act="edt-wt-menu" data-i="${i}">
              ${chips(t.workers,'edt-wt-wremove',i)}
              <span class="pn-caret">${icon('down','i')}</span>
              ${EDT.dtWOpen===i?`<div class="pn-menu po-wmenu">${rows(t.workers,'edt-wt-pick',i)}</div>`:''}
            </div>
          </div>`).join('')}</div>`:''}
      </div>
    </div>
  </div></div>`;
}
function edtSigSlot(title, who, data, slot){
  const ui = {worker:'edw', verifier:'edv', confirmer:'edc'}[slot];
  const open = EDT.sigOpen === slot;
  return `<div class="edt-sig${open?' editing':''}">
    <div class="edt-sig-h"><b>${esc(title)}</b>${who?`<span class="pv-pill">${esc(who)}</span>`:''}</div>
    ${data ? `<img class="po-sigimg" src="${data}" alt="${esc(title)}">`
           : `<div class="pv-nosig">${icon('pen','i')}No signature captured yet.</div>`}
    <button class="btn btn-sm edt-signbtn" data-act="edt-sign" data-slot="${slot}">
      ${icon('pen','i')}${open?'Close Pad':(data?'Edit Signature':'Add Signature')}</button>
    ${open ? `<div class="edt-padwrap"><div class="po-sighead"><b>${data?'Replace the '+esc(title):'Sign Here'}</b>
        ${slot === 'confirmer' ? '' : `<button class="po-usesig" data-act="edt-usesig" data-slot="${slot}"
          ${profSig() ? '' : 'disabled aria-disabled="true" title="No signature saved in your profile"'}
          >${icon('pen','i')}Use my signature</button>`}</div>
      <div class="sigpad"><canvas data-sig="${ui}"></canvas><div class="ph">Sign here</div></div>
      <div class="po-sigfoot">
        <button class="po-sigreset" data-act="edt-sig-clear">${icon('clock','i')}Reset</button>
        <button class="po-sigsave" data-act="edt-sig-save" data-slot="${slot}">${icon('check','i')}${data?'Replace Signature':'Save Signature'}</button>
      </div></div>` : ''}
  </div>`;
}
function edtSignatures(r, st){
  /* the three real phases, reading the very same strokes the workflow captured */
  const crew = poAssignTo(r).join(', ') || poAssigned(r).join(', ');
  const sg = st.sigs || {};
  return `<div class="card"><div class="card-h"><h3>${icon('pen','i')} Signatures</h3></div><div class="card-b">
    <div class="edt-siggrid">
      ${edtSigSlot('Worker Signature', pmrPoWho(r,'tech') || crew, sg.tech, 'worker')}
      ${edtSigSlot('Verifier Signature', pmrPoWho(r,'verify') || r.confirmer || '', sg.verify, 'verifier')}
      ${edtSigSlot('Confirmer Signature', pmrPoWho(r,'confirm') || r.confirmer || '', sg.confirm, 'confirmer')}
    </div>
  </div></div>`;
}
function pmEditPage(no){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  edtLoad(r);
  PO_UI.no = no;                      /* the shared picture picker keys off this */
  const tpl = poTpl(r);
  const oneTime = EDT.gen === 'one';
  const refRow = (l,v) => `<div class="edt-row"><span class="edt-k">${esc(l)}</span><i>:</i><b class="edt-v">${esc(v||'—')}</b></div>`;
  const fldRow = (l, ctl, req, info) => `<div class="edt-row"><span class="edt-k">${esc(l)}${req?'<b class="edt-req">*</b>':''}${info||''}</span><i>:</i><div class="edt-c">${ctl}</div></div>`;
  return `<div class="page edt-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/overview">Preventive</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/report/${encodeURIComponent(no)}">Report</a></span><span>${icon('chev','i')}</span><b>Edit</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Preventive Edit Work</p></div>
      <div class="head-actions"><a class="btn" href="#/preventive/report/${encodeURIComponent(no)}">${icon('chev','i')}Exit</a></div></div>
    <div class="card">
      <div class="card-h"><h3>Edit Work Information</h3>
        <div class="right"><span class="edt-pmno">${esc(r.no)}</span></div></div>
      <div class="card-b">
        <div class="edt-form">
          <div class="edt-col">
            ${refRow('System Sites', pmrSite(r.site))}
            ${refRow('Asset Location', r.loc)}
            ${refRow('Asset Section', r.sec)}
            ${refRow('Group', r.grp)}
            ${refRow('Asset Name', r.asset)}
            <div class="hint edt-hint">The asset binding cannot change after the work order exists — create a new PM for a different asset.</div>
          </div>
          <div class="edt-col">
            ${fldRow('Schedule Type', `<select class="inp${oneTime?' npm-lock':''}" data-edt="sched" ${oneTime?'disabled aria-disabled="true"':''}>
                ${oneTime
                  ? `<option selected>One Time</option>`
                  : `<option value="">--</option>${PM_SCHEDS.map(s=>`<option ${EDT.sched===s?'selected':''}>${esc(s)}</option>`).join('')}`}
              </select>`, true)}
            ${fldRow('Planned Date', `<div class="npm-date">
                <input class="inp" type="date" data-edt="date" value="${esc(EDT.date)}">
                <span class="npm-time">${icon('clock','i')}<input class="inp" type="time" data-edt="time" value="${esc(EDT.time)}"></span>
              </div>`, true)}
            ${fldRow('Scheduled To Start', `<input class="inp edt-ro" value="${esc(pmDmy(r.plan))}" readonly tabindex="-1" aria-readonly="true">`)}
            ${fldRow('Scheduled To Finish', `<input class="inp edt-ro" value="${esc(pmDmy(r.plan))}" readonly tabindex="-1" aria-readonly="true">`)}
            ${fldRow('PM SLA', `<input class="inp edt-ro edt-sla${edtSlaVal(r)==='Overdue'?' bad':''}" value="${esc(edtSlaVal(r))}" readonly tabindex="-1" aria-readonly="true">`)}
            <div class="edt-row"><span class="edt-k">Next Maintenance</span><i>:</i>
              <b class="edt-v">${esc(pmDmy(edtNext(r.plan, r.sched)) || '—')}</b></div>
          </div>
        </div>
        <div class="edt-div"></div>
        <div class="edt-wide"><span class="edt-k">Consumable Part</span><i>:</i>
          <textarea class="inp npm-ta" rows="2" data-edt="consumable">${esc(EDT.consumable||'')}</textarea></div>
        <div class="edt-wide"><span class="edt-k">Remarks</span><i>:</i>
          <textarea class="inp npm-ta" rows="3" data-edt="remarks"
            placeholder="Anything the technician should know">${esc(EDT.remarks)}</textarea></div>
      </div>
    </div>
    <div class="card npm-card"><div class="card-h"><h3>${icon('clip','i')} Checklist</h3>
      ${EDT.tasks.length
        ? `<div class="right"><button class="btn btn-sm npm-collapse" data-act="edt-collapse">
             ${icon('chev','i')}${EDT.collapsed?'Expand list ('+EDT.tasks.length+')':'Collapse list'}</button></div>` : ''}</div>
      <div class="card-b">
        <div class="edt-tplrow">
          <label class="edt-tpllbl">Checklist Template</label>
          <select class="inp" data-edt="tpl">
            <option value="" ${EDT.tpl?'':'selected'}>-- No template --</option>
            ${npmTpls().map(t=>`<option value="${esc(t.code)}" ${EDT.tpl===t.code?'selected':''}>${esc(t.code)} — ${esc(t.name)}</option>`).join('')}
          </select>
        </div>
        ${EDT.tasks.length
          ? (EDT.collapsed ? '' : `<div class="npm-tasks">${EDT.tasks.map((row,i)=>edtTaskRow(row,i)).join('')}</div>
              <button class="btn npm-newtask" data-act="edt-addtask">${icon('plus','i')}Add New Task</button>`)
          : `<div class="empty" style="padding:16px 0">${EDT.tpl?'This template has no tasks.':'Pick a checklist template to build the task list.'}</div>`}
      </div></div>
    ${edtDetails(r)}
    ${edtSignatures(r, poState(no))}
    <div class="card npm-card"><div class="card-h"><h3>${icon('cam','i')} Pictures</h3></div>
      <div class="card-b">${poPicturesCard(r, poState(no), true)}</div></div>
    <div class="edt-updates">${pmrUpdatesCard(r)}</div>
    <div class="edt-actions">
      <button class="po-act edt-del" data-act="edt-delete"><span class="po-act-ic bad">${icon('x','i')}</span>Delete</button>
      <button class="po-act edt-cancelact" data-act="edt-cancel"><span class="po-act-ic warn">${icon('pause','i')}</span>Cancel</button>
      <button class="po-act edt-save" data-act="edt-update"><span class="po-act-ic ok">${icon('check','i')}</span>Update</button>
    </div>
  </div>`;
}
function handleEdtAct(el){
  const act = el.dataset.act;
  const no = EDT.no || (currentRoute().param || '');
  const r = pmrFind(no);
  switch(act){
    case 'edt-collapse': { EDT.collapsed = !EDT.collapsed; renderKeepScroll(); break; }
    case 'edt-addtask': {
      EDT.tasks.push({x:'', type:TASK_TYPES[0].l, attach:ATTACH_OPTS[0]});
      EDT.collapsed = false; renderKeepScroll(); break;
    }
    case 'edt-rmtask': {
      const i = parseInt(el.dataset.i,10);
      if(!isNaN(i)) EDT.tasks.splice(i,1);
      renderKeepScroll(); break;
    }
    case 'edt-t-remark': case 'edt-t-date': case 'edt-t-file': {
      const i = parseInt(el.dataset.i,10), row = EDT.tasks[i];
      if(!row) break;
      if(act==='edt-t-remark') row.showRemark = !row.showRemark;
      if(act==='edt-t-date') row.showDate = !row.showDate;
      if(act==='edt-t-file') row.showFile = !row.showFile;
      renderKeepScroll(); break;
    }
    case 'edt-t-pick': { const f = document.getElementById('edtF'+el.dataset.i); if(f) f.click(); break; }
    case 'edt-to-menu': { EDT.dtToOpen = !EDT.dtToOpen; EDT.dtWOpen = -1; renderKeepScroll(); break; }
    case 'edt-to-pick': {
      const n = el.dataset.n;
      const k = EDT.dtTo.indexOf(n);
      if(k >= 0) EDT.dtTo.splice(k,1); else EDT.dtTo.push(n);
      renderKeepScroll(); break;
    }
    case 'edt-to-remove': {
      const k = EDT.dtTo.indexOf(el.dataset.n);
      if(k >= 0) EDT.dtTo.splice(k,1);
      renderKeepScroll(); break;
    }
    case 'edt-to-suggest': {
      const cand = pnCandidates(r ? r.site : '').filter(s2=>!EDT.dtTo.includes(s2.name))
        .sort((a,b)=>(pnLoadCount(a,'PM')+pnLoadCount(a,'CM')) - (pnLoadCount(b,'PM')+pnLoadCount(b,'CM')));
      if(!cand.length){ toast('Every available staff member is already selected'); break; }
      EDT.dtTo.push(cand[0].name); renderKeepScroll();
      toast('Suggested '+cand[0].name+' — least work on hand'); break;
    }
    case 'edt-wt-add': { EDT.dtTimes.push({start:'', end:'', workers:[]}); EDT.dtWOpen = -1; renderKeepScroll(); break; }
    case 'edt-wt-del': {
      const i = parseInt(el.dataset.i,10);
      if(!isNaN(i)) EDT.dtTimes.splice(i,1);
      EDT.dtWOpen = -1; renderKeepScroll(); break;
    }
    case 'edt-wt-menu': {
      const i = parseInt(el.dataset.i,10);
      EDT.dtWOpen = EDT.dtWOpen===i ? -1 : i;
      EDT.dtToOpen = false; renderKeepScroll(); break;
    }
    case 'edt-wt-pick': {
      const i = parseInt(el.dataset.i,10), t = EDT.dtTimes[i], n = el.dataset.n;
      if(t){
        const k = t.workers.indexOf(n);
        if(k >= 0) t.workers.splice(k,1); else t.workers.push(n);
      }
      renderKeepScroll(); break;
    }
    case 'edt-wt-wremove': {
      const i = parseInt(el.dataset.i,10), t = EDT.dtTimes[i], k = t ? t.workers.indexOf(el.dataset.n) : -1;
      if(t && k >= 0) t.workers.splice(k,1);
      renderKeepScroll(); break;
    }
    case 'edt-sign': {
      const slot = el.dataset.slot;
      if(EDT.sigOpen === slot){ EDT.sigOpen = null; }
      else { EDT.sigOpen = slot; sigPadReset({worker:'edw', verifier:'edv', confirmer:'edc'}[slot]); }
      renderKeepScroll(); break;
    }
    case 'edt-sig-save': {
      const slot = el.dataset.slot;
      const ui = {worker:'edw', verifier:'edv', confirmer:'edc'}[slot];
      const role = {worker:'tech', verifier:'verify', confirmer:'confirm'}[slot];
      const data = sigPadTake(ui);
      if(!data){ toast('Sign in the pad first'); break; }
      const st = poState(no);
      st.sigs[role] = data;
      st.stamps[role] = poStamp(new Date());
      st.who[role] = alogUser();
      if(role==='tech') st.sig.data = data;      /* the Open card keeps showing the worker's stroke */
      EDT.sigOpen = null;
      storeSoon(); renderKeepScroll(); toast('Signature saved'); break;
    }
    case 'edt-usesig': {
      const data = profSig();
      if(!data){ toast('No signature saved in your profile yet'); break; }
      const role = {worker:'tech', verifier:'verify'}[el.dataset.slot];
      if(!role) break;
      const st = poState(no);
      st.sigs[role] = data; st.stamps[role] = poStamp(new Date()); st.who[role] = alogUser();
      if(role === 'tech') st.sig.data = data;
      EDT.sigOpen = null; storeSoon(); renderKeepScroll();
      toast('Signature taken from your profile');
      break; }
    case 'edt-sig-clear': {
      sigPadClear({worker:'edw', verifier:'edv', confirmer:'edc'}[EDT.sigOpen]);
      toast('Pad cleared — draw again, then Save'); break;
    }
    case 'edt-delete': { openPmrDelete(no); break; }
    case 'edt-cancel': { openPmrCancel(no); break; }
    case 'edt-update': {
      if(!r) break;
      const missing = !EDT.date ? 'Planned Date' : (!edtSchedValue() ? 'Schedule Type' : '');
      if(missing){ toast('Fill in '+missing+' first'); break; }
      r.plan = EDT.date;
      r.sched = edtSchedValue();
      r.hours = EDT.dtHours !== '' ? EDT.dtHours : (r.hours || '');   /* blank keeps the stored value */
      if(EDT.dtBy) r.by = EDT.dtBy;
      if(EDT.dtTo.length) r.assignees = EDT.dtTo.slice();
      r.wtimes = EDT.dtTimes.map(t=>({start:t.start, end:t.end, workers:t.workers.slice()}));
      r.cmplBy = EDT.dtCmplBy || ''; r.cmplAt = EDT.dtCmplAt || '';
      r.verBy  = EDT.dtVerBy  || ''; r.verAt  = EDT.dtVerAt  || '';
      r.cfrBy  = EDT.dtCfrBy  || ''; r.cfrAt  = EDT.dtCfrAt  || '';
      const moved = edtApplyStatus(r);      /* form done → Verify, verified → Confirm, confirmed → Ack */
      r.remarks = EDT.remarks;
      r.consumable = EDT.consumable;
      const pst = poState(no);              /* the Report prints these two — keep them in step */
      pst.much = EDT.consumable || '';
      pst.remarks = EDT.remarks || '';
      storeSoon();
      r.tpl = EDT.tpl;
      r.editTasks = EDT.tasks.map(t=>({x:t.x, type:t.type, attach:t.attach,
        remark:t.remark, date:t.date, file:t.file,
        showRemark:t.showRemark, showDate:t.showDate, showFile:t.showFile}));
      toast(moved ? 'Work order '+no+' updated — status '+ (PM_ST[r.st] ? PM_ST[r.st].l : r.st)
                  : 'Work order '+no+' updated');
      location.hash = '#/preventive/list';
      break;
    }
    default: break;
  }
}
/* delete confirmation (image-74) */
function openPmrDelete(no){
  closePmrDelete();
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap';
  el.id = 'pmrDelModal';
  el.innerHTML = `<div class="pmr-modal-back" data-act="pm-r-del-no"></div>
    <div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Delete work order">
      <button class="pmr-modal-x" data-act="pm-r-del-no" aria-label="Close">×</button>
      <div class="pmr-modal-ic">!</div>
      <h3>Delete work order ${esc(no)}?</h3>
      <p>This work order will be permanently deleted. You cannot undo this action.</p>
      <div class="pmr-modal-btns">
        <button class="btn pmr-yes danger" data-act="pm-r-del-yes" data-no="${esc(no)}">Yes, delete it!</button>
        <button class="btn pmr-closebtn" data-act="pm-r-del-no">Close</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>{ const m=document.getElementById('pmrDelModal'); if(m) m.classList.add('show'); });
}
function closePmrDelete(){
  const m = document.getElementById('pmrDelModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}

/* full screen picture viewer — the background or the × closes it */
function closePmLb(){
  const w = document.getElementById('pmrLb');
  if(w){ w.classList.remove('show'); setTimeout(()=>{ if(w.parentNode) w.remove(); }, 150); }
}
function openPmLb(no, n){
  const st = PO_DATA[no];
  const src = st && st.pics ? st.pics[n] : null;
  if(!src) return;
  closePmLb();
  const w = document.createElement('div');
  w.className = 'pmr-lb'; w.id = 'pmrLb';
  w.innerHTML = `<div class="pmr-lb-back" data-act="pm-r-lb-close"></div>
    <img class="pmr-lb-img" src="${src}" alt="Picture ${esc(n)}">
    <button class="pmr-lb-x" data-act="pm-r-lb-close" aria-label="Close picture">×</button>`;
  document.body.appendChild(w);
  requestAnimationFrame(()=>w.classList.add('show'));
}
function openPmrCancel(no){
  closePmrModal();
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap';
  el.id = 'pmrModal';
  el.innerHTML = `<div class="pmr-modal-back" data-act="pm-r-cancel-no"></div>
    <div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Cancel work order">
      <button class="pmr-modal-x" data-act="pm-r-cancel-no" aria-label="Close">×</button>
      <div class="pmr-modal-ic">!</div>
      <h3>Are you sure you want to cancel Work Order ${esc(no)}?</h3>
      <p>This Work Order status will be 'cancelled'.<br>All selected spare part for this work order will be removed and onhand quantity will be restock.</p>
      <textarea id="pmrReason" class="inp pmr-reason" rows="3" placeholder="Please provide a reason for cancellation"></textarea>
      <div class="pmr-modal-btns">
        <button class="btn pmr-yes" data-act="pm-r-cancel-yes" data-no="${esc(no)}">Yes, Cancelled it!</button>
        <button class="btn" data-act="pm-r-cancel-no">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>{ const m=document.getElementById('pmrModal'); if(m) m.classList.add('show'); });
}
function closePmrModal(){
  const m = document.getElementById('pmrModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function handlePmrAct(el){
  const act = el.dataset.act;
  const no = el.dataset.no || (currentRoute().param || '');
  switch(act){
    case 'pm-r-print': break;                       /* blank for now — will print the report to PDF */
    case 'pm-r-lb': { openPmLb(no, el.dataset.n); break; }
    case 'pm-r-lb-close': { closePmLb(); break; }
    case 'pm-r-edit': location.hash = '#/preventive/report/'+encodeURIComponent(no)+'/edit'; break;
    case 'pm-r-cancel': openPmrCancel(no); break;
    case 'pm-r-cancel-no': closePmrModal(); break;
    case 'pm-r-del-no': closePmrDelete(); break;
    case 'pm-r-del-yes': {
      const row = pmrFind(no);
      closePmrDelete();
      if(row){
        const i = PM_ROWS.indexOf(row);
        if(i >= 0) PM_ROWS.splice(i, 1);
        const k = PM_ORDER.indexOf(no);
        if(k >= 0) PM_ORDER.splice(k, 1);
        delete PO_DATA[no]; delete PO_TIMERS[no]; delete PMR_UPDATES[no];
      }
      location.hash = '#/preventive/list';
      toast('Work order '+no+' deleted');
      break;
    }
    case 'pm-r-cancel-yes': {
      const r = pmrFind(no);
      if(r){
        const box = document.getElementById('pmrReason');
        r.st = 'cancelled';
        r.reason = box && box.value ? box.value : 'Cancelled by user';
      }
      closePmrModal();
      render();
      toast('Work order '+no+' cancelled');
      break;
    }
    case 'pm-r-pick': { const f = document.getElementById('pmrFile'); if(f) f.click(); break; }
    case 'pm-r-save-upd': { attSavePm(no, el); break; }
    default: break;
  }
}


/* ================= Preventive — work assign / status action (image-51, image-52) ================= */
const PN_FLOW = [['users','ASSIGN'],['wrench','OPEN'],['shield','VERIFY'],['check','CONFIRM'],['clip','ACKNOWLEDGED']];
const PN_MAX = 5;
const PN = {no:null, open:false, q:'', sel:new Set(), more:false};

function pnFlowIdx(st){
  if(st==='assign') return 0;
  if(['open','draft','hold','progress'].includes(st)) return 1;
  if(st==='verify') return 2;
  if(st==='confirm') return 3;
  if(st==='ack') return 4;
  return -1;
}
function pnLoadCount(s, type){
  return WOS.filter(w=>w.type===type && w.assign===s.name && !['ack','quoted','cancel'].includes(w.status)).length;
}
/* staff that sit on the PM's site first, then staff with access to that site */
function pnCandidates(site){
  const pool = STAFF.filter(s=>s.tier!=='Client');
  const home = pool.filter(s=>s.site===site);
  const viaAccess = pool.filter(s=>s.site!==site && (s.access||[]).includes(site));
  return home.concat(viaAccess);
}
function pnInitials(s){
  const parts = String(s.name||'').replace(/\b(bin|binti|a\/l)\b/gi,'').trim().split(/\s+/);
  const last = parts[parts.length-1] || '';
  return ((s.name||'?')[0] + '.' + last).toUpperCase();
}

function pmAssignPage(no){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  if(PN.no !== no){ PN.no = no; PN.open = false; PN.q = ''; PN.sel = new Set(); PN.more = false; }
  const st = PM_ST[r.st] || {l:r.st, c:'#7b8aa0'};
  const step = pnFlowIdx(r.st);
  const dis = 'disabled aria-disabled="true"';
  const tile = (ic, label, val, cls='') => `<div class="pn-tile ${cls}">
      <span class="pn-tile-ic">${icon(ic)}</span>
      <span class="pn-tile-t"><span class="pn-tile-l">${esc(label)}</span>
      <span class="pn-tile-v">${esc(val||'—')}</span></span></div>`;
  return `<div class="page pn-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/overview">Preventive</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span><b>Assign</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Preventive Work Assign</p></div></div>
    <div class="pn-actions">
      <a class="btn btn-sm pn-back" href="#/preventive/list">${icon('chev','i')}Back</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}/logs">${icon('clip','i')}Logs Detail</a>
    </div>
    ${pnFlowBar(r.st)}
    <div class="pn-grid">
      <div class="pn-col">
        <div class="card pn-card">
          <div class="card-h"><h3>${esc(r.sched)}</h3></div>
          <div class="card-b">
            <div class="pn-tiles">
              ${tile('clip','Work Order',r.no)}
              ${tile('cal','Planned Date',pmDmy(r.plan))}
            </div>
            <div class="pn-sub">${icon('box','i')} Asset Information</div>
            <div class="pn-tiles">
              ${tile('users','System Sites',pmrSite(r.site))}
              ${tile('cam','Location',r.loc)}
              ${tile('layers','Section',r.sec)}
              ${tile('box','Asset',r.asset,'link')}
            </div>
            ${PN.more?`<div class="pn-tiles pn-more">
              ${tile('cog','Asset Group',r.grp)}
              ${tile('cal','Schedule Type',r.sched)}
              ${tile('file','Category',r.grp)}
              ${tile('chart','Remarks',pmrDone(r.st)?'SYNCED':'')}
            </div>`:''}
            <div class="pn-morewrap">
              <button class="pn-morebtn" data-act="pn-more">i ${PN.more?'Hide details':'More Details'}</button>
            </div>
          </div>
        </div>
        <div id="pnPanel">${r.st==='assign' ? pnAssignPanel(r) : `<div class="pn-actioncard pn-pending">
          <div class="pn-ap-h">${icon('alert','i')} ${esc(st.l)} action</div>
          <p class="muted" style="font-size:12.5px;margin:0">The ${esc(st.l)} action panel will be wired up next — for now this page shows the work order, the checklist and the updates.</p>
        </div>`}</div>
      </div>
      <div class="pn-col">
        <div class="card pn-card">
          <div class="card-h"><h3>${icon('clip','i')} Checklist: ${esc(poTpl(r).name)} (${esc(String(r.sched).toUpperCase())})</h3></div>
          <div class="card-b pn-tasks">
            ${poTaskList(r).map((x,k)=>`<div class="pn-task ${k===0?'on':''}">
              <span class="pn-task-n">${k+1}</span><span class="pn-task-t">${esc(x.t.x)}</span></div>`).join('')}
          </div>
        </div>
        ${pmrUpdatesCard(r)}
      </div>
    </div>
  </div>`;
}

function pnAssignPanel(r){
  return `<div class="pn-actioncard">
    <label class="pn-lab" for="pnQ">Assign to:</label>
    <div class="pn-field ${PN.open?'on':''}" data-act="pn-toggle">
      ${PN.sel.size?`<div class="pn-chips">${[...PN.sel].map(id=>{
        const s = STAFF.find(x=>x.userId===id); if(!s) return '';
        return `<span class="pn-chip">${esc(s.name)}<button class="pn-chip-x" data-act="pn-unpick" data-id="${esc(id)}" aria-label="Remove">×</button></span>`;
      }).join('')}</div>`:''}
      <div class="pn-inputrow">
        <input class="pn-input" id="pnQ" data-pn-q value="${esc(PN.q)}" autocomplete="off"
          placeholder="${PN.sel.size?'Add another staff…':'Select staff'}" ${PN.open?'':'readonly'}>
        <span class="pn-caret">${icon('down','i')}</span>
      </div>
      ${PN.open?pnMenuHtml(r):''}
    </div>
    <div class="pn-hint">${PN.sel.size}/${PN_MAX} staff selected · only staff at ${esc(pmrSite(r.site))} can be assigned</div>
    <div class="pn-a-foot">
      <button class="pn-suggest" data-act="pn-suggest"><span class="pn-magic">${icon('star','i')}</span>Suggest</button>
      <span class="pn-a-note">Up to ${PN_MAX} staff per PM</span>
    </div>
    <button class="pn-assign" data-act="pn-assign" data-no="${esc(r.no)}" ${PN.sel.size?'':'disabled'}>
      ${icon('check','i')}Assign</button>
  </div>`;
}
function pnMenuHtml(r){ return `<div class="pn-menu" id="pnMenu">${pnMenuRows(r)}</div>`; }
function pnMenuRows(r){
  const all = pnCandidates(r.site);
  const q = PN.q.trim().toLowerCase();
  const list = all.filter(s=>!q || (s.name+' '+s.username+' '+pnInitials(s)).toLowerCase().includes(q));
  const rows = list.length ? list.map(s=>{
    const pm = pnLoadCount(s,'PM'), cm = pnLoadCount(s,'CM'), busy = (pm+cm)>0;
    const on = PN.sel.has(s.userId);
    return `<button class="pn-row ${on?'on':''}" data-act="pn-pick" data-id="${esc(s.userId)}">
      <span class="pn-av">${esc(initials(s.name))}</span>
      <span class="pn-rowmain">
        <span class="pn-user">${esc(pnInitials(s))}</span>
        <span class="pn-name">${esc(s.name.toUpperCase())}</span>
        <span class="pn-tags">
          ${busy?'<span class="pn-tag busy">Busy</span>':''}
          ${pm?`<span class="pn-tag pm">${icon('clip','i')}PM Action :${pm}</span>`:''}
          ${cm?`<span class="pn-tag cm">${icon('wrench','i')}CM Assign :${cm}</span>`:''}
        </span>
      </span>
      ${on?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`;
  }).join('') : `<div class="pn-empty">No staff at ${esc(pmrSite(r.site))} matched.</div>`;
  return rows;
}
function pnRefresh(){
  const host = document.getElementById('pnPanel');
  if(!host) return;
  const r = pmrFind(PN.no);
  if(r) host.innerHTML = pnAssignPanel(r);
}
function pnPick(id){
  if(PN.sel.has(id)) PN.sel.delete(id);
  else {
    if(PN.sel.size >= PN_MAX){ toast('You can assign up to '+PN_MAX+' staff to a PM'); return; }
    PN.sel.add(id);
  }
  PN.q = ''; PN.open = false; pnRefresh();
}
function handlePnAct(el){
  const act = el.dataset.act;
  switch(act){
    case 'pn-toggle': { PN.open = !PN.open; PN.q = ''; pnRefresh();
      const i = document.getElementById('pnQ'); if(i && PN.open) i.removeAttribute('readonly'); break; }
    case 'pn-more': { PN.more = !PN.more; render(); break; }
    case 'pn-pick': { PN.open = true; pnPick(el.dataset.id); break; }
    case 'pn-unpick': { PN.sel.delete(el.dataset.id); pnRefresh(); break; }
    case 'pn-suggest': {
      const r = pmrFind(PN.no); if(!r) break;
      const cand = pnCandidates(r.site).filter(s=>!PN.sel.has(s.userId))
        .sort((a,b)=>(pnLoadCount(a,'PM')+pnLoadCount(a,'CM')) - (pnLoadCount(b,'PM')+pnLoadCount(b,'CM')));
      if(!cand.length){ toast('Every available staff member is already selected'); break; }
      if(PN.sel.size >= PN_MAX){ toast('You can assign up to '+PN_MAX+' staff to a PM'); break; }
      const pick = cand[0];
      PN.sel.add(pick.userId); pnRefresh();
      toast('Suggested '+pick.name+' — least work on hand');
      break;
    }
    case 'pn-assign': {
      const r = pmrFind(el.dataset.no || PN.no);
      if(!r) break;
      if(!PN.sel.size){ toast('Pick at least one staff member'); break; }
      const names = [...PN.sel].map(id=>{ const s = STAFF.find(x=>x.userId===id); return s ? s.name : id; });
      r.assignees = names.slice();
      r.assign = names[0];
      r.st = 'open';
      PN.sel = new Set(); PN.open = false;
      location.hash = '#/preventive/list';
      toast(names.length>1 ? names.length+' staff assigned — status set to Open'
                           : 'Assigned to '+names[0]+' — status set to Open');
      break;
    }
    default: break;
  }
}


/* ================= Preventive — work open / execute (image-53 … image-62) ================= */
const PO_TIMERS = {};   // pm no -> {state, startMs, endMs, start, end, workers[]}
const PO_DATA   = {};   // pm no -> {much, remarks, tasks{}, pics{}, sig:{open,data}, more}
const PO_UI     = {no:null, wt:false, wmenu:false};

/* the checklist comes from the Settings → Checklist templates; prefer the hand-written ones */
/* re-render without moving the page. Restoring the offset is not enough on its own:
   the panels that open change the height under the cursor, so the position is put
   back as soon as the new markup lands and again on the next two frames, by which
   time the browser has finished its own scroll adjustments. */
function renderKeepScroll(){
  const m = document.querySelector('.main');
  const y = m ? m.scrollTop : 0;
  const wy = window.scrollY || document.documentElement.scrollTop || 0;
  if(m) m.style.scrollBehavior = 'auto';
  render();
  const put = () => {
    const m2 = document.querySelector('.main');
    if(m2){ m2.style.scrollBehavior = 'auto'; m2.scrollTop = y; }
    if(wy) window.scrollTo(0, wy);
  };
  put();
  requestAnimationFrame(()=>{
    put();
    requestAnimationFrame(()=>{
      put();
      const m2 = document.querySelector('.main');
      if(m2){ m2.style.scrollBehavior = ''; m2.scrollTop = y; }
    });
  });
}
function poTpl(r){
  /* a work order created through New PM carries its own template code — honour it,
     including "none picked", instead of guessing from the site */
  const explicit = r && r.tpl !== undefined && r.tpl !== null;
  if(explicit){
    const byCode = r.tpl ? TEMPLATES.find(t=>t.code===r.tpl) : null;
    if(byCode) return byCode;
    if(r.editTasks && r.editTasks.length)
      return {code:r.tpl||'', name:'Custom checklist', custom:true, tasks:r.editTasks.map(t=>({
        t: typeIdFor(t.type), x:t.x, opt: optSetName(t.type)||undefined,
        unit:t.unit, remark:t.remark, date:t.date, file:t.file}))};
    return {code:'', name:'No template', noTpl:true, tasks:[]};
  }
  const curated = TEMPLATES.filter(t=>t && t.tasks && t.tasks.length);
  const want = String((r && r.site) || '').toLowerCase();
  const fits = t => (t.sites||[]).some(s=>s.toLowerCase()===want)
    || String(t.site||'').toLowerCase().split(', ').includes(want);
  return curated.find(fits) || curated.find(t=>t.tasks.length<=17) || curated[0] || TEMPLATES[0];
}
const STRUCT_ROWS = ['subtitle','description','break'];
/* section titles, notes and page breaks are printed but never answered, so they
   are not "tasks" — count the same rows the technician actually fills in */
/* a brand-new checklist row should be something the technician answers */
function tplDefaultType(){ return (TASK_TYPES.find(t=>t.id==='number') || TASK_TYPES[0]).l; }
function tplTaskCount(tpl){
  return (tpl && tpl.tasks ? tpl.tasks : []).filter(k=>!STRUCT_ROWS.includes(k.t)).length;
}
function poTaskList(r){
  /* section titles / notes / page breaks are not answers, and neither is a row that
     carries no task description — those used to print as a numbered blank line */
  return poTpl(r).tasks.map((t,i)=>({t,i}))
    .filter(x=>!STRUCT_ROWS.includes(x.t.t) && String(x.t.x==null ? '' : x.t.x).trim() !== '');
}
function poState(no){
  if(!PO_DATA[no]) PO_DATA[no] = {much:'', remarks:'', tasks:{}, pics:{}, sig:{open:false, data:null}, more:false};
  if(!PO_TIMERS[no]) PO_TIMERS[no] = {state:'idle', startMs:0, endMs:0, start:null, end:null, workers:[]};
  const st = PO_DATA[no];
  /* one signature per role — the technician signs in Open, the verifier in Verify and
     the confirmer in Confirm; they must never overwrite each other */
  if(!st.sigs) st.sigs = {tech:(st.sig && st.sig.data) || '', verify:'', confirm:''};
  if(!st.stamps) st.stamps = {tech:'', verify:'', confirm:''};
  if(!st.who) st.who = {tech:'', verify:'', confirm:''};
  return st;
}
function poSigRole(ui){ return ui==='pv' ? 'verify' : ui==='pc' ? 'confirm' : 'tech'; }
function poSigOf(no, role){
  const st = PO_DATA[no] || {}; const s = st.sigs || {};
  return s[role] || (role==='tech' ? (st.sig && st.sig.data) || '' : '');
}
function poFmt(ms){
  const s = Math.max(0, Math.floor(ms/1000));
  const d = Math.floor(s/86400), h = Math.floor(s%86400/3600), m = Math.floor(s%3600/60), sec = s%60;
  return `${d}d ${h}h ${m}m ${sec}s`;
}
function poStamp(d){
  if(!d) return '';
  const p = n => String(n).padStart(2,'0');
  const h24 = d.getHours(), ap = h24>=12 ? 'PM' : 'AM';
  const h12 = h24%12 === 0 ? 12 : h24%12;
  return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(h12)}:${p(d.getMinutes())} ${ap}`;
}
function poElapsed(t){
  if(t.state==='running') return Date.now()-t.startMs;
  if(t.state==='stopped') return t.endMs-t.startMs;
  return 0;
}
function poAssigned(r){
  const names = (r.assignees&&r.assignees.length) ? r.assignees.slice() : (r.assign?[r.assign]:[]);
  return names.filter(Boolean);
}
/* what the Assign page was actually given — a PM that was never assigned has nobody,
   even when a seeded row still carries a demo name in `assign` */
function poAssignTo(r){
  return ((r && r.assignees) || []).filter(Boolean);
}
function poWorkerPool(r){
  const names = poAssigned(r);
  if(!names.includes(pmUser())) names.push(pmUser());
  return names;
}
function poProgress(r){
  const list = poTaskList(r), st = poState(r.no);
  const done = list.filter(x => { const o = st.tasks[x.i]; return o && o.v && o.v!=='—'; }).length;
  return {done, total:list.length, pct: list.length ? (done/list.length*100) : 0};
}
function pnFlowBar(st){
  const step = pnFlowIdx(st);
  return `<div class="pn-flow">
    ${PN_FLOW.map(([ic,label],k)=>{
      const cls = step<0 ? '' : (k<step?'done':k===step?'now':'');
      return `<div class="pn-step ${cls}"><span class="pn-dot">${icon(ic)}</span><span class="pn-step-l">${label}</span></div>
        ${k<PN_FLOW.length-1?`<span class="pn-line ${step>k?'done':''}"></span>`:''}`;
    }).join('')}</div>`;
}

function pmOpenPage(no){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  PO_UI.no = no;
  const st = poState(no);
  const tpl = poTpl(r);
  const prog = poProgress(r);
  return `<div class="page po-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/overview">Preventive</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span><b>Open</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Preventive Work Open</p></div></div>
    <div class="pn-actions">
      <a class="btn btn-sm pn-back" href="#/preventive/list">${icon('chev','i')}Exit</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a>
      <button class="btn btn-sm" data-act="po-external">${icon('send','i')}External Action</button>
      <button class="btn btn-sm" disabled aria-disabled="true">${icon('alert','i')}Unresolved Findings</button>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}/logs">${icon('clip','i')}Logs Detail</a>
    </div>
    ${pnFlowBar(r.st)}
    <div class="po-grid">
      <div class="po-col">${poWorkOrderCard(r, st)}</div>
      <div class="po-col">
        ${poWorkingTime(r)}
        ${poMuchCard(r, st)}
        ${poChecklistCard(r, tpl, st, prog)}
        ${poSignatureCard(r, st)}
      </div>
      <div class="po-col">${poPicturesCard(r, st, true)}${pmrUpdatesCard(r)}</div>
    </div>
  </div>`;
}

function poWorkOrderCard(r, st){
  const tile = (ic,label,val) => `<div class="pn-tile"><span class="pn-tile-ic">${icon(ic)}</span>
    <span class="pn-tile-t"><span class="pn-tile-l">${esc(label)}</span><span class="pn-tile-v">${esc(val||'—')}</span></span></div>`;
  const assigned = poAssigned(r);
  return `<div class="card pn-card">
    <div class="card-h"><h3>${esc(r.sched)}</h3></div>
    <div class="card-b">
      <div class="pn-tiles">
        ${tile('clip','Work Order', r.no)}
        ${tile('cal','Planned Date', pmDmy(r.plan))}
      </div>
      <div class="pn-sub">${icon('box','i')} Asset Information</div>
      <div class="pn-tiles">
        ${tile('users','System Sites', pmrSite(r.site))}
        ${tile('cam','Location', r.loc)}
        ${tile('layers','Section', r.sec)}
        ${tile('box','Asset', r.asset)}
        ${tile('user','Assign To', assigned.join(', '))}
      </div>
      ${st.more?`<div class="po-more">
        <div class="po-mrow"><span>GROUP</span><b>${esc(r.grp)}</b></div>
        <div class="po-mfield"><span>SCHEDULED TO START</span><div class="po-minput">${esc(pmDmy(r.plan))}</div></div>
        <div class="po-mfield"><span>SCHEDULED TO FINISH</span><div class="po-minput">${esc(pmDmy(r.plan))}</div></div>
      </div>`:''}
      <div class="pn-morewrap"><button class="pn-morebtn" data-act="po-more">i ${st.more?'Hide details':'More Details'}</button></div>
    </div></div>`;
}

function poWorkingTime(r){
  const t = PO_TIMERS[r.no];
  const limit = poWorkerPool(r).length;
  const chips = t.workers.length ? t.workers.map(n=>`<span class="pn-chip po-wchip">
      <span class="po-wav">${esc(initials(n))}</span>${esc(n)}
      <button class="pn-chip-x" data-act="po-wremove" data-n="${esc(n)}" aria-label="Remove">×</button></span>`).join('')
    : `<span class="po-wempty">No worker on this timer yet — starting it adds you automatically.</span>`;
  const btn = t.state==='running'
    ? `<button class="po-timerbtn stop" data-act="po-timer">${icon('pause','i')}Stop Timer</button>`
    : t.state==='stopped'
      ? `<button class="po-timerbtn reset" data-act="po-timer">${icon('clock','i')}Reset Timer</button>`
      : `<button class="po-timerbtn start" data-act="po-timer">${icon('play','i')}Start Timer</button>`;
  if(!PO_UI.wt) return `<div class="po-wt">
      <button class="po-wt-head" data-act="po-wt-toggle">${icon('plus','i')}Add Working Time</button>
    </div>`;
  return `<div class="po-wt on">
    <button class="po-wt-x" data-act="po-wt-toggle" aria-label="Close">×</button>
    ${t.state==='idle'?'':`<div class="po-clock" id="poClock">${icon('clock','i')}<span>${poFmt(poElapsed(t))}</span></div>`}
    ${btn}
    <div class="po-wt-grid">
      <label class="po-f"><span>Start :</span><div class="po-fbox">${esc(poStamp(t.start))}</div></label>
      <label class="po-f"><span>End :</span><div class="po-fbox">${esc(poStamp(t.end))}</div></label>
    </div>
    <div class="po-wlab">Worker List :</div>
    <div class="po-workers ${PO_UI.wmenu?'on':''}" data-act="po-wmenu">
      ${chips}
      <span class="pn-caret">${icon('down','i')}</span>
      ${PO_UI.wmenu?`<div class="pn-menu po-wmenu" id="poWMenu">${poWorkerRows(r)}</div>`:''}
    </div>
    <div class="pn-hint">Up to ${limit} worker${limit===1?'':'s'} — the staff assigned to this PM</div>
  </div>`;
}
function poWorkerRows(r){
  const chosen = PO_TIMERS[r.no].workers;
  const pool = poWorkerPool(r);
  return pool.map(n=>`<button class="pn-row ${chosen.includes(n)?'on':''}" data-act="po-wpick" data-n="${esc(n)}">
    <span class="pn-av">${esc(initials(n))}</span>
    <span class="pn-rowmain"><span class="pn-user">${esc(n)}</span>
      <span class="pn-name">${esc((STAFF.find(s=>s.name===n)||{}).position||'Technician')}</span></span>
    ${chosen.includes(n)?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`).join('')
    || `<div class="pn-empty">Nobody is assigned to this PM yet.</div>`;
}

function poMuchCard(r, st){
  return `<div class="card po-card">
    <div class="card-b">
      <label class="po-lab" for="poMuch">Consumable:</label>
      <textarea class="inp po-ta" id="poMuch" rows="3" data-po-field="much"
        placeholder="Parts or consumables used">${esc(st.much)}</textarea>
      <label class="po-lab" for="poRem" style="margin-top:12px">Remarks:</label>
      <textarea class="inp po-ta" id="poRem" rows="3" data-po-field="remarks"
        placeholder="Anything the next person should know">${esc(st.remarks)}</textarea>
    </div></div>`;
}

/* a Multiple Option task stores the NAME of an option set (e.g. 'GAB'); the
   input must offer that set's values, never the set name itself. */
function poOptionSet(task){
  const name = task.opt ? String(task.opt) : '';
  const set = name ? OPTION_SETS.find(o=>o.name===name) : null;
  if(set) return {name:set.name, mode:set.mode, options:set.options.slice()};
  const inline = name.split('|').map(x=>x.trim()).filter(Boolean);
  if(inline.length > 1) return {name:name, mode:'Single', options:inline};
  return {name:OPTION_SETS[0].name, mode:OPTION_SETS[0].mode,
          options:OPTION_SETS[0].options.slice()};
}
function poChecklistCard(r, tpl, st, prog){
  if(!tpl.tasks.length)
    return `<div class="card po-card"><div class="card-h"><h3>${icon('clip','i')} Checklist${tpl.noTpl?'':' — '+esc(tpl.name)}</h3></div>
      <div class="card-b"><div class="empty" style="padding:14px 0">No checklist template attached to this work order.
        Pick one when the work order is created.</div></div></div>`;
  let n = 0;
  const rows = tpl.tasks.map((task,i)=>{
    if(task.t==='break') return `<div class="po-cl-break"></div>`;
    if(task.t==='subtitle') return `<div class="po-cl-sub">${esc(task.x)}</div>`;
    if(task.t==='description') return `<div class="po-cl-desc">${icon('arrow','i')}${esc(task.x)}</div>`;
    if(String(task.x==null ? '' : task.x).trim()==='') return '';   /* a blank row is not a task */
    n++;
    const o = st.tasks[i] || {};
    const set = task.t==='option' ? poOptionSet(task) : null;
    const multi = !!set && set.mode === 'Multi';
    const picked = multi ? String(o.v||'').split('|').map(x=>x.trim()).filter(Boolean) : [];
    const field = set
      ? (multi
          ? `<div class="po-opts">${set.options.map(v=>
              `<button class="po-opt ${picked.includes(v)?'on':''}" data-act="po-t-opt"
                 data-i="${i}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`
          : `<select class="po-sel" data-po-task="${i}" title="${esc(set.name)}"><option value="">—</option>
              ${set.options.map(v=>`<option ${o.v===v?'selected':''}>${esc(v)}</option>`).join('')}</select>`)
      : task.t==='tick'
        ? `<select class="po-sel" data-po-task="${i}"><option value="">—</option>
            <option ${o.v==='Done'?'selected':''}>Done</option></select>`
      : task.t==='text'
        ? `<input class="po-sel" data-po-task="${i}" placeholder="Type here…" value="${esc(o.v||'')}">`
        : `<div class="po-numwrap"><input class="po-sel" type="number" step="0.01" data-po-task="${i}"
             placeholder="0.0" value="${esc(o.v||'')}"><span>${esc(task.unit||'')}</span></div>`;
    return `<div class="po-task">
      <div class="po-task-h"><span class="po-task-n">${n}</span><span class="po-task-t">${esc(task.x)}</span></div>
      ${field}
      <div class="po-tools">
        <button class="po-tool ${o.remark?'on':''}" data-act="po-t-remark" data-i="${i}" title="Task remarks">${icon('clip','i')}</button>
        <button class="po-tool ${o.date?'on':''}" data-act="po-t-date" data-i="${i}" title="Date">${icon('clock','i')}</button>
        <button class="po-tool ${o.file?'on':''}" data-act="po-t-file" data-i="${i}" title="Attachment">${icon('link','i')}</button>
      </div>
      ${o.showRemark?`<textarea class="inp po-ta" rows="2" data-po-trem="${i}" placeholder="Task Remarks">${esc(o.remark||'')}</textarea>`:''}
      ${o.showDate?`<input class="inp po-ta" type="date" data-po-tdate="${i}" value="${esc(o.date||'')}" placeholder="Date">`:''}
      ${o.showFile?`<div class="po-tfile"><input type="file" id="poF${i}" data-po-tuple="${i}" class="pmr-file">
        <button class="po-tfilebtn" data-act="po-t-pick" data-i="${i}">${icon('upload','i')}${esc(o.file||'Choose file')}</button></div>`:''}
    </div>`;
  }).join('');
  return `<div class="card po-card">
    <div class="card-h"><h3>${icon('clip','i')} Checklist: ${esc(tpl.name)} (${esc(String(r.sched).toUpperCase())})</h3></div>
    <div class="card-b">
      <div class="po-tasks">${rows}</div>
      <div class="po-prog" data-tip="Progress : ${prog.pct.toFixed(2)} %" id="poProg">
        <span style="width:${prog.pct}%"></span>
      </div>
      <div class="po-prog-l">${prog.done}/${prog.total} tasks answered</div>
    </div></div>`;
}

function poSignatureCard(r, st){
  const signed = !!st.sig.data;
  const open = st.sig.open;
  return `<div class="card po-card po-sig">
    <div class="card-h"><h3>${icon('pen','i')} Work Order Signature</h3>
      <div class="right"><button class="po-sigadd" data-act="po-sig-toggle">
        ${signed?icon('edit','i'):icon('plus','i')}${signed?'Edit Signature':'Add Signature'}</button></div></div>
    <div class="card-b">
      ${signed?`<img class="po-sigimg" src="${st.sig.data}" alt="Signature">`:''}
      ${open?`<div class="po-sighead"><b>${signed?'Replace the existing signature':'Sign Here'}</b>
          <button class="po-usesig" data-act="po-usesig" ${profSig()?'':'disabled aria-disabled="true"'}>${icon('pen','i')}Use my signature</button></div>
        <div class="sigpad"><canvas data-sig="po"></canvas><div class="ph">Sign here</div></div>
        <div class="po-sigfoot">
          <button class="po-sigreset" data-act="po-sig-reset">${icon('clock','i')}Reset</button>
          <button class="po-sigsave" data-act="po-sig-save">${icon('check','i')}${signed?'Replace Signature':'Save Signature'}</button>
        </div>`:''}
      <div class="po-sellab">SELECT ACTION</div>
      <div class="po-actions">
        <button class="po-act" data-act="po-action" data-s="draft"><span class="po-act-ic">${icon('clip','i')}</span>Save as draft</button>
        <button class="po-act" data-act="po-action" data-s="hold"><span class="po-act-ic">${icon('pause','i')}</span>On Hold</button>
        <button class="po-act" data-act="po-action" data-s="progress"><span class="po-act-ic teal">${icon('play','i')}</span>In Progress</button>
        <button class="po-act" data-act="po-done" data-s="verify"><span class="po-act-ic ok">${icon('check','i')}</span>Complete</button>
      </div>
    </div></div>`;
}

function poPicturesCard(r, st, canReplace){
  return `<div class="po-pics">${[1,2,3].map(n=>`<div class="po-pic">
      <div class="po-pic-t">${icon('cam','i')}Picture ${n}</div>
      ${st.pics[n]?`<div class="po-pic-wrap"><img src="${st.pics[n]}" alt="Picture ${n}">
          ${canReplace?`<button class="po-pic-replace" data-act="po-pic-pick" data-n="${n}"
              title="Replace Picture ${n}">${icon('upload','i')}Replace</button>`:''}</div>`
        :`<button class="po-picbtn" data-act="po-pic-pick" data-n="${n}">${icon('upload','i')}Upload Picture ${n}</button>`}
      <input type="file" id="poPic${n}" accept="image/*" data-po-pic="${n}" class="pmr-file">
    </div>`).join('')}</div>`;
}

function poSetStatus(no, to){
  const r = pmrFind(no); if(!r) return;
  r.st = to;
  location.hash = '#/preventive/list';
  toast('Work order '+no+' → '+(PM_ST[to]?PM_ST[to].l:to));
}
function handlePoAct(el){
  const act = el.dataset.act;
  const no = PO_UI.no || (currentRoute().param||'');
  const r = pmrFind(no);
  const st = r ? poState(no) : null;
  switch(act){
    case 'po-wt-toggle': { PO_UI.wt = !PO_UI.wt; PO_UI.wmenu = false; renderKeepScroll(); break; }
    case 'po-more': { if(st){ st.more = !st.more; renderKeepScroll(); } break; }
    case 'po-external': toast('External action is not part of this preview yet'); break;
    case 'po-timer': {
      if(!r || !st) break;
      const t = PO_TIMERS[no];
      if(t.state==='idle'){
        t.state='running'; t.startMs=Date.now(); t.start=new Date(); t.end=null;
        const pool = poWorkerPool(r);
        if(!t.workers.includes(pmUser()) && t.workers.length < pool.length) t.workers.push(pmUser());
        r.st = 'progress';
        renderKeepScroll(); toast('Timer started — status set to In Progress');
      } else if(t.state==='running'){
        t.endMs = Date.now(); t.end = new Date(); t.state='stopped';
        renderKeepScroll(); toast('Timer stopped');
      } else {
        t.state='idle'; t.startMs=0; t.endMs=0; t.start=null; t.end=null; t.workers=[];
        renderKeepScroll(); toast('Timer reset');
      }
      break;
    }
    case 'po-wmenu': { if(!PO_UI.wmenu){ PO_UI.wmenu = true; renderKeepScroll(); } break; }
    case 'po-wpick': {
      const t = PO_TIMERS[no], pool = poWorkerPool(r), n = el.dataset.n;
      if(t.workers.includes(n)) t.workers = t.workers.filter(x=>x!==n);
      else if(t.workers.length >= pool.length){ toast('Only '+pool.length+' staff can be on this timer'); break; }
      else t.workers.push(n);
      PO_UI.wmenu = false; renderKeepScroll(); break;
    }
    case 'po-wremove': {
      const t = PO_TIMERS[no];
      t.workers = t.workers.filter(x=>x!==el.dataset.n);
      renderKeepScroll(); break;
    }
    case 'po-t-remark': case 'po-t-date': case 'po-t-file': {
      const i = el.dataset.i, o = st.tasks[i] = st.tasks[i] || {};
      if(act==='po-t-remark') o.showRemark = !o.showRemark;
      if(act==='po-t-date') o.showDate = !o.showDate;
      if(act==='po-t-file') o.showFile = !o.showFile;
      renderKeepScroll(); break;
    }
    case 'po-t-pick': { const f = document.getElementById('poF'+el.dataset.i); if(f) f.click(); break; }
    case 'po-t-opt': {
      const i = el.dataset.i, v = el.dataset.v, o = st.tasks[i] = st.tasks[i] || {};
      const cur = String(o.v||'').split('|').map(x=>x.trim()).filter(Boolean);
      o.v = (cur.includes(v) ? cur.filter(x=>x!==v) : cur.concat(v)).join('|');
      renderKeepScroll(); break;
    }
    case 'po-sig-toggle': {
      st.sig.open = !st.sig.open;           /* opening never touches the stored stroke */
      sigPadReset('po'); renderKeepScroll(); break;
    }
    case 'po-usesig': { const data=profSig(); if(!data||!st)break; st.sigs.tech=data;st.sig.data=data;st.stamps.tech=poStamp(new Date());st.who.tech=alogUser();st.sig.open=false;storeSoon();renderKeepScroll();toast('Signature taken from your profile');break; }
    case 'po-sig-reset': { sigPadClear('po'); toast('Pad cleared — sign again, then Save'); break; }
    case 'po-sig-save': {
      const data = sigPadTake('po');
      if(!data){ toast('Sign in the pad first'); break; }
      st.sigs.tech = data; st.sig.data = data;
      st.stamps.tech = poStamp(new Date());
      st.who.tech = (poAssignTo(r)[0] || poAssigned(r)[0]) || pmUser();
      st.sig.open = false;
      storeSoon(); renderKeepScroll(); toast('Signature saved'); break;
    }
    case 'po-pic-pick': { const f = document.getElementById('poPic'+el.dataset.n); if(f) f.click(); break; }
    case 'po-done': { if(signatureGate('po', no, 'complete')) break; poSetStatus(no, el.dataset.s); break; }
    case 'po-action': { poSetStatus(no, el.dataset.s); break; }
    default: break;
  }
}
function refreshPoProg(){
  const r = pmrFind(PO_UI.no); if(!r) return;
  const p = poProgress(r), bar = document.getElementById('poProg');
  if(bar){ bar.dataset.tip = 'Progress : '+p.pct.toFixed(2)+' %'; if(bar.firstElementChild) bar.firstElementChild.style.width = p.pct+'%'; }
  const l = document.querySelector('.po-prog-l'); if(l) l.textContent = p.done+'/'+p.total+' tasks answered';
}
/* clock ticker */
setInterval(()=>{
  const el = document.getElementById('poClock');
  if(!el) return;
  const t = PO_TIMERS[PO_UI.no];
  if(!t || t.state==='idle') return;
  const s = el.querySelector('span');
  if(s) s.textContent = poFmt(poElapsed(t));
}, 500);


/* ================= Preventive — work verification (image-63 … image-68) ================= */
const PV = {no:null, reason:'', conf:'', confOpen:false, sigOpen:false, more:false};
const PV_RESET = no => { PV.no = no; PV.reason=''; PV.conf=''; PV.confOpen=false; PV.sigOpen=false; PV.more=false; };

function pvDur(t){
  const ms = poElapsed(t);
  if(!ms) return '0 Hours 0 Minutes';
  const mins = Math.round(ms/60000);
  return Math.floor(mins/60)+' Hours '+(mins%60)+' Minutes';
}
function pvTiming(r){
  const t = PO_TIMERS[r.no] || {state:'idle'};
  const done = t.state==='stopped' || t.state==='running';
  return {
    start: t.start ? poStamp(t.start) : (pmrDone(r.st)?pmDmy(r.plan)+' 09:00 AM':'No Record'),
    complete: t.end ? poStamp(t.end) : (pmrDone(r.st)?pmDmy(r.plan)+' 09:08 AM':'No Record'),
    spent: done ? pvDur(t) : (pmrDone(r.st)?'0 Hours 8 Minutes':'No Record'),
    turn: done ? pvDur(t) : (pmrDone(r.st)?'0 Hours 8 Minutes':'No Record'),
    workers: (t.workers && t.workers.length) ? t.workers.join(', ') : poAssigned(r).join(', ') || 'No Record'
  };
}
function pvStaff(){
  return STAFF.filter(s=>s.tier!=='Client').slice().sort((a,b)=>a.name.localeCompare(b.name));
}

function pmVerifyPage(no){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  if(PV.no !== no) PV_RESET(no);
  PO_UI.no = no;                      /* the shared Consumable / Remarks handlers key off this */
  const st = poState(no);
  const tm = pvTiming(r), tpl = poTpl(r);
  const tile = (ic,label,val,cls='') => `<div class="pn-tile ${cls}"><span class="pn-tile-ic">${icon(ic)}</span>
    <span class="pn-tile-t"><span class="pn-tile-l">${esc(label)}</span><span class="pn-tile-v">${esc(val||'—')}</span></span></div>`;
  return `<div class="page pv-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/overview">Preventive</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span><b>Verify</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Preventive Work Verification</p></div></div>
    <div class="pn-actions">
      <a class="btn btn-sm pn-back" href="#/preventive/list">${icon('chev','i')}Exit</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}/logs">${icon('clip','i')}Logs Detail</a>
      <button class="btn btn-sm" data-act="pv-external">${icon('pen','i')}External Signature</button>
    </div>
    ${pnFlowBar(r.st)}
    <div class="po-grid">
      <div class="po-col">
        <div class="card pn-card">
          <div class="card-h"><h3>${esc(r.sched)}</h3></div>
          <div class="card-b">
            <div class="pn-tiles">
              ${tile('clip','Work Order', r.no)}
              ${tile('cal','Planned Date', pmDmy(r.plan))}
            </div>
            <div class="pn-sub">${icon('box','i')} Asset Information</div>
            <div class="pn-tiles">
              ${tile('users','System Sites', pmrSite(r.site))}
              ${tile('cam','Location', r.loc)}
              ${tile('layers','Section', r.sec)}
              ${tile('box','Asset', r.asset)}
              ${tile('user','Assign To', poAssigned(r).join(', '))}
            </div>
            ${PV.more?`<div class="po-more pv-more">
              <div class="po-mrow"><span>GROUP</span><b>${esc(r.grp)}</b></div>
              <div class="po-mrow"><span>SCHEDULED TO START</span><b>${esc(pmDmy(r.plan))}</b></div>
              <div class="po-mrow"><span>SCHEDULED TO FINISH</span><b>${esc(pmDmy(r.plan))}</b></div>
              <div class="po-mrow"><span>ASSIGN TO</span><b>${esc(poAssigned(r).join(', ')||'—')}</b></div>
              <div class="po-mrow"><span>COMPLETED BY</span><b>${esc(st.sig.data ? poAssigned(r).join(', ') : '—')}</b></div>
              <div class="po-mrow"><span>FORM COMPLETED</span><b>${esc(tm.complete||'—')}</b></div>
            </div>`:''}
            <div class="pn-morewrap"><button class="pn-morebtn" data-act="pv-more">i ${PV.more?'Hide details':'More Details'}</button></div>
          </div></div>
        ${pvSignedCard(r, st)}
      </div>
      <div class="po-col">
        ${pvMaintenanceCard(r, tm, st)}
        ${pvChecklistCard(r, tpl, st)}
        ${pvSignatureCard(r, st)}
      </div>
      <div class="po-col">${pvPictures(r, st)}${pmrUpdatesCard(r)}</div>
    </div>
  </div>`;
}

function pvSignedCard(r, st){
  const who = poAssigned(r);
  return `<div class="card pv-signed">
    <div class="card-h"><h3>${icon('pen','i')} Work Order Signatures</h3></div>
    <div class="card-b">
      ${who.length?`<div class="pv-who">${who.map(n=>`<span class="pv-pill">${esc(n)}</span>`).join('')}</div>`:''}
      ${poSigOf(r.no,'tech')
        ? `<img class="po-sigimg" src="${poSigOf(r.no,'tech')}" alt="Technician signature">`
        : `<div class="pv-nosig">${icon('pen','i')}No signature captured yet.</div>`}
    </div></div>`;
}

function pvMaintenanceCard(r, tm, st){
  const cell = (l,v) => `<div class="pv-cell"><span>${esc(l)}</span><b>${esc(v)}</b></div>`;
  return `<div class="card po-card">
    <div class="card-h"><h3>${icon('clip','i')} Maintenance</h3></div>
    <div class="card-b">
      <div class="pv-grid">
        ${cell('START', tm.start)}
        ${cell('COMPLETE', tm.complete)}
        ${cell('TIME CONSUMED', tm.spent)}
        ${cell('TURNAROUND TIME', tm.turn)}
      </div>
      <div class="pv-cell pv-wide"><span>WORKER LIST</span><b>${esc(tm.workers)}</b></div>
      <label class="po-lab" for="pvMuch" style="margin-top:14px">Consumable:</label>
      <textarea class="inp po-ta" id="pvMuch" rows="3" data-po-field="much"
        placeholder="Parts or consumables used">${esc(st.much)}</textarea>
      <label class="po-lab" for="pvRem" style="margin-top:12px">Remarks:</label>
      <textarea class="inp po-ta" id="pvRem" rows="3" data-po-field="remarks"
        placeholder="Anything the next person should know">${esc(st.remarks)}</textarea>
    </div></div>`;
}

function pvChecklistCard(r, tpl, st, extra){
  let n = 0;
  const rows = tpl.tasks.map((task,i)=>{
    if(task.t==='subtitle') return `<div class="po-cl-sub">${esc(task.x)}</div>`;
    if(task.t==='break' || task.t==='description') return '';
    if(String(task.x==null ? '' : task.x).trim()==='') return '';   /* a blank row is not a task */
    n++;
    const o = st.tasks[i] || {};
    return `<div class="pv-task"><span class="po-task-n">${n}</span>
      <span class="pv-task-t">${esc(task.x)}</span>
      ${o.v?`<span class="pv-task-v">${esc(String(o.v).split('|').join(', '))}</span>`:''}</div>`;
  }).join('');
  return `<div class="card po-card">
    <div class="card-h"><h3>${icon('clip','i')} Checklist: ${esc(tpl.name)} (${esc(String(r.sched).toUpperCase())})</h3></div>
    <div class="card-b"><div class="pv-tasks">${rows}</div>${extra||''}</div></div>`;
}

function pvSignatureCard(r, st){
  if(!st.sigs) poState(r.no);
  const signed = !!st.sigs.verify;
  return `<div class="card po-card po-sig pv-sigcard">
    <div class="card-h"><h3>${icon('pen','i')} Work Order Signature</h3>
      <div class="right"><button class="po-sigadd" data-act="pv-sig-toggle">
        ${signed?icon('edit','i'):icon('plus','i')}${signed?'Edit Signature':'Add Signature'}</button></div></div>
    <div class="card-b">
      ${signed?`<img class="po-sigimg" src="${st.sigs.verify}" alt="Signature">`:''}
      ${PV.sigOpen?`<div class="po-sighead"><b>${signed?'Replace the existing signature':'Sign Here'}</b>
          <button class="po-usesig" disabled aria-disabled="true">${icon('pen','i')}Use my signature</button></div>
        <div class="sigpad"><canvas data-sig="pv"></canvas><div class="ph">Sign here</div></div>
        <div class="po-sigfoot">
          <button class="po-sigreset" data-act="pv-sig-reset">${icon('clock','i')}Reset</button>
          <button class="po-sigsave" data-act="pv-sig-save">${icon('check','i')}${signed?'Replace Signature':'Save Signature'}</button>
        </div>`:''}
      <div class="po-actions pv-actions">
        <button class="po-act" data-act="pv-reject-open"><span class="po-act-ic bad">${icon('x','i')}</span>Reject</button>
        <button class="po-act" data-act="pv-action-open"><span class="po-act-ic accent">${icon('check','i')}</span>Action</button>
      </div>
    </div></div>`;
}

function pvPictures(r, st){
  return `<div class="po-pics">${[1,2,3].map(n=>`<div class="po-pic">
      <div class="po-pic-t">${icon('cam','i')}Picture ${n}</div>
      ${st.pics[n]?`<img src="${st.pics[n]}" alt="Picture ${n}">`
        :`<div class="pv-noimg">${icon('cam')}<span>NO IMAGE<br>AVAILABLE</span></div>`}
    </div>`).join('')}</div>`;
}

/* ---------- modals ---------- */
function openPvModal(kind, no){
  closePvModal();
  const r = pmrFind(no);
  if(!r) return;
  const wrap = document.createElement('div');
  wrap.className = 'pmr-modal-wrap pv-modal-wrap';
  wrap.id = 'pvModal';
  wrap.dataset.kind = kind;
  wrap.innerHTML = `<div class="pmr-modal-back" data-act="pv-close"></div>
    <div class="pmr-modal pv-modal" role="dialog" aria-modal="true">
      <button class="pmr-modal-x" data-act="pv-close" aria-label="Close">×</button>
      ${kind==='reject' ? `
        <div class="pmr-modal-ic">!</div>
        <h3>Are you sure to reject Work Order ${esc(no)}?</h3>
        <textarea id="pvReason" class="inp po-ta pv-reason" rows="3"
          placeholder="Give your reason to reject">${esc(PV.reason)}</textarea>
        <div class="pmr-modal-btns">
          <button class="btn pv-reject-yes" id="pvYes" data-act="pv-reject-yes" data-no="${esc(no)}"
            ${PV.reason.trim()?'':'disabled'}>Yes, reject it!</button>
          <button class="btn pv-cancel" data-act="pv-close">Cancel</button>
        </div>`
      : `
        <div class="pmr-modal-ic">!</div>
        <h3>Are you sure?</h3>
        <p class="pv-sub">Verify Work Order to confirm?<br>Select <b>Confirmer</b> to notify :</p>
        ${pvConfHtml()}
        <div class="pmr-modal-btns">
          <button class="btn pv-verify-yes" id="pvYes" data-act="pv-action-yes" data-no="${esc(no)}"
            ${PV.conf?'':'disabled'}>Yes, Verified it!</button>
          <button class="btn pv-cancel" data-act="pv-close">Cancel</button>
        </div>`}
    </div>`;
  document.body.appendChild(wrap);
  requestAnimationFrame(()=>{ const m=document.getElementById('pvModal'); if(m) m.classList.add('show'); });
}
function closePvModal(){
  const m = document.getElementById('pvModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function pvConfHtml(){
  return `<div class="pv-conf ${PV.confOpen?'on':''}">
    <div class="pv-conf-field" data-act="pv-conf-toggle">
      ${PV.conf
        ? `<span class="pn-chip">${esc(PV.conf)}<button class="pn-chip-x" data-act="pv-conf-clear">×</button></span>`
        : `<span class="pv-conf-ph">Select confirmer</span>`}
      <span class="pn-caret">${icon('down','i')}</span>
    </div>
    ${PV.confOpen?`<div class="pv-conf-list" id="pvConfList">
      ${pvStaff().map(s=>`<button class="pn-row ${PV.conf===s.name?'on':''}" data-act="pv-conf-pick" data-n="${esc(s.name)}">
        <span class="pn-av">${esc(initials(s.name))}</span>
        <span class="pn-rowmain"><span class="pn-user">${esc(pnInitials(s))}</span>
          <span class="pn-name">${esc(s.name.toUpperCase())}</span></span>
        ${PV.conf===s.name?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`).join('')}
    </div>`:''}
  </div>`;
}
/* patch the confirmer block + Yes button in place (no fade, no lost focus) */
function pvRefreshModal(){
  const host = document.querySelector('#pvModal .pv-conf');
  if(host){ const tmp = document.createElement('div'); tmp.innerHTML = pvConfHtml(); host.replaceWith(tmp.firstElementChild); }
  const y = document.getElementById('pvYes');
  if(y){ if(PV.conf) y.removeAttribute('disabled'); else y.setAttribute('disabled',''); }
}
function handlePvAct(el){
  const act = el.dataset.act;
  const no = PV.no || (currentRoute().param || '');
  const r = pmrFind(no);
  switch(act){
    case 'pv-external': toast('External signature is not part of this preview yet'); break;
    case 'pv-more': { PV.more = !PV.more; renderKeepScroll(); break; }
    case 'pv-sig-toggle': { PV.sigOpen = !PV.sigOpen; sigPadReset('pv'); renderKeepScroll(); break; }
    case 'pv-sig-reset': { sigPadClear('pv'); toast('Pad cleared — sign again, then Save'); break; }
    case 'pv-sig-save': {
      const data = sigPadTake('pv');
      if(!data){ toast('Sign in the pad first'); break; }
      const s1 = poState(no);
      s1.sigs.verify = data; s1.stamps.verify = poStamp(new Date()); s1.who.verify = pmUser();
      PV.sigOpen = false;
      storeSoon(); renderKeepScroll(); toast('Signature saved'); break;
    }
    case 'pv-reject-open': { PV.reason=''; openPvModal('reject', no); break; }
    case 'pv-action-open': { if(signatureGate('pv', no, 'verify')) break; PV.conf=''; PV.confOpen=false; openPvModal('action', no); break; }
    case 'pv-close': closePvModal(); break;
    case 'pv-conf-toggle': { PV.confOpen = !PV.confOpen; pvRefreshModal(); break; }
    case 'pv-conf-pick': { PV.conf = el.dataset.n; PV.confOpen = false; pvRefreshModal(); break; }
    case 'pv-conf-clear': { PV.conf = ''; PV.confOpen = false; pvRefreshModal(); break; }
    case 'pv-reject-yes': {
      if(!PV.reason.trim()){ toast('Give a reason before rejecting'); break; }
      if(r){ r.st = 'rejected'; r.reason = PV.reason.trim(); }
      closePvModal();
      location.hash = '#/preventive/list';
      toast('Work order '+no+' rejected');
      break;
    }
    case 'pv-action-yes': {
      if(!PV.conf){ toast('Select a confirmer first'); break; }
      if(r){ r.st = 'confirm'; r.confirmer = PV.conf; }
      closePvModal();
      location.hash = '#/preventive/list';
      toast('Work order '+no+' verified — confirm request sent to '+PV.conf);
      break;
    }
    default: break;
  }
}


/* ---------- signature gate: every stage that signs must sign before it confirms ---------- */
function openSignReminder(ui, no, msg){
  closeSignReminder();
  const wrap = document.createElement('div');
  wrap.className = 'pmr-modal-wrap pv-modal-wrap';
  wrap.id = 'signModal';
  wrap.innerHTML = `<div class="pmr-modal-back" data-act="sign-back"></div>
    <div class="pmr-modal pv-modal" role="dialog" aria-modal="true">
      <button class="pmr-modal-x" data-act="sign-close" aria-label="Close">×</button>
      <div class="pmr-modal-ic">!</div>
      <h3>Signature required</h3>
      <p class="pv-sub">${esc(msg)}</p>
      <div class="pmr-modal-btns">
        <button class="btn pv-verify-yes" data-act="sign-now" data-ui="${esc(ui)}" data-no="${esc(no)}">Sign now</button>
        <button class="btn pv-cancel" data-act="sign-close">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  requestAnimationFrame(()=>{ const m=document.getElementById('signModal'); if(m) m.classList.add('show'); });
}
function closeSignReminder(){
  const m = document.getElementById('signModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function handleSignAct(el){
  const act = el.dataset.act;
  if(act==='sign-close' || act==='sign-back'){ closeSignReminder(); return; }
  if(act==='sign-now'){
    const ui = el.dataset.ui, no = el.dataset.no;
    closeSignReminder();
    if(ui==='pv') PV.sigOpen = true;
    else if(ui==='pc') PC.sigOpen = true;
    if(ui==='po'){ PO_UI.no = no; const st = poState(no); if(st) st.sig.open = true; }
    renderKeepScroll();
    requestAnimationFrame(()=>{ const pad = document.querySelector('.sigpad');
      if(pad && pad.scrollIntoView) pad.scrollIntoView({block:'center', behavior:'smooth'}); });
    toast('Sign in the Work Order Signature card, then continue');
  }
}
/* the gate itself */
function signatureGate(ui, no, verb){
  const st = poState(no);
  const role = poSigRole(ui);
  if(st && (st.sigs[role] || (role==='tech' && st.sig.data))) return false;
  openSignReminder(ui, no, 'Please add your signature before you '+verb+' Work Order '+no+'.');
  return true;
}

/* ================= Preventive — work confirmation (image-69) ================= */
const PC = {no:null, reason:'', conf:'', confOpen:false, sigOpen:false, more:false};
const PC_RESET = no => { PC.no = no; PC.reason=''; PC.conf=''; PC.confOpen=false; PC.sigOpen=false; PC.more=false; };

function pcVerifier(r){ const a = poAssigned(r); return a.length ? a.join(', ') : '—'; }
function pcSigCard(title, name, data, alt){
  return `<div class="card pv-signed">
    <div class="card-h"><h3>${icon('pen','i')} ${esc(title)}</h3></div>
    <div class="card-b">
      <div class="pv-who"><span class="pv-pill">${esc(name)}</span></div>
      ${data ? `<img class="po-sigimg" src="${data}" alt="${esc(alt)}">`
        : `<div class="pv-nosig">${icon('pen','i')}Not signed yet.</div>`}
    </div></div>`;
}

function pmConfirmPage(no){
  const r = pmrFind(no);
  if(!r) return notFoundCard('Preventive work order '+no+' not found','#/preventive/list','Back to PM list');
  if(PC.no !== no) PC_RESET(no);
  PO_UI.no = no;                      /* shared Consumable / Remarks handlers key off this */
  const st = poState(no);
  const tm = pvTiming(r), tpl = poTpl(r);
  const verifier = pcVerifier(r);
  const tile = (ic,label,val,cls='') => `<div class="pn-tile ${cls}"><span class="pn-tile-ic">${icon(ic)}</span>
    <span class="pn-tile-t"><span class="pn-tile-l">${esc(label)}</span><span class="pn-tile-v">${esc(val||'—')}</span></span></div>`;
  return `<div class="page pv-page pc-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/overview">Preventive</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/preventive/list">List</a></span><span>${icon('chev','i')}</span><b>Confirm</b></div>
    <div class="page-head"><div><h1>Preventive Maintenance</h1><p>Preventive Work Confirmation</p></div></div>
    <div class="pn-actions">
      <a class="btn btn-sm pn-back" href="#/preventive/list">${icon('chev','i')}Exit</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a>
      <a class="btn btn-sm" href="#/preventive/report/${encodeURIComponent(no)}/logs">${icon('clip','i')}Logs Detail</a>
      <button class="btn btn-sm" data-act="pc-external">${icon('pen','i')}External Signature</button>
    </div>
    ${pnFlowBar(r.st)}
    <div class="po-grid">
      <div class="po-col">
        <div class="card pn-card">
          <div class="card-h"><h3>${esc(r.sched)}</h3></div>
          <div class="card-b">
            <div class="pn-tiles">
              ${tile('clip','Work Order', r.no)}
              ${tile('cal','Planned Date', pmDmy(r.plan))}
            </div>
            <div class="pn-sub">${icon('box','i')} Asset Information</div>
            <div class="pn-tiles">
              ${tile('users','System Sites', pmrSite(r.site))}
              ${tile('cam','Location', r.loc)}
              ${tile('layers','Section', r.sec)}
              ${tile('box','Asset', r.asset)}
              ${tile('user','Assign To', poAssigned(r).join(', '))}
            </div>
            ${PC.more?`<div class="po-more pv-more">
              <div class="po-mrow"><span>GROUP</span><b>${esc(r.grp)}</b></div>
              <div class="po-mrow"><span>SCHEDULED TO START</span><b>${esc(pmDmy(r.plan))}</b></div>
              <div class="po-mrow"><span>SCHEDULED TO FINISH</span><b>${esc(pmDmy(r.plan))}</b></div>
              <div class="po-mrow"><span>ASSIGN TO</span><b>${esc(poAssigned(r).join(', ')||'—')}</b></div>
              <div class="po-mrow"><span>COMPLETED BY</span><b>${esc(poAssigned(r).join(', ')||'—')}</b></div>
              <div class="po-mrow"><span>FORM COMPLETED</span><b>${esc(tm.complete||'—')}</b></div>
              <div class="po-mrow"><span>VERIFIED BY</span><b>${esc(verifier)}</b></div>
              <div class="po-mrow"><span>VERIFIED DATE</span><b>${esc(tm.complete||'—')}</b></div>
            </div>`:''}
            <div class="pn-morewrap"><button class="pn-morebtn" data-act="pc-more">i ${PC.more?'Hide details':'More Details'}</button></div>
          </div></div>
        ${pcSigCard('Worker Signature', st.who.tech || poAssigned(r).join(', ') || '—', st.sigs.tech, 'Worker signature')}
        ${pcSigCard('Verifier Signature', st.who.verify || verifier, st.sigs.verify, 'Verifier signature')}
      </div>
      <div class="po-col">
        ${pvMaintenanceCard(r, tm, st)}
        ${pvChecklistCard(r, tpl, st)}
        ${pcSignatureCard(r, st)}
      </div>
      <div class="po-col">${pvPictures(r, st)}${pmrUpdatesCard(r)}</div>
    </div>
  </div>`;
}

function pcSignatureCard(r, st){
  if(!st.sigs) poState(r.no);
  const signed = !!st.sigs.confirm;
  return `<div class="card po-card po-sig pv-sigcard">
    <div class="card-h"><h3>${icon('pen','i')} Work Order Signature</h3>
      <div class="right"><button class="po-sigadd" data-act="pc-sig-toggle">
        ${signed?icon('edit','i'):icon('plus','i')}${signed?'Edit Signature':'Add Signature'}</button></div></div>
    <div class="card-b">
      ${signed?`<img class="po-sigimg" src="${st.sigs.confirm}" alt="Signature">`:''}
      ${PC.sigOpen?`<div class="po-sighead"><b>${signed?'Replace the existing signature':'Sign Here'}</b>
          <button class="po-usesig" disabled aria-disabled="true">${icon('pen','i')}Use my signature</button></div>
        <div class="sigpad"><canvas data-sig="pc"></canvas><div class="ph">Sign here</div></div>
        <div class="po-sigfoot">
          <button class="po-sigreset" data-act="pc-sig-reset">${icon('clock','i')}Reset</button>
          <button class="po-sigsave" data-act="pc-sig-save">${icon('check','i')}${signed?'Replace Signature':'Save Signature'}</button>
        </div>`:''}
      <div class="po-actions pv-actions">
        <button class="po-act" data-act="pc-reject-open"><span class="po-act-ic bad">${icon('x','i')}</span>Reject</button>
        <button class="po-act" data-act="pc-confirm-open"><span class="po-act-ic accent">${icon('check','i')}</span>Confirm</button>
      </div>
    </div></div>`;
}

/* ---------- modals ---------- */
function openPcModal(kind, no){
  closePcModal();
  const r = pmrFind(no);
  if(!r) return;
  const wrap = document.createElement('div');
  wrap.className = 'pmr-modal-wrap pv-modal-wrap';
  wrap.id = 'pcModal';
  wrap.dataset.kind = kind;
  wrap.innerHTML = `<div class="pmr-modal-back" data-act="pc-close"></div>
    <div class="pmr-modal pv-modal" role="dialog" aria-modal="true">
      <button class="pmr-modal-x" data-act="pc-close" aria-label="Close">×</button>
      ${kind==='reject' ? `
        <div class="pmr-modal-ic">!</div>
        <h3>Are you sure to reject Work Order ${esc(no)}?</h3>
        <textarea id="pcReason" class="inp po-ta pv-reason" rows="3"
          placeholder="Give your reason to reject">${esc(PC.reason)}</textarea>
        <div class="pmr-modal-btns">
          <button class="btn pv-reject-yes" id="pcYes" data-act="pc-reject-yes" data-no="${esc(no)}"
            ${PC.reason.trim()?'':'disabled'}>Yes, reject it!</button>
          <button class="btn pv-cancel" data-act="pc-close">Cancel</button>
        </div>`
      : `
        <div class="pmr-modal-ic">!</div>
        <h3>Are you sure?</h3>
        <p class="pv-sub">Confirm Work Order to acknowledge?<br>Select <b>Confirmer</b> to notify :</p>
        ${pcConfHtml()}
        <div class="pmr-modal-btns">
          <button class="btn pv-verify-yes" id="pcYes" data-act="pc-confirm-yes" data-no="${esc(no)}"
            ${PC.conf?'':'disabled'}>Yes, Confirmed it!</button>
          <button class="btn pv-cancel" data-act="pc-close">Cancel</button>
        </div>`}
    </div>`;
  document.body.appendChild(wrap);
  requestAnimationFrame(()=>{ const m=document.getElementById('pcModal'); if(m) m.classList.add('show'); });
}
function closePcModal(){
  const m = document.getElementById('pcModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function pcConfHtml(){
  return `<div class="pv-conf ${PC.confOpen?'on':''}">
    <div class="pv-conf-field" data-act="pc-conf-toggle">
      ${PC.conf
        ? `<span class="pn-chip">${esc(PC.conf)}<button class="pn-chip-x" data-act="pc-conf-clear">×</button></span>`
        : `<span class="pv-conf-ph">Select confirmer</span>`}
      <span class="pn-caret">${icon('down','i')}</span>
    </div>
    ${PC.confOpen?`<div class="pv-conf-list" id="pcConfList">
      ${pvStaff().map(s=>`<button class="pn-row ${PC.conf===s.name?'on':''}" data-act="pc-conf-pick" data-n="${esc(s.name)}">
        <span class="pn-av">${esc(initials(s.name))}</span>
        <span class="pn-rowmain"><span class="pn-user">${esc(pnInitials(s))}</span>
          <span class="pn-name">${esc(s.name.toUpperCase())}</span></span>
        ${PC.conf===s.name?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`).join('')}
    </div>`:''}
  </div>`;
}
/* patch the confirmer block + Yes button in place (no fade, no lost focus) */
function pcRefreshModal(){
  const host = document.querySelector('#pcModal .pv-conf');
  if(host){ const tmp = document.createElement('div'); tmp.innerHTML = pcConfHtml(); host.replaceWith(tmp.firstElementChild); }
  const y = document.getElementById('pcYes');
  if(y){ if(PC.conf) y.removeAttribute('disabled'); else y.setAttribute('disabled',''); }
}
function handlePcAct(el){
  const act = el.dataset.act;
  const no = PC.no || (currentRoute().param || '');
  const r = pmrFind(no);
  switch(act){
    case 'pc-external': toast('External signature is not part of this preview yet'); break;
    case 'pc-more': { PC.more = !PC.more; renderKeepScroll(); break; }
    case 'pc-sig-toggle': { PC.sigOpen = !PC.sigOpen; sigPadReset('pc'); renderKeepScroll(); break; }
    case 'pc-sig-reset': { sigPadClear('pc'); toast('Pad cleared — sign again, then Save'); break; }
    case 'pc-sig-save': {
      const data = sigPadTake('pc');
      if(!data){ toast('Sign in the pad first'); break; }
      const s2 = poState(no);
      s2.sigs.confirm = data; s2.stamps.confirm = poStamp(new Date()); s2.who.confirm = pmUser();
      PC.sigOpen = false;
      storeSoon(); renderKeepScroll(); toast('Signature saved'); break;
    }
    case 'pc-reject-open': { PC.reason=''; openPcModal('reject', no); break; }
    case 'pc-confirm-open': { if(signatureGate('pc', no, 'confirm')) break; PC.conf=''; PC.confOpen=false; openPcModal('confirm', no); break; }
    case 'pc-close': closePcModal(); break;
    case 'pc-conf-toggle': { PC.confOpen = !PC.confOpen; pcRefreshModal(); break; }
    case 'pc-conf-pick': { PC.conf = el.dataset.n; PC.confOpen = false; pcRefreshModal(); break; }
    case 'pc-conf-clear': { PC.conf = ''; PC.confOpen = false; pcRefreshModal(); break; }
    case 'pc-reject-yes': {
      if(!PC.reason.trim()){ toast('Give a reason before rejecting'); break; }
      if(r){ r.st = 'rejected'; r.reason = PC.reason.trim(); }
      closePcModal();
      location.hash = '#/preventive/list';
      toast('Work order '+no+' rejected');
      break;
    }
    case 'pc-confirm-yes': {
      if(!PC.conf){ toast('Select a confirmer first'); break; }
      if(r){ r.st = 'ack'; r.confirmer = PC.conf; }
      closePcModal();
      location.hash = '#/preventive/list';
      toast('Work order '+no+' confirmed — acknowledgement request sent to '+PC.conf);
      break;
    }
    default: break;
  }
}

function preventiveList(){
  PMV.menu = false;
  return pageHead({crumb:['Preventive','List'], title:'Preventive Maintenance', sub:'List of Preventive Work',
    body:`<div id="pmPage">${pmPageHtml()}</div>`});
}

/* ================= Asset Detail → Maintenance (image-101) ================= */
const MAINT = {
  open:{pm:true, cm:true, scm:true},   /* one flag per panel */
  pick:false,                          /* the date range popover */
  start:'', end:'',                    /* picked, not yet applied */
  from:'', to:'',                      /* applied by View Report */
  q:{pm:'', cm:'', scm:''},
  no:''                                /* which asset the page is showing */
};
function maintResetFor(no){
  if(MAINT.no === no) return;
  MAINT.no = no; MAINT.pick = false;
  MAINT.start = MAINT.end = MAINT.from = MAINT.to = '';
  MAINT.q = {pm:'', cm:'', scm:''};
  MAINT.open = {pm:true, cm:true, scm:true};
}
/* the seeded PM rows are not keyed to an asset number, so every asset gets its own
   stable trio of real PM rows — the numbers stay clickable and consistent */
function maintHash(s){ let h = 7; for(let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i)) % 1000003; return h; }
function maintPmRows(no){
  /* round 85 — the list is one preventive per site, so an asset shows the work that
     really points at it first, then its site's work; the hash walk only pads the rest */
  const own = PM_ROWS.filter(r=>r.asset === no);
  if(own.length) return own.slice(0,3);
  const a = (typeof ASSETS !== 'undefined') ? ASSETS.find(x=>x.no === no) : null;
  const site = a ? anSiteCode(a.site) : '';
  const same = site ? PM_ROWS.filter(r=>r.site === site) : [];
  if(same.length) return same.slice(0,3);
  const h = maintHash(String(no||''));
  const out = [], seen = new Set();
  for(let i=0; out.length<3 && i<PM_ROWS.length; i++){
    const r = PM_ROWS[(h + i*613) % PM_ROWS.length];
    if(!r || seen.has(r.no)) continue;
    if(out.length && out.some(o=>o.st===r.st) && i<30) continue;   /* prefer a mix of statuses */
    seen.add(r.no); out.push(r);
  }
  return out.sort((a,b)=> (a.plan||'') < (b.plan||'') ? -1 : 1);
}
function maintDmy(iso){ const p = String(iso||'').split('-'); return p.length===3 ? p[2]+'/'+p[1]+'/'+p[0].slice(2) : (iso||''); }
function maintRangeLabel(){
  if(!MAINT.start && !MAINT.end) return 'Select date range';
  const f = MAINT.start ? maintDmy(MAINT.start) : '…';
  const t = MAINT.end ? maintDmy(MAINT.end) : '…';
  return f + ' - ' + t;
}
function maintInRange(iso){
  if(!MAINT.from && !MAINT.to) return true;
  if(!iso) return false;
  if(MAINT.from && iso < MAINT.from) return false;
  if(MAINT.to && iso > MAINT.to) return false;
  return true;
}
function maintPmList(no){
  const q = (MAINT.q.pm||'').trim().toLowerCase();
  return maintPmRows(no)
    .filter(r=>maintInRange(r.plan))
    .filter(r=>!q || [r.no, maintDmy(r.plan), r.sched, (PM_ST[r.st]||{}).l||r.st].join(' ').toLowerCase().indexOf(q) >= 0);
}
function maintPanelH(key, title, iconName, count, extra){
  const open = MAINT.open[key];
  return `<div class="card-h"><h3>${icon(iconName,'i')}${esc(title)}
      <span class="maint-badge">${count}</span></h3>
    <div class="maint-h-r">${extra||''}
      <button class="maint-tgl" data-act="maint-tgl" data-k="${key}"
        title="${open?'Collapse':'Expand'} ${esc(title)}" aria-expanded="${open?'true':'false'}">${open?'&#8722;':'+'}</button>
    </div></div>`;
}
function maintSearchRow(key){
  return `<div class="maint-search"><label for="maint-q-${key}">Search:</label>
    <input class="inp" id="maint-q-${key}" data-maint-q="${key}" value="${esc(MAINT.q[key]||'')}" autocomplete="off"></div>`;
}
function maintFoot(shown, total){
  return `<div class="maint-foot"><span>Showing ${total?1:0} to ${total} of ${total} entr${total===1?'y':'ies'}</span>
    <div class="pg"><button disabled title="Previous">&#8249;</button><button class="on">1</button><button disabled title="Next">&#8250;</button></div></div>`;
}
function maintPmPanel(no){
  const rows = maintPmList(no);
  const body = `<div class="tbl-wrap"><table class="tbl maint-tbl">
      <thead><tr><th style="width:26px">#</th><th>PM No</th><th>Date</th><th>PM Type</th><th>Status</th></tr></thead>
      <tbody>${rows.length ? rows.map((r,i)=>{
        const st = PM_ST[r.st] || {l:r.st, c:'#7b8aa0'};
        return `<tr>
          <td class="num">${i+1}</td>
          <td><a class="maint-no" href="#/preventive/report/${encodeURIComponent(r.no)}"
               title="Open the report for ${esc(r.no)}">${esc(r.no)}</a></td>
          <td class="mono">${maintDmy(r.plan)}</td>
          <td>${esc(r.sched||'—')}</td>
          <td><a class="pm-st pm-st-link" style="background:${st.c}"
               href="#/preventive/report/${encodeURIComponent(r.no)}/assign"
               title="Assign ${esc(r.no)}">${esc(st.l)}</a></td>
        </tr>`;}).join('')
        : `<tr><td colspan="5"><div class="empty">No data available in table</div></td></tr>`}
      </tbody></table></div>${maintFoot(rows.length, rows.length)}`;
  return `<div class="card maint-card">${maintPanelH('pm','Preventive Maintenance','wrench', rows.length)}
    ${MAINT.open.pm ? maintSearchRow('pm') + body : ''}</div>`;
}
function maintEmptyPanel(key, title, iconName, cols){
  const q = (MAINT.q[key]||'').trim();
  return `<div class="card maint-card">${maintPanelH(key, title, iconName, 0)}
    ${MAINT.open[key] ? maintSearchRow(key) + `<div class="tbl-wrap"><table class="tbl maint-tbl">
      <thead><tr>${cols.map((c,i)=>`<th${i===0?' style="width:26px"':''}>${c}</th>`).join('')}</tr></thead>
      <tbody><tr><td colspan="${cols.length}"><div class="empty">No data available in table</div></td></tr></tbody>
      </table></div>${maintFoot(0,0)}` : ''}</div>`;
}
function assetMaintenance(no){
  const a = assetOf(no) || ASSETS[0];
  maintResetFor(a.no);
  const rangeSet = !!(MAINT.start || MAINT.end) || !!(MAINT.from || MAINT.to);
  return `<div class="page">
    <div class="crumb">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'], ['List','#/assets/list'], ['Maintenance', null]])}</div>
    <div class="dtl-bar">
      <a class="dtl-exit" href="#/assets/list"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>
      ${schTabs(a, 'maintenance')}
      <div class="dtl-actions">
        <button class="btn btn-sm btn-primary" disabled>${icon('wrench','i')}New CM</button>
        <a class="btn btn-sm" href="#/preventive/new/${encodeURIComponent(a.no)}">${icon('plus','i')}New PM</a>
      </div>
    </div>

    <div class="card maint-top">
      <div class="maint-top-t">Assets Maintenance - <b>${esc(a.name || a.no)}</b></div>
      <div class="maint-top-r">
        <div class="maint-range-wrap">${rgpHtml('maint', { ph:'Select date range', title:'Pick a start and end date' })}</div>
        <button class="btn btn-primary btn-sm" data-act="maint-apply" style="height:36px;padding:0 18px;border-radius:20px">
          ${icon('chart','i')}View Report</button>
      </div>
    </div>

    <div class="maint-grid">
      ${maintPmPanel(a.no)}
      ${maintEmptyPanel('cm','Corrective','wrench',['#','CM No','Date','Cycle Duration','Status'])}
      ${maintEmptyPanel('scm','SCM / Project','file',['#','SCM No','Request Date','Complete Date','Status'])}
    </div>
  </div>`;
}
function maintSearchFocus(key){
  renderKeepScroll();
  requestAnimationFrame(()=>{
    const inp = document.querySelector('[data-maint-q="'+key+'"]');
    if(!inp) return;
    inp.focus();
    const v = inp.value;
    try{ inp.setSelectionRange(v.length, v.length); }catch(_){}
  });
}

/* ================= Asset Detail → Schedule (image-103 … image-109) ================= */
/* the seed of Settings → Assets → Schedule Type (image-1); the live list lives in AS_ROWS.sched */
const SCH_TYPES = [
  {l:'Daily',               unit:'Day',   n:1},
  {l:'Weekly',              unit:'Day',   n:7},
  {l:'Monthly',             unit:'Month', n:1},
  {l:'Quarterly',           unit:'Month', n:3},
  {l:'Half Yearly',         unit:'Month', n:6},
  {l:'Yearly',              unit:'Year',  n:1},
  {l:'Bi-monthly',          unit:'Month', n:2},
  {l:'Biennially',          unit:'Year',  n:2},
  {l:'Condition Appraisal', unit:'Year',  n:10}
];
/* "Repeats every 3 Month" reads as "Every 3 months" on the list and in the picker */
function schFreq(n, unit){
  const u = String(unit || 'Day'), num = Number(n) || 1;
  if(u === 'Day' && num === 1) return 'Every Day';
  const lc = u.toLowerCase();
  return 'Every ' + num + ' ' + lc + (num > 1 ? 's' : '');
}
function schTypeRows(){
  return (typeof AS_ROWS !== 'undefined' && AS_ROWS.sched) ? AS_ROWS.sched : [];
}
function schTypeList(){
  return schTypeRows().map(r=>({l:r.n, s:schFreq(r.every, r.unit), unit:r.unit || 'Day',
    n:Number(r.every) || 1, time:r.time || '00:00', once:!!r.once}));
}
/* a type marked one time only in Settings never repeats */
function schIsOnce(typeL){
  const hit = schTypeList().find(t=>t.l === typeL);
  return !!(hit && hit.once);
}
const SCH_DATA = {};                       /* asset no -> [schedule]  (persisted) */
let SCHD = {no:'', items:[]};               /* the edit draft for the page we are on */

function schType(l){
  const hit = schTypeList().find(t=>t.l===l);
  return hit || {l:l, s:'', unit:'Month', n:1, time:'00:00'};
}
function schCount(no){ return (SCH_DATA[no]||[]).length; }
/* next maintenance = last maintenance pushed forward by the schedule duration.
   daily / weekly keep the day; every longer type lands on the 1st of the resulting month */
function schNext(last, typeL){
  if(!last) return '';
  const t = schType(typeL);
  /* a one-time schedule has nothing to push forward: its single date is the date */
  if(t.once) return last;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(last);
  if(!m) return '';
  const d = new Date(Date.UTC(+m[1], +m[2]-1, +m[3]));
  const unit = t.unit, n = t.n || 1;
  if(unit === 'Day') d.setUTCDate(d.getUTCDate() + n);
  else if(unit === 'Week') d.setUTCDate(d.getUTCDate() + 7*n);
  else if(unit === 'Month'){ d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n); }
  else { d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + 12*n); }
  return d.toISOString().slice(0,10);
}
/* commit a typed Day/Month/Year box — updates the panel in place so the caret stays put */
function schTypedDate(el, onlyWhenComplete){
  const it = SCHD.items.find(x=>x.k===el.dataset.k);
  if(!it) return false;
  const f = el.dataset.schTxt, raw = (el.value||'').trim();
  if(onlyWhenComplete && !/^\d{1,2}[\/\-.]\d{1,2}[\/\-.](\d{4})$/.test(raw)) return false;
  const iso = schParseDate(raw);
  if(iso === null){
    toast('Type the date as DD/MM/YYYY');
    el.value = schDmy(it[f]);
    return false;
  }
  if(raw === ''){ it[f] = ''; if(f==='last') it.next = ''; }
  else { it[f] = iso; if(f==='last') it.next = schNext(iso, it.k); }
  const panel = el.closest('.as-panel');
  if(panel){
    [['last', it.last], ['next', it.next]].forEach(([k,v])=>{
      const nat = panel.querySelector('.as-date-native[data-sch-f="'+k+'"]');
      const txt = panel.querySelector('.as-date-txt[data-sch-txt="'+k+'"]');
      if(nat) nat.value = v || '';
      if(txt) txt.value = schDmy(v);
    });
  }
  return true;
}
/* typed dates are Day/Month/Year — also accept an ISO string */
function schParseDate(v){
  const t = String(v||'').trim();
  if(!t) return '';
  let m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(t);
  if(m){
    const d = +m[1], mo = +m[2], y = +m[3];
    if(mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    const dt = new Date(Date.UTC(y, mo-1, d));
    if(dt.getUTCMonth() !== mo-1 || dt.getUTCDate() !== d) return null;
    return dt.toISOString().slice(0,10);
  }
  if(/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  return null;
}
function schDmy(iso){
  if(!iso) return '';
  const p = String(iso).split('-');
  return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso;
}
function schEnter(no){
  if(SCHD.no === no) return;
  SCHD.no = no;
  SCHD.items = (SCH_DATA[no] || []).map(s=>JSON.parse(JSON.stringify(s)));
}
function schLeave(){ SCHD.no = ''; SCHD.items = []; }
function schNew(typeL){
  const t = schType(typeL);
  return { k:typeL, why:'', active:true, last:'', next:'', time:(t.time || '00:00'), hours:'', assign:'', tpl:'', tasks:[], open:false };
}
function schLabel(it){ const t = schType(it.k); return it.k + ' — ' + (t.s || ''); }

/* ---------- asset activity log (image-1, the Logs tab) ---------- */
const ASSET_LOGS = {};          /* asset no → [{who, act, line, at}] newest first */
function alogUser(){ return pmUser(); }     /* whoever is signed in wrote the log */
function alogNow(){
  const d = new Date();
  let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return `${schDmy(TODAY)} \u00b7 ${h}:${String(d.getMinutes()).padStart(2,'0')} ${ap}`;
}
function alogSeed(no){          /* an asset that predates this page still has its registration entry */
  const a = assetOf(no) || {};
  const when = pmDmy(a.acq) ? pmDmy(a.acq) + ' \u00b7 10:40 PM' : '23/06/2022 \u00b7 10:40 PM';
  return [{who:alogUser(), act:'Add the new Asset Name: '+(a.name || no)+'. Asset No: '+no, line:'', at:when}];
}
function alogList(no){
  const key = String(no || '');
  if(!key) return [];
  if(!ASSET_LOGS[key]) ASSET_LOGS[key] = alogSeed(key);
  return ASSET_LOGS[key];
}
function alogAdd(no, act, line){
  const key = String(no || '');
  if(!key) return;
  if(!ASSET_LOGS[key]) ASSET_LOGS[key] = alogSeed(key);
  ASSET_LOGS[key].unshift({who:alogUser(), act, line:line || '', at:alogNow()});
}

/* ---------- the tab bar shared by General / Maintenance / Schedule ---------- */
const AS_TAB_DEFS = {
  general:     {tail:'',            ic:'grid',   lab:'General'},
  maintenance: {tail:'/maintenance',ic:'wrench', lab:'Maintenance'},
  schedule:    {tail:'/schedule',   ic:'cal',    lab:'Schedule'},
  logs:        {tail:'/logs',       ic:'clock',  lab:'Logs'}
};
function schTabs(a, active){
  const link = t => {
    const d = AS_TAB_DEFS[t];
    const cls = 'dtl-tab' + (t === active ? ' on' : '');
    const href = '#/asset/' + encodeURIComponent(a.no) + d.tail;
    const badge = t === 'schedule' && schCount(a.no) ? `<span class="dtl-tabbadge">${schCount(a.no)}</span>` : '';
    return `<a class="${cls}" href="${href}" data-t="${t}">${icon(d.ic,'i')}${d.lab} ${badge}</a>`;
  };
  return `<div class="dtl-tabs">${link('general')}${link('maintenance')}${link('schedule')}${link('logs')}</div>`;
}
function schActions(a, extra){
  return `<div class="dtl-actions">
    ${extra||''}
    <button class="btn btn-sm btn-primary" disabled>${icon('wrench','i')}New CM</button>
    <a class="btn btn-sm" href="#/preventive/new/${encodeURIComponent(a.no)}">${icon('plus','i')}New PM</a>
  </div>`;
}

/* ---------- schedule view page (image-1 / image-7) ---------- */
/* a schedule has already raised a PM once the generator has written one for it */
function schPmGenerated(no, type){
  return PM_ROWS.some(p=>p.asset===no && p.sched===type && p.src==='forecast');
}
/* the one generator: it raises the PM a written schedule is owed and says why not when
   it cannot — the asset schedule page and the bulk save both come through here */
function schGenPmMake(no, type){
  if(fcAssetStatus(no) !== 'Active') return {ok:false, why:'asset In-Active'};
  const it = (SCH_DATA[no] || []).find(x=>x.k===type);
  /* a backdated asset is caught up on what it already missed, so the PM is planned on
     the last maintenance date rather than the next one */
  const plan = (it && (it.last || it.next)) || '';
  if(!it || !plan) return {ok:false, why:'no maintenance date'};
  fcSyncAsset(no);
  const row = FC_ROWS.find(x=>x.asset===no && x.type===type);
  if(!row) return {ok:false, why:'nothing to generate'};
  const r = Object.assign({}, row, {nextISO: plan});
  if(fcPmExists(r)) return {ok:false, why:'already in the list', pm:(fcPmAt(no, type, plan)||{})};
  const pm = fcPmFromRow(r);
  PM_ROWS.unshift(pm); pmOrderInsert(pm.no);
  try{ storeSoon(); }catch(err){}
  return {ok:true, pm:pm, plan:plan};
}
function schGenPm(no, type){
  const res = schGenPmMake(no, type);
  renderKeepScroll();
  if(!res.ok){
    toast(res.why === 'asset In-Active' ? 'This asset is In-Active — its schedule does not generate PMs'
      : res.why === 'no maintenance date' ? 'Set the last maintenance date first'
      : res.why === 'already in the list' ? 'A PM for this cycle is already in the list'
      : 'Nothing to generate for ' + type);
    return;
  }
  toast('PM ' + res.pm.no + ' generated for ' + type + ' · planned ' + schDmy(res.plan));
}
function schViewCard(it, no){
  const t = schType(it.k);
  const done = no ? schPmGenerated(no, it.k) : false;
  const asleep = no ? fcAssetStatus(no) !== 'Active' : false;
  const undated = !(it.last || it.next);
  const right = done
    ? `<span class="as-pm-done">${icon('check','i')}PM Generated</span>`
    : `<button class="as-pm-btn" data-act="sch-genpm" data-k="${esc(it.k)}" data-no="${esc(no||'')}"
        ${asleep ? 'disabled title="This asset is In-Active — set it Active to generate PMs"'
                 : undated ? 'disabled title="Set the last maintenance date first"'
                 : 'title="Generate a PM planned on the last maintenance date"'}>
        ${icon('plus','i')}Generate PM</button>`;
  return `<div class="as-viewcard">
    <div class="caps">${esc((t.once ? 'One time only' : (t.s||'')).toUpperCase())}</div>
    <div class="nm">${icon('check','i')}<span>${esc(it.k)}</span>${right}</div>
    <div class="as-tiles">
      <div class="as-tile"><div class="k">${icon('clock','i')}${t.once?'One-time date':'Last maint.'}</div><div class="v">${esc(schDmy(it.last))}</div></div>
      ${t.once?'' : `<div class="as-tile"><div class="k">${icon('cal','i')}Next maint.</div><div class="v">${esc(schDmy(it.next))}</div></div>`}
    </div>
    <div class="as-tile"><div class="k">Planned hours</div><div class="v">${esc(it.hours || '—')}</div></div>
    <button class="btn sch-showcl" data-act="sch-showcl" data-k="${esc(it.k)}">${it.open?'Hide Checklist':'Show Checklist'}</button>
    ${it.open ? `<div class="as-cl">${(it.tasks||[]).length
        ? it.tasks.map((k,i)=>`<div class="r"><b>${i+1}.</b><span>${esc(k.x || '—')}</span>
            <span style="margin-left:auto;color:var(--muted)">${esc(k.type||'Description')}</span></div>`).join('')
        : '<div class="r"><span>No checklist tasks.</span></div>'}</div>` : ''}
  </div>`;
}
function assetSchedule(no){
  const a = assetOf(no) || ASSETS[0];
  schLeave();
  const list = SCH_DATA[a.no] || [];
  return `<div class="page">
    <div class="crumb">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'], ['List','#/assets/list'], ['Schedule', null]])}</div>
    <div class="dtl-bar">
      <a class="dtl-exit" href="#/assets/list"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>
      ${schTabs(a, 'schedule')}
      ${schActions(a, `<a class="btn btn-sm btn-primary" href="#/asset/${encodeURIComponent(a.no)}/schedule/edit">
        ${icon('edit','i')}${list.length ? 'Edit schedule' : 'Add Maintenance Schedule'}</a>`)}
    </div>
    <div class="card as-head"><h3>${icon('cal','i')}Assets Schedule — <b>${esc(a.name || a.no)}</b>
      <span class="as-no">${esc(a.no)}</span></h3></div>
    ${list.length ? `<div class="as-list">${list.map(it=>schViewCard(it, a.no)).join('')}</div>`
      : `<div class="as-empty">No schedule yet.</div>`}
  </div>`;
}

/* ---------- edit page (image-2 … image-6) ---------- */
function schTaskRow(k, i, task){
  return `<div class="as-task">
    <button class="kill" data-act="sch-rmtask" data-k="${esc(k)}" data-i="${i}" title="Remove task">&times;</button>
    <div>
      <textarea data-sch-tf="x" data-k="${esc(k)}" data-i="${i}" placeholder="Task description">${esc(task.x||'')}</textarea>
      <label class="req"><input type="checkbox" data-sch-tf="req" data-k="${esc(k)}" data-i="${i}" ${task.req?'checked':''}> Required result</label>
    </div>
    <div class="as-task-r">
      ${typeSelectHtml(task.type || 'Description', `data-sch-tf="type" data-k="${esc(k)}" data-i="${i}"`)}
      <div class="as-optwrap">
        <select class="inp" data-sch-tf="opt" data-k="${esc(k)}" data-i="${i}" style="padding-right:34px">
          <option value="" ${task.opt?'':'selected'}>--</option>
          ${OPTION_SETS.map(o=>`<option ${task.opt===o.name?'selected':''}>${esc(o.name)}</option>`).join('')}
        </select>
        <button class="clr" data-act="sch-clearopt" data-k="${esc(k)}" data-i="${i}" title="Clear">&times;</button>
      </div>
      <select class="inp" data-sch-tf="attach" data-k="${esc(k)}" data-i="${i}">
        <option value="">Select Attachment…</option>
        ${ATTACH_OPTS.map(o=>`<option ${task.attach===o?'selected':''}>${esc(o)}</option>`).join('')}
      </select>
    </div>
  </div>`;
}
function schPanel(it){
  const t = schType(it.k);
  return `<div class="as-panel">
    <div class="as-panel-h">
      <div class="t"><b>${esc(it.k)}</b><span>${esc(t.s)}</span></div>
      <div class="as-panel-r">
        <div class="row"><span class="as-active">Active</span><span class="as-check">${icon('check','i')}</span></div>
        <button class="as-trash" data-act="sch-del" data-k="${esc(it.k)}" title="Remove ${esc(it.k)} schedule">${icon('x','i')}</button>
      </div>
    </div>
    <div class="as-panel-b">
      <div class="as-fld"><label>Last maintenance</label>
        <span class="as-date">
          <input class="inp as-date-txt" value="${esc(schDmy(it.last))}" placeholder="DD/MM/YYYY"
            data-sch-txt="last" data-k="${esc(it.k)}" autocomplete="off" aria-label="Last maintenance date, day/month/year">
          <button type="button" class="as-cal" data-act="sch-pick" data-f="last" title="Open the calendar" aria-label="Open the calendar">${icon('cal','i')}</button>
          <input class="as-date-native" type="date" tabindex="-1" aria-hidden="true" data-sch-f="last" data-k="${esc(it.k)}" value="${esc(it.last||'')}">
        </span></div>
      <div class="as-fld"><label>Next maintenance</label>
        <span class="as-date">
          <input class="inp as-date-txt" value="${esc(schDmy(it.next))}" placeholder="DD/MM/YYYY"
            data-sch-txt="next" data-k="${esc(it.k)}" autocomplete="off" aria-label="Next maintenance date, day/month/year">
          <button type="button" class="as-cal" data-act="sch-pick" data-f="next" title="Open the calendar" aria-label="Open the calendar">${icon('cal','i')}</button>
          <input class="as-date-native" type="date" tabindex="-1" aria-hidden="true" data-sch-f="next" data-k="${esc(it.k)}" value="${esc(it.next||'')}">
        </span></div>
      <div class="as-fld" style="margin-top:-4px">
        <div class="as-time"><input class="inp" type="time" data-sch-f="time" data-k="${esc(it.k)}" value="${esc(it.time||'00:00')}">${icon('clock','i')}</div></div>
      <div class="as-fld"><label>Planned Hours <span class="npm-info" title="How many hours the technician is expected to spend">i</span></label>
        <input class="inp" data-sch-f="hours" data-k="${esc(it.k)}" value="${esc(it.hours||'')}" inputmode="decimal" placeholder="0"></div>
      <div class="as-fld"><label>Assign to</label>
        <input class="inp" data-sch-f="assign" data-k="${esc(it.k)}" value="${esc(it.assign||'')}" placeholder="Select assign to"></div>
      <div class="as-fld"><label>Checklist template</label>
        <select class="inp" data-sch-f="tpl" data-k="${esc(it.k)}">
          <option value="">Select checklist template</option>
          ${TEMPLATES.map(x=>`<option value="${esc(x.code)}" ${it.tpl===x.code?'selected':''}>${esc(x.code)} — ${esc(x.name)}</option>`).join('')}
        </select></div>
      <div class="as-tasks-h"><span>Checklist tasks</span><span>${(it.tasks||[]).length} task${(it.tasks||[]).length===1?'':'s'}</span></div>
      ${(it.tasks||[]).map((k,i)=>schTaskRow(it.k,i,k)).join('')}
      <button class="sch-addtask" data-act="sch-addtask" data-k="${esc(it.k)}">${icon('plus','i')}Add task</button>
    </div>
  </div>`;
}
function assetScheduleEdit(no){
  const a = assetOf(no) || ASSETS[0];
  schEnter(a.no);
  const items = SCHD.items;
  const save = `<button class="btn btn-primary btn-sm" data-act="sch-save">${icon('check','i')}Save schedules</button>`;
  const select = `<select class="inp" data-sch-add style="height:34px">
      <option value="">Select schedule types to add or edit</option>
      ${schTypeList().map(t=>`<option value="${esc(t.l)}" ${items.some(it=>it.k===t.l)?'disabled':''}>${esc(t.l)} — ${esc(t.s)}${items.some(it=>it.k===t.l)?' (added)':''}</option>`).join('')}
    </select>`;
  return `<div class="page">
    <div class="crumb">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'], ['Schedule','#/asset/'+encodeURIComponent(a.no)+'/schedule'], ['Edit', null]])}</div>
    <div class="dtl-bar">
      <a class="dtl-exit" href="#/assets/list"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>
      ${schTabs(a, 'schedule')}
      ${schActions(a, `<a class="btn btn-sm" style="background:#8b9cb3;border-color:#8b9cb3;color:#fff"
        href="#/asset/${encodeURIComponent(a.no)}/schedule">${icon('search','i')}View schedule</a>`)}
    </div>
    <div class="card as-edithead">
      <h3>${icon('cal','i')}Edit schedule — <b>${esc(a.name || a.no)}</b></h3>
      <span class="spacer"></span>${save}
    </div>
    <div class="card as-card">
      <label class="as-lab">Add schedule type</label>
      ${items.length
        ? `<div class="as-chips">${items.map(it=>`<span class="as-chip">${esc(schLabel(it))}
             <button data-act="sch-rmtype" data-k="${esc(it.k)}" title="Remove ${esc(it.k)}">&times;</button></span>`).join('')}</div>`
        : ''}
      ${select}
      <div class="as-hint">Select schedule types above to configure each type — pick as many as the asset needs.</div>
      ${items.length ? `<div class="as-pgrid">${items.map(schPanel).join('')}</div>` : ''}
    </div>
    <div class="as-savebar">${save}</div>
  </div>`;
}

/* ================= Asset — Logs tab (image-1) ================= */
function alogFiltered(no){
  const q = String(STATE.alogQ||'').trim().toLowerCase();
  const range = String(STATE.alogRange||'').trim().toLowerCase();
  let rows = alogList(no).slice();
  if(q) rows = rows.filter(r=>(r.who+' '+r.act+' '+r.line+' '+r.at).toLowerCase().includes(q));
  if(range) rows = rows.filter(r=>String(r.at||'').toLowerCase().includes(range));
  if((STATE.alogSort||'new')==='old') rows.reverse();
  return rows;
}
function alogRows(no){
  const rows = alogFiltered(no);
  if(!rows.length) return `<div class="card"><div class="empty">No activity matches that search.</div></div>`;
  const per = parseInt(STATE.alogPer||15,10) || 15;
  const pages = Math.max(1, Math.ceil(rows.length/per));
  const page = Math.min(Math.max(1, parseInt(STATE.alogPage||1,10)), pages);
  const from = (page-1)*per, view = rows.slice(from, from+per);
  const counter = `<div class="alog-meta">
      <span class="muted" style="font-size:11.5px">Per page</span>
      <select class="inp-mini" data-alog-per>
        ${[15,30,50].map(n=>`<option ${per===n?'selected':''}>${n}</option>`).join('')}
      </select>
      <button class="btn btn-sm ${STATE.alogTable?'':'btn-primary'}" data-act="alog-view">
        ${icon(STATE.alogTable?'clip':'grid')}${STATE.alogTable?'List':'Table'}</button>
      <span class="muted" style="font-size:11.5px;margin-left:auto">Showing ${from+1}\u2013${from+view.length} of ${rows.length}</span>
    </div>`;
  const body = STATE.alogTable
    ? `<div class="card"><div class="alog-tw"><table class="alog-tb">
         <thead><tr><th>User</th><th>Activity</th><th>Detail</th><th>Date</th></tr></thead>
         <tbody>${view.map(r=>`<tr>
           <td><span class="avatar" style="width:20px;height:20px;font-size:9px;margin-right:6px">${esc(initials(r.who))}</span>${esc(r.who)}</td>
           <td>${esc(r.act)}</td><td>${esc(r.line)||'\u2014'}</td>
           <td class="muted" style="white-space:nowrap">${esc(r.at)}</td></tr>`).join('')}</tbody>
       </table></div></div>`
    : view.map(r=>`<div class="log-row">
        <span class="avatar" style="margin-top:1px">${esc(initials(r.who))}</span>
        <div style="flex:1;min-width:0">
          <div class="sp-logw">${esc(r.who)}</div>
          <div class="act">${esc(r.act)}${r.line?' :':''}</div>
          ${r.line?`<div class="log-line"><span class="li-ic tint-info" style="width:15px;height:15px;flex:0 0 15px;margin-top:1px">${icon('chev','i')}</span><span>${esc(r.line)}</span></div>`:''}
        </div>
        <span class="muted" style="font-size:10.5px;white-space:nowrap;margin-left:10px">${esc(r.at)}</span>
      </div>`).join('');
  const pager = pages > 1 ? `<div class="alog-pager">
      <button class="btn btn-sm" data-act="alog-page" data-p="${page-1}" ${page<=1?'disabled':''}>Previous</button>
      <span class="muted" style="font-size:11.5px">Page ${page} of ${pages}</span>
      <button class="btn btn-sm" data-act="alog-page" data-p="${page+1}" ${page>=pages?'disabled':''}>Next</button>
    </div>` : '';
  return `${counter}${body}${pager}`;
}
function assetLogs(no){
  const a = assetOf(no) || ASSETS[0];
  alogList(a.no);
  return `<div class="page">
    <div class="crumb">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'], ['Logs Detail', null]])}</div>
    <div class="dtl-bar">
      <a class="dtl-exit" href="#/assets/list"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>
      ${schTabs(a, 'logs')}
      ${schActions(a)}
    </div>
    <div class="card alog-head">${icon('clock','i')}Asset's Logs — <b>${esc(a.name || a.no)}</b></div>
    <div class="card" style="margin-bottom:12px"><div class="card-b">
      <div class="form-grid" style="grid-template-columns:1.5fr 1.3fr .9fr">
        ${fld('Search',`<input class="inp" data-alog-q placeholder="Name, activity, or date" value="${esc(STATE.alogQ||'')}">`)}
        ${fld('Date Range',`<input class="inp" data-alog-range placeholder="Leave blank to show all dates" value="${esc(STATE.alogRange||'')}">`)}
        ${fld('Sort by',`<select class="inp" data-alog-sort>
            <option value="new" ${(STATE.alogSort||'new')==='new'?'selected':''}>Newest first</option>
            <option value="old" ${STATE.alogSort==='old'?'selected':''}>Oldest first</option></select>`)}
      </div>
      <div id="alogList">${alogRows(a.no)}</div>
    </div></div>
  </div>`;
}
function refreshAlog(){
  const box = document.getElementById('alogList');
  if(!box) return;
  const r = currentRoute();
  box.innerHTML = alogRows(r.sec || (ASSETS[0]||{}).no || '');
}

/* ================= Preventive — New PM (image-71 / image-72) ================= */
const NPM = {site:'', asset:'', sched:'', hours:'', date:'', time:'12:00', tpl:'', tasks:[], collapsed:false, fromAsset:''};
const NPM_RESET = () => { NPM.site=''; NPM.asset=''; NPM.sched=''; NPM.hours='';
  NPM.date=''; NPM.time='12:00'; NPM.tpl=''; NPM.tasks=[]; NPM.collapsed=false; NPM.fromAsset=''; };
/* arriving from Asset Detail (#/preventive/new/<asset no>) seeds Asset Information */
function npmEnterRoute(r){
  const onNew = r.mod==='preventive' && r.sec==='new';
  if(!onNew){ if(NPM.fromAsset) NPM.fromAsset=''; return; }
  const no = r.param ? decodeURIComponent(r.param) : '';
  if(!no){ if(NPM.fromAsset) NPM_RESET(); return; }   /* plain New PM starts blank */
  if(NPM.fromAsset === no) return;
  const a = ASSETS.find(x=>x.no===no);
  if(!a){ NPM_RESET(); NPM.fromAsset=''; return; }
  NPM_RESET();
  NPM.fromAsset = a.no;
  NPM.asset = a.no;
  NPM.site = npmSiteNameForAsset(a.site || '');
}

/* system sites come from Settings → General Setting → System Sites */
function npmSiteNames(){ return GS_SITES.map(s=>s.n).filter(Boolean); }
function npmSiteKey(name){
  const n = String(name||'').toLowerCase();
  const hit = SITES.find(s=>s.name.toLowerCase()===n || s.code.toLowerCase()===n);
  if(hit) return hit.code;
  if(n.indexOf('johnson')===0) return 'JC';
  const alt = SITES.find(s=>s.name.toLowerCase().indexOf(n)===0 || s.client.toLowerCase().indexOf(n)===0);
  return alt ? alt.code : name;
}
function npmAssets(){
  if(!NPM.site) return ASSETS.slice();           /* the whole Asset List */
  const k = npmSiteKey(NPM.site);
  const hit = ASSETS.filter(a=>a.site===k);
  return hit.length ? hit : ASSETS.slice();
}
function npmSiteNameForAsset(siteCode){
  const gs = GS_SITES.find(s=>npmSiteKey(s.n)===siteCode);
  return gs ? gs.n : siteCode;
}
function npmAsset(){ return ASSETS.find(a=>a.no===NPM.asset) || null; }
function npmTpls(){ return TEMPLATES.filter(t=>t && t.tasks && t.tasks.length); }
function npmLbl(t, req){
  return `<label class="npm-lbl">${esc(t)}${req?'<b class="npm-req">*</b>':''}</label>`;
}
function npmFld(t, control, req, hint, info){
  return `<div class="npm-field"><label class="npm-lbl">${t}${req?'<b class="npm-req">*</b>':''}${
    info?npmInfo(info):''}</label>${control}${hint?`<div class="hint">${hint}</div>`:''}</div>`;
}
/* the schedule type is the only thing that says whether this PM repeats */
function npmScheduleValue(){ return NPM.sched; }
function npmMissing(){
  const m = [];
  if(!NPM.site) m.push('System Site');
  if(!NPM.asset) m.push('Asset');
  if(!NPM.date) m.push('Planned Date');
  if(!npmScheduleValue()) m.push('Schedule Type');
  return m;
}
function npmInfo(txt){ return `<span class="npm-info" title="${esc(txt)}">i</span>`; }

function npmTaskRow(row, i){
  return `<div class="npm-task">
    <span class="npm-drag" aria-hidden="true">≡</span>
    <textarea class="inp npm-ta" rows="2" data-npm-task="${i}"
      placeholder="Task description">${esc(row.x||'')}</textarea>
    <div class="npm-task-cols">
      <select class="inp" data-npm-tasktype="${i}">
        ${TASK_TYPES.map(t=>`<option ${t.l===row.type?'selected':''}>${esc(t.l)}</option>`).join('')}</select>
      <select class="inp" data-npm-taskattach="${i}">
        ${ATTACH_OPTS.map(o=>`<option ${o===row.attach?'selected':''}>${esc(o)}</option>`).join('')}</select>
    </div>
    <button class="npm-del" data-act="npm-rmtask" data-i="${i}" title="Remove task">−</button>
  </div>`;
}

function newPmForm(){
  const assets = npmAssets(), asset = npmAsset(), tpls = npmTpls();
  const missing = npmMissing();
  return pageHead({
    crumb:['Preventive','New PM'], title:'Preventive Maintenance', sub:'Preventive New Report',
    actions:`${NPM.fromAsset?`<a class="btn npm-back" href="#/asset/${encodeURIComponent(NPM.fromAsset)}"><span style="font-size:13px;line-height:1">&#8592;</span>Back to Asset Detail</a>`:''}<a class="btn" href="#/preventive/list">${icon('chev','i')}Cancel</a>`,
    body:`
    <div class="npm-grid">
      <div class="card"><div class="card-h"><h3>Asset Information</h3></div><div class="card-b">
        ${npmFld('System Site', `<select class="inp" data-npm="site">
          <option value="">Select System Site</option>
          ${npmSiteNames().map(n=>`<option value="${esc(n)}" ${NPM.site===n?'selected':''}>${esc(n)}</option>`).join('')}
        </select>`, true)}
        ${npmFld('Asset', `<select class="inp" data-npm="asset">
          <option value="">Select Asset</option>
          ${assets.map(a=>`<option value="${esc(a.no)}" ${NPM.asset===a.no?'selected':''}>${esc(a.no)} — ${esc(a.name)}${
            NPM.site?'':' ('+esc(a.site)+')'}</option>`).join('')}
        </select>`, true)}
        ${npmFld('Asset Location', `<input class="inp" value="${esc(asset?asset.loc:'')}" placeholder="—" readonly>`)}
        ${npmFld('Asset Section', `<input class="inp" value="${esc(asset?asset.sec:'')}" placeholder="—" readonly>`)}
      </div></div>
      <div class="card"><div class="card-h"><h3>Work Order Information</h3></div><div class="card-b">
        <div class="npm-field">${npmLbl('Planned Date', true)}
          <div class="npm-date">
            <input class="inp" type="date" data-npm="date" value="${esc(NPM.date)}">
            <span class="npm-time">${icon('clock','i')}<input class="inp" type="time" data-npm="time" value="${esc(NPM.time)}"></span>
          </div></div>
        ${npmFld('Schedule Type', `<select class="inp" data-npm="sched">
          <option value="">--</option>
          ${npmSchedNames().map(s=>`<option ${NPM.sched===s?'selected':''}>${esc(s)}</option>`).join('')}
        </select>`, true, npmSchedHint())}
        ${npmFld('Planned Hours', `<input class="inp" data-npm="hours" value="${esc(NPM.hours)}" placeholder="0"
                 inputmode="decimal">`, false, '', 'How many hours the technician is expected to spend')}
      </div></div>
    </div>
    <div class="card npm-card"><div class="card-h"><h3>${icon('clip','i')} Checklist</h3>
      ${(NPM.tpl && NPM.tasks.length)
        ? `<div class="right"><button class="btn btn-sm npm-collapse" data-act="npm-collapse">
             ${icon('chev','i')}${NPM.collapsed?'Expand list ('+NPM.tasks.length+')':'Collapse list'}</button></div>` : ''}</div><div class="card-b">
      <div class="npm-field">
        <label class="npm-lbl">Select <a class="link" href="#/settings/general/work-orders">Checklist</a> from template.</label>
        <select class="inp" data-npm="tpl">
          <option value="">--</option>
          ${tpls.map(t=>`<option value="${esc(t.code)}" ${NPM.tpl===t.code?'selected':''}>${esc(t.code)} — ${esc(t.name)}</option>`).join('')}
        </select>
      </div>
      ${NPM.tpl ? (NPM.collapsed ? '' : `<div class="npm-tasks">${NPM.tasks.map((row,i)=>npmTaskRow(row,i)).join('')}</div>
        <button class="btn npm-newtask" data-act="npm-addtask">${icon('plus','i')}Add New Task</button>`) : ''}
    </div></div>
    <div class="npm-foot">
      <div class="npm-need" id="npmNeed">${missing.length?`Fill in <b>${esc(missing.join(' · '))}</b> to create this work order`:'All required fields are filled'}</div>
      <button class="btn btn-primary npm-create" data-act="npm-create" ${missing.length?'disabled aria-disabled="true"':''}>${icon('check','i')}Create</button>
    </div>`});
}
/* keep the Create button's enabled state in step with the form without a full re-render */
function npmSyncCreate(){
  const btn = document.querySelector('.npm-create');
  const miss = npmMissing();
  if(btn){
    if(miss.length) btn.setAttribute('disabled',''); else btn.removeAttribute('disabled');
  }
  const note = document.getElementById('npmNeed');
  if(note) note.innerHTML = miss.length
    ? `Fill in <b>${esc(miss.join(' · '))}</b> to create this work order`
    : 'All required fields are filled';
}
function handleNpmAct(el){
  switch(el.dataset.act){
    case 'npm-addtask': {
      NPM.tasks.push({x:'', type:TASK_TYPES[0].l, attach:ATTACH_OPTS[0]});
      renderKeepScroll(); break;
    }
    case 'npm-collapse': { NPM.collapsed = !NPM.collapsed; renderKeepScroll(); break; }
    case 'npm-rmtask': {
      const i = parseInt(el.dataset.i,10);
      if(!isNaN(i)) NPM.tasks.splice(i,1);
      renderKeepScroll(); break;
    }
    case 'npm-create': {
      const miss = npmMissing();
      if(miss.length){ toast('Fill in '+miss.join(', ')+' first'); break; }
      const a = npmAsset();
      let seq = 600000 + PM_ROWS.length;
      while(PM_ROWS.some(r=>r.no==='PM-09-'+seq)) seq++;
      const no = 'PM-09-' + seq;
      const row = {
        id:'pmn' + seq, no, st:'assign',
        plan: NPM.date || TODAY,
        site: NPM.site ? npmSiteKey(NPM.site) : (a ? a.site : 'HQ'),
        loc: a ? a.loc : '', sec: a ? a.sec : '',
        grp: a ? a.group : '—', asset: a ? a.no : '',
        sched: NPM.sched || '—',
        gen: schIsOnce(NPM.sched) ? 'One-time' : 'Recurring',
        assign: pmUser(), by: pmUser(), sla:'', time:'', reason:'',
        tpl: NPM.tpl || '',
        editTasks: NPM.tpl && NPM.tasks.length
          ? NPM.tasks.map(t=>({x:t.x, type:t.type, attach:t.attach,
              remark:t.remark||'', date:t.date||'', file:t.file||'',
              showRemark:!!t.showRemark, showDate:!!t.showDate, showFile:!!t.showFile}))
          : undefined
      };
      PM_ROWS.unshift(row);
      PM_ORDER.push(no);
      PM_ORDER.sort((x,y)=>{
        const A = x.split('-'), B = y.split('-');
        const sa = parseInt(A[1],10), sb = parseInt(B[1],10);
        return sa !== sb ? sa - sb : parseInt(A[2],10) - parseInt(B[2],10);
      });
      NPM_RESET();
      PMV.tab = 'relevant'; PMV.page = 1; PMV.q = ''; PMV.status = 'all';
      toast('Work order '+no+' created and added to the PM list');
      location.hash = '#/preventive/list';
      break;
    }
    default: break;
  }
}

/* ================= Preventive — Forecast / Schedule (image-120 … image-123) ================= */
const FCV = { tab:'all', range:'7d', sched:'', q:'', size:15, page:1, cell:'', cellTo:'', pick:false, sel:new Set(), typeList:[] };
const FC_TABS = [['all','All'],['me','Assign To Me'],['daily','Daily'],['weekly','Weekly'],
                 ['monthly','Monthly'],['quarterly','Quarterly'],['half','Half Yearly'],['yearly','Yearly']];
const FC_COLS = ['','#','Asset No','Asset Name','Asset Section','Asset Location','System Site','Planned Hours',
                 'Schedule Type','Type','Assign By','Assign to','Last Maint.','Next Maint.',
                 'Generate Time','Cycle (This Year)','Checklist Template'];
const FC_DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const FC_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FC_MONF = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const FC_TAB_TYPES = ['Daily','Weekly','Monthly','Quarterly','Half Yearly','Yearly'];
function fcAllTypes(){
  const list = (typeof AS_ROWS !== 'undefined' && AS_ROWS && AS_ROWS.sched) ? AS_ROWS.sched.map(x=>x.n) : [];
  return (list.length ? list : FC_TAB_TYPES.slice()).slice().sort();
}
/* the menu only offers the types that do not already have their own tab */
function fcTypes(){ return fcAllTypes().filter(n=>FC_TAB_TYPES.indexOf(n) < 0); }
function fcStepOf(freq){
  const t = ((typeof AS_ROWS!=='undefined' && AS_ROWS && AS_ROWS.sched)||[]).find(x=>x.n===freq);
  let n = t ? Math.max(1, parseInt(t.every,10)||1) : 1;
  let unit = (t && t.unit) || 'Month';
  if(unit==='Week'){ n = n*7; unit = 'Day'; }
  return {n:n, unit:unit};
}
function fcHours(freq){
  const map = {Daily:1, Weekly:1, 'Bi-monthly':2, Monthly:2, Quarterly:3, 'Half Yearly':4,
               Yearly:6, Biennially:6, 'Condition Appraisal':4};
  return map[freq] || 2;
}
function fcD(iso){ return new Date(String(iso).slice(0,10)+'T00:00:00'); }
function fcIso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function fcAdd(d, step){
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if(step.unit==='Day') x.setDate(x.getDate()+step.n);
  else if(step.unit==='Year') x.setFullYear(x.getFullYear()+step.n);
  else {
    const day = x.getDate();
    x.setDate(1); x.setMonth(x.getMonth()+step.n);
    const last = new Date(x.getFullYear(), x.getMonth()+1, 0).getDate();
    x.setDate(Math.min(day,last));
  }
  return x;
}
/* every planned occurrence of every schedule between two dates */
/* the seeded register plus anything saved from an asset schedule (an asset keeps one source) */
function fcSourceSchedules(){
  const out = SCHEDULES.map(s=>({asset:s.asset, freq:s.freq, next:s.next, once:false}));
  const used = new Set();
  FC_ROWS.forEach(r=>{
    const i = out.findIndex((o,ix)=>o.asset === r.asset && !used.has(ix));
    const rec = {asset:r.asset, freq:r.type, next:r.nextISO, once:!!r.once};
    if(i >= 0){ used.add(i); out[i] = rec; }
    else out.push(rec);
  });
  return out.filter(o=>o.next && o.freq);
}
function fcOcc(from, to){
  const out = [];
  fcSourceSchedules().forEach(s=>{
    if(!s.next) return;
    /* a one-time schedule happens on the one day it was planned for, never again */
    if(s.once){
      const d = fcD(s.next);
      if(d >= from && d <= to) out.push({day:fcIso(d), s:s});
      return;
    }
    const step = fcStepOf(s.freq);
    let d = fcD(s.next), guard = 0;
    while(fcIso(d) < fcIso(from) && guard++ < 400) d = fcAdd(d, step);
    guard = 0;
    while(d <= to && guard++ < 400){ out.push({day:fcIso(d), s:s}); d = fcAdd(d, step); }
  });
  return out;
}
function fcDm(d){ return d.getDate()+' '+FC_MON[d.getMonth()]; }
function fcLong(d){ return d.getDate()+' '+FC_MON[d.getMonth()]+' '+d.getFullYear(); }

/* ---------- the forecast strip: 7 days / 4 weeks / 12 months ---------- */
function fcStrip(){
  const base = fcD(alToday());
  const start = new Date(base.getFullYear(), base.getMonth(), base.getDate()+1);
  const cells = [];
  if(FCV.range==='4w'){
    for(let i=0;i<4;i++){
      const a = new Date(start.getFullYear(), start.getMonth(), start.getDate()+i*7);
      const b = new Date(a.getFullYear(), a.getMonth(), a.getDate()+6);
      cells.push({head:'Week '+(i+1), sub:fcDm(a)+' – '+fcDm(b), from:a, to:b});
    }
  } else if(FCV.range==='12m'){
    for(let i=0;i<12;i++){
      const a = new Date(start.getFullYear(), start.getMonth()+i, 1);
      const b = new Date(start.getFullYear(), start.getMonth()+i+1, 0);
      cells.push({head:FC_MONF[a.getMonth()]+' '+a.getFullYear(), sub:i===0?'Rest Of Month':'',
                  from: i===0?start:a, to:b});
    }
  } else {
    for(let i=0;i<7;i++){
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate()+i);
      cells.push({head: i===0?'Tomorrow':FC_DOW[d.getDay()]+' '+d.getDate()+' '+FC_MON[d.getMonth()],
                  sub:'', from:d, to:d});
    }
  }
  const occ = fcOcc(cells[0].from, cells[cells.length-1].to);
  cells.forEach(c=>{
    const inside = occ.filter(o=>{ const t = fcD(o.day); return t >= c.from && t <= c.to; });
    c.n = inside.length;
    c.h = inside.reduce((a,o)=>a+fcHours(o.s.freq), 0);
  });
  return {
    cells: cells,
    total: cells.reduce((a,c)=>a+c.n, 0),
    hours: cells.reduce((a,c)=>a+c.h, 0),
    from: cells[0].from,
    to: cells[cells.length-1].to
  };
}
function fcStripHtml(st){
  const max = Math.max(1, Math.max.apply(null, st.cells.map(c=>c.n)));
  return st.cells.map(c=>{
    const on = FCV.cell === fcIso(c.from) ? ' on' : '';
    const body = c.n
      ? '<span class="fc-n">'+c.n+'</span><span class="fc-lab">Scheduled</span>'+
        '<span class="fc-bar"><i style="width:'+Math.max(8, Math.round(c.n/max*100))+'%"></i></span>'
      : '<span class="fc-dash">—</span>';
    const hrs = (FCV.range==='12m' && c.n) ? '<span class="fc-hrs">'+c.h+' h Planned</span>' : '';
    return '<button class="fc-cell'+on+'" data-act="fc-cell" data-d="'+fcIso(c.from)+'" data-e="'+fcIso(c.to)+'">'+
      '<span class="fc-head">'+esc(c.head)+'</span>'+
      (c.sub?'<span class="fc-sub">'+esc(c.sub)+'</span>':'')+
      '<span class="fc-body">'+body+'</span>'+hrs+'</button>';
  }).join('');
}

/* ---------- toolbar ---------- */
function fcTabsHtml(){
  const tab = (k,l)=>'<button class="fc-tab'+(FCV.tab===k?' on':'')+'" data-act="fc-tab" data-t="'+k+'">'+l+'</button>';
  const types = fcTypes().map(n=>'<button class="fc-mi'+(FCV.sched===n?' on':'')+
      '" data-act="fc-type" data-n="'+esc(n)+'">'+esc(n)+'</button>').join('');
  return '<div class="fc-tabs">'+
      FC_TABS.map(t=>tab(t[0],t[1])).join('')+
      '<div class="fc-drop">'+
        '<button class="fc-tab fc-ddt'+(FCV.sched?' on':'')+'" data-act="fc-pick">Schedule Type '+
          '<span class="fc-cv">▾</span></button>'+
        '<div class="fc-menu'+(FCV.pick?' show':'')+'">'+types+'</div>'+
      '</div>'+
      tab('inactive','In-Active')+tab('error','Error')+
    '</div>';
}
function fcBarHtml(){
  return '<div class="fc-top">'+fcTabsHtml()+
    '<div class="fc-acts">'+
      '<button class="btn fc-warn" disabled><span class="fc-ic">⚠</span>Validate Schedule</button>'+
      '<button class="btn fc-io" disabled>'+icon('upload','i')+'Import / Export <span class="fc-cv">▾</span></button>'+
    '</div></div>';
}

/* ---------- manual generate card ---------- */
function fcFilterHtml(){
  const chips = [];
  if(FCV.q)     chips.push(['q', 'Search : '+FCV.q]);
  if(FCV.sched) chips.push(['sched', 'Schedule Type : '+FCV.sched]);
  if(FCV.typeList.length) chips.push(['typeList', 'Schedule Type : '+FCV.typeList.join(', ')]);
  if(FCV.cell)  chips.push(['cell', 'Date : '+schDmy(FCV.cell)+(FCV.cellTo && FCV.cellTo!==FCV.cell ? ' – '+schDmy(FCV.cellTo) : '')]);
  if(!chips.length) return '';
  return '<div class="fc-fv"><span class="fc-fv-l">Filtered Values</span>'+
    chips.map(c=>'<span class="fc-chipx">'+esc(c[1])+
      '<button class="fc-cx" data-act="fc-chip-x" data-k="'+c[0]+'">×</button></span>').join('')+'</div>';
}
function fcRowsView(){
  let rows = FC_ROWS.slice();
  const t = FCV.tab;
  if(t === 'me') rows = rows.filter(r=>r.assignTo === pmUser());
  else if(t === 'inactive') rows = rows.filter(r=>fcAssetStatus(r.asset) === 'In-Active');
  else if(t === 'error') rows = rows.filter(r=>r.error);
  else if(t !== 'all'){
    const map = {daily:'Daily', weekly:'Weekly', monthly:'Monthly', quarterly:'Quarterly',
                 half:'Half Yearly', yearly:'Yearly'};
    rows = rows.filter(r=>r.type === map[t]);
  }
  if(FCV.sched) rows = rows.filter(r=>r.type === FCV.sched);
  if(FCV.typeList.length) rows = rows.filter(r=>FCV.typeList.indexOf(r.type) >= 0);
  if(FCV.cell) rows = rows.filter(r=>r.nextISO && r.nextISO >= FCV.cell
                                    && (!FCV.cellTo || r.nextISO <= FCV.cellTo));
  if(FCV.q){
    const q = FCV.q.toLowerCase();
    rows = rows.filter(r=>[r.asset,r.name,r.section,r.location,r.site,r.type,r.assignTo]
      .join(' ').toLowerCase().indexOf(q) >= 0);
  }
  return rows;
}
function fcPaging(){
  const rows = fcRowsView();
  const size = FCV.size || 15;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.min(Math.max(1, FCV.page || 1), pages);
  FCV.page = page;
  return {rows:rows, size:size, pages:pages, page:page,
          start:(page-1)*size, slice: rows.slice((page-1)*size, page*size)};
}
function fcTableInner(){
  const g = fcPaging();
  const body = g.slice.length ? g.slice.map((r,i)=>'<tr'+(FCV.sel.has(r.id)?' class="on"':'')+'>'+
      '<td><input type="checkbox" class="fc-ck" data-act="fc-sel" data-id="'+esc(r.id)+'"'+
        (FCV.sel.has(r.id)?' checked':'')+'></td>'+
      '<td>'+(g.start+i+1)+'</td>'+
      '<td class="mono" style="font-weight:650">'+esc(r.asset)+'</td>'+
      '<td>'+esc(r.name)+'</td><td>'+esc(r.section)+'</td><td>'+esc(r.location)+'</td>'+
      '<td>'+esc(r.site)+'</td><td>'+esc(r.hours || '—')+'</td><td>'+esc(r.type)+'</td>'+
      '<td>'+esc(r.typeCol || '')+'</td>'+
      '<td>'+esc(r.assignBy || '')+'</td><td>'+esc(r.assignTo || '')+'</td>'+
      '<td>'+esc(r.last || '—')+'</td><td>'+esc(r.next || '—')+'</td>'+
      '<td>'+esc(r.genTime)+'</td>'+
      '<td>'+esc(r.cycle)+'</td><td>'+esc(r.tpl || '')+'</td></tr>').join('')
    : '<tr><td colspan="'+FC_COLS.length+'" class="fc-empty">No data available in table</td></tr>';
  return '<table class="tbl teal fc-tbl">'+
    '<thead><tr>'+FC_COLS.map(h=>'<th'+(h===''||h==='#'?' class="fc-th-min"':'')+'>'+h+'</th>').join('')+'</tr></thead>'+
    '<tbody>'+body+'</tbody></table>';
}
function fcFootHtml(){
  const g = fcPaging();
  const from = g.rows.length ? g.start + 1 : 0;
  const to = g.start + g.slice.length;
  const has = !!(FCV.q || FCV.sched || FCV.cell || FCV.tab !== 'all');
  return '<span>Showing '+from+' to '+to+' of '+g.rows.length+' entries</span>'+
    (has ? '<span>Filtered from '+FC_ROWS.length+' total entries</span>' : '');
}
function fcPagerHtml(){
  const g = fcPaging();
  let out = '<button class="pg-nav" data-act="fc-page" data-p="'+(g.page-1)+'"'+(g.page<=1?' disabled':'')+'>‹</button>';
  for(let i=1;i<=g.pages;i++){
    if(g.pages > 7 && i > 2 && i < g.pages && Math.abs(i - g.page) > 1){
      if(i === 3) out += '<span class="pg-dot">…</span>';
      continue;
    }
    out += '<button class="pg-n'+(i===g.page?' on':'')+'" data-act="fc-page" data-p="'+i+'">'+i+'</button>';
  }
  out += '<button class="pg-nav" data-act="fc-page" data-p="'+(g.page+1)+'"'+(g.page>=g.pages?' disabled':'')+'>›</button>';
  return out;
}
function fcGenHtml(){
  return '<div class="card fc-gen">'+
    '<div class="card-h"><h3>Schedule List</h3>'+
      '<div class="right"><a class="btn fc-mg" href="#/preventive/forecast/generate">'+icon('plus','i')+'Manual Generate</a></div></div>'+
    '<div class="card-b fc-b">'+
      '<div id="fcChips">'+fcFilterHtml()+'</div>'+
      '<div class="set-toolbar fc-tools">'+
        '<label class="set-bar">Show '+
          '<select class="inp-mini" data-fc-size>'+[15,25,50,100].map(x=>'<option'+(x===FCV.size?' selected':'')+'>'+x+'</option>').join('')+'</select>'+
          ' entries</label>'+
        '<label class="set-bar">Search: '+
          '<input class="inp-mini" data-fc-q value="'+esc(FCV.q)+'" style="width:220px"></label>'+
      '</div>'+
    '</div>'+
    '<div class="tbl-wrap fc-wrap" id="fcTable">'+fcTableInner()+'</div>'+
    '<div class="fc-foot"><div class="fc-foot-l" id="fcFiltered">'+fcFootHtml()+'</div>'+
      '<div class="pg" id="fcPg">'+fcPagerHtml()+'</div></div>'+
    '<div class="fc-bulk">'+
      '<button class="btn fc-del" data-act="fc-bulkdel">'+icon('x','i')+'Bulk Delete</button>'+
      '<button class="btn fc-dis" disabled>'+icon('pen','i')+'Edit Selected</button>'+
      '<button class="btn fc-dis" disabled>'+icon('plus','i')+'Bulk create</button>'+
    '</div></div>';
}

/* ---------- year strip + four cards (the pie charts are gone) ---------- */
function fcYearStats(){
  const t = fcD(alToday());
  const y = t.getFullYear();
  const occ = fcOcc(new Date(y,0,1), new Date(y,11,31));
  const gen = occ.filter(o=>fcD(o.day) <= t).length;
  return {year:y, gen:gen, rem: occ.length - gen, total: occ.length};
}
/* ---------- the rows this page generates from the asset schedules ---------- */
const FC_ROWS = [];                     /* id = assetNo::scheduleType  (persisted) */
function fcTime(t){
  const p = String(t||'00:00').split(':');
  let h = parseInt(p[0],10)||0; const m = p[1]||'00'; const ap = h>=12?'PM':'AM';
  h = h%12 || 12;
  return h+':'+m+' '+ap;
}
function fcSub(d, step){
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if(step.unit==='Day') x.setDate(x.getDate()-step.n);
  else if(step.unit==='Year') x.setFullYear(x.getFullYear()-step.n);
  else {
    const day = x.getDate();
    x.setDate(1); x.setMonth(x.getMonth()-step.n);
    const last = new Date(x.getFullYear(), x.getMonth()+1, 0).getDate();
    x.setDate(Math.min(day,last));
  }
  return x;
}
/* how many cycles this schedule owes this year, and how many are already behind us */
function fcCyclePair(typeL, nextISO){
  const today = fcD(alToday());
  /* a one-time schedule owes exactly one cycle, ever */
  if(schIsOnce(typeL)){
    const d = nextISO ? fcD(nextISO) : null;
    return {done: (d && d <= today) ? 1 : 0, total: 1};
  }
  const from = new Date(today.getFullYear(),0,1), to = new Date(today.getFullYear(),11,31);
  const step = fcStepOf(typeL);
  let d = fcD(nextISO || alToday()), g = 0;
  while(d > from && g++ < 400) d = fcSub(d, step);
  g = 0;
  let total = 0, done = 0;
  while(d <= to && g++ < 400){
    if(d >= from){ total++; if(d <= today) done++; }
    d = fcAdd(d, step);
  }
  return {done:done, total:total};
}
function fcRowFromSchedule(no, a, it){
  const cyc = fcCyclePair(it.k, it.next);
  const t = schType(it.k);
  return {
    id: no+'::'+it.k, asset: no,
    name: a ? a.name : no,
    section: a ? (a.sec||'') : '',
    location: a ? (a.loc||'') : '',
    site: a ? (typeof siteLabel==='function' ? siteLabel(a.site) : (a.site||'')) : '',
    hours: it.hours || '',
    type: it.k,
    category: it.why || '',
    typeCol: (t && t.s) ? t.s : '',
    assignBy: it.assignBy || alogUser(),
    assignTo: it.assign || '',
    lastISO: it.last || '', nextISO: it.next || '',
    last: schDmy(it.last), next: schDmy(it.next),
    genTime: fcTime(it.time), time: it.time || '00:00',
    disDay: '', disEvent: '',
    cycle: cyc.done + '/' + cyc.total,
    tpl: it.tpl || '',
    active: it.active !== false,
    once: schIsOnce(it.k),
    error: !it.next
  };
}
/* Save Schedules → one forecast row per asset schedule: add, update in place, or drop */
function fcSyncAsset(no){
  const items = (SCH_DATA[no] || []);
  const a = (typeof ASSETS !== 'undefined' ? ASSETS.find(x=>x.no===no) : null)
          || (typeof assetOf === 'function' ? assetOf(no) : null);
  const keep = items.map(it=>it.k);
  let removed = 0, added = 0, updated = 0;
  for(let i=FC_ROWS.length-1;i>=0;i--){
    if(FC_ROWS[i].asset === no && keep.indexOf(FC_ROWS[i].type) < 0){ FC_ROWS.splice(i,1); removed++; }
  }
  items.forEach(it=>{
    const row = fcRowFromSchedule(no, a, it);
    const hit = FC_ROWS.find(r=>r.id === row.id);
    if(hit){ Object.assign(hit, row); updated++; }
    else { FC_ROWS.push(row); added++; }
  });
  return {added:added, updated:updated, removed:removed};
}
function fcNext7(){
  const base = fcD(alToday());
  const from = new Date(base.getFullYear(), base.getMonth(), base.getDate()+1);
  const to = new Date(from.getFullYear(), from.getMonth(), from.getDate()+6);
  return fcOcc(from, to).length;
}
function fcKpisHtml(st, ys){
  const card = (label, value, sub, ic)=>'<div class="fc-kpi">'+
      '<div class="fc-kpi-h"><span>'+label+'</span>'+icon(ic,'i')+'</div>'+
      '<div class="fc-kpi-n">'+value.toLocaleString()+'</div>'+
      '<div class="fc-kpi-s">'+sub+'</div></div>';
  const types = fcAllTypes();
  const more = types.length > 3 ? ' · +'+(types.length-3)+' more' : '';
  return '<div class="fc-kpis">'+
    card('ACTIVE SCHEDULES', SCHEDULES.length, 'Across your sites', 'cal')+
    card('SCHEDULE TYPES', types.length, types.slice(0,3).join(' · ')+more, 'layers')+
    card('NEXT 7 DAYS', fcNext7(), 'Simulated PM occurrences', 'cal')+
    card('REMAINING CYCLES', ys.rem, 'Not Generated Yet For '+ys.year, 'arrow')+
    '</div>';
}


/* ================= manual generate (image-1 / image-2) ================= */
const FCG = { tab:'single', start:'', end:'', types:new Set(), pick:false };
function fcAssetStatus(no){
  const a = (typeof assetOf === 'function') ? assetOf(no) : null;
  return assetStatusOf({no:no, status:(a && a.status) || ''});
}
function fcgOk(){
  if(!FCG.start) return false;
  return FCG.tab === 'range' ? (!!FCG.end && FCG.end >= FCG.start) : true;
}
function fcgSyncSubmit(){
  const b = document.querySelector('.fcg-submit');
  if(b) b.disabled = !fcgOk();
}
function fcgSeg(){
  const one = (k,l)=>'<button class="fcg-seg-b'+(FCG.tab===k?' on':'')+'" data-act="fcg-tab" data-t="'+k+'">'+
      icon('cal','i')+l+'</button>';
  return '<div class="fcg-seg">'+one('single','Single Date')+one('range','Date Range')+'</div>';
}
function fcgTypeMenu(){
  const on = FCG.types;
  return '<div class="fcg-menu'+(FCG.pick?' show':'')+'">'+
    fcAllTypes().map(n=>'<button class="fcg-mi'+(on.has(n)?' on':'')+'" data-act="fcg-type" data-n="'+esc(n)+'">'+
      '<span class="fcg-tick">'+(on.has(n)?'✓':'')+'</span>'+esc(n)+'</button>').join('')+
    '</div>';
}
function fcgTypeLabel(){
  if(!FCG.types.size) return 'Select Schedule';
  const n = [...FCG.types];
  return n.length <= 2 ? n.join(', ') : n.slice(0,2).join(', ')+' +'+(n.length-2)+' more';
}
function fcGeneratePage(){
  const single = '<div class="fcg-field">'+
      '<label class="fcg-lab2" for="fcgStart">Select Date of Passed Schedule</label>'+
      '<input class="inp fcg-inp" id="fcgStart" type="date" data-fcg="start" value="'+esc(FCG.start)+'" placeholder="Select Date">'+
    '</div>';
  const range = '<div class="fcg-field">'+
      '<label class="fcg-lab2">Schedule Type</label>'+
      '<div class="fcg-multi">'+
        '<button class="fcg-mbtn'+(FCG.types.size?' has':'')+'" data-act="fcg-pick">'+
          '<span>'+esc(fcgTypeLabel())+'</span><span class="fcg-cv">▾</span></button>'+
        fcgTypeMenu()+
      '</div>'+
      '<div class="fcg-hint">You can select multiple schedule types. Hold Ctrl/Cmd to select multiple, or leave empty to select all.</div>'+
    '</div>'+
    '<div class="fcg-grid2">'+
      rgpHtml('fcg', { ph:'Select the start and end date', title:'Generate for a date range' })+
    '</div>';
  return pageHead({
    crumb:['Preventive','Forecast','Generate'],
    title:'Preventive Maintenance',
    sub:'Manually Generate Work Order',
    body:'<div class="dtl-bar" style="margin-bottom:14px">'+
        '<a class="dtl-exit" href="#/preventive/forecast"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>'+
      '</div>'+
      '<div class="card fcg-card">'+
        '<h3 class="fcg-title">Manually Generate</h3>'+
        '<div class="fcg-body">'+
          '<div class="fcg-row"><div class="fcg-lab">Generate By</div>'+fcgSeg()+'</div>'+
          (FCG.tab==='single' ? single : range)+
          '<div class="fcg-note">* Generate schedules for a single date or a date range. Range will include both start and end dates.</div>'+
          '<button class="fcg-submit" data-act="fcg-submit"'+(fcgOk()?'':' disabled')+'>Submit</button>'+
        '</div>'+
      '</div>'
  });
}
function fcNextPmNo(){
  let max = 0;
  PM_ROWS.forEach(r=>{
    const p = String(r.no||'').split('-');
    if(p.length === 3){ const n = parseInt(p[2],10); if(n > max) max = n; }
  });
  return 'PM-90-' + String(Math.max(max, 38296) + 1).padStart(6,'0');
}
function pmOrderInsert(no){
  let i = 0;
  while(i < PM_ORDER.length && PM_ORDER[i] < no) i++;
  PM_ORDER.splice(i,0,no);
}
function fcPmExists(r){
  return PM_ROWS.some(p=>p.asset===r.asset && p.sched===r.type && p.plan===r.nextISO && p.src==='forecast');
}
/* the PM copies the asset's details; planned date = the schedule's next maintenance */
function fcPmFromRow(r){
  const a = assetOf(r.asset) || {};
  const sch = (SCH_DATA[r.asset]||[]).find(x=>x.k===r.type) || {};
  return {
    id:'pmg'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
    no:fcNextPmNo(), st:'assign', plan:r.nextISO,
    site:a.site || '', loc:r.location || a.loc || '', sec:r.section || a.sec || '',
    grp:a.group || '', asset:r.asset, sched:r.type,
    assign:'', gen: schIsOnce(r.type) ? 'One-time' : 'Recurring',   /* a generated PM waits in the queue unassigned */
    by:r.assignBy || alogUser(),                                           /* the schedule's author */
    hours:r.hours || '', tpl:r.tpl || '', tasks:(sch.tasks||[]).length,
    sla:'', time:'', reason:'', src:'forecast'
  };
}
function fcGenerateSubmit(){
  if(!fcgOk()) return toast(FCG.tab==='range'
    ? 'Pick a start and an end date first — the end cannot be before the start'
    : 'Pick a date first');
  const from = FCG.start, to = (FCG.tab==='range' ? FCG.end : FCG.start);
  const types = (FCG.tab==='range' && FCG.types.size) ? [...FCG.types] : null;
  const fit = FC_ROWS.filter(r=>r.nextISO && r.nextISO >= from && r.nextISO <= to
                                && (!types || types.indexOf(r.type) >= 0));
  const hits = fit.filter(r=>fcAssetStatus(r.asset) === 'Active');
  const asleep = fit.length - hits.length;
  let made = 0, skipped = 0, retired = 0;
  hits.forEach(r=>{
    if(fcPmExists(r)){ skipped++; return; }
    const row = fcPmFromRow(r);
    PM_ROWS.unshift(row);
    pmOrderInsert(row.no);
    made++;
    /* a one-time type generates its single work order and no schedule after it */
    if(r.once || schIsOnce(r.type)){ fcRetire(r.asset, r.type); retired++; }
  });
  FCV.tab = 'all'; FCV.cell = from; FCV.cellTo = to; FCV.page = 1;
  FCV.typeList = types || []; FCV.sel.clear();
  if(typeof storeSoon === 'function') storeSoon();
  toast((made ? made + ' PM item'+(made===1?'':'s')+' generated' : 'No schedule matched those dates — nothing generated')
        + (skipped ? ' · ' + skipped + ' already in the PM list' : '')
        + (asleep ? ' · ' + asleep + ' skipped (asset In-Active)' : '')
        + (retired ? ' · ' + retired + ' one-time schedule(s) retired' : ''));
  location.hash = '#/preventive/forecast';
}
function handleFcgAct(el){
  switch(el.dataset.act){
    case 'fcg-tab':  FCG.tab = el.dataset.t; FCG.pick = false; renderKeepScroll(); break;
    case 'fcg-pick': FCG.pick = !FCG.pick; renderKeepScroll(); break;
    case 'fcg-type': {
      const n = el.dataset.n;
      if(FCG.types.has(n)) FCG.types.delete(n); else FCG.types.add(n);
      renderKeepScroll(); break;
    }
    case 'fcg-submit': fcGenerateSubmit(); break;
    default: break;
  }
}

/* ================= the schedule clock (catch-up sweep) =================
   A schedule is due when its next maintenance date + generate time passes. Nothing
   has to be running for that to happen: on every visit the app walks the clock
   forward over everything that fell due while the site was closed, so a laptop that
   was asleep — or a LocalWP site that was idle — lands in exactly the same state it
   would have been in with a live cron job. */
const FCSW = { at:'', ran:false, made:0, overdue:0, rolled:0, queued:0 };
function fcRowTime(r){
  if(r.time) return String(r.time);
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(r.genTime||''));
  if(!m) return '00:00';
  let h = parseInt(m[1],10) % 12;
  if(/pm/i.test(m[3])) h += 12;
  return String(h).padStart(2,'0') + ':' + m[2];
}
function fcRowDueDate(r){
  const p = String(r.nextISO||'').split('-');
  if(p.length !== 3) return null;
  const t = fcRowTime(r).split(':');
  const d = new Date(+p[0], (+p[1])-1, +p[2], parseInt(t[0],10) || 0, parseInt(t[1],10) || 0, 0, 0);
  return isNaN(d.getTime()) ? null : d;
}
function fcPmAt(asset, type, plan){
  return PM_ROWS.find(p=>p.asset===asset && p.sched===type && p.plan===plan) || null;
}
function fcSweepView(o){
  FCSW.ran = true;
  FCSW.at = alogNow();
  FCSW.made = o.made; FCSW.overdue = o.overdue; FCSW.rolled = o.rolled;
  FCSW.queued = o.queued; FCSW.frozen = o.frozen || 0; FCSW.retired = o.retired || 0;
}
/* every cycle of this row whose date + generate time is already behind us */
function fcMissedDates(r, t){
  const out = [];
  /* a one-time schedule can only ever be missed once */
  if(r.once || schIsOnce(r.type)){
    const d = fcRowDueDate(r);
    return (d && d < t && r.nextISO) ? [r.nextISO] : [];
  }
  const step = fcStepOf(r.type);
  let iso = r.nextISO, guard = 0;
  while(iso && guard++ < 24){
    const d = fcRowDueDate(Object.assign({}, r, {nextISO:iso}));
    if(!d || d >= t) break;
    out.push(iso);
    iso = fcIso(fcAdd(fcD(iso), step));
  }
  return out;
}
function fcSweep(now){
  const t = now || new Date();
  const out = {made:0, overdue:0, rolled:0, queued:0, frozen:0, retired:0, rows:[]};
  const retire = [];                     /* one-time schedules whose single PM was raised */
  FC_ROWS.slice().forEach(r=>{
    /* an In-Active asset is frozen: no PM after its last maintenance until it is Active again */
    if(fcAssetStatus(r.asset) === 'In-Active'){ r.frozen = true; out.frozen++; return; }
    const wasFrozen = !!r.frozen;
    if(wasFrozen) r.frozen = false;
    let missed = fcMissedDates(r, t);
    if(!missed.length) return;
    if(wasFrozen && missed.length > 1) missed = missed.slice(-1);   /* one catch-up, not the whole freeze */
    missed.forEach(plan=>{
      /* 1 — the cycle that has come due gets its PM (a missed one is raised late) */
      let pm = fcPmAt(r.asset, r.type, plan);
      if(!pm){
        pm = fcPmFromRow(Object.assign({}, r, {nextISO:plan}));
        PM_ROWS.unshift(pm); pmOrderInsert(pm.no); out.made++;
      }
      /* 2 — still not acknowledged / cancelled / rejected? then it is overdue */
      if(!PM_SLA_CLOSED.includes(pm.st) && pm.sla !== PM_SLA_VAL){
        pm.sla = PM_SLA_VAL; out.overdue++;
      }
      /* 3 — last = the cycle that just passed, next = one frequency on.
         A one-time type does not roll: its single work order is raised and the
         schedule retires, so nothing further is generated for it. */
      const it = (SCH_DATA[r.asset] || []).find(x=>x.k === r.type);   /* the asset schedule follows */
      if(r.once || schIsOnce(r.type)){
        r.lastISO = plan; r.last = schDmy(plan);
        r.nextISO = ''; r.next = '';
        if(it){ it.last = plan; it.next = ''; }
        retire.push({asset:r.asset, type:r.type});
        out.rolled++;
        alogAdd(r.asset, 'Generated the one-time schedule: ' + r.type,
          'One-time work order planned ' + schDmy(plan) + ' — the schedule is not repeated');
        return;
      }
      const nx = fcIso(fcAdd(fcD(plan), fcStepOf(r.type)));
      r.lastISO = plan; r.last = schDmy(plan);
      r.nextISO = nx; r.next = schDmy(nx);
      if(it){ it.last = plan; it.next = nx; }
      out.rolled++;
    });
    if(retire.some(o=>o.asset === r.asset && o.type === r.type)) return;
    const cyc = fcCyclePair(r.type, r.nextISO);
    r.cycle = cyc.done + '/' + cyc.total;
    /* the next cycle is raised up front, so the list always holds one live PM */
    if(!fcPmAt(r.asset, r.type, r.nextISO)){
      const pm = fcPmFromRow(r);
      PM_ROWS.unshift(pm); pmOrderInsert(pm.no); out.queued++;
    }
    out.rows.push(r.asset + '::' + r.type);
  });
  /* a raised one-time schedule is finished with: the forecast row and the asset's
     schedule item both go, so the asset shows as having no schedule again */
  retire.forEach(o=>fcRetire(o.asset, o.type));
  out.retired = retire.length;
  out.at = alogNow();
  if(out.rolled || out.made || out.queued || out.frozen || out.retired){ try{ storeSoon(); }catch(err){} }
  return out;
}
function fcSweepNow(){
  const o = fcSweep();
  fcSweepView(o);
  renderKeepScroll();
  toast(o.rolled
    ? 'Schedule clock: caught up ' + o.rolled + ' cycle(s) — ' + o.overdue + ' set to Overdue, ' + o.queued + ' new PM(s) queued'
    : 'Schedule clock: nothing was due');
  return o;
}
function fcSweepHtml(){
  if(!FCSW.ran) return '';
  const done = FCSW.rolled || FCSW.made || FCSW.queued;
  const ice = (FCSW.frozen ? ' &middot; <b>' + FCSW.frozen + '</b> frozen (In-Active asset)' : '') +
    (FCSW.retired ? ' &middot; <b>' + FCSW.retired + '</b> one-time schedule(s) retired' : '');
  const msg = done
    ? 'Caught up <b>' + FCSW.rolled + '</b> missed cycle(s) &middot; <b>' + FCSW.overdue +
      '</b> set to Overdue &middot; <b>' + FCSW.queued + '</b> new PM(s) queued' + ice
    : 'Nothing was due — every schedule is still inside its cycle' + ice;
  return '<div class="fc-catch' + (done ? ' hit' : '') + '">' +
      icon(done ? 'clock' : 'check','i') +
      '<span class="fc-catch-t">Schedule clock checked <b>' + esc(FCSW.at) + '</b> — ' + msg + '</span>' +
      '<button class="fc-catch-b" data-act="fc-sweep">' + icon('clock','i') + 'Check now</button>' +
    '</div>';
}
function preventiveForecast(){
  const st = fcStrip();
  const ys = fcYearStats();
  const seg = [['7d','7 Days'],['4w','4 Weeks'],['12m','12 Months']].map(r=>
    '<button class="fc-seg-b'+(FCV.range===r[0]?' on':'')+'" data-act="fc-range" data-r="'+r[0]+'">'+r[1]+'</button>').join('');
  const chip = st.total.toLocaleString()+' Scheduled'+
    (FCV.range==='12m' ? ' · '+st.hours+' h Planned' : '');
  return pageHead({
    crumb:['Preventive','Forecast / Schedule'],
    title:'Preventive Maintenance',
    sub:'List of Preventive Schedule',
    body: fcSweepHtml()+fcBarHtml()+
      '<div class="card fc-card">'+
        '<div class="card-h fc-ch"><h3>'+icon('cal','i')+'PM Forecast</h3>'+
          '<span class="fc-range">'+fcLong(st.from)+' – '+fcLong(st.to)+'</span>'+
          '<span class="fc-chip">'+chip+'</span>'+
          '<div class="right"><div class="fc-seg">'+seg+'</div></div></div>'+
        '<div class="card-b"><p class="fc-hint">Click A '+
          (FCV.range==='4w'?'Week':FCV.range==='12m'?'Month':'Day')+' To Filter The Table</p>'+
          '<div class="fc-strip'+(FCV.range==='12m'?' fc-strip-12':'')+'">'+fcStripHtml(st)+'</div></div>'+
      '</div>'+
      fcGenHtml()+
      '<div class="fc-year"><b>Generated This Year ('+ys.year+'): <span>'+ys.gen.toLocaleString()+'</span></b>'+
        '<span class="fc-year-r">Matches Advance Filters (Excludes Table Date Range)</span></div>'+
      fcKpisHtml(st, ys)
  });
}
function handleFcAct(el){
  switch(el.dataset.act){
    case 'fc-tab':   FCV.tab = el.dataset.t; FCV.page = 1; FCV.pick = false; renderKeepScroll(); break;
    case 'fc-range': FCV.range = el.dataset.r; FCV.cell = ''; renderKeepScroll(); break;
    case 'fc-cell': {
      const off = FCV.cell === el.dataset.d;
      FCV.cell = off ? '' : el.dataset.d;
      FCV.cellTo = off ? '' : (el.dataset.e || '');
      renderKeepScroll(); break;
    }
    case 'fc-pick':  FCV.pick = !FCV.pick; renderKeepScroll(); break;
    case 'fc-type':  FCV.sched = (FCV.sched === el.dataset.n ? '' : el.dataset.n); FCV.pick = false; renderKeepScroll(); break;
    case 'fc-chip-x':
      if(el.dataset.k === 'typeList'){ FCV.typeList = []; FCV.page = 1; }
      else { FCV[el.dataset.k] = ''; FCV[el.dataset.k === 'cell' ? 'cellTo' : 'page'] = ''; }
      renderKeepScroll(); break;
    case 'fc-page': FCV.page = Math.max(1, parseInt(el.dataset.p,10)||1); renderKeepScroll(); break;
    case 'fc-sel': {
      const id = el.dataset.id;
      if(el.checked) FCV.sel.add(id); else FCV.sel.delete(id);
      const tr = el.closest('tr'); if(tr) tr.classList.toggle('on', !!el.checked);
      break;
    }
    case 'fc-sweep': fcSweepNow(); break;
    case 'fc-bulkdel': openFcDelete(); break;
    case 'fc-del-no':  closeFcDelete(); break;
    case 'fc-del-yes': fcDeleteSelected(); break;
    default: break;
  }
}
/* delete confirmation for the schedule list (image-2) */
function openFcDelete(){
  closeFcDelete();
  const n = FCV.sel.size;
  if(!n){ toast('Select at least one schedule first'); return; }
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap';
  el.id = 'fcDelModal';
  el.innerHTML = '<div class="pmr-modal-back" data-act="fc-del-no"></div>'+
    '<div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Delete schedules">'+
      '<button class="pmr-modal-x" data-act="fc-del-no" aria-label="Close">×</button>'+
      '<div class="pmr-modal-ic">!</div>'+
      '<h3>Are you sure?</h3>'+
      '<p>You won\'t be able to revert this! ' + n + ' schedule(s) will be deleted!</p>'+
      '<div class="pmr-modal-btns">'+
        '<button class="btn btn-bad an-pill" data-act="fc-del-yes">Yes, delete them!</button>'+
        '<button class="btn ad-cancel an-pill" data-act="fc-del-no">Cancel</button>'+
      '</div>'+
    '</div>';
  document.body.appendChild(el);
  requestAnimationFrame(()=>{ const m = document.getElementById('fcDelModal'); if(m) m.classList.add('show'); });
}
function closeFcDelete(){
  const m = document.getElementById('fcDelModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
/* the row goes, and so does that schedule type on the asset it came from */
function fcDeleteSelected(){
  const ids = Array.from(FCV.sel);
  let n = 0;
  ids.forEach(id=>{
    const i = FC_ROWS.findIndex(r=>r.id === id);
    if(i < 0) return;
    const r = FC_ROWS[i];
    if(SCH_DATA[r.asset] && SCH_DATA[r.asset].some(it=>it.k === r.type)){
      SCH_DATA[r.asset] = SCH_DATA[r.asset].filter(it=>it.k !== r.type);
      if(!SCH_DATA[r.asset].length) delete SCH_DATA[r.asset];
      alogAdd(r.asset, 'Removed the Maintenance schedule: ' + r.type,
        'Deleted from the Forecast / Schedule list');
      alTouch(r.asset);
    }
    FC_ROWS.splice(i, 1);
    n++;
  });
  FCV.sel.clear();
  closeFcDelete();
  renderKeepScroll();
  toast(n + ' schedule' + (n===1?'':'s') + ' deleted');
}
function fcRefreshChips(){
  const c = document.getElementById('fcChips');
  if(c) c.innerHTML = fcFilterHtml();
  const t = document.getElementById('fcTable');
  if(t) t.innerHTML = fcTableInner();
  const f = document.getElementById('fcFiltered');
  if(f) f.innerHTML = fcFootHtml();
  const pg = document.getElementById('fcPg');
  if(pg) pg.innerHTML = fcPagerHtml();
}

function openScheduleEditor(assetNo){
  const a = assetNo?assetOf(assetNo):ASSETS[0];
  const s = SCHEDULES.find(x=>x.asset===a.no)||{freq:'Monthly',last:'',next:'',tpl:'',assign:'',task:'Monthly PPM'};
  openSheet('Maintenance schedule · '+a.no, `
    <div style="padding:12px 14px;background:var(--surface-2);border:1px solid var(--line);border-radius:9px;margin-bottom:16px">
      <div style="font-size:13px;font-weight:650">${esc(a.name)}</div>
      <div class="muted" style="font-size:11.5px;margin-top:2px">${esc(siteOf(a.site).name)} · ${esc(a.loc)} / ${esc(a.sec)} · ${esc(a.group)}</div>
    </div>
    <div class="fld" style="margin-bottom:12px"><label>Frequency (maintenance type)</label>
      <select class="inp">${FREQS.map(f=>`<option ${f===s.freq?'selected':''}>${f}</option>`).join('')}</select></div>
    <div class="form-grid" style="margin-bottom:12px">
      <div class="fld"><label>Last maintenance</label><input class="inp" type="date" value="${s.last}"></div>
      <div class="fld"><label>Next maintenance</label><input class="inp" type="date" value="${s.next}"></div>
    </div>
    <div class="fld" style="margin-bottom:12px"><label>Category</label><input class="inp" placeholder="Leave blank"></div>
    <div class="fld" style="margin-bottom:12px"><label>Select checklist from template</label>
      <select class="inp">${TEMPLATES.map(t=>`<option ${t.code===s.tpl?'selected':''}>${t.code} — ${t.name}</option>`).join('')}</select></div>
    <div class="fld" style="margin-bottom:12px"><label>Select reference to generate with work order</label><input class="inp" placeholder="Leave blank"></div>
    <div class="fld" style="margin-bottom:16px"><label>Select user to assign</label>
      <select class="inp"><option value="">Leave blank</option>${STAFF.filter(x=>x.tier!=='Client').map(x=>`<option ${x.name===s.assign?'selected':''}>${x.name}</option>`).join('')}</select></div>
    <div style="display:flex;gap:8px">
      <button class="btn" style="flex:1;justify-content:center" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="schedule-save">${icon('check')}Update</button>
    </div>
    <p class="muted" style="font-size:11px;margin-top:12px">Next maintenance drives WO generation. Leaving user blank keeps the WO unassigned so a supervisor can allocate it.</p>`);
}
function preventiveReport(){
  return pageHead({crumb:['Preventive','Report'], title:'PPM report',
    sub:'Filter, view, then export. Exports can include or exclude the completed checklist.',
    actions:`<button class="btn" data-act="view-report">${icon('chart')}View Report</button>
             <button class="btn btn-primary" data-act="export">${icon('dl')}Export Data</button>`,
    body:`<div class="card" style="margin-bottom:14px"><div class="card-h"><h3>Report filters</h3></div>
      <div class="card-b"><div class="form-grid">
        ${fld('Sites',`<select class="inp">${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
        ${fld('Location',`<select class="inp"><option>All locations</option>${LOCATIONS.SUNWAY.map(l=>`<option>${l}</option>`).join('')}</select>`)}
        ${fld('Section',`<select class="inp"><option>All sections</option>${SECTIONS.map(s=>`<option>${s}</option>`).join('')}</select>`,`Normally left blank`)}
        ${fld('Asset',`<select class="inp"><option>All assets</option>${ASSETS.map(a=>`<option>${a.no}</option>`).join('')}</select>`,`Normally left blank`)}
        ${fld('Date range', rgpHtml('report:' + (location.hash || '#/'))) }
        ${fld('Include checklist',`<select class="inp"><option>Export without checklist</option><option>Export with checklist</option></select>`,`Without checklist is the default for monthly reporting`)}
      </div></div></div>
      <div class="card"><div class="card-h"><h3>PPM work orders — November 2026</h3>
        <div class="right"><button class="btn btn-sm" data-act="export">${icon('dl')}CSV</button><button class="btn btn-sm" data-act="print">${icon('file')}PDF</button></div></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>PM WO No.</th><th>Asset No.</th><th>Site</th><th>Plan date</th><th>Completed</th><th>Status</th><th>Assigned</th><th>OC</th></tr></thead>
        <tbody>${WOS.filter(w=>w.type==='PM').map(w=>`<tr>
          <td class="mono" style="font-weight:650">${w.no}</td><td class="mono">${esc(w.asset)}</td>
          <td>${esc(siteOf(w.site).name)}</td><td class="muted">${fmtDate(w.plan)}</td>
          <td class="muted">${['ack','quoted'].includes(w.status)?fmtDate('2026-12-07'):'—'}</td>
          <td>${stPill(w.status)}</td><td>${esc(w.assign||'—')}</td>
          <td class="num">${['ack'].includes(w.status)?'1':'0'}</td></tr>`).join('')}</tbody></table></div></div>`});
}

/* ---------------- corrective ---------------- */
function correctiveOverview(){
  const cm = WOS.filter(w=>w.type==='CM');
  const byStatus = ['attend','action','progress','hold','verify','confirm','ack'].map(s=>[s,cm.filter(w=>w.status===s).length]);
  return pageHead({crumb:['Corrective','Overview'], title:'Corrective maintenance',
    sub:'Breakdown maintenance attendance (MCUBE-P-OE03) — complaint in, work order out.',
    actions:`<a class="btn btn-primary" href="#/corrective/new">${icon('plus')}New CM</a>`,
    body:`<div class="grid g-4" style="margin-bottom:14px">
        ${kpi({value:cm.filter(w=>w.status==='attend').length, label:'New breakdowns (ATTEND)', icon:'alert', tint:'tint-bad', href:'#/corrective/list'})}
        ${kpi({value:cm.filter(w=>w.status==='progress').length, label:'In progress', icon:'play', tint:'tint-warn'})}
        ${kpi({value:cm.filter(w=>w.status==='hold').length, label:'On hold / rescheduled', icon:'pause', tint:'tint-muted'})}
        ${kpi({value:cm.filter(w=>w.status==='verify').length, label:'Awaiting verification', icon:'shield', tint:'tint-info'})}
      </div>
      <div class="card" style="margin-bottom:14px"><div class="card-h"><h3>Open breakdowns</h3>
        <div class="right"><a class="link" href="#/corrective/list">Full list ${icon('arrow','i')}</a></div></div>
        ${woTable(cm.filter(w=>!['ack','cancel'].includes(w.status)))}</div>
      <div class="grid g-3">
        <div class="card"><div class="card-h"><h3>Status breakdown</h3></div><div class="card-b flush">
          ${byStatus.map(([s,n])=>`<div class="list-item"><span class="li-ic ${s==='attend'?'tint-bad':'tint-brand'}">${icon('clip')}</span>
            <span class="li-main"><b>${ST[s].l}</b></span><b style="font-size:12.5px">${n}</b></div>`).join('')}</div></div>
        <div class="card"><div class="card-h"><h3>Repeat offenders</h3><div class="right"><span class="sub">Last 90 d</span></div></div>
          <div class="card-b flush">${[['SUNWAY-CHWP-007','Chilled Water Pump 7',3],['KLCC-FP-004','Fire Pump 4',2],['KLCC-AHU-021','AHU Level 21',2]].map(([no,n,c])=>`
            <a class="list-item" href="#/asset/${encodeURIComponent(no)}"><span class="li-ic tint-warn">${icon('wrench')}</span>
              <span class="li-main"><b>${n}</b><span class="mono">${no}</span></span><span class="pill p-warn">${c} CM</span></a>`).join('')}</div></div>
        <div class="card"><div class="card-h"><h3>How CM runs</h3></div>
          <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.65">
            <p style="margin-bottom:8px">A complaint creates the WO at <b style="color:var(--ink)">ATTEND</b>. Findings are recorded when the technician attends; the status then becomes <b style="color:var(--ink)">ACTION</b>.</p>
            <p style="margin-bottom:8px">If the repair needs parts or a quotation, <b style="color:var(--ink)">Require SCM = Yes</b> branches the job into the SCM process via a WIR.</p>
            <p style="margin:0">Rescheduling sets the WO to <b style="color:var(--ink)">ON-HOLD</b> with a new date and a reschedule ticket photo in Picture 1.</p></div>
          <div style="padding:0 16px 14px"><a class="btn btn-sm" href="#/scm/pending" style="width:100%;justify-content:center">Open SCM pipeline</a></div></div>
      </div>`});
}
/* ================= Corrective list — CM register (image-145) =================
   The same furniture as the Preventive register: Relevant / Today / All / favourites,
   the Status menu, sortable columns, the entries + search bar, the Filter button on
   the right and the footer pager. SLA Resolution, Timeliness, Work Order Type and
   Source are gone; the columns are the ones the client kept. */
const CMV = {tab:'relevant', status:'all', page:1, size:16, q:'', sort:null, dir:1, adv:null, menu:false};
const CM_BOOK = new Set(['CM-2026-0193', 'CM-2026-0189', 'CM-2026-0187']);
/* the same vocabulary, the same colours and the same menu as the Preventive list —
   only its Assign slot becomes Attend, because that is where a breakdown starts */
const CM_ST = {
  attend:    {l:'Attend',       g:'active',  c:'#e5484d'},
  action:    {l:'Action',       g:'active',  c:'#7c3aed', parent:true},
  open:      {l:'Open',         g:'active',  c:'#2f77e3', parent:'action'},
  draft:     {l:'Draft',        g:'active',  c:'#7b8aa0', parent:'action'},
  hold:      {l:'On-Hold',      g:'active',  c:'#c9760a', parent:'action'},
  progress:  {l:'In-Progress',  g:'active',  c:'#0891b2', parent:'action'},
  verify:    {l:'Verify',       g:'closing', c:'#0e9f6e'},
  confirm:   {l:'Confirm',      g:'closing', c:'#17a398'},
  ack:       {l:'Acknowledged', g:'closing', c:'#6b7280'},
  rejected:  {l:'Rejected',     g:'other',   c:'#b91c1c'},
  cancelled: {l:'Cancelled',    g:'other',   c:'#6b7280'}
};
const CM_ST_GROUPS = [
  ['active',  'ACTIVE',  ['attend','action']],
  ['closing', 'CLOSING', ['verify','confirm','ack']],
  ['other',   'OTHER',   ['rejected','cancelled']]
];
const CM_ACTION_KIDS = ['open','draft','hold','progress'];
const CM_ORDER = ['attend','action','open','draft','hold','progress','verify','confirm','ack','rejected','cancelled'];
/* ---- SLA Resolution ----------------------------------------------------------
   A corrective work order has one hour to be done. Done inside the hour → the
   column stays blank; anything else → Overdue, whether it is still open (the
   clock is still running) or it was closed late. */
const CM_SLA_VAL = 'Overdue';
const CM_SLA_KEY = 'overdue';
const CM_SLA_MS  = 60 * 60 * 1000;
const CM_CLOSED  = ['verify','confirm','ack','rejected','cancelled'];
/* the demo lives on 08 Dec 2026, so "now" for a work order that is still open is
   the end of that day rather than the machine clock */
function cmNow(){ return new Date(TODAY + 'T18:00:00'); }
function cmCreatedAt(w){
  if(!w) return null;
  if(w.createdAt){ const d = new Date(w.createdAt); if(!isNaN(d)) return d; }
  if(w.breakdown){ const d2 = new Date(w.breakdown + 'T08:00:00'); if(!isNaN(d2)) return d2; }
  return null;
}
function cmDoneAt(w){
  if(!w || !w.doneAt) return null;
  const d = new Date(w.doneAt);
  return isNaN(d) ? null : d;
}
function cmSla(w){
  const from = cmCreatedAt(w);
  if(!from) return '';
  const to = cmDoneAt(w) || cmNow();
  return (to.getTime() - from.getTime()) > CM_SLA_MS ? CM_SLA_VAL : '';
}
const cmAll = () => WOS.filter(w=>w.type==='CM');
function cmStatusLabel(k){
  if(k === 'all') return 'All';
  if(k === CM_SLA_KEY) return CM_SLA_VAL;
  return CM_ST[k] ? CM_ST[k].l : k;
}
function cmPillCount(tab){
  const all = cmAll();
  if(tab === 'all') return all.length;
  if(tab === 'today') return all.filter(w=>w.breakdown === TODAY).length;
  if(tab === 'relevant') return all.filter(w=>w.assign === pmUser()).length;
  return all.filter(w=>CM_BOOK.has(w.no)).length;
}
function cmTabRows(){
  const all = cmAll();
  if(CMV.tab === 'today') return all.filter(w=>w.breakdown === TODAY);
  if(CMV.tab === 'relevant') return all.filter(w=>w.assign === pmUser());
  if(CMV.tab === 'book') return all.filter(w=>CM_BOOK.has(w.no));
  return all;
}
function cmStatusCounts(){
  const rows = cmTabRows(), out = {all:rows.length};
  Object.keys(CM_ST).forEach(k=>{
    out[k] = k === 'action'
      ? rows.filter(w=>CM_ACTION_KIDS.includes(w.status)).length
      : rows.filter(w=>w.status === k).length;
  });
  out[CM_SLA_KEY] = rows.filter(w=>cmSla(w) === CM_SLA_VAL).length;
  return out;
}
function cmMatchStatus(w, k){
  if(k === 'all') return true;
  if(k === CM_SLA_KEY) return cmSla(w) === CM_SLA_VAL;
  if(k === 'action') return !!(CM_ST[w.status] && CM_ST[w.status].parent === 'action');
  return w.status === k;
}
function cmFiltered(){
  let rows = cmTabRows().filter(w=>cmMatchStatus(w, CMV.status));
  const q = (CMV.q || '').trim().toLowerCase();
  if(q) rows = rows.filter(w=>{
    const a = assetOf(w.asset);
    const hay = [w.no, w.status, ST[w.status] ? ST[w.status].l : '', w.asset, a.name, a.loc, a.sec,
                 a.site, siteOf(w.site).name, w.title, w.desc, w.findings, w.assign, w.breakdown]
      .join(' ').toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  const adv = CMV.adv;
  if(adv){
    if(adv.site) rows = rows.filter(w=>flHit(w.site, adv.site));
    if(adv.loc) rows = rows.filter(w=>flHit(assetOf(w.asset).loc, adv.loc));
    if(adv.sec) rows = rows.filter(w=>flHit(assetOf(w.asset).sec, adv.sec));
    if(adv.asset) rows = rows.filter(w=>flHit(w.asset, adv.asset));
    if(adv.from) rows = rows.filter(w=>(w.breakdown || '') >= adv.from);
    if(adv.to) rows = rows.filter(w=>(w.breakdown || '') <= adv.to);
  }
  if(CMV.sort){
    const k = CMV.sort, d = CMV.dir;
    const val = w => {
      const a = assetOf(w.asset);
      if(k === 'no') return w.no;
      if(k === 'st') return CM_ORDER.indexOf(w.status);
      if(k === 'date') return w.breakdown || '';
      if(k === 'site') return siteOf(w.site).name;
      if(k === 'loc') return a.loc || '';
      if(k === 'sec') return a.sec || '';
      if(k === 'asset') return w.asset || '';
      if(k === 'desc') return (w.desc || w.findings || w.title || '').toLowerCase();
      if(k === 'sla') return cmSla(w) || 'zzz';
      return cmAll().indexOf(w);
    };
    rows = rows.slice().sort((x, y)=>{
      const a = val(x), b = val(y);
      if(a === b) return 0;
      return (a > b ? 1 : -1) * d;
    });
  }
  return rows;
}
function cmPips(){
  const tabs = [['relevant','Relevant'],['today','Today'],['all','All']];
  const out = tabs.map(([k,l])=>`<button class="pm-pill ${CMV.tab===k?'on':''}" data-act="cm-tab" data-t="${k}">${l}
      <span class="pm-cnt">${cmPillCount(k).toLocaleString('en-US')}</span></button>`).join('');
  return out + `<button class="pm-pill book ${CMV.tab==='book'?'on':''}" data-act="cm-tab" data-t="book" title="Favourites">
      ${icon('star')}<span class="pm-cnt">${cmPillCount('book')}</span></button>`;
}
function cmMenuHtml(){
  const c = cmStatusCounts(), open = CMV.menu;
  const leaf = (k, child) => `<button class="pm-mi ${child?'child':''} ${CMV.status===k?'on':''}" data-act="cm-status" data-s="${k}">
      <span class="pm-dot" style="background:${CM_ST[k].c}"></span><span class="pm-ml">${CM_ST[k].l}</span>
      <span class="pm-cnt sm">${c[k].toLocaleString('en-US')}</span></button>`;
  const groups = CM_ST_GROUPS.map(([g, label, items])=>`
    <div class="pm-mg">${label}</div>
    ${items.map(k=> k === 'action'
      ? `<div class="pm-mi ro ${CMV.status===k?'on':''}" aria-disabled="true" role="presentation"
           title="Action is reached through the flow — pick one of its stages">
           <span class="pm-dot" style="background:${CM_ST[k].c}">${icon('clip','i')}</span><span class="pm-ml">${CM_ST[k].l}</span>
           <span class="pm-cnt sm">${c[k].toLocaleString('en-US')}</span></div>
         <div class="pm-kids">${CM_ACTION_KIDS.map(x=>leaf(x, true)).join('')}</div>`
      : leaf(k, false)).join('')}`).join('');
  const slaGroup = `<div class="pm-mg">SLA</div>
      <button class="pm-mi ${CMV.status===CM_SLA_KEY?'on':''}" data-act="cm-status" data-s="${CM_SLA_KEY}">
        <span class="pm-dot" style="background:#dc2626"></span><span class="pm-ml">${CM_SLA_VAL}</span>
        <span class="pm-cnt sm">${c[CM_SLA_KEY].toLocaleString('en-US')}</span></button>`;
  return `<div class="pm-menu ${open?'show':''}" id="cmStatusMenu">
      <button class="pm-all ${CMV.status==='all'?'on':''}" data-act="cm-status" data-s="all">
        <span>All</span><span class="pm-cnt">${c.all.toLocaleString('en-US')}</span></button>
      ${groups}
      ${slaGroup}
    </div>`;
}
function cmChips(){
  const out = [], a = CMV.adv;
  if(a){
    if(flTxt(a.site)) out.push(['site','System Sites',alSiteName(a.site)]);
    if(flTxt(a.loc)) out.push(['loc','Asset Location',flTxt(a.loc)]);
    if(flTxt(a.sec)) out.push(['sec','Asset Section',flTxt(a.sec)]);
    if(flTxt(a.asset)) out.push(['asset','Asset',flTxt(a.asset)]);
    if(a.from || a.to) out.push(['range','Event Date',(a.from?pmShort(a.from):'…')+' - '+(a.to?pmShort(a.to):'…')]);
  }
  if(CMV.status !== 'all'){
    out.push([CMV.status === CM_SLA_KEY ? 'sla' : 'status', 'Status', cmStatusLabel(CMV.status)]);
  }
  if(!out.length) return '';
  return `<div class="pm-fv"><span class="pm-fv-t">Filtered Values</span>
      <div class="pm-chips">${out.map(([k,l,v])=>`<button class="pm-chip" data-act="cm-chip" data-k="${k}">
        ${l} : ${esc(v)} <span class="x">×</span></button>`).join('')}</div></div>`;
}
function cmPager(pages){
  const out = [], add = n => out.push(`<button class="pg-n ${n===CMV.page?'on':''}" data-act="cm-page" data-p="${n}">${n}</button>`);
  out.push(`<button class="pg-nav" data-act="cm-page" data-p="${CMV.page-1}" ${CMV.page===1?'disabled':''}>Previous</button>`);
  if(pages <= 7){ for(let i=1;i<=pages;i++) add(i); }
  else { [1,2,3,4,5].forEach(add); out.push('<span class="pg-gap">…</span>'); add(pages); }
  out.push(`<button class="pg-nav" data-act="cm-page" data-p="${CMV.page+1}" ${CMV.page===pages?'disabled':''}>Next</button>`);
  return out.join('');
}
function cmRegTable(){
  const rows = cmFiltered(), total = cmTabRows().length;
  const pages = Math.max(1, Math.ceil(rows.length / CMV.size));
  if(CMV.page > pages) CMV.page = pages;
  const start = (CMV.page - 1) * CMV.size, slice = rows.slice(start, start + CMV.size);
  const ar = k => CMV.sort === k ? (CMV.dir > 0 ? '▲' : '▼') : '⇅';
  const th = (k,l,w) => `<th class="srt" data-act="cm-sort" data-k="${k}" ${w?`style="width:${w}"`:''}>${l} <span class="ar">${ar(k)}</span></th>`;
  return `<div class="tbl-wrap"><table class="tbl teal pm-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="cm-check-all"></th>
      <th style="width:44px" class="srt" data-act="cm-sort" data-k="idx"># <span class="ar">${ar('idx')}</span></th>
      ${th('no','CM No','118px')}
      ${th('st','Status','104px')}
      ${th('date','Event Date','104px')}
      ${th('site','System Sites','104px')}
      ${th('loc','Asset Location','140px')}
      ${th('sec','Asset Section','118px')}
      ${th('asset','Asset','120px')}
      ${th('desc','Description','100%')}
      ${th('sla','SLA Resolution','104px')}
    </tr></thead><tbody>
      ${slice.length ? slice.map((w,i)=>{
        const a = assetOf(w.asset), st = CM_ST[w.status] || {l:w.status, c:'#7b8aa0'};
        const sla = cmSla(w);
        return `<tr class="${w.status==='attend'?'cm-new':''}">
          <td><input type="checkbox" data-act="cm-check" data-no="${esc(w.no)}"></td>
          <td class="num">${start+i+1}</td>
          <td><a class="pm-no" href="#/corrective/report/${encodeURIComponent(w.no)}">${esc(w.no)}</a>
              <button class="pm-star ${CM_BOOK.has(w.no)?'on':''}" data-act="cm-book" data-no="${esc(w.no)}"
                title="${CM_BOOK.has(w.no)?'Remove from favourites':'Add to favourites'}">${icon('star','i')}</button></td>
          <td><a class="pm-st pm-st-link" style="background:${st.c}" href="#/corrective/report/${encodeURIComponent(w.no)}${w.status==='attend'?'/attend/list':CM_ACTION_KIDS.includes(w.status)?'/action/list':w.status==='verify'?'/verify/list':w.status==='confirm'?'/confirm/list':''}"
                title="${w.status==='attend'?'Attend':'Open the report for'} ${esc(w.no)}">${esc(st.l)}</a></td>
          <td><span class="pm-date">${pmDmy(w.breakdown)}</span><span class="pm-wk">${pmDayName(w.breakdown)}</span></td>
          <td>${esc(siteOf(w.site).name)}</td>
          <td>${esc(a.loc || '—')}</td>
          <td>${esc(a.sec || '—')}</td>
          <td>${esc(w.asset || '—')}</td>
          <td>${esc(w.desc || w.findings || w.title || '')}</td>
          <td>${sla ? `<span class="pm-sla-val cm-sla">${CM_SLA_VAL}</span>` : ''}</td>
        </tr>`;}).join('') : `<tr><td colspan="11"><div class="empty">No corrective work matches these filters.</div></td></tr>`}
    </tbody></table></div>
    <div class="pm-foot">
      <div>
        <div>Showing ${rows.length ? start+1 : 0} to ${Math.min(start+CMV.size, rows.length)} of ${rows.length.toLocaleString('en-US')} entries</div>
        ${rows.length !== total ? `<div class="pm-foot-2">Filtered from ${total.toLocaleString('en-US')} total entries</div>` : ''}
      </div>
      <div class="pg pm-pg">${cmPager(pages)}</div>
    </div>`;
}
function cmPageHtml(){
  const label = CMV.status === 'all' ? 'Status' : 'Status · ' + cmStatusLabel(CMV.status);
  return `<div class="card pm-card">
    <div class="pm-bar">
      <div class="pm-left">
        <div class="pm-pills">${cmPips()}</div>
        <div class="pm-status-wrap">
          <button class="pm-pill status ${CMV.status!=='all'?'on':''}" data-act="cm-status-toggle">
            ${icon('filter')}<span>${label}</span></button>
          ${cmMenuHtml()}
        </div>
      </div>
      <button class="btn btn-sm pm-filter ${CMV.adv?'has':''}" data-act="cm-open-filter">
        ${icon('filter')}Filter${CMV.adv?'<span class="pm-fdot"></span>':''}</button>
    </div>
    <div class="pm-sla"><span class="pm-sla-dot"></span>SLA colours</div>
    ${cmChips()}
    <div class="set-toolbar" style="padding:2px 0 12px">
      <label class="set-bar">Show
        <select class="inp-mini" data-cm-size>${[16,25,50,100].map(x=>`<option ${x===CMV.size?'selected':''}>${x}</option>`).join('')}</select>
        entries</label>
      <label class="set-bar">Search:
        <input class="inp-mini" data-cm-q value="${esc(CMV.q)}" style="width:190px"></label>
    </div>
    <div id="cmReg">${cmRegTable()}</div>
  </div>`;
}
function refreshCmPage(){ const h = document.getElementById('cmPage'); if(h) h.innerHTML = cmPageHtml(); }
function refreshCmReg(){ const h = document.getElementById('cmReg'); if(h) h.innerHTML = cmRegTable(); }
function cmOpenFilter(){ flOpen('cm'); }
/* ================= Corrective — Report (image-148) ================= */
const CM_FLOW = [['alert','ATTEND'],['wrench','ACTION'],['shield','VERIFY'],['check','CONFIRM'],['clip','ACKNOWLEDGED']];
function cmFlowIdx(st){
  if(st === 'attend') return 0;
  if(['action','open','draft','hold','progress'].includes(st)) return 1;
  if(st === 'verify') return 2;
  if(st === 'confirm') return 3;
  if(st === 'ack') return 4;
  return -1;
}
function cmFlowBar(st){
  const step = cmFlowIdx(st);
  return `<div class="pn-flow">
    ${CM_FLOW.map(([ic,label],k)=>{
      const cls = step < 0 ? '' : (k < step ? 'done' : k === step ? 'now' : '');
      return `<div class="pn-step ${cls}"><span class="pn-dot">${icon(ic)}</span><span class="pn-step-l">${label}</span></div>
        ${k < CM_FLOW.length-1 ? `<span class="pn-line ${step>k?'done':''}"></span>` : ''}`;
    }).join('')}</div>`;
}
/* Previous / Next walk the work-order numbers themselves: Previous is the next
   lower number on the register, Next the next higher one — and each is disabled
   when there is nothing left on that side. */
function cmSiblings(no){
  const list = cmAll().map(w=>w.no).sort();
  const i = list.indexOf(no);
  return {
    prev: i > 0 ? list[i-1] : null,
    next: (i >= 0 && i < list.length-1) ? list[i+1] : null
  };
}
function cmrKv(label, value, ic){
  return `<div class="cmr-kv">${icon(ic || 'clip','i')}<div><span class="l">${esc(label)}</span>
    <b>${esc(value || '—')}</b></div></div>`;
}
function cmrMetric(label, value){
  const nr = !value || value === 'No Record';
  return `<div class="cmr-met"><div class="h">${esc(label)}</div>
    <div class="v${nr?' nr':''}">${esc(nr ? 'No Record' : value)}</div></div>`;
}
function cmrBox(label, inner, cls){
  return `<div class="cmr-box ${cls||''}"><div class="h">${esc(label)}</div><div class="b">${inner}</div></div>`;
}
function cmrMinutes(from, to){
  const ms = to.getTime() - from.getTime();
  if(ms < 0) return '';
  const mins = Math.round(ms / 60000);
  if(mins < 60) return mins + ' minute' + (mins === 1 ? '' : 's');
  const h = Math.floor(mins / 60), m = mins % 60;
  return h + ' hour' + (h === 1 ? '' : 's') + (m ? ' ' + m + ' minutes' : '');
}
function cmrReporterName(value){const raw=String(value||'').trim();if(!raw)return '';const user=STAFF.find(s=>String(s.username||'').toLowerCase()===raw.toLowerCase());return (user&&user.name)||raw;}
function cmrReportNote(w){ return ''; }   /* R120: W/O DATE and REPORTED BY dropped from the band */
function cmrDoc(w){
  /* R120: the page mirrors what Edit last committed. The seeded record is only
     the fallback for a work order nobody has opened yet. */
  const e = w.edit || null;
  const a = assetOf((e && e.asset) || w.asset) || {};
  const site = (e && e.site) || w.site;
  const tpl = TEMPLATES.find(t=>t.code === (w.createdViaNew ? ((e && e.tpl) || '') : ((e && e.tpl) || a.tpl))); 
  const created = cmCreatedAt(w), doneAt = cmDoneAt(w);
  const fig = e ? cmeFigures(e) : null;
  const cm = (e && e.cm) || fig || {consumed:'', turnaround:'', response:'', cycle:''};
  const blocks = (e && e.wt) || [];
  const starts = blocks.map(b=>b.start).filter(Boolean).sort();
  const ends = blocks.map(b=>b.end).filter(Boolean).sort();
  const crew = [];
  blocks.forEach(b=>(b.workers || []).forEach(n2=>{ if(n2 && !crew.includes(n2)) crew.push(n2); }));

  const evDate = (e && e.eventAt) ? cmeShow(e.eventAt)
    : (w.createdAt ? poStamp(new Date(w.createdAt)) : pmDmy(w.breakdown));
  const reportedBy = (e && e.reportedBy) ? cmrReporterName(e.reportedBy) : (w.reportedByName || cmrReporterName(w.reportedBy || PM_USER));
  const desc = e ? e.description : (w.desc || w.findings || w.title);
  const attendedBy = (e && e.attendedBy) || (w.createdViaNew ? '' : (w.assign || ''));
  const attendedDate = (e && e.attendedAt) ? cmeShow(e.attendedAt) : '';
  const attendedDisplay = [attendedBy, attendedDate].filter(Boolean).join(' | ');
  const respTime = (e && e.reportedAt && e.attendedAt) ? cm.response
    : ((created && doneAt) ? cmrMinutes(created, doneAt) : '');
  const cycle = (e && e.eventAt) ? cm.cycle : ((created && doneAt) ? cmrMinutes(created, doneAt) : '');

  const sigOf = k => ((e && e.sigs) || {})[k] || '';
  const appr = (name, sig) => name
    ? `<b class="cmr-sigwho">${esc(name)}</b>` + (sig ? `<img class="cmr-sig" src="${sig}" alt="signature of ${esc(name)}">`
                       : '<br><span class="cmr-nosig">No Signature Found</span>')
    : '<span class="cmr-nosig">No Signature Found</span>';
  const picOf = k => ((e && e.picData) || {})[k] || '';
  const picBox = k => picOf(k)
    ? `<img class="cmr-pic" src="${picOf(k)}" alt="${esc(k)} picture">` + (w.createdViaNew && e && e.pics && e.pics[k] ? `<div class="att-unavailable">${esc(e.pics[k])}</div>` : '') : 'No Image Found';

  const rows = (w.createdViaNew && e && Array.isArray(e.tasks)) ? e.tasks
    : (e && e.tasks && e.tasks.length) ? e.tasks
    : (tpl ? poTaskList({asset: (e && e.asset) || w.asset}).map(x=>({x:x.t.x})) : []);
  const clRows = rows.map((t2, k)=>`<span class="n">${k+1}.</span>
        <span class="t">${esc(t2.x)}</span>`).join('');

  return `<div class="pmr-doc">
    <div class="cmr-band">
      <div class="cmr-logo ph" title="Site logo — not configured yet">Site<br>Logo</div>
      <div class="cmr-band-t"><h2>CORRECTIVE MAINTENANCE</h2><div class="no">${esc(w.no)}</div></div>
      ${cmrReportNote(w)}
    </div>
    ${cmFlowBar(w.status)}

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('box','i')} Asset Information</h4>
      <div class="cmr-cols">
        <div>
          ${cmrKv('System Site', siteOf(site).name, 'box')}
          ${cmrKv('Tower', (e && e.loc) || a.loc, 'layers')}
          ${cmrKv('Location', (e && e.sec) || a.sec, 'layers')}
        </div>
        <div>
          ${cmrKv('Service Type', a.type, 'clip')}
          ${cmrKv('Asset Code', (e && e.asset) || w.asset, 'qr')}
          ${cmrKv('Asset Group', a.group, 'layers')}
        </div>
      </div>
    </section>

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('clip','i')} Work Order Details
        <span class="pm-st" style="background:${(CM_ST[w.status]||{c:'#7b8aa0'}).c};margin-left:6px">${esc((CM_ST[w.status]||{l:w.status}).l)}</span></h4>
      <div class="cmr-detail-grid">
        ${[['Description',desc],['Event Date',evDate],['Reported By',reportedBy + ((e && e.reportedAt) ? ' | ' + cmeShow(e.reportedAt) : (!e && created ? ' | ' + poStamp(created) : ''))],['Findings',e ? e.findings : w.findings],['Action',e ? e.action : w.action],['Remarks',e ? e.remarks : w.remarks]].map(([label,value])=>`<div class="cmr-detail-cell"><span class="l">${esc(label)}</span><b>${esc(value || '—')}</b></div>`).join('')}
      </div>
    </section>

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('gauge','i')} Performance Metrics</h4>
      <div class="cmr-metrics">
        ${cmrMetric('Attended By', attendedDisplay)}
        ${cmrMetric('Response Time', respTime)}
        ${cmrMetric('Start Working Time', starts.length ? cmeShow(starts[0]) : '')}
        ${cmrMetric('End Working Time', ends.length ? cmeShow(ends[ends.length - 1]) : '')}
        ${cmrMetric('Time Consumed', cm.consumed)}
      </div>
      <div class="cmr-metrics two">
        ${cmrMetric('Headcount / Manpower', crew.length ? String(crew.length) : '')}
        ${cmrMetric('Cycle Duration', cycle)}
      </div>
    </section>

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('pen','i')} Approvals</h4>
      <div class="cmr-three">
        ${cmrBox('Completed by', appr((e && e.completedBy) || '', sigOf('worker')), 'sig')}
        ${cmrBox('Verified by', appr((e && e.verifiedBy) || '', sigOf('verifier')), 'sig')}
        ${cmrBox('Confirmed by', appr((e && e.confirmedBy) || '', sigOf('confirmer')), 'sig')}
      </div>
    </section>

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('cam','i')} Images Attached</h4>
      <div class="cmr-three">
        ${cmrBox('Picture Reported', picBox('reported'))}
        ${cmrBox('Picture Before', picBox('before'))}
        ${cmrBox('Picture After', picBox('after'))}
      </div>
    </section>

    <section class="cmr-sec">
      <h4 class="cmr-h">${icon('clip','i')} Checklist${tpl?' '+esc(tpl.name):''}</h4>
      ${tpl && (clRows || w.createdViaNew) ? `<div class="cmr-clname">Checklist Name &nbsp;:&nbsp; <b>${esc(tpl.name)}</b></div>
        ${clRows ? `<div class="cmr-cl">${clRows}</div>` : `<div class="cmr-empty">No checklist tasks in this template.</div>`}`
        : `<div class="cmr-empty">${icon('clip','i')} No checklist template attached to this work order.</div>`}
    </section>
  </div>`;
}
/* ================= Corrective — Edit (image-158) =================
   A work order is edited on its own page: the work-order form on the left, the
   working time / countermeasure / checklist / action / signature stack in the
   middle, pictures, video, updates and the reference on the right. Removed from
   the reference layout: Spare Part, Ratings and Create Fields. */
const CME = {no:'', wtMenu:-1, sigOpen:'', pic:{}, video:{}};
const CME_SIG_UI = {worker:'cmw', verifier:'cmv', confirmer:'cmc'};
function cmeRow(){
  const w = cmAll().find(x=>x.no === CME.no);
  return w || null;
}
function cmeStaffFor(site){
  return STAFF.filter(x=>!site || x.site === site).map(x=>x.name);
}
function cmeSections(site, loc){
  const out = [];
  ASSETS.forEach(a=>{ if(site && a.site !== site) return; if(loc && a.loc !== loc) return;
    if(a.sec && !out.includes(a.sec)) out.push(a.sec); });
  return out;
}
function cmeAssets(site, loc, sec){
  return ASSETS.filter(a=> (!site || a.site === site) && (!loc || a.loc === loc) && (!sec || a.sec === sec));
}
function cmeDt(v){ return (v || '').slice(0,16); }
function cmeDur(a, b){
  const t1 = Date.parse(a), t2 = Date.parse(b);
  if(!a || !b || isNaN(t1) || isNaN(t2) || t2 < t1) return '0 Hours 0 Minutes';
  const mins = Math.round((t2 - t1) / 60000), h = Math.floor(mins / 60), m = mins % 60;
  return h + (h === 1 ? ' Hour ' : ' Hours ') + m + (m === 1 ? ' Minute' : ' Minutes');
}
/* the edit sheet keeps its own copy on the work order, created once and then edited */
function cmeLoad(w){
  if(w.edit){ w.edit.picData = w.edit.picData || {reported:'', before:'', after:''}; return w.edit; }
  const created = w.createdAt || (TODAY + 'T08:00:00');
  const a = assetOf(w.asset) || {};
  w.edit = {
    eventAt: cmeDt(created), reportedAt: cmeDt(created),
    site: w.site || a.site || '', loc: a.loc || '', sec: a.sec || '', asset: w.asset || '',
    description: w.desc || w.title || '', findings: w.findings || '',
    assign: w.assign || '',
    attendedBy: w.assign || '', attendedAt: '',
    completedBy: '', completedAt: '',
    verifiedBy: '', verifiedAt: '',
    confirmedBy: '', confirmedAt: '',
    wt: [], tpl: (assetOf(w.asset) || {}).tpl || '', tasks: cmeTplTasks((assetOf(w.asset) || {}).tpl),
    action: w.action || '', consumable: w.consumable || '', remarks: w.remarks || '',
    pics: {reported:'', before:'', after:''}, video: '', ref: '',
    /* the picture itself, kept small enough to live in the store */
    picData: {reported:'', before:'', after:''},
    sigs: {},
    /* what the last Update committed — first visit starts at nothing */
    cm: {consumed:'0 Hours 0 Minutes', turnaround:'0 Hours 0 Minutes',
         response:'0 Hours 0 Minutes', cycle:'0 Hours 0 Minutes'}
  };
  return w.edit;
}
function cmeTplTasks(code){
  const tp = TEMPLATES.find(x=>x.code === code);
  return tp ? tp.tasks.filter(t=>t.x && !STRUCT_ROWS.includes(t.t)).map(t=>({x:t.x})) : [];
}
/* every date on this page reads Day/Month/Year — the standing rule */
function cmeShow(iso){
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if(!m) return '';
  let h = +m[4]; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return m[3] + '/' + m[2] + '/' + m[1] + ' ' + String(h).padStart(2,'0') + ':' + m[5] + ' ' + ap;
}
function cmeParse(txt){
  const m = String(txt || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[\s,]+(\d{1,2}):(\d{2})(?:\s*([AaPp][Mm]))?)?$/);
  if(!m) return '';
  let d = +m[1], mo = +m[2], y = +m[3], h = m[4] ? +m[4] : 0, mi = m[5] ? +m[5] : 0;
  if(m[6]){ const pm = /pm/i.test(m[6]); if(pm && h < 12) h += 12; if(!pm && h === 12) h = 0; }
  if(d < 1 || d > 31 || mo < 1 || mo > 12 || h > 23 || mi > 59) return '';
  const z = n=>String(n).padStart(2,'0');
  return y + '-' + z(mo) + '-' + z(d) + 'T' + z(h) + ':' + z(mi);
}
function cmeDateField(field, iso, extra, err){
  extra = extra || '';
  return `<div class="cme-date">
    <input class="cme-in tint cme-date-in${err ? ' bad' : ''}" data-cme-date="${field}" ${extra} autocomplete="off"
      value="${esc(cmeShow(iso))}" placeholder="dd/mm/yyyy hh:mm AM"${err ? ' aria-invalid="true"' : ''}>
    <button class="cme-date-btn" data-act="cme-date-open" data-f="${field}" ${extra}
      aria-label="Open the date picker">${icon('cal','i')}</button>
    <input class="cme-date-native" type="datetime-local" lang="en-GB" data-cme-native="${field}" ${extra}
      value="${esc(iso || '')}" tabindex="-1" aria-hidden="true">
    ${err ? `<div class="cme-err">${esc(err)}</div>` : ''}
  </div>`;
}
/* the page reads one way round: Event → Reported → Attended → Working Time →
   Form Completed → Verified → Confirmed. Whichever field lands out of that order is
   outlined in red and says why; Update stays shut until the list is empty. */
function cmeDateErrors(e){
  const errs = {};
  const T = v => (v ? Date.parse(v) : null);
  const ev = T(e.eventAt), rp = T(e.reportedAt), at = T(e.attendedAt);
  const fc = T(e.completedAt), vf = T(e.verifiedAt), cf = T(e.confirmedAt);
  if(ev !== null && rp !== null && rp < ev) errs.reportedAt = 'Must be on or after the Event Date.';
  if(rp !== null && at !== null && at < rp) errs.attendedAt = 'Must be on or after the Reported Date.';
  const blocks = e.wt || [];
  let firstStart = null, lastEnd = null;
  blocks.forEach((b, i)=>{
    const st = T(b.start), en = T(b.end);
    if(st !== null && at !== null && st < at) errs['wtStart' + i] = 'Must be on or after the Attended Date.';
    if(st !== null && en !== null && en < st) errs['wtEnd' + i] = 'Must be on or after the Start.';
    /* a working time past the Form Completed date is reported once, on the Form
       Completed field, rather than on every block that runs past it */
  });
  blocks.forEach((b, i)=>{
    const st = T(b.start), en = T(b.end);
    if(st !== null && (firstStart === null || st < firstStart)) firstStart = st;
    if(en !== null && (lastEnd === null || en > lastEnd)) lastEnd = en;
  });
  if(fc !== null && lastEnd !== null && fc < lastEnd) errs.completedAt = 'Must be on or after the last Working Time end.';
  if(vf !== null && fc !== null && vf < fc) errs.verifiedAt = 'Must be on or after the Form Completed date.';
  if(cf !== null && vf !== null && cf < vf) errs.confirmedAt = 'Must be on or after the Verified Date.';
  return errs;
}
function cmeMins(mins){
  const h = Math.floor(mins / 60), m = mins % 60;
  return h + (h === 1 ? ' Hour ' : ' Hours ') + m + (m === 1 ? ' Minute' : ' Minutes');
}
/* the four countermeasure figures, all off the same blocks */
function cmeFigures(e){
  const blocks = (e.wt || []).filter(b=>b.start && b.end && Date.parse(b.end) >= Date.parse(b.start));
  const starts = (e.wt || []).map(b=>b.start).filter(Boolean).sort();
  const ends = (e.wt || []).map(b=>b.end).filter(Boolean).sort();
  let mins = 0;
  blocks.forEach(b=>{ mins += Math.round((Date.parse(b.end) - Date.parse(b.start)) / 60000); });
  return {
    consumed: cmeMins(mins),
    turnaround: (starts.length && ends.length) ? cmeDur(starts[0], ends[ends.length - 1]) : '0 Hours 0 Minutes',
    response: (e.reportedAt && e.attendedAt) ? cmeDur(e.reportedAt, e.attendedAt) : '0 Hours 0 Minutes',
    cycle: (e.eventAt && ends.length) ? cmeDur(e.eventAt, ends[ends.length - 1]) : '0 Hours 0 Minutes'
  };
}
const CME_TIPS = {
  consumed:   'Each Working Time block, start to end, added together.',
  turnaround: 'From the first Working Time start to the last Working Time end.',
  response:   'From the Reported Date to the Attended Date.',
  cycle:      'From the Event Date to the last Working Time end.'
};
function cmeFigRow(label, live, saved, key){
  const changed = live !== saved;
  return `<div class="cme-row"><span class="k">${label}
      <i class="cmr-info" data-tip="${esc(CME_TIPS[key] || '')}" aria-label="${esc(CME_TIPS[key] || '')}"
        title="${esc(CME_TIPS[key] || '')}">i</i></span><span>:</span>
    <span class="v">${changed ? esc(saved) + `<span class="cme-arrow">→</span><b>${esc(live)}</b>` : esc(live)}</span></div>`;
}
function cmeOpts(list, val, blank){
  return `<option value="">${esc(blank || '—')}</option>` + list.map(o=>{
    const v = typeof o === 'string' ? o : o.v, l = typeof o === 'string' ? o : o.l;
    return `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(l)}</option>`;
  }).join('');
}
function cmePersonRow(name, chosen, attrs){
  const person = STAFF.find(x=>x.name===name) || {};
  return `<button type="button" class="pn-row ${chosen?'on':''}" ${attrs}>
    <span class="pn-av">${esc(initials(name))}</span><span class="pn-rowmain"><span class="pn-user">${esc(name)}</span>
    <span class="pn-name">${esc(person.position || 'External user')}</span></span>
    ${chosen?`<span class="pn-tick">${icon('check','i')}</span>`:''}</button>`;
}
function cmeCombo(field, value, site, free){
  return `<div class="cme-combo ${value?'has-selection':''}">
    <div class="po-workers">
      ${value?`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(value))}</span>${esc(value)}<button type="button" class="pn-chip-x" data-act="cme-by-clear" data-f="${field}" aria-label="Remove ${esc(value)}">×</button></span>`:''}
      <input class="cme-combo-in" data-cme="${field}" data-combo="${free ? 'free' : 'pick'}"
       autocomplete="off" placeholder="Nobody selected yet." value="${esc(value || '')}">
    </div>
    <button type="button" class="cme-combo-btn" data-act="cme-combo" data-f="${field}" aria-label="Show the users">${icon('down','i')}</button>
    <div class="cme-combo-list" hidden></div>
  </div>`;
}
function cmePicCard(w, slot, label){
  const name = (w.edit.pics && w.edit.pics[slot]) || '';
  const src = ((w.edit.picData || {})[slot]) || CME.pic[slot] || '';
  return `<div class="cme-pic">
    <div class="cme-pic-h">${esc(label)}</div>
    <div class="cme-picbox">${src ? `<img src="${src}" alt="${esc(label)}">`
      : `${icon('cam','i')}<div>NO IMAGE<br>AVAILABLE</div>`}</div>
    ${name ? `<div class="cme-pic-h" style="margin:6px 0 0;font-weight:700;color:#41546b">${esc(name)}</div>` : ''}
    <label class="cme-picbtn" for="cmePic_${slot}">${icon('cam','i')}${name ? 'Reupload' : 'Upload'} ${esc(label)}</label>
    <input type="file" id="cmePic_${slot}" data-cmepic="${slot}" accept="image/*" hidden>
  </div>`;
}
/* A phone photo is megabytes; the store is not. Draw the file into a canvas at
   a sane size and keep a JPEG data URL, which is what makes the picture come
   back after a reload instead of dying with a blob URL. */
function cmeReadPic(file, done){
  const read = cb=>{ try{ const r = new FileReader(); r.onload = ()=>cb(String(r.result || '')); r.onerror = ()=>cb('');
    r.readAsDataURL(file); }catch(e){ cb(''); } };
  read(raw=>{
    if(!raw){ done(''); return; }
    const img = new Image();
    img.onload = ()=>{
      try{
        let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        const cap = 900, k = Math.min(1, cap / Math.max(w, h));
        w = Math.max(1, Math.round(w * k)); h = Math.max(1, Math.round(h * k));
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const cx = cv.getContext('2d');
        cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h);
        cx.drawImage(img, 0, 0, w, h);
        let out = cv.toDataURL('image/jpeg', 0.72);
        if(out.length > 420000) out = cv.toDataURL('image/jpeg', 0.5);
        done(out || raw);
      }catch(err){ done(raw); }          /* canvas blocked — the original still shows */
    };
    img.onerror = ()=>done(raw);
    img.src = raw;
  });
}
function cmeSigSlot(w, slot, title, who){
  const data = (w.edit.sigs || {})[slot] || '';
  const open = CME.sigOpen === slot;
  const ui = CME_SIG_UI[slot];
  const mine = profSig();
  return `<div class="edt-sig${open ? ' editing' : ''}">
    <div class="edt-sig-h"><b>${esc(title)}</b>${who ? `<span class="pv-pill">${esc(who)}</span>` : ''}</div>
    ${data ? `<img class="po-sigimg" src="${data}" alt="${esc(title)}">`
           : `<div class="pv-nosig">${icon('pen','i')}No signature captured yet.</div>`}
    <button class="btn btn-sm edt-signbtn" data-act="cme-sig" data-slot="${slot}">
      ${icon('pen','i')}${open ? 'Close Pad' : (data ? 'Edit Signature' : 'Add Signature')}</button>
    ${open ? `<div class="edt-padwrap"><div class="po-sighead"><b>${data ? 'Replace the ' + esc(title) : 'Sign Here'}</b>
        ${slot === 'confirmer' ? '' : `<button class="po-usesig" data-act="cme-usesig" data-slot="${slot}"
           ${mine ? '' : 'disabled aria-disabled="true" title="No signature saved in your profile"'}
           >${icon('pen','i')}Use my signature</button>`}</div>
      <div class="sigpad"><canvas data-sig="${ui}"></canvas><div class="ph">Sign here</div></div>
      <div class="po-sigfoot">
        <button class="po-sigreset" data-act="cme-sig-clear">${icon('clock','i')}Reset</button>
        <button class="po-sigsave" data-act="cme-sig-save" data-slot="${slot}">${icon('check','i')}${data ? 'Replace Signature' : 'Save Signature'}</button>
      </div></div>` : ''}
  </div>`;
}
function cmEditPage(no){
  const w = cmAll().find(x=>x.no === no);
  if(!w) return notFoundCard('Corrective work order ' + no + ' not found', '#/corrective/list', 'Back to Corrective list');
  CME.no = no;
  const e = cmeLoad(w);
  if(!e.loc && e.asset){ const a = assetOf(e.asset) || {}; e.loc = a.loc || ''; e.sec = a.sec || ''; }
  const staff = cmeStaffFor(e.site);
  const locs = LOCATIONS[e.site] || [];
  const secs = cmeSections(e.site, e.loc);
  const assets = cmeAssets(e.site, e.loc, e.sec);
  const tpls = TEMPLATES.map(t=>({v:t.code, l:t.name}));
  const live = cmeFigures(e);
  const saved = e.cm || live;
  const errs = cmeDateErrors(e);
  const errCount = Object.keys(errs).length;

  const left = `<div class="cme-col">
    <div class="cme-card">
      <div class="cme-card-h">${icon('wrench','i')} Work order: ${esc(w.no)}</div>
      <div class="cme-card-b">
        <div class="cme-f"><span class="lb">Event Date</span>
          ${cmeDateField('eventAt', e.eventAt, '', errs.eventAt)}</div>
        <div class="cme-f"><span class="lb">System Site</span>
          <select class="cme-in" data-cme="site" data-dep="1">${cmeOpts(SITES.map(x=>x.code), e.site)}</select></div>
        <div class="cme-f"><span class="lb">Asset Location</span>
          <select class="cme-in" data-cme="loc" data-dep="1">${cmeOpts(locs, e.loc)}</select></div>
        <div class="cme-f"><span class="lb">Asset Section</span>
          <select class="cme-in" data-cme="sec" data-dep="1">${cmeOpts(secs, e.sec)}</select></div>
        <div class="cme-f"><span class="lb">Asset</span>
          <select class="cme-in" data-cme="asset" data-dep="1">${cmeOpts(assets.map(a=>({v:a.no, l:a.no + ' — ' + a.name})), e.asset)}</select></div>
        <div class="cme-f"><span class="lb">Assign To</span>
          <div class="cme-assign-row">
            ${cmeCombo('assign', e.assign, e.site, false)}
            <button class="btn btn-sm" data-act="cme-suggest" title="Suggest a technician for this site">${icon('users','i')}Suggest</button>
          </div></div>
        <div class="cme-f"><span class="lb">Description</span>
          <textarea class="cme-ta" data-cme="description">${esc(e.description || '')}</textarea></div>
        <div class="cme-f"><span class="lb">Findings</span>
          <textarea class="cme-ta" data-cme="findings">${esc(e.findings || '')}</textarea></div>
        <div class="cme-f"><span class="lb">Reported By:</span>
          <input class="cme-in ro" value="${esc(w.reportedBy || PM_USER)}" readonly aria-readonly="true"></div>
        <div class="cme-f"><span class="lb">Reported Date:</span>
          ${cmeDateField('reportedAt', e.reportedAt, '', errs.reportedAt)}</div>
        <div class="cme-f"><span class="lb">Attended By:</span>${cmeCombo('attendedBy', e.attendedBy, e.site, false)}</div>
        <div class="cme-f"><span class="lb">Attended Date:</span>
          ${cmeDateField('attendedAt', e.attendedAt, '', errs.attendedAt)}</div>
        <div class="cme-f"><span class="lb">Completed By:</span>${cmeCombo('completedBy', e.completedBy, e.site, false)}</div>
        <div class="cme-f"><span class="lb">Form Completed:</span>
          ${cmeDateField('completedAt', e.completedAt, '', errs.completedAt)}</div>
        <div class="cme-f"><span class="lb">Verified By:</span>${cmeCombo('verifiedBy', e.verifiedBy, e.site, true)}</div>
        <div class="cme-f"><span class="lb">Verified Date:</span>
          ${cmeDateField('verifiedAt', e.verifiedAt, '', errs.verifiedAt)}</div>
        <div class="cme-f"><span class="lb">Confirmed By:</span>${cmeCombo('confirmedBy', e.confirmedBy, e.site, true)}</div>
        <div class="cme-f"><span class="lb">Confirmed Date:</span>
          ${cmeDateField('confirmedAt', e.confirmedAt, '', errs.confirmedAt)}</div>
      </div>
    </div>
  </div>`;

  const mid = `<div class="cme-col">
    <div class="cme-card">
      <div class="cme-card-b">
        <button class="cme-bar" data-act="cme-wt-add">${icon('plus','i')}Add Working Time</button>
        ${e.wt.map((t, i)=>`<div class="cme-wt">
          <button class="cme-wt-x" data-act="cme-wt-del" data-i="${i}" aria-label="Remove working time">×</button>
          <div class="cme-grid2">
            <div class="cme-f" style="margin:0"><span class="lb">Start :</span>
              ${cmeDateField('wtStart', t.start, `data-i="${i}"`, errs['wtStart' + i])}</div>
            <div class="cme-f" style="margin:0"><span class="lb">End :</span>
              ${cmeDateField('wtEnd', t.end, `data-i="${i}"`, errs['wtEnd' + i])}</div>
          </div>
          <div class="cme-wlab">Worker List :</div>
          <div class="po-workers ${CME.wtMenu===i?'on':''}" data-act="cme-wt-menu" data-i="${i}">
            ${(t.workers || []).length ? t.workers.map((n,k)=>`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(n))}</span>${esc(n)}<button type="button" class="pn-chip-x" data-act="cme-wt-wdel" data-i="${i}" data-k="${k}" aria-label="Remove ${esc(n)}">×</button></span>`).join('') : '<span class="po-wempty">Nobody selected yet.</span>'}
            <span class="pn-caret">${icon('down','i')}</span>
            ${CME.wtMenu===i?`<div class="pn-menu po-wmenu">${staff.map(n=>cmePersonRow(n,(t.workers||[]).includes(n),`data-act="cme-wt-pick" data-i="${i}" data-n="${esc(n)}"`)).join('')}</div>`:''}
          </div>
        </div>`).join('')}
      </div>
    </div>

    <div class="cme-card">
      <div class="cme-card-h">${icon('gauge','i')} Countermeasure</div>
      <div class="cme-card-b">
        <div class="cme-rows">
          ${cmeFigRow('Time Consumed', live.consumed, saved.consumed, 'consumed')}
          ${cmeFigRow('Turnaround Time', live.turnaround, saved.turnaround, 'turnaround')}
          ${cmeFigRow('Response Time', live.response, saved.response, 'response')}
          ${cmeFigRow('Cycle Duration', live.cycle, saved.cycle, 'cycle')}
        </div>
        <div class="cme-f"><span class="lb">Action</span>
          <textarea class="cme-ta" data-cme="action">${esc(e.action || '')}</textarea></div>
        <div class="cme-f"><span class="lb">Consumable</span>
          <input class="cme-in" data-cme="consumable" value="${esc(e.consumable || '')}"></div>
        <div class="cme-f"><span class="lb">Remarks</span>
          <input class="cme-in" data-cme="remarks" value="${esc(e.remarks || '')}"></div>
      </div>
    </div>

    <div class="cme-card">
      <div class="cme-card-h">${icon('clip','i')} Checklist</div>
      <div class="cme-card-b">
        <div class="cme-f"><span class="lb">Select Checklist from template</span>
          <select class="cme-in" data-cme="tpl" data-dep="1">${cmeOpts(tpls, e.tpl)}</select></div>
        <div class="cme-rows" id="cmeTasks">
          ${(e.tasks || []).map((t, i)=>`<div class="cme-row" style="grid-template-columns:22px 1fr 20px">
            <span class="k">${i + 1}.</span>
            <input class="cme-in" data-cme-task="${i}" value="${esc(t.x || '')}">
            <button class="cme-wt-x" style="position:static" data-act="cme-task-del" data-i="${i}"
              aria-label="Remove task">×</button></div>`).join('')}
        </div>
        <button class="cme-bar" data-act="cme-task-add">${icon('plus','i')}Add New Task</button>
      </div>
    </div>

  </div>`;

  const right = `<div class="cme-col">
    <div class="cme-card">
      <div class="cme-card-b">
        ${cmePicCard(w, 'reported', 'Picture Reported')}
        ${cmePicCard(w, 'before',   'Picture Before')}
        ${cmePicCard(w, 'after',    'Picture After')}
      </div>
    </div>
    <div class="cme-card">
      <div class="cme-card-h">${icon('cam','i')} Video Reported</div>
      <div class="cme-card-b">
        <label class="cme-video" id="cmeVideoDrop" for="cmeVideoFile">
          ${icon('cam','i')}<span>${e.video ? esc(e.video) : 'Click Or Drag To Upload'}</span>
          ${e.video ? '<small style="color:#93a3b6;font-weight:600">One video — upload again to replace</small>' : ''}
        </label>
        <input type="file" id="cmeVideoFile" data-cmevideo="1" accept="video/*" hidden>
      </div>
    </div>
    ${cmrUpdates(w)}
    <div class="cme-card">
      <div class="cme-card-h">${icon('clip','i')} Reference</div>
      <div class="cme-card-b">
        <div class="cme-f" style="margin:0"><span class="lb">Select to change Reference Attachment</span>
          <select class="cme-in" data-cme="ref">${cmeOpts(ATTACH_OPTS, e.ref)}</select></div>
      </div>
    </div>
  </div>`;

  return `<div class="page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/corrective/overview">Corrective</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/corrective/list">List</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/corrective/report/${encodeURIComponent(w.no)}">Report</a></span><span>${icon('chev','i')}</span><b>Edit</b></div>
    <div class="page-head"><div><h1>Corrective</h1><p>Corrective Report Edit</p></div>
      <div class="head-actions"><a class="cme-back" href="#/corrective/report/${encodeURIComponent(w.no)}">${icon('chev','i')}Back</a></div></div>
    <div class="cme-wrap">
      ${left}
      ${mid}
      ${right}
    </div>
    <div class="cme-sigwrap">
      <div class="cme-card">
        <div class="cme-card-h">${icon('pen','i')} Signatures</div>
        <div class="cme-card-b">
          <div class="edt-siggrid">
            ${cmeSigSlot(w, 'worker',    'Worker Signature',    e.attendedBy || e.assign)}
            ${cmeSigSlot(w, 'verifier',  'Verifier Signature',  e.verifiedBy)}
            ${cmeSigSlot(w, 'confirmer', 'Confirmer Signature', e.confirmedBy)}
          </div>
        </div>
      </div>
      <div class="cme-card">
        <div class="cme-card-h" style="justify-content:center;letter-spacing:.09em">SELECT ACTION</div>
        <div class="cme-acts">
          <button class="cme-act del" data-act="cme-delete"><span class="ic">${icon('x','i')}</span><span class="lb">Delete</span></button>
          <button class="cme-act can" data-act="cme-cancel" data-no="${esc(w.no)}"><span class="ic">${icon('pause','i')}</span><span class="lb">Cancel</span></button>
          <button class="cme-act upd" data-act="cme-update" data-no="${esc(w.no)}"
            ${errCount ? 'disabled aria-disabled="true"' : ''}><span class="ic">${icon('check','i')}</span>
            <span class="lb">Update</span></button>
        </div>
        ${errCount ? `<div class="cme-errsum">Fix ${errCount} date ${errCount === 1 ? 'error' : 'errors'} above before updating.</div>` : ''}
      </div>
    </div>
  </div>`;
}
/* ---------- the page's own events ---------- */
function cmeSync(){
  const w = cmeRow(); if(!w) return null;
  const e = cmeLoad(w);
  /* the register keeps the fields it lists */
  w.site = e.site || w.site;
  w.asset = e.asset || w.asset;
  w.assign = e.assign || '';
  w.findings = e.findings || '';
  if(e.description) { w.desc = e.description; }
  return e;
}
function cmeFillCombo(inp){
  const box=inp.closest('.cme-combo'), list=box && box.querySelector('.cme-combo-list');
  if(!list) return;
  const e=cmeSync(); if(!e) return;
  const selected=box.classList.contains('has-selection');
  const q=selected ? '' : (inp.value || '').trim();
  const names=cmeStaffFor(e.site);
  if(inp.dataset.cme==='assign' && e.assign && !names.includes(e.assign)) names.push(e.assign);
  const hit=names.filter(n=>!q || n.toLowerCase().includes(q.toLowerCase()));
  const external=inp.dataset.combo==='free' && q && !names.some(n=>n.toLowerCase()===q.toLowerCase());
  list.innerHTML=(hit.length || external) ? hit.map(n=>cmePersonRow(n,selected && inp.value===n,`data-pick="${esc(n)}"`).replace('class="pn-row ', 'class="cme-opt pn-row ')).join('')
    +(external?cmePersonRow(q,false,`data-pick="${esc(q)}"`).replace('class="pn-row ', 'class="cme-opt pn-row ').replace('External user','External user — kept on this work order only'):'')
    : '<div class="cme-opt empty">No user at this site matches</div>';
  list.hidden=false;
}
document.addEventListener('input', ev=>{
  const t = ev.target;
  if(!t || !t.dataset) return;
  if(t.dataset.cme && t.matches('input:not([type=datetime-local]), textarea')){
    const e = cmeSync(); if(!e) return;
    if(t.dataset.combo !== 'pick') e[t.dataset.cme] = t.value;
    if(t.dataset.combo) cmeFillCombo(t);
  }
  if(t.dataset.cmeTask !== undefined){
    const e = cmeSync(); if(!e) return;
    e.tasks[+t.dataset.cmeTask].x = t.value;
  }
});
/* a working-time block can never end before it starts */
function cmeWtBad(i, start, end){
  const e = cmeSync();
  const b = e && e.wt[+i];
  if(!b) return false;
  const st = start !== undefined ? start : b.start;
  const en = end !== undefined ? end : b.end;
  return !!(st && en && Date.parse(en) < Date.parse(st));
}
function cmeSetDate(field, i, iso, restore){
  const e = cmeSync(); if(!e) return false;
  if(field === 'wtStart' || field === 'wtEnd'){
    const b = e.wt[+i]; if(!b) return false;
    const key = field === 'wtStart' ? 'start' : 'end';
    if(cmeWtBad(i, key === 'start' ? iso : undefined, key === 'end' ? iso : undefined)){
      toast('The end cannot be before the start');
      setTimeout(renderKeepScroll, 0);
      return false;
    }
    b[key] = iso;
    setTimeout(renderKeepScroll, 0);
    return true;
  }
  e[field] = iso;
  setTimeout(renderKeepScroll, 0);
  return true;
}
function cmeReadDateField(inp){
  const field = inp.dataset.cmeDate, i = inp.dataset.i;
  const iso = cmeParse(inp.value);
  if(!iso){
    toast('Use Day/Month/Year — e.g. 08/12/2026 01:30 PM');
    setTimeout(renderKeepScroll, 0);
    return;
  }
  cmeSetDate(field, i, iso);
}
document.addEventListener('change', ev=>{
  const t = ev.target;
  if(!t || !t.dataset) return;
  if(t.dataset.cmeDate){ cmeReadDateField(t); return; }
  if(t.dataset.cmeNative){ cmeSetDate(t.dataset.cmeNative, t.dataset.i, t.value); return; }
  if(t.dataset.cme && t.matches('input[type=datetime-local], select')){
    const e = cmeSync(); if(!e) return;
    e[t.dataset.cme] = t.value;
    if(t.dataset.cme === 'site'){ e.loc = ''; e.sec = ''; e.asset = ''; renderKeepScroll(); return; }
    if(t.dataset.cme === 'loc'){ e.sec = ''; e.asset = ''; renderKeepScroll(); return; }
    if(t.dataset.cme === 'sec'){ e.asset = ''; renderKeepScroll(); return; }
    if(t.dataset.dep && t.dataset.cme === 'asset'){ const a = assetOf(e.asset) || {}; if(!e.loc) e.loc = a.loc || ''; if(!e.sec) e.sec = a.sec || ''; renderKeepScroll(); return; }
    if(t.dataset.cme === 'tpl'){
      e.tpl = t.value;
      e.tasks = cmeTplTasks(t.value);
      renderKeepScroll(); return;
    }
    /* the date boxes feed the countermeasure figures */
    if(t.matches('input[type=datetime-local]')) renderKeepScroll();
  }
  if(t.dataset.cmeWtWorker !== undefined && t.dataset.cmeWtWorker !== ''){
    const e = cmeSync(); if(e && t.value){ const b = e.wt[+t.dataset.cmeWtWorker];
      b.workers = b.workers || []; if(!b.workers.includes(t.value)) b.workers.push(t.value);
      renderKeepScroll(); } return;
  }
  if(t.dataset.cmepic){
    const f = t.files && t.files[0]; if(!f) return;
    const slot = t.dataset.cmepic;
    if(!cmeSync()) return;
    cmeReadPic(f, data=>{
      const e = cmeSync(); if(!e) return;
      e.pics = e.pics || {}; e.picData = e.picData || {};
      e.pics[slot] = f.name;
      e.picData[slot] = data;
      CME.pic[slot] = data;
      storeSoon(); renderKeepScroll();
      toast('Picture saved to ' + (CME.no || 'this work order'));
    });
    return;
  }
  if(t.dataset.cmevideo){
    const f = t.files && t.files[0]; if(!f) return;
    const e = cmeSync(), w=cmeRow(); if(!e || !w) return;
    if(w.createdViaNew) cneReplaceVideo(w,f); else {e.video=f.name;renderKeepScroll();} return;
  }
});
document.addEventListener('click', ev=>{
  if(CME.wtMenu>=0 && !(ev.target.closest && ev.target.closest('.cme-wt .po-workers'))){
    CME.wtMenu=-1; document.querySelectorAll('.cme-wt .po-workers.on').forEach(b=>{b.classList.remove('on'); const m=b.querySelector('.po-wmenu'); if(m)m.remove();});
  }
  const target=ev.target.closest && ev.target.closest('.cme-combo');
  if(!target) document.querySelectorAll('.cme-combo-list').forEach(l=>l.hidden=true);
  else if(ev.target.closest('.po-workers') && !ev.target.closest('button')){
    const inp=target.querySelector('.cme-combo-in'); if(inp) cmeFillCombo(inp);
  }
  const opt = ev.target.closest && ev.target.closest('.cme-opt[data-pick]');
  if(opt){
    const box = opt.closest('.cme-combo'), inp = box && box.querySelector('.cme-combo-in');
    if(inp){
      inp.value = opt.dataset.pick;
      const e = cmeSync(); if(e) e[inp.dataset.cme] = opt.dataset.pick;
      const list = box.querySelector('.cme-combo-list'); if(list) list.hidden = true;
      renderKeepScroll();
    }
    return;
  }
  const drop = ev.target.closest && ev.target.closest('.cme-video');
  if(drop){ /* the label opens the picker on its own */ return; }
});
['dragenter','dragover'].forEach(t=>document.addEventListener(t, ev=>{
  const z = ev.target.closest && ev.target.closest('.cme-video');
  if(!z) return; ev.preventDefault(); z.classList.add('over');
}));
document.addEventListener('dragleave', ev=>{
  const z = ev.target.closest && ev.target.closest('.cme-video');
  if(z) z.classList.remove('over');
});
document.addEventListener('drop', ev=>{
  const z = ev.target.closest && ev.target.closest('.cme-video');
  if(!z) return; ev.preventDefault(); z.classList.remove('over');
  const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
  if(!f) return;
  const e = cmeSync(), w=cmeRow(); if(!e || !w) return;
  if(w.createdViaNew) cneReplaceVideo(w,f); else {e.video=f.name;renderKeepScroll();}
});


/* R122: attachment bytes live in this browser's IndexedDB, not localStorage or WP. */
const ATT_PM_PENDING = Object.create(null);
let ATT_VIEW_URL = '';
function attDb(){ return new Promise((resolve,reject)=>{
  if(!window.indexedDB){ reject(new Error('Browser storage is unavailable')); return; }
  const request=indexedDB.open('mcube-cmms-attachments',1);
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('files')) request.result.createObjectStore('files');};
  request.onsuccess=()=>resolve(request.result); request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(new Error('Browser attachment storage is blocked'));
}); }
async function attTransaction(mode, action){
  const db=await attDb();
  return new Promise((resolve,reject)=>{
    let result; const tx=db.transaction('files',mode), request=action(tx.objectStore('files'));
    request.onsuccess=()=>{result=request.result;}; request.onerror=()=>reject(request.error);
    tx.oncomplete=()=>{db.close();resolve(result);};
    tx.onerror=()=>{db.close();reject(tx.error);}; tx.onabort=()=>{db.close();reject(tx.error || new Error('Storage failed'));};
  });
}
function attId(){return (crypto.randomUUID ? crypto.randomUUID() : Date.now()+'-'+Math.random().toString(36).slice(2));}
/* Attachments are cached in this browser's IndexedDB *and* streamed to R2, so a
   file uploaded by one user opens for everyone on the workspace. The cache keeps
   previews instant; R2 is what makes them shareable. */
async function attPut(id,blob){
  let cached = true;
  try{ await attTransaction('readwrite',store=>store.put(blob,id)); }catch(err){ cached = false; }
  if(!CLOUD_ON){
    if(!cached) throw new Error('Browser storage is unavailable');
    return true;
  }
  try{
    const res = await cloudFetch('/files/' + encodeURIComponent(id), {
      method:'PUT',
      headers:{ 'Content-Type': blob.type || 'application/octet-stream' },
      body: blob });
    if(!res.ok) throw new Error('upload failed (' + res.status + ')');
    return true;
  }catch(err){
    if(!cached) throw new Error('The attachment could not be stored');
    cloudFileWarn();          /* kept locally; the team simply cannot open it yet */
    return true;
  }
}
async function attGet(id){
  let blob = null;
  try{ blob = await attTransaction('readonly',store=>store.get(id)); }catch(err){}
  if(blob) return blob;
  if(!CLOUD_ON) return null;
  try{
    const res = await cloudFetch('/files/' + encodeURIComponent(id));
    if(!res.ok) return null;
    blob = await res.blob();
    try{ await attTransaction('readwrite',store=>store.put(blob,id)); }catch(err){}
    return blob;
  }catch(err){ return null; }
}
async function attRemove(id){
  try{ await attTransaction('readwrite',store=>store.delete(id)); }catch(err){}
  if(!CLOUD_ON) return true;
  try{ await cloudFetch('/files/' + encodeURIComponent(id), { method:'DELETE' }); }catch(err){}
  return true;
}

function attClose(){const node=document.getElementById('attOverlay');if(node)node.remove();if(ATT_VIEW_URL){URL.revokeObjectURL(ATT_VIEW_URL);ATT_VIEW_URL='';}}
async function attPreview(id,name){
  try{
    const blob=await attGet(id); if(!blob){toast('Attachment is unavailable in this browser. Please upload it again.');return;}
    attClose(); ATT_VIEW_URL=URL.createObjectURL(blob);
    const wrap=document.createElement('div'); wrap.id='attOverlay'; wrap.className='att-overlay';
    wrap.innerHTML=`<div class="att-dialog" role="dialog" aria-modal="true" aria-label="Attachment preview"><div class="att-head"><strong>${esc(name)}</strong><button type="button" class="att-close" data-act="att-close" aria-label="Close preview">×</button></div><div class="att-body"></div><div class="att-foot"><a download="${esc(name)}" href="${ATT_VIEW_URL}">Download file</a></div></div>`;
    document.body.appendChild(wrap);
    const body=wrap.querySelector('.att-body'), type=(blob.type || '').toLowerCase();
    if(/^image\/(png|jpeg|gif|webp|bmp|avif)$/.test(type)){ const img=document.createElement('img');img.alt=name;img.src=ATT_VIEW_URL;body.appendChild(img); }
    else if(type.startsWith('video/')){const v=document.createElement('video');v.controls=true;v.src=ATT_VIEW_URL;body.appendChild(v);}
    else if(type.startsWith('audio/')){const a=document.createElement('audio');a.controls=true;a.src=ATT_VIEW_URL;body.appendChild(a);}
    else if(type==='application/pdf'){const fr=document.createElement('iframe');fr.setAttribute('sandbox','');fr.title=name;fr.src=ATT_VIEW_URL;body.appendChild(fr);}
    else if(type.startsWith('text/') && !/html|xml|svg/i.test(type)){const pre=document.createElement('pre');pre.textContent=(await blob.slice(0,1024*1024).text());body.appendChild(pre);}
    else body.textContent='Preview is not available for this file type. Download it to open it.';
    wrap.addEventListener('click',e=>{if(e.target===wrap)attClose();});
  }catch(err){toast('Could not open attachment: '+(err.message || 'storage unavailable'));}
}
async function attSavePm(no,button){
  const inp=document.getElementById('pmrUpd'), txt=inp?inp.value.trim():'', file=PMR_PICKED[no] || '', blob=ATT_PM_PENDING[no];
  if(!txt && !file){toast('Type an update or attach a file first');return;}
  if(file && !blob){toast('Please choose the attachment again');return;}
  button.disabled=true;let fileId='';
  try{
    if(blob){fileId=attId();await attPut(fileId,blob);}
    (PMR_UPDATES[no]=PMR_UPDATES[no]||[]).unshift({txt:txt||file,url:/^https?:\/\//i.test(txt)?txt:'',file,fileId,at:cmrStamp()+' · '+((typeof authStaff==='function' && authStaff())?authStaff().name:PM_USER)});
    delete PMR_PICKED[no];delete ATT_PM_PENDING[no];storeSoon();render();toast('Update saved');
  }catch(err){button.disabled=false;toast('Attachment could not be saved in this browser: '+(err.message||'storage unavailable'));}
}
async function attSaveCm(no,button){
  const wo=cmAll().find(x=>x.no===no), box=document.getElementById('cmrUpdate'), txt=(box?box.value:CMR.draft).trim();
  if(!wo){toast('Work order not found');return;}
  if(!txt && !CMR.pending.length){toast('Type an update or attach a file first');return;}
  const selected=CMR.pending.slice(), saved=[]; button.disabled=true;
  try{
    for(const f of selected){if(!f.blob)throw new Error('Please choose the attachment again');const id=attId();await attPut(id,f.blob);saved.push({id,name:f.name,size:f.size,type:f.type});}
    wo.updates=wo.updates||[];const who=(typeof authStaff==='function' && authStaff())?authStaff().name:PM_USER;
    wo.updates.unshift({by:who,at:cmrStamp(),text:txt||'(attachment)',files:saved});CMR.draft='';CMR.pending=[];
    storeSoon();renderKeepScroll();toast('Saved to '+wo.no);
  }catch(err){for(const f of saved)attRemove(f.id).catch(()=>{});button.disabled=false;toast('Attachment could not be saved in this browser: '+(err.message||'storage unavailable'));}
}

const CMR = {updOpen:true, draft:'', pending:[]};
const CMR_TIP='Here you can add updates, save a linked work order, website link, and attach files. '+
  'If work order number is pasted in here, it will be saved as linked work order and can be clicked to open the work order.';
/* the exact moment the button was pressed, on the real clock */
function cmrStamp(d){
  d = d || new Date();
  const p = n=>String(n).padStart(2,'0');
  let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' · '+p(h)+':'+p(d.getMinutes())+' '+ap;
}
function cmrBytes(n){
  if(!n && n !== 0) return '';
  if(n < 1024) return n + ' B';
  if(n < 1048576) return Math.round(n / 1024) + ' KB';
  return (n / 1048576).toFixed(1) + ' MB';
}
/* work-order numbers and links inside an update become clickable */
function cmrLinkify(txt){
  return esc(txt).replace(/(https?:\/\/[^\s<>]+)/g, m=>`<a href="${m}" target="_blank" rel="noopener">${m}</a>`)
    .replace(/\b((?:CM|PM)-\d{4}-\d{4})\b/g, (m)=>{
      const wo = WOS.find(x=>x.no === m);
      if(!wo) return m;
      const href = wo.type === 'PM' ? '#/preventive/report/' + encodeURIComponent(m)
                                    : '#/corrective/report/' + encodeURIComponent(m);
      return `<a href="${href}">${m}</a>`;
    });
}
function cmrFileChip(f, i){
  return `<span class="cmr-chip">${icon('file','i')}<b title="${esc(f.name)}">${esc(f.name)}</b>
    <span class="sz">${cmrBytes(f.size)}</span>
    <button class="rm" data-act="cmr-file-rm" data-k="${i}" aria-label="Remove ${esc(f.name)}">×</button></span>`;
}
function cmrUpdates(w){
  const rows = (w.updates || []).map((u, k)=>`<div class="cmr-upd-item" data-id="${k}">
      <div class="cmr-upd-meta">${icon('user','i')}<span class="who">${esc(u.by || '—')}</span>
        <span>·</span><span>${esc(u.at)}</span>
        <button class="del" data-act="cmr-upd-del" data-id="${k}" data-no="${esc(w.no)}"
          title="Delete this update" aria-label="Delete this update">×</button></div>
      <div class="cmr-upd-txt">${cmrLinkify(u.text)}</div>
      ${(u.files && u.files.length) ? `<div class="cmr-chips">${u.files.map((f,i)=>
        `<span class="cmr-chip">${icon('file','i')}${f.id?`<button type="button" class="att-link" data-act="att-preview" data-id="${esc(f.id)}" data-name="${esc(f.name)}">${esc(f.name)}</button>`:`<b>${esc(f.name)}</b><span class="att-unavailable">(re-upload to preview)</span>`}
          <span class="sz">${cmrBytes(f.size)}</span></span>`).join('')}</div>` : ''}
    </div>`).join('');
  return `<div class="card cmr-upd${CMR.updOpen?'':' closed'}" id="cmrUpd">
    <div class="card-h"><h3>${icon('chat','i')} Updates &amp; Attachments
        <i class="cmr-info" tabindex="0" data-tip="${esc(CMR_TIP)}">i</i></h3>
      <div class="right"><button class="cmr-upd-tog" data-act="cmr-upd-toggle" aria-label="Show or hide updates">
        ${icon('chev','i')}</button></div></div>
    ${CMR.updOpen ? `<div class="cmr-upd-b">
      <input id="cmrUpdate" class="cmr-upd-in" type="text" autocomplete="off"
        placeholder="Add update, link work order, or website URL..." value="${esc(CMR.draft)}">
      <div class="cmr-upd-row">
        <label class="cmr-drop" id="cmrDrop" for="cmrFiles">${icon('clip','i')}Click or drag to upload</label>
        <input type="file" id="cmrFiles" multiple hidden>
        <button class="cmr-save" data-act="cmr-send" data-no="${esc(w.no)}">${icon('check','i')}Save</button>
      </div>
      ${CMR.pending.length ? `<div class="cmr-chips">${CMR.pending.map(cmrFileChip).join('')}</div>` : ''}
      ${rows ? `<div class="cmr-upd-list">${rows}</div>`
        : `<div class="cmr-upd-note">${icon('chat','i')}No updates yet — anything you save here is kept with this work order.</div>`}
    </div>` : ''}
  </div>`;
}
/* the panel's own listeners: typing survives a re-render, files can be dropped as well as picked */
document.addEventListener('input', e=>{ if(e.target && e.target.id === 'cmrUpdate') CMR.draft = e.target.value; });
function cmrAddFiles(list){
  if(!list) return;
  [...list].forEach(f=>CMR.pending.push({name:f.name, size:f.size, type:f.type || '', blob:f}));
  if(location.hash.startsWith('#/corrective/report/')) renderKeepScroll();
}
document.addEventListener('change', e=>{
  if(e.target && e.target.id === 'cmrFiles'){
    cmrAddFiles(e.target.files);
    e.target.value = '';
  }
});
['dragenter','dragover'].forEach(t=>document.addEventListener(t, e=>{
  const z = e.target.closest && e.target.closest('.cmr-drop');
  if(!z) return;
  e.preventDefault();
  z.classList.add('over');
}));
document.addEventListener('dragleave', e=>{
  const z = e.target.closest && e.target.closest('.cmr-drop');
  if(z) z.classList.remove('over');
});
document.addEventListener('drop', e=>{
  const z = e.target.closest && e.target.closest('.cmr-drop');
  if(!z) return;
  e.preventDefault();
  z.classList.remove('over');
  cmrAddFiles(e.dataTransfer && e.dataTransfer.files);
});

/* R125: Attend stage — edits are staged until the Attend button succeeds. */
let CMA=null;
function cmaLeave(){if(!CMA)return;for(const x of Object.values(CMA.pics||{}))if(x.url)URL.revokeObjectURL(x.url);CMA=null;}
function cmaOrigin(){return location.hash.split('/')[5]==='list'?'list':'report';}
function cmaReturn(no,origin){return origin==='list'?'#/corrective/list':'#/corrective/report/'+encodeURIComponent(no);}
function cmaInit(w,origin){
 if(CMA && (CMA.no!==w.no || CMA.origin!==origin || CMA.stage!==location.hash.split('/')[4]))cmaLeave();if(CMA)return CMA;
 const e=cmeLoad(w), pics={};for(const k of ['before','reported','after'])pics[k]={file:null,url:'',src:(e.picData||{})[k]||'',name:(e.pics||{})[k]||''};
 CMA={no:w.no,origin,stage:location.hash.split('/')[4], action:e.action||'',consumable:e.consumable||'',remarks:e.remarks||'',sig:(e.sigs||{})[location.hash.split('/')[4]==='verify'?'verifier':location.hash.split('/')[4]==='confirm'?'confirmer':'worker']||'',sigOpen:false,more:true,issuesOpen:true,rejectOpen:false,rejectReason:'',cvErrors:[],wtOpen:true,wmenu:false, timer:e.actionTimer||{state:'idle',startMs:0,endMs:0,workers:[]},findings:e.findings||'',assign:e.assign||'',attendedAt:e.attendedAt||cneNow(),dateText:null,pics,menu:false,search:'',errors:[]};return CMA;
}
function cmaStaff(){const w=cmAll().find(x=>CMA && x.no===CMA.no);if(!w)return [];const e=cmeLoad(w),names=cmeStaffFor(e.site||w.site);if(CMA.assign&&!names.includes(CMA.assign))names.push(CMA.assign);return names;}
function cmaAssign(){const hits=cmaStaff().filter(n=>!CMA.search || n.toLowerCase().includes(CMA.search.toLowerCase()));
 return `<div class="cma-assign"><div class="po-workers ${CMA.menu?'on':''}">
 ${CMA.assign?`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(CMA.assign))}</span>${esc(CMA.assign)}<button type="button" class="pn-chip-x" data-act="cma-assign-clear" aria-label="Remove assignee">×</button></span>`:`<input class="cma-search" data-cma-search="1" placeholder="Nobody selected yet." value="${esc(CMA.search)}" autocomplete="off">`}
 <button type="button" class="pn-caret" data-act="cma-assign-menu" aria-label="Show assignees" style="border:0;background:transparent;cursor:pointer">${icon('down','i')}</button></div>
 ${CMA.menu?`<div class="pn-menu po-wmenu">${hits.length?hits.map(n=>cmePersonRow(n,CMA.assign===n,`data-act="cma-assign-pick" data-n="${esc(n)}"`)).join(''):'<div class="cme-opt empty">No matching staff at this site</div>'}</div>`:''}</div>
 <button type="button" class="btn btn-sm cma-suggest" data-act="cma-suggest">${icon('users','i')}Suggest</button>`;
}
function cmaShowMenu(box){if(!CMA||!box)return;CMA.menu=true;box.querySelector('.po-workers')?.classList.add('on');let menu=box.querySelector('.pn-menu');if(!menu){menu=document.createElement('div');menu.className='pn-menu po-wmenu';box.appendChild(menu);}const q=(CMA.search||'').toLowerCase();const hits=cmaStaff().filter(n=>!q||n.toLowerCase().includes(q));menu.innerHTML=hits.length?hits.map(n=>cmePersonRow(n,CMA.assign===n,`data-act="cma-assign-pick" data-n="${esc(n)}"`)).join(''):'<div class="cme-opt empty">No matching staff at this site</div>';}
function cmaPicture(slot,label){const f=CMA.pics[slot];return `<div class="cma-card cma-media ${slot}"><h3>${icon('cam','i')} ${esc(label)}</h3>
 ${f.src?`<img class="cma-pic" src="${esc(f.src)}" alt="${esc(label)} preview">`:''}
 <label class="cn-media" for="cma-file-${slot}" data-cma-drop="${slot}">${icon('cam','i')}<span>${f.src?'Reupload':'Upload'} ${esc(label)}</span></label>
 <input id="cma-file-${slot}" data-cma-file="${slot}" type="file" accept="image/*" hidden>
 ${f.name?`<div class="cn-filename"><span>${esc(f.name)}</span><button type="button" class="cn-rm" data-act="cma-pic-remove" data-slot="${slot}" aria-label="Remove ${esc(label)}">×</button></div>`:''}</div>`;}
function cvPicture(slot,label){const f=CMA.pics[slot];return `<div class="cma-card cma-media ${slot} cv-picture"><h3>${icon('cam','i')} ${esc(label)}</h3>${f.src?`<img class="cma-pic" src="${esc(f.src)}" alt="${esc(label)}">`:`<div class="pv-noimg">${icon('cam')}<span>NO IMAGE<br>AVAILABLE</span></div>`}</div>`;}
function cmaTile(label,value,ic){return `<div class="pn-tile"><div class="pn-tile-ic">${icon(ic,'i')}</div><div><span>${esc(label)}</span><b>${esc(value||'—')}</b></div></div>`;}
function cmAttendPage(no){
 const w=cmAll().find(x=>x.no===no);if(!w)return notFoundCard('Corrective work order '+no+' not found','#/corrective/list','Back to Corrective list');
 const origin=cmaOrigin(), back=cmaReturn(no,origin);
 if(w.status!=='attend')return pageHead({crumb:['Corrective','Attend'],title:'Corrective',sub:'Attend',body:`<div class="card"><div class="card-b">This work order is no longer at Attend. <a href="${back}">Go back</a></div></div>`});
 const e=cmeLoad(w), d=cmaInit(w,origin),a=assetOf(e.asset||w.asset)||{},site=e.site||w.site;
 const date=`<div class="cme-date"><input class="cme-in tint cme-date-in ${d.errors.length?'bad':''}" id="cma-date" data-cma="dateText" value="${esc(d.dateText!==null?d.dateText:cmeShow(d.attendedAt))}" placeholder="dd/mm/yyyy hh:mm AM" autocomplete="off" ${d.errors.length?'aria-invalid="true"':''}><button type="button" class="cme-date-btn" data-act="cma-date-open" aria-label="Open the date picker">${icon('cal','i')}</button><input type="datetime-local" class="cme-date-native" data-cma-native="1" value="${esc(d.attendedAt)}" tabindex="-1" aria-hidden="true"></div>`;
 return `<div class="page cma-page"><div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/overview">Corrective</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/list">List</a></span><span>${icon('chev','i')}</span><b>Attend</b></div>
 <div class="page-head"><div><h1>Corrective</h1><p>Corrective Attend</p></div></div>
 <div class="cma-actions"><a class="btn btn-sm cma-nav" href="${back}">${icon('chev','i')}${origin==='list'?'Exit':'Back'}</a><a class="btn btn-sm cma-detail" href="#/corrective/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a><button type="button" class="btn btn-sm cma-detail cma-logs">${icon('clip','i')}Logs Detail</button></div>
 <div class="cma-flow">${cmFlowBar(w.status).replace('#i-alert','#i-users')}</div>
 <div class="cma-grid"><div class="cma-col"><div class="cma-card"><h3>${esc(e.description||w.desc||w.title||'—')}</h3>
 <div class="pn-tiles">${cmaTile('Work Order',w.no,'file')}${cmaTile('Event Date',e.eventAt?cmeShow(e.eventAt):'','cal')}</div>
 <h4 class="cma-info-title">ASSET INFORMATION</h4><div class="pn-tiles">${cmaTile('System Sites',siteOf(site).name,'box')}${cmaTile('Location',e.loc||a.loc,'layers')}${cmaTile('Section',e.sec||a.sec,'layers')}${cmaTile('Asset',(e.asset||w.asset||'')+(a.name?' — '+a.name:''),'box')}</div></div></div>
 <div class="cma-col"><div class="cma-card cma-work"><div class="cn-field"><label class="cn-label" for="cma-findings">Findings</label><textarea id="cma-findings" class="cme-ta" data-cma="findings">${esc(d.findings)}</textarea></div>
 <div class="cn-field"><label class="cn-label">Assign To</label>${cmaAssign()}</div>
 <div class="cn-field"><label class="cn-label" for="cma-date">Attend Date <span class="req">*</span></label>${date}${d.errors.length?`<div class="cma-errors" role="alert">${d.errors.map(esc).join('<br>')}</div>`:''}</div></div></div>
 <div class="cma-col cma-files">${cmaPicture('before','Picture Before')}${cmaPicture('reported','Picture Reported')}${cmrUpdates(w)}</div></div>
 <button type="button" class="btn btn-primary cma-submit" data-act="cma-submit">${icon('check','i')}Attend</button></div>`;
}
/* R126: corrective Action stage. */
function caLeft(w,e,extra=''){const a=assetOf(e.asset||w.asset)||{},site=e.site||w.site;return `<div class="cma-card"><h3>${esc(e.description||w.desc||w.title||'—')}</h3><div class="pn-tiles">${cmaTile('Work Order',w.no,'file')}${cmaTile('Event Date',e.eventAt?cmeShow(e.eventAt):'','cal')}</div><h4 class="cma-info-title">ASSET INFORMATION</h4><div class="pn-tiles">${cmaTile('System Sites',siteOf(site).name,'box')}${cmaTile('Location',e.loc||a.loc,'layers')}${cmaTile('Section',e.sec||a.sec,'layers')}${cmaTile('Asset',(e.asset||w.asset||'')+(a.name?' — '+a.name:''),'box')}</div>${extra}</div>`;}
function caTimer(w){const d=CMA,t=d.timer, pool=[...new Set([cmeLoad(w).assign,pmUser()].filter(Boolean))];const chips=t.workers.map(n=>`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(n))}</span>${esc(n)}<button class="pn-chip-x" data-act="ca-wremove" data-n="${esc(n)}" aria-label="Remove">×</button></span>`).join('')||'<span class="po-wempty">No worker on this timer yet — starting it adds you automatically.</span>';const btn=t.state==='running'?'Stop Timer':t.state==='stopped'?'Reset Timer':'Start Timer';return `<div class="po-wt ${d.wtOpen?'on':''}">${!d.wtOpen?`<button class="po-wt-head" data-act="ca-wt-toggle">${icon('plus','i')}Add Working Time</button>`:`<button class="po-wt-x" data-act="ca-wt-toggle" aria-label="Close">×</button>${t.state!=='idle'?`<div class="po-clock">${icon('clock','i')}<span id="ca-clock">${poFmt((t.state==='running'?Date.now():t.endMs)-t.startMs)}</span></div>`:''}<button class="po-timerbtn ${t.state==='running'?'stop':t.state==='stopped'?'reset':'start'}" data-act="ca-timer">${esc(btn)}</button><div class="po-wt-grid"><label class="po-f"><span>Start :</span><div class="po-fbox">${t.startMs?esc(poStamp(new Date(t.startMs))):''}</div></label><label class="po-f"><span>End :</span><div class="po-fbox">${t.endMs?esc(poStamp(new Date(t.endMs))):''}</div></label></div><div class="po-wlab">Worker List :</div><div class="po-workers" data-act="ca-wmenu">${chips}<span class="pn-caret">${icon('down','i')}</span>${d.wmenu?`<div class="pn-menu po-wmenu">${pool.map(n=>cmePersonRow(n,t.workers.includes(n),`data-act="ca-wpick" data-n="${esc(n)}"`)).join('')}</div>`:''}</div><div class="pn-hint">Up to ${pool.length} workers — assigned staff and current user</div>`}</div>`;}
function caSignature(){const d=CMA;return poSignatureCard(null,{sig:{data:d.sig,open:d.sigOpen}}).replaceAll('data-act="po-','data-act="ca-').replace('data-sig="po"','data-sig="ca"');}
function cmActionPage(no){const w=cmAll().find(x=>x.no===no);if(!w)return notFoundCard('Corrective work order '+no+' not found','#/corrective/list','Back to Corrective list');const origin=cmaOrigin(),back=cmaReturn(no,origin);if(!CM_ACTION_KIDS.includes(w.status))return pageHead({crumb:['Corrective','Action'],title:'Corrective',sub:'Action',body:`<div class="card"><div class="card-b">This work order is no longer at Action. <a href="${back}">Go back</a></div></div>`});const e=cmeLoad(w),d=cmaInit(w,origin);return `<div class="page cma-page"><div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/overview">Corrective</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/list">List</a></span><span>${icon('chev','i')}</span><b>Action</b></div><div class="page-head"><div><h1>Corrective</h1><p>Corrective Action</p></div></div><div class="cma-actions"><a class="btn btn-sm cma-nav" href="${back}">${icon('chev','i')}${origin==='list'?'Exit':'Back'}</a><a class="btn btn-sm cma-detail" href="#/corrective/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a><button class="btn btn-sm" disabled>${icon('send','i')}External Action</button><button class="btn btn-sm" disabled>${icon('alert','i')}Unresolved Findings</button><button class="btn btn-sm cma-detail cma-logs" type="button">${icon('clip','i')}Logs Detail</button></div><div class="cma-flow">${cmFlowBar(w.status).replace('#i-alert','#i-users')}</div><div class="cma-grid"><div class="cma-col">${caLeft(w,e)}</div><div class="cma-col">${caTimer(w)}<div class="cma-card">${[['action','Action'],['consumable','Consumable'],['remarks','Remarks']].map(([k,v])=>`<div class="cn-field"><label class="cn-label" for="ca-${k}">${v}${k==='action'?' <span class="req">*</span>':''}</label><textarea id="ca-${k}" class="cme-ta" data-ca="${k}">${esc(d[k])}</textarea></div>`).join('')}${d.actionError?'<div class="cma-errors" role="alert">Action is required to complete this work order.</div>':''}</div>${caSignature()}</div><div class="cma-col cma-files">${cmaPicture('reported','Picture Reported')}${cmaPicture('before','Picture Before')}${cmaPicture('after','Picture After')}${cmrUpdates(w)}</div></div></div>`;}
function caLocalTime(ms){const d=new Date(ms),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes());}
async function caSave(to,el){const d=CMA,w=d&&cmAll().find(x=>x.no===d.no);if(!w||!CM_ACTION_KIDS.includes(w.status)||el.disabled)return;if(to==='verify'&&!d.action.trim()){d.actionError=true;renderKeepScroll();document.getElementById('ca-action')?.focus();return;}if(to==='verify'&&!d.sig){toast('Please add your signature before you complete the work order');return;}if(d.timer.state==='running'){toast('Stop the timer before saving');return;}el.disabled=true;try{const pics={};for(const k of ['reported','before','after']){const f=d.pics[k];pics[k]={name:f.name,data:f.file?await new Promise(resolve=>cmeReadPic(f.file,resolve)):f.src};if(f.file&&!pics[k].data)throw Error('Picture could not be read');}const e=cmeLoad(w),old=JSON.parse(JSON.stringify(e)),oldStatus=w.status;e.action=d.action;e.consumable=d.consumable;e.remarks=d.remarks;e.sigs=e.sigs||{};e.sigs.worker=d.sig;e.actionTimer=JSON.parse(JSON.stringify(d.timer));if(d.timer.state==='stopped'&&d.timer.startMs&&d.timer.endMs&&!d.timer.committed){e.wt=e.wt||[];e.wt.push({start:caLocalTime(d.timer.startMs),end:caLocalTime(d.timer.endMs),workers:d.timer.workers.slice()});e.actionTimer.committed=true;}e.picData=e.picData||{};e.pics=e.pics||{};for(const k of Object.keys(pics)){e.pics[k]=pics[k].name;e.picData[k]=pics[k].data;}if(to==='verify'){e.completedBy=(authStaff()||{}).name||PM_USER;e.completedAt=caLocalTime(Date.now());}e.cm=cmeFigures(e);w.status=to;while(storeBusy)await new Promise(r=>setTimeout(r,25));await storeSave();if(storeSaved.WOS!==JSON.stringify(storeEncode(WOS))){w.edit=old;w.status=oldStatus;throw Error('Browser storage is full or unavailable');}const dest=cmaReturn(w.no,d.origin);cmaLeave();location.hash=dest;toast('Work order '+w.no+' → '+CM_ST[to].l);}catch(err){el.disabled=false;toast('Could not save: '+err.message);}}
function handleCaAct(el){const d=CMA,w=d&&cmAll().find(x=>x.no===d.no);if(!w)return;const t=d.timer;switch(el.dataset.act){case 'ca-wt-toggle':d.wtOpen=!d.wtOpen;d.wmenu=false;renderKeepScroll();break;case 'ca-wmenu':d.wmenu=!d.wmenu;renderKeepScroll();break;case 'ca-wpick':{let n=el.dataset.n;t.workers=t.workers.includes(n)?t.workers.filter(x=>x!==n):t.workers.concat(n);d.wmenu=false;cmeLoad(w).actionTimer=t;storeSoon();renderKeepScroll();break;}case 'ca-wremove':t.workers=t.workers.filter(x=>x!==el.dataset.n);cmeLoad(w).actionTimer=t;storeSoon();renderKeepScroll();break;case 'ca-timer':if(t.state==='idle'){const e=cmeLoad(w);const earliest=e.attendedAt||e.reportedAt||e.eventAt;if(earliest&&Date.now()<new Date(earliest).getTime()){toast('Working time must start after the Attend Date');break;}t.state='running';t.startMs=Date.now();t.endMs=0;t.committed=false;if(!t.workers.includes(pmUser()))t.workers.push(pmUser());w.status='progress';storeSoon();}else if(t.state==='running'){t.state='stopped';t.endMs=Date.now();}else{d.timer={state:'idle',startMs:0,endMs:0,workers:[]};}cmeLoad(w).actionTimer=d.timer;storeSoon();renderKeepScroll();break;case 'ca-sig-toggle':d.sigOpen=!d.sigOpen;sigPadReset('ca');renderKeepScroll();break;case 'ca-sig-reset':sigPadClear('ca');break;case 'ca-usesig':if(profSig()){d.sig=profSig();d.sigOpen=false;renderKeepScroll();}break;case 'ca-sig-save':{const sig=sigPadTake('ca');if(!sig){toast('Sign in the pad first');break;}d.sig=sig;d.sigOpen=false;renderKeepScroll();break;}case 'ca-action':caSave(el.dataset.s,el);break;case 'ca-done':caSave('verify',el);break;}}
setInterval(()=>{const el=document.getElementById('ca-clock');if(el&&CMA&&CMA.timer&&CMA.timer.state==='running')el.textContent=poFmt(Date.now()-CMA.timer.startMs);},1000);

/* R130: Corrective Verify status action */
function cvLeft(w,e){const field=(label,value)=>`<div class="cv-kv"><span>${esc(label)}</span><b>${esc(value||'—')}</b></div>`;const name=(e.reportedBy?cmrReporterName(e.reportedBy):(w.reportedByName||cmrReporterName(w.reportedBy||'')));return caLeft(w,e,`<div class="cv-more-wrap"><button type="button" class="cv-more-toggle" data-act="cv-more" aria-expanded="${CMA.more}" aria-controls="cv-more-details">${icon('down','i')}<span>${CMA.more?'Hide':'Show'} More Details</span></button>${CMA.more?`<div class="cv-details" id="cv-more-details"><div class="cn-field"><label class="cn-label" for="cv-description">Description</label><textarea id="cv-description" class="cme-ta" readonly>${esc(e.description||w.desc||'')}</textarea></div><div class="cn-field"><label class="cn-label" for="cv-findings">Findings</label><textarea id="cv-findings" class="cme-ta" readonly>${esc(e.findings||w.findings||'')}</textarea></div><div class="cv-details-grid">${field('Reported By',[name,e.reportedAt?cmeShow(e.reportedAt):''].filter(Boolean).join(' | '))}${field('Attended By',[e.attendedBy,e.attendedAt?cmeShow(e.attendedAt):''].filter(Boolean).join(' | '))}${field('Completed By',[e.completedBy,e.completedAt?cmeShow(e.completedAt):''].filter(Boolean).join(' | '))}${field('Assign To',e.assign||w.assign)}</div></div>`:''}</div>`);}
function cvWarnings(w,e){const asset=e.asset||w.asset,site=e.site||w.site;const dup=cmAll().filter(x=>x.no!==w.no && (x.edit&&x.edit.asset||x.asset)===asset && (x.edit&&x.edit.site||x.site)===site && asset);const after=CMA.pics.after.src;return `<div class="cma-card cv-warning"><h3>${icon('clock','i')} Worth a second look <button class="cv-toggle" style="margin:0 0 0 auto" data-act="cv-issues">${CMA.issuesOpen?'Hide':'Show'}</button></h3>${CMA.issuesOpen?`<div style="font-size:10px;color:#64748b">Automatic checks before you ${CMA.stage==='confirm'?'confirm':'verify'} — nothing is blocked</div>${dup.map(x=>`<div class="cv-warn-row">Possible duplicate: same asset is also on ${esc(x.no)}.</div>`).join('')}${!after?'<div class="cv-warn-row info">No after-photo attached.</div>':''}${after&&!dup.length?'<div class="cv-warn-row info">No issues detected by these checks.</div>':''}`:''}</div>`;}
function cvCounter(e){const wt=e.wt||[],starts=wt.map(x=>x.start).filter(Boolean).sort(),ends=wt.map(x=>x.end).filter(Boolean).sort(),workers=[...new Set(wt.flatMap(x=>x.workers||[]))],fig=cmeFigures(e);const tile=(k,v,wide)=>`<div class="cv-kv ${wide?'wide':''}"><span>${esc(k)}</span><b>${esc(v||'No Record')}</b></div>`;return `<div class="cma-card"><h3>${icon('wrench','i')} Countermeasure</h3><div class="cv-metrics">${tile('Start',starts[0]?cmeShow(starts[0]):'')}${tile('Complete',ends.length?cmeShow(ends[ends.length-1]):'')}${tile('Time Consumed',fig.consumed)}${tile('Turnaround Time',fig.turnaround)}${tile('Response Time',fig.response)}${tile('Cycle Duration',fig.cycle)}${tile('Worker List',workers.join(', '),true)}</div><div style="height:14px"></div>${[['action','Action'],['consumable','Consumable'],['remarks','Remarks']].map(([k,v])=>`<div class="cn-field"><label class="cn-label" for="cv-${k}">${v}${k==='action'||k==='remarks'?' <span class="req">*</span>':''}</label><textarea id="cv-${k}" class="cme-ta" data-ca="${k}">${esc(CMA[k])}</textarea></div>`).join('')}</div>`;}
function cvSignature(){const d=CMA,isConfirm=d.stage==='confirm';return `<div class="card po-card po-sig"><div class="card-h"><h3>${icon('pen','i')} Work Order Signature <span class="req">*</span></h3><div class="right"><button class="po-sigadd" data-act="cv-sig-toggle">${icon(d.sig?'edit':'plus','i')}${d.sig?'Edit Signature':'Add Signature'}</button></div></div><div class="card-b">${d.sig?`<img class="po-sigimg" src="${esc(d.sig)}" alt="${isConfirm?'Confirmer':'Verifier'} signature">`:''}${d.sigOpen?`<div class="po-sighead"><b>${d.sig?'Replace the existing signature':'Sign Here'}</b><button class="po-usesig" data-act="cv-usesig" ${profSig()?'':'disabled aria-disabled="true"'}>${icon('pen','i')}Use my signature</button></div><div class="sigpad"><canvas data-sig="cv"></canvas><div class="ph">Sign here</div></div><div class="po-sigfoot"><button class="po-sigreset" data-act="cv-sig-reset">${icon('clock','i')}Reset</button><button class="po-sigsave" data-act="cv-sig-save">${icon('check','i')}Save Signature</button></div>`:''}<div class="cv-sign-actions"><button class="btn reject" data-act="cv-reject-open">Reject</button><button class="btn verify" data-act="cv-verify">${isConfirm?'Confirm':'Verify'}</button></div>${d.cvErrors.length?`<div class="cma-errors cv-validation" role="alert">${d.cvErrors.map(esc).join('<br>')}</div>`:''}</div></div>`;}
function cvModal(no){return CMA.rejectOpen?`<div class="pmr-modal-wrap pv-modal-wrap show" id="cvModal"><div class="pmr-modal-back" data-act="cv-reject-close"></div><div class="pmr-modal pv-modal" role="dialog" aria-modal="true" aria-labelledby="cv-reject-title"><button class="pmr-modal-x" data-act="cv-reject-close" aria-label="Close">×</button><div class="pmr-modal-ic">!</div><h3 id="cv-reject-title">Are you sure to reject Work Order ${esc(no)}?</h3><textarea id="cv-reason" class="inp po-ta pv-reason" data-cv="rejectReason" placeholder="Give your reason to reject">${esc(CMA.rejectReason)}</textarea><div class="pmr-modal-btns"><button class="btn pv-reject-yes" id="cv-reject-yes" data-act="cv-reject-yes" ${CMA.rejectReason.trim()?'':'disabled'}>Yes, reject it!</button><button class="btn pv-cancel" data-act="cv-reject-close">Cancel</button></div></div></div>`:'';}
function cmVerifyPage(no,stage='verify'){const w=cmAll().find(x=>x.no===no);if(!w)return notFoundCard('Corrective work order '+no+' not found','#/corrective/list','Back to Corrective list');const origin=cmaOrigin(),back=cmaReturn(no,origin),confirm=stage==='confirm',label=confirm?'Confirm':'Verify';if(w.status!==stage)return pageHead({crumb:['Corrective',label],title:'Corrective',sub:label,body:`<div class="card"><div class="card-b">This work order is no longer at ${label}. <a href="${back}">Go back</a></div></div>`});const e=cmeLoad(w);cmaInit(w,origin);const sigs=e.sigs||{},history=confirm?pcSigCard('Worker Signature',e.completedBy||'—',sigs.worker||'','Worker signature')+pcSigCard('Verifier Signature',e.verifiedBy||'—',sigs.verifier||'','Verifier signature'):'';return `<div class="page cma-page cv-page"><div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/overview">Corrective</a></span><span>${icon('chev','i')}</span><span><a href="#/corrective/list">List</a></span><span>${icon('chev','i')}</span><b>${label}</b></div><div class="page-head"><div><h1>Corrective</h1><p>Corrective ${confirm?'Confirmation':'Verification'}</p></div></div><div class="cma-actions"><a class="btn btn-sm cma-nav" href="${back}">${icon('chev','i')}${origin==='list'?'Exit':'Back'}</a><a class="btn btn-sm cma-detail" href="#/corrective/report/${encodeURIComponent(no)}">${icon('file','i')}Detail</a><button type="button" class="btn btn-sm cma-detail cma-logs">${icon('clip','i')}Logs Detail</button></div><div class="cma-flow">${cmFlowBar(w.status).replace('#i-alert','#i-users')}</div><div class="cma-grid"><div class="cma-col">${history}${cvLeft(w,e)}</div><div class="cma-col">${cvWarnings(w,e)}${cvCounter(e)}${cvSignature()}</div><div class="cma-col cma-files">${cvPicture('reported','Picture Reported')}${cvPicture('before','Picture Before')}${cvPicture('after','Picture After')}${cmrUpdates(w)}</div></div>${cvModal(no)}</div>`;}
async function cvSave(to,el){const d=CMA,w=d&&cmAll().find(x=>x.no===d.no);if(!w||!['verify','confirm'].includes(d.stage)||w.status!==d.stage||el.disabled)return;const isConfirm=d.stage==='confirm',advance=to!=='rejected',now=caLocalTime(Date.now());if(advance){d.cvErrors=[];if(!d.action.trim())d.cvErrors.push('Action is required.');if(!d.remarks.trim())d.cvErrors.push('Remarks are required.');if(!d.sig)d.cvErrors.push((isConfirm?'Confirmer':'Verifier')+' signature is required.');const e=cmeLoad(w);if(isConfirm){if(e.verifiedAt&&now<e.verifiedAt)d.cvErrors.push('Confirmation cannot precede verification.');if(e.completedAt&&now<e.completedAt)d.cvErrors.push('Confirmation cannot precede completion.');}else{if(e.completedAt&&now<e.completedAt)d.cvErrors.push('Verification cannot precede completion.');if(e.confirmedAt&&now>e.confirmedAt)d.cvErrors.push('Verification cannot be after the existing confirmed date.');}if(d.cvErrors.length){renderKeepScroll();return;}}else if(!d.rejectReason.trim()){toast('Give a reason before rejecting');return;}el.disabled=true;try{if(w.status!==d.stage)throw Error('This work order is no longer at '+(isConfirm?'Confirm':'Verify'));const e=cmeLoad(w),old=JSON.parse(JSON.stringify(e)),oldStatus=w.status,oldReason=w.reason;e.action=d.action;e.consumable=d.consumable;e.remarks=d.remarks;if(advance){e.sigs=e.sigs||{};if(isConfirm){e.sigs.confirmer=d.sig;e.confirmedBy=(authStaff()||{}).name||PM_USER;e.confirmedAt=now;}else{e.sigs.verifier=d.sig;e.verifiedBy=(authStaff()||{}).name||PM_USER;e.verifiedAt=now;}}else{w.reason=d.rejectReason.trim();}e.cm=cmeFigures(e);w.status=to;while(storeBusy)await new Promise(r=>setTimeout(r,25));await storeSave();if(storeSaved.WOS!==JSON.stringify(storeEncode(WOS))){w.edit=old;w.status=oldStatus;if(oldReason===undefined)delete w.reason;else w.reason=oldReason;throw Error('Browser storage is full or unavailable');}cmaLeave();location.hash='#/corrective/list';toast(to==='rejected'?'Work order rejected':isConfirm?'Work order acknowledged':'Work order verified');}catch(err){el.disabled=false;toast('Could not save: '+err.message);}}
function handleCvAct(el){const d=CMA,w=d&&cmAll().find(x=>x.no===d.no);if(!w||!['verify','confirm'].includes(d.stage))return;switch(el.dataset.act){case 'cv-more':d.more=!d.more;renderKeepScroll();break;case 'cv-issues':d.issuesOpen=!d.issuesOpen;renderKeepScroll();break;case 'cv-sig-toggle':d.sigOpen=!d.sigOpen;sigPadReset('cv');renderKeepScroll();break;case 'cv-sig-reset':sigPadClear('cv');break;case 'cv-usesig':if(profSig()){d.sig=profSig();d.sigOpen=false;renderKeepScroll();}break;case 'cv-sig-save':{const sig=sigPadTake('cv');if(!sig){toast('Sign in the pad first');break;}d.sig=sig;d.sigOpen=false;renderKeepScroll();break;}case 'cv-reject-open':d.rejectReason='';d.rejectOpen=true;renderKeepScroll();document.getElementById('cv-reason')?.focus();break;case 'cv-reject-close':d.rejectOpen=false;renderKeepScroll();break;case 'cv-reject-yes':cvSave('rejected',el);break;case 'cv-verify':cvSave(d.stage==='confirm'?'ack':'confirm',el);break;}}

function cmaFile(slot,file){if(!CMA||!file)return;if(!file.type.startsWith('image/')){toast('Choose a valid image file');return;}const f=CMA.pics[slot];if(!f)return;const url=URL.createObjectURL(file);if(f.url)URL.revokeObjectURL(f.url);CMA.pics[slot]={file,url,src:url,name:file.name};renderKeepScroll();}
function cmaCheckDate(e,raw){
 const iso=cneValidDate(raw),errors=[];if(!iso){errors.push('Enter a valid Attend Date in Day/Month/Year format.');return {iso:'',errors};}
 const test=Object.assign({},e,{attendedAt:iso});const bad=cmeDateErrors(test);
 if(bad.reportedAt)errors.push('Reported Date '+bad.reportedAt.toLowerCase());
 if(bad.attendedAt)errors.push(bad.attendedAt);
 for(const key of Object.keys(bad))if(key.startsWith('wtStart'))errors.push('Attend Date must be on or before each Working Time start.');
 for(const key of ['wtEnd','completedAt','verifiedAt','confirmedAt']){const match=Object.keys(bad).find(k=>k===key||k.startsWith(key));if(match)errors.push('Existing dates must follow the established hierarchy.');}
 return {iso,errors:[...new Set(errors)]};
}
async function cmaSubmit(button){const d=CMA,w=d&&cmAll().find(x=>x.no===d.no);if(!d||!w||button.disabled)return;
 if(w.status!=='attend'){toast('This work order is no longer at Attend');return;}
 const e=cmeLoad(w),inp=document.getElementById('cma-date'),raw=inp?inp.value:(d.dateText!==null?d.dateText:cmeShow(d.attendedAt)),check=cmaCheckDate(e,raw);
 if(check.errors.length){d.errors=check.errors;renderKeepScroll();return;}
 button.disabled=true;
 try{
  const newPics={};for(const slot of ['before','reported']){const f=d.pics[slot];if(f.file){const value=await new Promise(resolve=>cmeReadPic(f.file,resolve));if(!value)throw new Error('Picture could not be read');newPics[slot]={name:f.name,data:value};}else newPics[slot]={name:f.name,data:f.src};}
  if(w.status!=='attend')throw new Error('This work order is no longer at Attend');
  const oldEdit=JSON.parse(JSON.stringify(e)),oldStatus=w.status,oldAssign=w.assign,oldFindings=w.findings,oldFlag=w.attendAction;
  e.findings=d.findings;e.assign=d.assign;e.attendedAt=check.iso;e.attendedBy=(authStaff()||{}).name||PM_USER;
  e.pics=e.pics||{};e.picData=e.picData||{};for(const slot of ['before','reported']){e.pics[slot]=newPics[slot].name;e.picData[slot]=newPics[slot].data;}
  e.cm=cmeFigures(e);w.findings=e.findings;w.assign=e.assign;w.attendAction=true;w.status='open';
  while(storeBusy)await new Promise(resolve=>setTimeout(resolve,25));await storeSave();
  if(storeSaved.WOS!==JSON.stringify(storeEncode(WOS))){w.edit=oldEdit;w.status=oldStatus;w.assign=oldAssign;w.findings=oldFindings;if(oldFlag===undefined)delete w.attendAction;else w.attendAction=oldFlag;throw new Error('Browser storage is full or unavailable');}
  const dest=cmaReturn(w.no,d.origin);cmaLeave();location.hash=dest;toast('Work order '+w.no+' moved to Open');
 }catch(err){button.disabled=false;toast('Could not attend work order: '+(err.message||'storage unavailable'));}
}
document.addEventListener('input',ev=>{const t=ev.target;if(!CMA||!t||!t.dataset)return;
 if(t.dataset.ca){CMA[t.dataset.ca]=t.value;}
 if(t.dataset.cv){CMA[t.dataset.cv]=t.value;if(t.dataset.cv==='rejectReason'){const b=document.getElementById('cv-reject-yes');if(b)b.disabled=!t.value.trim();}}
 if(t.dataset.cma){CMA[t.dataset.cma]=t.value;if(t.dataset.cma==='dateText' && CMA.errors.length){CMA.errors=[];document.querySelector('.cma-errors')?.remove();const inp=document.getElementById('cma-date');if(inp){inp.classList.remove('bad');inp.removeAttribute('aria-invalid');}}}
 if(t.dataset.cmaSearch!==undefined){CMA.search=t.value;cmaShowMenu(t.closest('.cma-assign'));}
});
document.addEventListener('change',ev=>{const t=ev.target;if(!CMA||!t||!t.dataset)return;
 if(t.dataset.cmaFile){cmaFile(t.dataset.cmaFile,t.files&&t.files[0]);t.value='';return;}
 if(t.dataset.cmaNative!==undefined){CMA.attendedAt=t.value;CMA.dateText=null;CMA.errors=[];document.querySelector('.cma-errors')?.remove();const inp=document.getElementById('cma-date');if(inp){inp.value=cmeShow(t.value);inp.classList.remove('bad');inp.removeAttribute('aria-invalid');}return;}
 if(t.dataset.cma==='dateText'){const iso=cneValidDate(t.value);if(iso){CMA.attendedAt=iso;CMA.dateText=null;t.value=cmeShow(iso);const nat=document.querySelector('[data-cma-native]');if(nat)nat.value=iso;}}
});
document.addEventListener('pointerdown',ev=>{if(!CMA||CMA.stage!=='action'||!CMA.wmenu||!ev.target.closest||ev.target.closest('[data-act="ca-wmenu"]'))return;CMA.wmenu=false;document.querySelector('[data-act="ca-wmenu"] .po-wmenu')?.remove();},true);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&CMA&&CMA.stage==='action'&&CMA.wmenu){CMA.wmenu=false;document.querySelector('[data-act="ca-wmenu"] .po-wmenu')?.remove();}});
document.addEventListener('click',ev=>{if(!CMA||!ev.target.closest)return;const box=ev.target.closest('.cma-assign');if(!box){if(CMA.menu){CMA.menu=false;document.querySelector('.cma-assign .pn-menu')?.remove();document.querySelector('.cma-assign .po-workers')?.classList.remove('on');}return;}if(ev.target.closest('.po-workers')&&!ev.target.closest('button'))cmaShowMenu(box);});
['dragenter','dragover'].forEach(type=>document.addEventListener(type,ev=>{const z=ev.target.closest&&ev.target.closest('[data-cma-drop]');if(z){ev.preventDefault();z.classList.add('over');}}));
document.addEventListener('dragleave',ev=>{const z=ev.target.closest&&ev.target.closest('[data-cma-drop]');if(z)z.classList.remove('over');});
document.addEventListener('drop',ev=>{const z=ev.target.closest&&ev.target.closest('[data-cma-drop]');if(z){ev.preventDefault();z.classList.remove('over');cmaFile(z.dataset.cmaDrop,ev.dataTransfer&&ev.dataTransfer.files&&ev.dataTransfer.files[0]);}});

function cmReportPage(no){
  const w = cmAll().find(x=>x.no === no);
  if(!w) return notFoundCard('Corrective work order '+no+' not found','#/corrective/list','Back to Corrective list');
  const dis = 'disabled aria-disabled="true"';
  const sib = cmSiblings(no);
  const st = CM_ST[w.status] || {l:w.status, c:'#7b8aa0'};
  return `<div class="page pmr-page">
    <div class="crumb"><span><a href="#/dashboard/overview">Home</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/corrective/overview">Corrective</a></span><span>${icon('chev','i')}</span>
      <span><a href="#/corrective/list">List</a></span><span>${icon('chev','i')}</span><b>Report</b></div>
    <div class="page-head"><div><h1>Corrective</h1><p>Corrective Report</p></div></div>
    <div class="pmr-actions">
      <a class="btn btn-sm pmr-exit" href="#/corrective/list">${icon('chev','i')}Exit</a>
      ${w.status==='ack' ? '' : `<button class="btn btn-sm cmr-attend cmr-statusbtn" ${w.status==='attend'||w.status==='verify'||w.status==='confirm'||CM_ACTION_KIDS.includes(w.status)?`data-act="cmr-attend" data-no="${esc(w.no)}"`:''} style="background:${st.c};border-color:${st.c};color:#fff"
        title="Status action — ${esc(st.l)}">${icon('alert','i')}${esc(st.l)}</button>`}
      ${['rejected','cancelled','ack'].includes(w.status) ? ''
        : `<button class="btn btn-sm pmr-cancelbtn" data-act="cmr-cancel" data-no="${esc(w.no)}">${icon('x','i')}Cancel</button>`}
      <a class="btn btn-sm cmr-editbtn" href="#/corrective/report/${encodeURIComponent(w.no)}/edit">${icon('pen','i')}Edit</a>
      <button class="btn btn-sm cmr-logs" type="button">${icon('clip','i')}Logs</button>
      ${['verify','confirm','ack'].includes(w.status) ? `<button class="btn btn-sm cmr-external" type="button" data-act="cmr-external">${icon('pen','i')}External Signature</button>` : ''}
      <button class="btn btn-sm" ${dis}>${icon('file','i')}Print</button>
      <button class="btn btn-sm" ${dis}>${icon('send','i')}Resend Notification</button>
      <button class="btn btn-sm" ${dis}>${icon('alert','i')}Unresolved Findings</button>
      <button class="btn btn-sm" ${dis}>${icon('link','i')}Share</button>
    </div>
    <div class="pmr-nav">
      ${sib.prev ? `<a class="btn btn-sm pmr-prev" href="#/corrective/report/${encodeURIComponent(sib.prev)}">${icon('chev','i')}Previous</a>`
                 : `<button class="btn btn-sm pmr-prev" ${dis}>${icon('chev','i')}Previous</button>`}
      ${sib.next ? `<a class="btn btn-sm" href="#/corrective/report/${encodeURIComponent(sib.next)}">Next${icon('chev','i')}</a>`
                 : `<button class="btn btn-sm" ${dis}>Next${icon('chev','i')}</button>`}
    </div>
    ${cmrDoc(w)}
    ${cmrUpdates(w)}
  </div>`;
}
/* delete confirmation — the same shell as the cancel dialog */
function openCmeDelete(no){
  closeCmeDelete();
  const w = cmAll().find(x=>x.no === no);
  if(!w){ toast('Work order not found'); return; }
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap'; el.id = 'cmeDeleteModal';
  el.setAttribute('data-no', no);
  el.innerHTML = `<div class="pmr-modal-back" data-act="cme-delete-back"></div>
    <div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Delete work order">
      <div class="pmr-modal-h"><span class="pmr-modal-ic bad">${icon('x','i')}</span>
        <h3>Are you sure you want to delete Work Order ${esc(no)}?</h3>
        <button class="pmr-x" data-act="cme-delete-no" aria-label="Close">×</button></div>
      <div class="pmr-modal-b">
        <p>This work order and the work recorded against it will be removed from the corrective register.</p>
      </div>
      <div class="pmr-modal-btns">
        <button class="btn btn-primary pmr-yes" data-act="cme-delete-yes" data-no="${esc(no)}">${icon('x','i')}Yes, delete it!</button>
        <button class="btn" data-act="cme-delete-no">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
}
function closeCmeDelete(){
  const el = document.getElementById('cmeDeleteModal');
  if(!el) return;
  el.classList.remove('show');
  setTimeout(()=>el.remove(), 160);
}
/* cancel confirmation (image-149) */
function openCmCancel(no){
  closeCmCancel();
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap';
  el.id = 'cmCancelModal';
  el.innerHTML = `<div class="pmr-modal-back" data-act="cmr-cancel-back"></div>
    <div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Cancel work order">
      <button class="pmr-modal-x" data-act="cmr-cancel-no" aria-label="Close">×</button>
      <div class="pmr-modal-ic">!</div>
      <h3>Are you sure you want to cancel Work Order ${esc(no)}?</h3>
      <p>This Work Order status will be 'Cancelled'. All selected spare part for this work order will be removed and onhand quantity will be restock.</p>
      <textarea class="inp pmr-reason" id="cmCancelReason" placeholder="Please provide a reason for cancellation"></textarea>
      <div class="pmr-modal-btns">
        <button class="btn pmr-yes" data-act="cmr-cancel-yes" data-no="${esc(no)}">Yes, Cancelled it!</button>
        <button class="btn" data-act="cmr-cancel-no">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>{ const m = document.getElementById('cmCancelModal'); if(m) m.classList.add('show'); });
}
function closeCmCancel(){
  const m = document.getElementById('cmCancelModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function correctiveList(){
  CMV.menu = false;
  return pageHead({crumb:['Corrective','List'], title:'Corrective',
    sub:'List of Corrective Work',
    body:`<div id="cmPage">${cmPageHtml()}</div>`});
}
/* R123: new corrective work order draft — binary files remain in memory until Submit. */
let CNE = null;
function cneNow(){const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes());}
function cneFresh(){return {site:'',loc:'',sec:'',asset:'',eventAt:cneNow(), eventText:null, tpl:'',description:'',assign:'',requestedBy:'',contact:'',email:'',remarks:'',pic:null,picUrl:'',video:null,attachments:[],menu:false,search:'',errors:[]};}
function cneField(label,field,control,required){return `<div class="cn-field"><label class="cn-label" for="cn-${field}">${esc(label)}${required?' <span class="req">*</span>':''}</label>${control}</div>`;}
function cneSelect(field,items,required){return `<select id="cn-${field}" class="cme-in" data-cn="${field}" ${required?'required':''}>${cmeOpts(items,CNE[field],'Select '+({site:'System Site',loc:'Asset Location',sec:'Asset Section',asset:'Asset',tpl:'Checklist Template'}[field]||''))}</select>`;}
function cneAssignee(){
  const names=cneStaffForNew(), q=(CNE.search||'').trim().toLowerCase(), hits=names.filter(n=>!q||n.toLowerCase().includes(q));
  return `<div class="cn-assign"><div class="po-workers ${CNE.menu?'on':''}">
    ${CNE.assign?`<span class="pn-chip po-wchip"><span class="po-wav">${esc(initials(CNE.assign))}</span>${esc(CNE.assign)}<button type="button" class="pn-chip-x" data-act="cn-assign-clear" aria-label="Remove assignee">×</button></span>`:`<input class="cn-search" data-cn-search="1" placeholder="Nobody selected yet." value="${esc(CNE.search)}" autocomplete="off">`}
    <button type="button" class="cn-arrow pn-caret" data-act="cn-assign-menu" aria-label="Show assignees" style="border:0;background:transparent;cursor:pointer">${icon('down','i')}</button>
  </div>${CNE.menu?`<div class="pn-menu po-wmenu">${hits.length?hits.map(n=>cmePersonRow(n,CNE.assign===n,`data-act="cn-assign-pick" data-n="${esc(n)}"`)).join(''):'<div class="cme-opt empty">No matching staff at this site</div>'}</div>`:''}</div>
  <button type="button" class="btn btn-sm cn-suggest" data-act="cn-suggest">${icon('users','i')}Suggest</button>`;
}
function cneStaffForNew(){return CNE.site ? cmeStaffFor(CNE.site) : [];}
function cneOpenAssign(box){
 if(!CNE || !box)return; CNE.menu=true;box.querySelector('.po-workers')?.classList.add('on');
 let menu=box.querySelector('.pn-menu');if(!menu){menu=document.createElement('div');menu.className='pn-menu po-wmenu';box.appendChild(menu);}
 const q=(CNE.search||'').trim().toLowerCase(),hits=cneStaffForNew().filter(n=>!q||n.toLowerCase().includes(q));
 menu.innerHTML=hits.length?hits.map(n=>cmePersonRow(n,CNE.assign===n,`data-act="cn-assign-pick" data-n="${esc(n)}"`)).join(''):'<div class="cme-opt empty">No matching staff at this site</div>';
}

function cneMedia(slot,title,iconName,accept,multiple){
  const files=multiple?CNE.attachments:(CNE[slot]?[CNE[slot]]:[]);
  return `<div class="cn-card"><h3>${icon(iconName,'i')} ${esc(title)}</h3>${slot==='pic' && CNE.picUrl?`<img class="cn-pic-preview" src="${esc(CNE.picUrl)}" alt="Preview of ${esc(CNE.pic.name)}">`:''}<label class="cn-media" for="cn-file-${slot}" data-cn-drop="${slot}">${icon(iconName,'i')}<span>${files.length && !multiple?'Reupload '+esc(title):'Click or drag to upload'}</span></label>
    <input id="cn-file-${slot}" data-cn-file="${slot}" type="file" ${accept?`accept="${accept}"`:''} ${multiple?'multiple':''} hidden>
    ${files.map((f,i)=>`<div class="cn-filename"><span>${esc(f.name)}</span><button type="button" class="cn-rm" data-act="cn-file-remove" data-slot="${slot}" data-i="${i}" aria-label="Remove ${esc(f.name)}">×</button></div>`).join('')}
  </div>`;
}
function newCmForm(){
  if(!CNE) CNE=cneFresh(); const d=CNE;
  const date=`<div class="cme-date"><input id="cn-eventAt" class="cme-in tint cme-date-in" data-cn="eventText" autocomplete="off" placeholder="dd/mm/yyyy hh:mm AM" value="${esc(d.eventText !== null ? d.eventText : cmeShow(d.eventAt))}"><button type="button" class="cme-date-btn" data-act="cn-date-open" aria-label="Open the date picker">${icon('cal','i')}</button><input class="cme-date-native" type="datetime-local" data-cn-native="1" value="${esc(d.eventAt)}" tabindex="-1" aria-hidden="true"></div>`;
  const assetFields=cneField('System Site','site',cneSelect('site',SITES.map(x=>x.code),true),true)+cneField('Asset Location','loc',cneSelect('loc',LOCATIONS[d.site]||[],true),true)+cneField('Asset Section','sec',cneSelect('sec',cmeSections(d.site,d.loc),true),true)+cneField('Asset','asset',cneSelect('asset',cmeAssets(d.site,d.loc,d.sec).map(a=>({v:a.no,l:a.no+' — '+a.name})),true),true);
  const txt=(f,type='text',placeholder='')=>`<input id="cn-${f}" class="cme-in" type="${type}" data-cn="${f}" value="${esc(d[f])}" placeholder="${esc(placeholder)}" ${f==='contact'?'inputmode="tel" pattern="[0-9-]*"':''}>`;
  const area=f=>`<textarea id="cn-${f}" class="cme-ta" data-cn="${f}">${esc(d[f])}</textarea>`;
  return pageHead({crumb:['Corrective','New CM'],title:'New CM',sub:'Corrective',body:`
    ${d.errors.length?`<div class="cn-errors" role="alert">${d.errors.map(esc).join('<br>')}</div>`:''}
    <div class="cn-grid"><div class="cn-col"><div class="cn-card"><h3>Asset Information</h3>${assetFields}</div>
      <div class="cn-card"><h3>Requested Information</h3>
        ${cneField('Requested By','requestedBy',txt('requestedBy','text','Requested By'))}
        ${cneField('Requested Contact','contact',txt('contact','tel','Numbers and dashes only'))}
        ${cneField('Requested Email','email',txt('email','email','name@example.com'))}
        ${cneField('Requested Remarks','remarks',area('remarks'))}</div></div>
    <div class="cn-col"><div class="cn-card"><h3>Work Order Information</h3>
      ${cneField('Event Date','eventAt',date,true)}
      <label class="cn-shutdown"><input type="checkbox" disabled> Mark as Shutdown</label>
      ${cneField('Reported By','reportedBy',`<input id="cn-reportedBy" class="cme-in ro" readonly aria-readonly="true" value="${esc(AUTH.user || (authStaff()||{}).name || PM_USER)}">`)}
      ${cneField('Checklist From Template','tpl',cneSelect('tpl',TEMPLATES.map(t=>({v:t.code,l:t.name})),false))}
      ${cneField('Description','description',area('description'),true)}
      ${cneField('Assign To','assign',cneAssignee())}
    </div></div>
    <div class="cn-col">${cneMedia('pic','Picture Reported','cam','image/*',false)}${cneMedia('video','Video Reported','cam','video/*',false)}${cneMedia('attachments','Attachment Reported','file','',true)}</div></div>
    <button type="button" class="btn btn-primary cn-submit" data-act="create-cm">${icon('check','i')}Submit</button>`});
}
function cneValidDate(v){const iso=cmeParse(v);if(!iso)return '';const d=new Date(iso);return !isNaN(d) && cmeShow(iso)===cmeShow(cneNowLike(d))?iso:'';}
function cneNowLike(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes());}
function cneFiles(slot,files){if(!CNE || !files || !files.length)return;const list=[...files];
 if(slot==='pic'||slot==='video'){const f=list[0],want=slot==='pic'?'image/':'video/';if(!f.type.startsWith(want)){toast('Choose a valid '+(slot==='pic'?'image':'video')+' file');return;}if(slot==='pic'){const next=URL.createObjectURL(f);if(CNE.picUrl)URL.revokeObjectURL(CNE.picUrl);CNE.picUrl=next;}CNE[slot]=f;}
 else if(slot==='attachments')CNE.attachments.push(...list);renderKeepScroll();}
function cneNextNo(){const yr=new Date().getFullYear(), prefix='CM-'+yr+'-';let max=0;WOS.forEach(w=>{if(w.no && w.no.startsWith(prefix)){const v=w.no.slice(prefix.length);if(/^\d+$/.test(v))max=Math.max(max,+v);}});return prefix+String(max+1).padStart(4,'0');}
async function cneReplaceVideo(w,file){
 if(!file.type.startsWith('video/')){toast('Choose a valid video file');return;}
 try{const id=attId();await attPut(id,file);const old=(w.reportedMedia||{}).video;w.reportedMedia=w.reportedMedia||{attachments:[]};w.reportedMedia.video={id,name:file.name,size:file.size,type:file.type};w.edit.video=file.name;if(old&&old.id)attRemove(old.id).catch(()=>{});storeSoon();renderKeepScroll();toast('Video saved');}
 catch(err){toast('Video could not be saved in this browser: '+(err.message||'storage unavailable'));}
}
async function cneSubmit(button){
 const d=CNE;if(!d||button.disabled)return;const errors=[];
 if(!d.site)errors.push('Select a system site.');if(!d.loc)errors.push('Select an asset location.');if(!d.sec)errors.push('Select an asset section.');if(!d.asset)errors.push('Select an asset.');
 const asset=assetOf(d.asset);if(d.asset && (!asset||asset.site!==d.site||asset.loc!==d.loc||asset.sec!==d.sec))errors.push('Select an asset that matches the site, location and section.');
 const dateField=document.querySelector('[data-cn="eventText"]');const dateRaw=dateField?dateField.value:(d.eventText !== null ? d.eventText : cmeShow(d.eventAt));const eventAt=cneValidDate(dateRaw);
 if(!eventAt)errors.push('Enter a valid Event Date in Day/Month/Year format.');else if(eventAt>cneNow())errors.push('Event Date cannot be after the report creation time.');if(!d.description.trim())errors.push('Enter a description.');
 if(d.contact && !/^[0-9-]+$/.test(d.contact))errors.push('Requested Contact may contain numbers and dashes only.');
 const email=document.getElementById('cn-email');if(d.email && email && !email.validity.valid)errors.push('Enter a valid email address.');
 if(d.assign && !cneStaffForNew().includes(d.assign))errors.push('Select an assignee from this site.');
 if(errors.length){d.errors=errors;renderKeepScroll();document.querySelector('.cn-errors')?.scrollIntoView({block:'nearest'});return;}
 button.disabled=true;const saved=[];
 try{
  const write=async f=>{const id=attId();await attPut(id,f);const meta={id,name:f.name,size:f.size,type:f.type};saved.push(meta);return meta;};
  const video=d.video?await write(d.video):null, attachments=[];for(const f of d.attachments)attachments.push(await write(f));
  const pic=d.pic?await new Promise(resolve=>cmeReadPic(d.pic,resolve)):'';if(d.pic&&!pic)throw new Error('Picture could not be read');
  const no=cneNextNo(), now=cneNow(), who=AUTH.user||(authStaff()||{}).name||PM_USER;
  const w={no,type:'CM',status:'attend',site:d.site,asset:d.asset,assign:d.assign,reportedBy:who,reportedByName:(authStaff()||{}).name||cmrReporterName(who),createdAt:now+':00',breakdown:eventAt.slice(0,10),desc:d.description.trim(),title:d.description.trim(),createdViaNew:true,requested:{by:d.requestedBy.trim(),contact:d.contact,email:d.email.trim(),remarks:d.remarks.trim()},reportedMedia:{video,attachments}};
  const e=cmeLoad(w);Object.assign(e,{eventAt,reportedAt:now,site:d.site,loc:d.loc,sec:d.sec,asset:d.asset,description:w.desc,assign:d.assign,attendedBy:'',tpl:d.tpl,tasks:cmeTplTasks(d.tpl),video:video?video.name:''});
  if(d.pic){e.pics.reported=d.pic.name;e.picData.reported=pic;}
  WOS.unshift(w);while(storeBusy) await new Promise(resolve=>setTimeout(resolve,25));await storeSave();
  if(storeSaved.WOS !== JSON.stringify(storeEncode(WOS))){WOS.splice(WOS.indexOf(w),1);throw new Error('Browser storage is full or unavailable');}
  if(d.picUrl)URL.revokeObjectURL(d.picUrl);CNE=null;location.hash='#/corrective/report/'+encodeURIComponent(no);toast('Work order '+no+' created at Attend');
 }catch(err){for(const f of saved)attRemove(f.id).catch(()=>{});button.disabled=false;toast('Could not create work order: '+(err.message||'storage unavailable'));}
}
document.addEventListener('input',ev=>{const t=ev.target;if(!CNE||!t||!t.dataset)return;
 if((t.dataset.cn || t.dataset.cnSearch!==undefined) && CNE.errors.length){CNE.errors=[];document.querySelector('.cn-errors')?.remove();}
 if(t.dataset.cn){const f=t.dataset.cn;if(f==='contact'){t.value=t.value.replace(/[^0-9-]/g,'');}CNE[f]=t.value;}
 if(t.dataset.cnSearch!==undefined){CNE.search=t.value;CNE.menu=true;const box=t.closest('.cn-assign');let menu=box.querySelector('.pn-menu');if(!menu){menu=document.createElement('div');menu.className='pn-menu po-wmenu';box.appendChild(menu);}const hits=cneStaffForNew().filter(n=>n.toLowerCase().includes(CNE.search.toLowerCase()));menu.innerHTML=hits.length?hits.map(n=>cmePersonRow(n,false,`data-act="cn-assign-pick" data-n="${esc(n)}"`)).join(''):'<div class="cme-opt empty">No matching staff at this site</div>';}
});
document.addEventListener('change',ev=>{const t=ev.target;if(!CNE||!t||!t.dataset)return;
 if((t.dataset.cn || t.dataset.cnNative!==undefined) && CNE.errors.length){CNE.errors=[];document.querySelector('.cn-errors')?.remove();}
 if(t.dataset.cnFile){cneFiles(t.dataset.cnFile,t.files);t.value='';return;}
 if(t.dataset.cnNative!==undefined){CNE.eventAt=t.value;CNE.eventText=null;const inp=document.querySelector('[data-cn="eventText"]');if(inp)inp.value=cmeShow(t.value);return;}
 if(t.dataset.cn){const f=t.dataset.cn;if(f==='eventText'){const iso=cneValidDate(t.value);if(iso){CNE.eventAt=iso;CNE.eventText=null;t.value=cmeShow(iso);const nat=document.querySelector('[data-cn-native]');if(nat)nat.value=iso;}return;}
 if(t.tagName==='SELECT'){CNE[f]=t.value;if(f==='site'){CNE.loc='';CNE.sec='';CNE.asset='';CNE.assign='';CNE.search='';}if(f==='loc'){CNE.sec='';CNE.asset='';}if(f==='sec')CNE.asset='';renderKeepScroll();}}
});
document.addEventListener('click',ev=>{
 if(!CNE || !ev.target.closest)return;const box=ev.target.closest('.cn-assign');
 if(!box){if(CNE.menu){CNE.menu=false;document.querySelector('.cn-assign .pn-menu')?.remove();document.querySelector('.cn-assign .po-workers')?.classList.remove('on');}return;}
 if(ev.target.closest('.po-workers') && !ev.target.closest('button'))cneOpenAssign(box);
});
['dragenter','dragover'].forEach(type=>document.addEventListener(type,ev=>{const z=ev.target.closest&&ev.target.closest('[data-cn-drop]');if(z){ev.preventDefault();z.classList.add('over');}}));
document.addEventListener('dragleave',ev=>{const z=ev.target.closest&&ev.target.closest('[data-cn-drop]');if(z)z.classList.remove('over');});
document.addEventListener('drop',ev=>{const z=ev.target.closest&&ev.target.closest('[data-cn-drop]');if(z){ev.preventDefault();z.classList.remove('over');cneFiles(z.dataset.cnDrop,ev.dataTransfer&&ev.dataTransfer.files);}});

function correctiveReport(){
  return pageHead({crumb:['Corrective','Report'], title:'Corrective report',
    sub:'Filter by asset, view, then export the work order list.',
    actions:`<button class="btn" data-act="view-report">${icon('chart')}View Report</button>
             <button class="btn btn-primary" data-act="export">${icon('dl')}Export Work Order</button>`,
    body:`<div class="card" style="margin-bottom:14px"><div class="card-h"><h3>Asset name filter</h3></div>
      <div class="card-b"><div class="form-grid">
        ${fld('Sites',`<select class="inp">${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
        ${fld('Location',`<select class="inp"><option>All</option></select>`)}
        ${fld('Section',`<select class="inp"><option>All</option></select>`)}
        ${fld('Asset',`<select class="inp"><option>All assets</option>${ASSETS.map(a=>`<option>${a.no}</option>`).join('')}</select>`)}
      </div></div></div>
      <div class="grid g-3" style="margin-bottom:14px">
        <div class="card"><div class="card-h"><h3>Breakdowns per week</h3></div><div class="card-b">${barChart([4,2,5,3,6,2,4,3],['W1','W2','W3','W4','W5','W6','W7','W8'])}</div></div>
        <div class="card"><div class="card-h"><h3>By category</h3></div><div class="card-b flush">
          ${[['Air Conditioning',6],['Mechanical',3],['Electrical',2],['Vertical Transport',1]].map(([n,v])=>`
            <div class="list-item"><span class="li-main"><b>${n}</b></span><div class="progress" style="width:60px"><i style="width:${v/6*100}%;background:var(--brand)"></i></div><b style="font-size:12px;margin-left:8px">${v}</b></div>`).join('')}</div></div>
        <div class="card"><div class="card-h"><h3>Downtime</h3></div><div class="card-b">${donut(78,'Breakdowns attended within the SLA response time.','#0e9f6e')}</div></div>
      </div>
      <div class="card"><div class="card-h"><h3>CM work orders</h3><div class="right"><button class="btn btn-sm" data-act="export">${icon('dl')}CSV</button></div></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>CM No.</th><th>Asset No.</th><th>Site</th><th>Breakdown</th><th>Status</th><th>Assigned</th><th>Action</th></tr></thead>
        <tbody>${WOS.filter(w=>w.type==='CM').map(w=>`<tr data-href="#/wo/${w.no}">
          <td class="mono" style="font-weight:650">${w.no}</td><td class="mono">${esc(w.asset)}</td>
          <td>${esc(siteOf(w.site).name)}</td><td class="muted">${fmtDate(w.breakdown)}</td>
          <td>${stPill(w.status)}</td><td>${esc(w.assign||'—')}</td>
          <td class="muted" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(w.action||w.findings||'—')}</td></tr>`).join('')}</tbody></table></div></div>`});
}

/* ---------------- SCM / Project ---------------- */
function scmOverview(){
  const scm = WOS.filter(w=>['SCM','PROJECT'].includes(w.type));
  return pageHead({crumb:['SCM / Project','Overview'], title:'Scheduled corrective maintenance & project',
    sub:'SCM (MCUBE-P-OE04) and Project (MCUBE-P-OE05): quoted work that needs approval before execution.',
    actions:`<a class="btn btn-primary" href="#/scm/new">${icon('plus')}New work request</a>`,
    body:`<div class="grid g-4" style="margin-bottom:14px">
        ${kpi({value:scm.filter(w=>w.status==='approve').length, label:'Awaiting approval', icon:'clip', tint:'tint-brand', href:'#/scm/pending'})}
        ${kpi({value:scm.filter(w=>w.status==='action').length, label:'Approved, ready', icon:'check', tint:'tint-info'})}
        ${kpi({value:scm.filter(w=>w.status==='progress').length, label:'In progress', icon:'play', tint:'tint-warn'})}
        ${kpi({value:'RM 186k', label:'Value in pipeline', icon:'box', tint:'tint-purple'})}
      </div>
      <div class="card" style="margin-bottom:14px"><div class="card-h"><h3>Pending action</h3>
        <div class="right"><a class="link" href="#/scm/pending">Pending ${icon('arrow','i')}</a></div></div>
        ${woTable(scm.filter(w=>!['ack','cancel'].includes(w.status)))}</div>
      <div class="grid g-2">
        <div class="card"><div class="card-h"><h3>Commercial trail</h3></div>
          <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.65">
            <p style="margin-bottom:8px">A work request cannot be created without <b style="color:var(--ink)">Quotation No.</b> and <b style="color:var(--ink)">Client P/O No.</b> — those two fields are compulsory.</p>
            <p style="margin:0">S/O, D/O and Invoice numbers are optional at creation and filled in as the commercial trail completes.</p></div></div>
        <div class="card"><div class="card-h"><h3>From WIR to SCM</h3></div><div class="card-b flush">
          <div class="tl-item ok"><b>WIR published</b><span>Inspection findings documented</span></div>
          <div class="tl-item ok"><b>Quotation issued</b><span>WIR → QUOTED</span></div>
          <div class="tl-item ok"><b>Job awarded</b><span>Client P/O received</span></div>
          <div class="tl-item"><b>Work request → APPROVE</b><span>Assistant Operation Manager (MST)</span></div>
          <div class="tl-item"><b>ACTION → execute</b><span>Same WO table, SCM lifecycle</span></div>
        </div></div>
      </div>`});
}
function scmPending(){
  const list = WOS.filter(w=>['SCM','PROJECT'].includes(w.type));
  const act = w => {
    if(w.status==='approve') return `<div style="display:flex;gap:5px"><button class="btn btn-sm btn-ok" data-act="wo-status" data-no="${w.no}" data-to="action">Approve</button>
      <button class="btn btn-sm btn-bad" data-act="wo-status" data-no="${w.no}" data-to="cancel">Reject</button></div>`;
    if(w.status==='verify') return `<button class="btn btn-sm btn-primary" data-act="wo-status" data-no="${w.no}" data-to="confirm">Verify</button>`;
    if(w.status==='confirm') return `<button class="btn btn-sm btn-primary" data-act="wo-status" data-no="${w.no}" data-to="ack">Confirm</button>`;
    return `<a class="btn btn-sm" href="#/wo/${w.no}">${w.status==='action'?'Action':'Open'}</a>`;
  };
  return pageHead({crumb:['SCM / Project','Pending'], title:'Pending',
    sub:'Approve, execute and close quoted work. The commercial references travel with the work order.',
    actions:`<a class="btn btn-primary" href="#/scm/new">${icon('plus')}New work request</a>`,
    body:`<div class="card"><div class="toolbar">
        <div style="position:relative;flex:1;max-width:250px"><input class="inp-mini" style="height:32px;padding-left:30px;width:100%" placeholder="SCM / Project WO or site">
          <span style="position:absolute;left:9px;top:7px;color:var(--muted)">${icon('search','i')}</span></div>
        <select class="inp-mini"><option>All sites</option>${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>
        <select class="inp-mini"><option>All statuses</option>${['approve','action','progress','hold','verify','confirm','ack'].map(s=>`<option>${ST[s].l}</option>`).join('')}</select>
        <span class="muted" style="font-size:11.5px;margin-left:auto">${list.length} records</span></div>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>WO No.</th><th>Type</th><th>Scope / Asset</th><th>Quotation / P/O</th><th>Status</th><th>Assigned</th><th>Action</th></tr></thead>
        <tbody>${list.map(w=>{const a=assetOf(w.asset);return `<tr data-href="#/wo/${w.no}">
          <td class="mono" style="font-weight:650">${w.no}</td><td>${typePill(w.type)}</td>
          <td><span class="t-title">${esc(w.title)}</span><span class="t-sub">${esc(a.no)} · ${esc(siteOf(w.site).name)}</span></td>
          <td><span class="t-sub" style="margin:0" class="mono">${esc(w.quote||'—')}</span><span class="t-sub mono">${esc(w.po||'—')}</span></td>
          <td>${stPill(w.status)}</td><td>${whoCell(w.assign)}</td>
          <td>${act(w)}</td></tr>`;}).join('')}</tbody></table></div></div>`});
}
function newRequestForm(){
  const fields = `
    ${fld('System site',`<select class="inp">${SITES.map(s=>`<option ${s.code==='KLCC'?'selected':''}>${s.name}</option>`).join('')}</select>`)}
    ${fld('Client',`<select class="inp">${SITES.map(s=>`<option>${s.client}</option>`).join('')}</select>`)}
    ${fld('WIR No.',`<select class="inp"><option>WIR-2026-0023 — Fire pump controller inspection</option>${WIRS.map(w=>`<option>${w.no} — ${w.title}</option>`).join('')}</select>`,`Links the request to the inspection that justified it`)}
    ${fld('Assets',`<select class="inp">${ASSETS.map(a=>`<option ${a.no==='KLCC-AHU-021'?'selected':''}>${a.no} — ${a.name}</option>`).join('')}</select>`)}
    ${fld('Finding number',`<input class="inp" value="F-2026-0114">`)}
    ${fld('Work scope',`<input class="inp" placeholder="Short scope reference">`)}
    ${fld('Proposed job duration (days)',`<input class="inp" placeholder="e.g. 5">`)}
    ${fld('Target start date',`<input class="inp" type="date" value="2026-12-15">`)}
    ${fld('Target complete date',`<input class="inp" type="date" value="2026-12-19">`)}
    ${fld('Quotation No.',`<input class="inp" value="QT-2026-0188">`,`Compulsory`)}
    ${fld('Client P/O No.',`<input class="inp" value="PO-KLCC-77120">`,`Compulsory`)}
    ${fld('S/O No.',`<input class="inp" placeholder="If not TBC">`)}
    ${fld('D/O No.',`<input class="inp" placeholder="Add when delivery is issued">`)}
    ${fld('Invoice No.',`<input class="inp" placeholder="Add when invoiced">`)}
    <div class="full">${fld('Overall job description',`<textarea class="inp" placeholder="What the job covers end to end"></textarea>`)}</div>
    <div class="full">${fld('Issue description',`<textarea class="inp" placeholder="The defect this job resolves"></textarea>`)}</div>`;
  return pageHead({crumb:['SCM / Project','New Work Request'], title:'New work request',
    sub:'Quoted corrective work or project — approval is required before execution.',
    actions:'',
    body:`<div class="grid g-side-l">
      <div class="card"><div class="card-h"><h3>Approval & documents</h3></div>
        <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.65">
          <p style="margin-bottom:10px">On create the work order sits at <b style="color:var(--ink)">APPROVE</b>, waiting for the Assistant Operation Manager (MST).</p>
          <p style="margin-bottom:10px">Approval moves it to <b style="color:var(--ink)">ACTION</b> — ready for execution. Rejection cancels the record.</p>
          <p style="margin-bottom:10px"><b style="color:var(--ink)">Quotation No.</b> and <b style="color:var(--ink)">Client P/O No.</b> are compulsory: no PO, no work order.</p>
          <p style="margin:0">After completion the work order goes VERIFY → CONFIRM → ACKNOWLEDGED, and a <b style="color:var(--ink)">WCR</b> can be raised from it.</p></div></div>
      <form class="card" onsubmit="return false"><div class="card-b">
        <div class="form-grid">${fields}</div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:22px;padding-top:16px;border-top:1px solid var(--line-2)">
          <a class="btn" href="#/scm/overview">Cancel</a>
          <button class="btn btn-primary" data-act="create-scm">${icon('check')}Create</button></div>
      </div></form></div>`});
}
function scmReport(){
  return pageHead({crumb:['SCM / Project','Report'], title:'SCM / Project report',
    sub:'Filter by site and date range, then export the work order list.',
    actions:`<button class="btn" data-act="view-report">${icon('chart')}View Report</button>
             <button class="btn btn-primary" data-act="export">${icon('dl')}Export Work Order</button>`,
    body:`<div class="card" style="margin-bottom:14px"><div class="card-b"><div class="form-grid" style="grid-template-columns:repeat(3,1fr)">
        ${fld('Sites',`<select class="inp">${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
        ${fld('Date range', rgpHtml('report:' + (location.hash || '#/'))) }
        ${fld('Type',`<select class="inp"><option>SCM</option><option>Project</option><option>Both</option></select>`)}
      </div></div></div>
      <div class="grid g-side-l" style="margin-bottom:14px">
        <div class="card"><div class="card-h"><h3>Quoted value by site</h3></div><div class="card-b">${barChart([62,48,34,22,12,8],['KLCC','SW','PRJ','PERNAS','JC','HQ'])}</div></div>
        <div class="card"><div class="card-h"><h3>Approval cycle</h3></div><div class="card-b">
          <div class="list-item"><span class="li-main"><b>Request → approval</b></span><span class="pill p-info">1.8 d</span></div>
          <div class="list-item"><span class="li-main"><b>Approval → start</b></span><span class="pill p-info">4.6 d</span></div>
          <div class="list-item"><span class="li-main"><b>Start → completion</b></span><span class="pill p-info">11.2 d</span></div></div></div>
      </div>
      <div class="card"><div class="card-h"><h3>SCM / Project work orders</h3><div class="right"><button class="btn btn-sm" data-act="export">${icon('dl')}CSV</button></div></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>WO No.</th><th>Asset</th><th>Site</th><th>Quotation</th><th>P/O</th><th>Status</th><th>Duration</th></tr></thead>
        <tbody>${WOS.filter(w=>['SCM','PROJECT'].includes(w.type)).map(w=>`<tr data-href="#/wo/${w.no}">
          <td class="mono" style="font-weight:650">${w.no}</td><td class="mono">${esc(w.asset)}</td>
          <td>${esc(siteOf(w.site).name)}</td><td class="mono muted">${esc(w.quote||'—')}</td><td class="mono muted">${esc(w.po||'—')}</td>
          <td>${stPill(w.status)}</td><td class="muted">${w.duration?w.duration+' d':'—'}</td></tr>`).join('')}</tbody></table></div></div>`});
}

/* ---------------- WIR / WCR ---------------- */
const DOC_META = {
  WIR:{key:'wir', label:'WIR', full:'Work Inspection Report', list:WIRS,
       blurb:'Raised from an inspection to justify scope and quotation. Publish → client VERIFY → CONFIRM → QUOTED once Sales issues the quotation.'},
  WCR:{key:'wcr', label:'WCR', full:'Work Completion Report', list:WCRS,
       blurb:'Raised when work is complete. Publish → client VERIFY → CONFIRM → ACKNOWLEDGED when the client accepts.'}
};
function docOverview(kind){
  const m = DOC_META[kind], docs = m.list;
  const counts = ['draft','published','verify','confirm',kind==='WIR'?'quoted':'ack'].map(s=>[s,docs.filter(d=>d.status===s).length]);
  return pageHead({crumb:[m.label,'Overview'], title:m.full,
    sub:m.blurb,
    actions:`<a class="btn btn-primary" href="#/${m.key}/new">${icon('plus')}New ${m.label}</a>`,
    body:`<div class="grid g-4" style="margin-bottom:14px">
        ${counts.slice(0,4).map(([s,n])=>kpi({value:n, label:ST[s].l, icon:s==='verify'?'pen':s==='draft'?'file':'check', tint:s==='verify'?'tint-purple':s==='draft'?'tint-muted':'tint-brand', href:'#/'+m.key+'/pending'})).join('')}
      </div>
      <div class="card" style="margin-bottom:14px"><div class="card-h"><h3>${m.label} documents</h3>
        <div class="right"><a class="link" href="#/${m.key}/pending">Pending ${icon('arrow','i')}</a></div></div>
        ${docTable(kind, docs)}</div>
      <div class="grid g-2">
        <div class="card"><div class="card-h"><h3>Status path</h3></div>
          <div class="card-b">${flowBar(kind, 'draft')}
            <p class="muted" style="font-size:11.5px;margin-top:8px">DRAFT → PUBLISHED → VERIFY → CONFIRM → ${kind==='WIR'?'QUOTED':'ACKNOWLEDGED'}. Cancel is available at any point.</p></div></div>
        <div class="card"><div class="card-h"><h3>Client access</h3></div>
          <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.6">
            <p style="margin-bottom:8px">Publishing makes the report visible to the client for the site it belongs to — clients only ever see their own site documents.</p>
            <p style="margin:0">Verification is captured by signature on the external link; no client login is required.</p></div></div>
      </div>`});
}
function docTable(kind, docs){
  const m = DOC_META[kind];
  return `<div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>${m.label} No.</th><th>Title / Asset</th><th>Client</th><th>Date</th><th>Prepared by</th><th>Status</th><th></th></tr></thead>
    <tbody>${docs.map(d=>`<tr>
      <td class="mono" style="font-weight:650">${d.no}</td>
      <td><span class="t-title">${esc(d.title)}</span><span class="t-sub mono">${esc(d.asset)}</span></td>
      <td class="muted" style="max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.client)}</td>
      <td class="muted">${fmtDate(d.date)}</td>
      <td>${whoCell(d.by)}</td>
      <td>${stPill(d.status)}</td>
      <td>${d.status==='verify'?`<button class="btn btn-sm btn-primary" data-act="verify-link" data-no="${d.no}">Verify</button>`
          :d.status==='draft'?`<button class="btn btn-sm" data-act="doc-status" data-kind="${kind}" data-no="${d.no}" data-to="published">Publish</button>`
          :d.status==='published'?`<button class="btn btn-sm" data-act="doc-status" data-kind="${kind}" data-no="${d.no}" data-to="verify">Send to verify</button>`
          :d.status==='confirm'?`<button class="btn btn-sm btn-primary" data-act="doc-status" data-kind="${kind}" data-no="${d.no}" data-to="${kind==='WIR'?'quoted':'ack'}">${kind==='WIR'?'Mark quoted':'Acknowledge'}</button>`
          :`<button class="btn btn-sm" data-act="print">${icon('file')}PDF</button>`}</td></tr>`).join('')}</tbody></table></div>`;
}
function docPending(kind){
  const m = DOC_META[kind];
  return pageHead({crumb:[m.label,'Pending'], title:m.label+' pending',
    sub:'Draft → publish → client verification → confirm.',
    actions:`<a class="btn btn-primary" href="#/${m.key}/new">${icon('plus')}New ${m.label}</a>`,
    body:`<div class="card"><div class="toolbar">
        <div style="position:relative;flex:1;max-width:250px"><input class="inp-mini" style="height:32px;padding-left:30px;width:100%" placeholder="${m.label} no. or asset">
          <span style="position:absolute;left:9px;top:7px;color:var(--muted)">${icon('search','i')}</span></div>
        <select class="inp-mini"><option>All clients</option>${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>
        <select class="inp-mini"><option>All statuses</option>${['draft','published','verify','confirm','ack','quoted','cancel'].map(s=>`<option>${ST[s].l}</option>`).join('')}</select>
        <span class="muted" style="font-size:11.5px;margin-left:auto">${m.list.length} documents</span></div>
      ${docTable(kind, m.list)}</div>`});
}
function docNew(kind){
  const m = DOC_META[kind], isWir = kind==='WIR';
  const lineFields = isWir
    ? [['Asset / Subject','input'],['Parts / Components / Sub-subject','input'],['Problem','input'],['Proposed action','input'],['Finding description','textarea'],['Caption','input']]
    : [['Asset','input'],['Parts / Components','input'],['Work scope','input'],['Work description','textarea'],['Caption','input']];
  const header = isWir
    ? [['Client','select'],['System site','select'],['Assets','select'],['Work order (finding)','select'],['Title','input'],['Inspection date','date'],['Inspection procedure / details','textarea'],['Overall planning of corrective action (if necessary)','textarea']]
    : [['Client','select'],['System site','select'],['WIR No.','select'],['Work order (solving)','select'],['Assets','select'],['Work order (finding)','select'],['Title','input'],['Job completion date','date'],['Scope of work','textarea']];
  const field = ([label,type]) => {
    if(type==='select') return fld(label,`<select class="inp">${label.includes('Client')?SITES.map(s=>`<option>${s.client}</option>`).join(''):label.includes('site')?SITES.map(s=>`<option>${s.name}</option>`).join(''):label.includes('WIR')?WIRS.map(w=>`<option>${w.no}</option>`).join(''):label.includes('Work order')?WOS.slice(0,6).map(w=>`<option>${w.no}</option>`).join(''):ASSETS.map(a=>`<option>${a.no}</option>`).join('')}</select>`);
    if(type==='date') return fld(label,`<input class="inp" type="date" value="2026-12-08">`);
    if(type==='textarea') return `<div class="full">${fld(label,`<textarea class="inp" placeholder="${label}…"></textarea>`)}</div>`;
    return fld(label,`<input class="inp" placeholder="${label}…">`);
  };
  return pageHead({crumb:[m.label,'New '+m.label], title:'New '+m.full,
    sub:'Header details, then line items with captioned attachments.',
    actions:'',
    body:`<div class="grid g-side-l">
      <div class="card"><div class="card-h"><h3>Publishing</h3></div>
        <div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.65">
          <p style="margin-bottom:10px">Save as <b style="color:var(--ink)">DRAFT</b> while the report is being prepared. <b style="color:var(--ink)">PUBLISH</b> makes it visible to the client for that site.</p>
          <p style="margin-bottom:10px">Add your signature before publishing — the report PDF carries both signatures once the client verifies.</p>
          <p style="margin:0">${isWir?'Only CONFIRM once Sales has issued the quotation; that is what sets the report to <b style="color:var(--ink)">QUOTED</b>.':'The client ACKNOWLEDGES the report once the work is accepted.'}</p></div></div>
      <form class="card" onsubmit="return false"><div class="card-b">
        <div class="form-grid">${header.map(field).join('')}</div>
        <div class="sect-title">Line items</div>
        ${[0,1].map(i=>`<div class="line-item">
          <div class="lh"><span class="idx">${i+1}</span>Line item ${i+1}
            <button class="btn btn-sm" style="margin-left:auto" data-act="remove-line">${icon('x')}Remove</button></div>
          <div class="form-grid" style="gap:10px">${lineFields.map(([l,t])=>
            t==='textarea'?`<div class="full">${fld(l,`<textarea class="inp" style="min-height:56px" placeholder="${l}…"></textarea>`)}</div>`
            :fld(l,`<input class="inp" placeholder="${l}…">`)).join('')}
          </div>
          <div style="margin-top:10px"><div style="font-size:11.5px;font-weight:700;margin-bottom:6px">Attachment (findings)</div>${mediaGrid([{label:'photo 1'}])}</div>
        </div>`).join('')}
        <button class="btn btn-sm" data-act="add-line">${icon('plus')}Add line item</button>
        <div class="sect-title">Signature</div>
        <div class="grid g-2">
          <div><div style="font-size:11.5px;font-weight:650;margin-bottom:5px">Prepared by — ${esc(pmUser())}</div>
            <div class="sigpad sm"><canvas data-sig="prep"></canvas><div class="ph">Sign here</div></div></div>
          <div><div style="font-size:11.5px;font-weight:650;margin-bottom:5px">Client representative</div>
            <div class="sigpad sm"><canvas data-sig="client"></canvas><div class="ph">Captured via verify link</div></div></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px;padding-top:16px;border-top:1px solid var(--line-2)">
          <a class="btn" href="#/${m.key}/overview">Cancel</a>
          <button class="btn" data-act="save-draft">Save as draft</button>
          <button class="btn btn-primary" data-act="publish-doc">${icon('send')}Save &amp; publish</button></div>
      </div></form></div>`});
}
function docReport(kind){
  const m = DOC_META[kind];
  return pageHead({crumb:[m.label,'Report'], title:m.label+' report',
    sub:'Filter by site and date range, then export the report list.',
    actions:`<button class="btn" data-act="view-report">${icon('chart')}View Report</button>
             <button class="btn btn-primary" data-act="export">${icon('dl')}Export Report</button>`,
    body:`<div class="card" style="margin-bottom:14px"><div class="card-b"><div class="form-grid" style="grid-template-columns:repeat(3,1fr)">
        ${fld('Sites',`<select class="inp">${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
        ${fld('Date range', rgpHtml('report:' + (location.hash || '#/'))) }
        ${fld('Status',`<select class="inp"><option>All</option>${['draft','published','verify','confirm','ack','quoted'].map(s=>`<option>${ST[s].l}</option>`).join('')}</select>`)}
      </div></div></div>
      <div class="grid g-side-l" style="margin-bottom:14px">
        <div class="card"><div class="card-h"><h3>${m.label} issued per month</h3></div><div class="card-b">${barChart([5,7,6,9,8,6],['Jul','Aug','Sep','Oct','Nov','Dec'])}</div></div>
        <div class="card"><div class="card-h"><h3>Turnaround</h3></div><div class="card-b">
          <div class="list-item"><span class="li-main"><b>Publish → client verify</b></span><span class="pill p-warn">2.1 d</span></div>
          <div class="list-item"><span class="li-main"><b>Verify → confirm</b></span><span class="pill p-info">0.8 d</span></div>
          <div class="list-item"><span class="li-main"><b>Signed within 3 days</b></span><span class="pill p-ok">96%</span></div></div></div>
      </div>
      <div class="card">${docTable(kind, m.list)}</div>`});
}

/* ---------------- assets ---------------- */
function fld(label, input, hint){
  return `<div class="fld"><label>${label}</label>${input}${hint?`<div class="hint">${hint}</div>`:''}</div>`;
}
function assetStatusPill(s){ return `<span class="pill ${s==='Active'?'p-ok':'p-muted'}">${esc(s)}</span>`; }
function assetsOverview(){
  const active = ASSETS.filter(a=>a.status==='Active').length;
  const contract = ASSETS.filter(a=>a.type==='Contractual').length;
  const due = SCHEDULES.filter(s=>daysFrom(s.next)<=7).length;
  const rows = ASSETS.slice(0,7).map(a=>{const s=SCHEDULES.find(x=>x.asset===a.no);const d=s?dueLabel(s.next):null;return `<tr data-href="#/asset/${encodeURIComponent(a.no)}">
    <td class="mono" style="font-weight:650">${esc(a.no)}</td>
    <td><span class="t-title">${esc(a.name)}</span><span class="t-sub">${esc(a.group)} · ${esc(a.make)} ${esc(a.model)}</span></td>
    <td><span class="t-sub" style="margin:0">${esc(siteOf(a.site).name)}</span><span class="t-sub">${esc(a.loc)} / ${esc(a.sec)}</span></td>
    <td>${a.type==='Contractual'?'<span class="pill p-info">Contractual</span>':'<span class="pill p-purple">Non-Contractual</span>'}</td>
    <td>${assetStatusPill(a.status)}</td>
    <td>${d?`<span class="pill ${d.cls}">${d.txt}</span>`:'<span class="muted">—</span>'}</td></tr>`;}).join('');
  return pageHead({crumb:['Assets','Overview'], title:'Asset registry',
    sub:'System Site → Location → Section → Asset. 2,000+ assets across six sites (MCUBE-F-OE01).',
    actions:`<a class="btn" href="#/assets/import">${icon('dl')}Import / Export</a><a class="btn btn-primary" href="#/assets/new">${icon('plus')}Register asset</a>`,
    body:`<div class="grid g-4" style="margin-bottom:14px">
        ${kpi({value:ASSETS.length, label:'Assets in this sample', icon:'box', tint:'tint-brand', href:'#/assets/list'})}
        ${kpi({value:contract, label:'Contractual', icon:'file', tint:'tint-info'})}
        ${kpi({value:active, label:'Active', icon:'check', tint:'tint-ok'})}
        ${kpi({value:due, label:'PM due ≤ 7 days', icon:'cal', tint:'tint-warn', href:'#/preventive/forecast'})}
      </div>
      <div class="grid g-side">
        <div class="card"><div class="card-h"><h3>Assets</h3><div class="right"><a class="link" href="#/assets/list">Full list ${icon('arrow','i')}</a></div></div>
          <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Asset No.</th><th>Asset Name</th><th>Location</th><th>Type</th><th>Status</th><th>Next PM</th></tr></thead><tbody>${rows}</tbody></table></div></div>
        <div class="stack">
          <div class="card"><div class="card-h"><h3>By site</h3></div><div class="card-b flush">
            ${SITES.map(s=>{const n=ASSETS.filter(a=>a.site===s.code).length;return `<a class="list-item" href="#/assets/summary"><span class="li-ic tint-brand">${icon('site')}</span>
              <span class="li-main"><b>${esc(s.name)}</b><span>${esc(s.client)}</span></span><b style="font-size:12.5px">${n}</b></a>`;}).join('')}</div></div>
          <div class="card"><div class="card-h"><h3>Data quality</h3></div><div class="card-b">
            <div class="list-item"><span class="li-main"><b>Missing checklist template</b></span><span class="pill p-warn">${ASSETS.filter(a=>!a.tpl).length}</span></div>
            <div class="list-item"><span class="li-main"><b>In-Active assets</b></span><span class="pill p-muted">${ASSETS.filter(a=>a.status!=='Active').length}</span></div>
            <div class="list-item"><span class="li-main"><b>No PM schedule</b></span><span class="pill p-warn">${ASSETS.filter(a=>!SCHEDULES.some(s=>s.asset===a.no)).length}</span></div></div></div>
        </div></div>`});
}
/* ================= Assets — List (image-86 / image-87) ================= */
const AL_GROUPS = ['AIR HANDLING UNIT (CHW)','FAN COIL UNIT (CHW)','ACSU','CHILLED WATER PUMP','COOLING TOWER',
  'SPLIT UNIT (DX)','PAHU','CONDENSING UNIT (VRF)','HEAT EXCHANGER','AIR COOLED PACKAGE UNIT'];
const AL_SITE_NAMES = {HQ:'HQ', SUNWAY:'Sunway', KLCC:'KLCC', PHKL:'PHKL', JC:'Johnson Control',
                       PERNAS:'PERNAS', '':'N/A'};
const AL_FIELDS = ['Asset Name','Asset No','Asset Section','Asset Location','System Site','Asset Group'];
function alSiteName(c){ return AL_SITE_NAMES[c] || c; }
const AL_LEVELS = ['L2','L3','L5','LG','L9','L12','L21','L1','L4'];
const AL_PRE    = ['AHU','FCU','ACSU','CHWP','CT','PAHU','CU','HX','SU'];
const AL_LOCS   = ['IOI City Mall','IOI City Mall (Phase 2)','IOI City Mall'];
const AL_SECS   = ['Level 2','Level 3','LOBBY-5','LOWER GROUND (HARVEY NORMAN)','Level 12','PARKSON',
                   'Level 1 - L1-LG','Section_Sample'];
const AL_SITE_CYCLE = ['HQ','HQ','HQ','HQ','SUNWAY','HQ','HQ','KLCC','HQ','PHKL','HQ','JC','HQ','HQ','PERNAS',''];
const ASSET_ROWS = (function(){
  const rows = ASSETS.map((a,i)=>({
    no:a.no, name:a.name, sec:a.sec, loc:a.loc, site:a.site, grp:a.group,
    upd:new Date(Date.parse('2026-12-05T00:00:00') - i*86400000).toISOString().slice(0,10),
    st:(a.status==='Active' ? 'ACTIVE' : 'INACTIVE'), badge:i===0?'Under PM':(i===2?'Faulty':''),
    pm:(i*7)%43, cm:(i*3)%8, real:true
  }));
  /* the 12,587 invented rows that used to be generated here are gone: the list is the
     register and nothing else */
  return rows;
})();
/* status set from the Asset List / Detail. Kept apart from ASSETS so an asset that is
   only a list row (not one of the seeded records) can still be flipped. */
const ASSET_ST = {};                    /* asset no → 'Active' | 'In-Active' */
function assetStatusOf(a){
  if(!a) return 'Active';
  const o = ASSET_ST[a.no];
  if(o) return o;
  return /in-?active/i.test(String(a.status || '')) ? 'In-Active' : 'Active';
}
function alSetStatus(nos, to){
  const list = (nos || []).filter(Boolean);
  if(!list.length) return 0;
  const st = to === 'Active' ? 'ACTIVE' : 'INACTIVE';
  list.forEach(no=>{
    ASSET_ST[no] = to;
    if(typeof assetRowTo === 'function') assetRowTo(no, st);
    const a = (typeof ASSETS !== 'undefined') ? ASSETS.find(x=>x.no===no) : null;
    if(a) a.status = to;
    if(typeof alTouch === 'function') alTouch(no);
    if(typeof alogAdd === 'function') alogAdd(no, 'Set the asset status to ' + to + '.', '');
  });
  try{ storeSoon(); }catch(err){}
  return list.length;
}
function assetRowTo(no, st){
  const r = (typeof ASSET_ROWS !== 'undefined') ? ASSET_ROWS.find(x=>x.no===no) : null;
  if(r) r.st = st;
}
const AL_PREFIX_GROUP = {AHU:'AHU', FCU:'FCU', ACSU:'ACSU', CHWP:'CHWP', CT:'CT', PAHU:'PAHU',
  CU:'CU', HX:'HX', SU:'SU', GEN:'GEN', DB:'ELEC', LIFT:'LIFT', FP:'FIRE', CWP:'CWP'};
/* any change to an asset re-stamps its Last Update with the real date and time on this machine */
function alToday(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function alNow(){
  const d = new Date();
  let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return {date: alToday(), at: h + ':' + String(d.getMinutes()).padStart(2,'0') + ' ' + ap};
}
/* the demo seed date for row i — used when a build's stale stamps are cleared */
function alSeedUpd(i, real){
  const base = Date.parse('2026-12-05T00:00:00');
  const days = real ? i : (20 + ((i*7) % 3000));
  return new Date(base - days*86400000).toISOString().slice(0,10);
}
function alResetStaleStamps(){
  try{
    localStorage.setItem('__mcube_probe','1'); localStorage.removeItem('__mcube_probe');   /* storage must be writable */
    if(localStorage.getItem('mcube:upd-reset') === 'v3') return;
    ASSET_ROWS.forEach((r,i)=>{ if(r.updAt){ delete r.updAt; r.upd = alSeedUpd(i, r.real); } });
    localStorage.setItem('mcube:upd-reset', 'v3');
  }catch(err){}
}
function alTouch(no){
  const r = (typeof ASSET_ROWS !== 'undefined') ? ASSET_ROWS.find(x=>x.no===no) : null;
  if(!r) return;
  const t = alNow();
  r.upd = t.date; r.updAt = t.at;
}
/* alKeepOnePerSite() was only ever used by the demo trim above, so it went with it. */
/* The demo trim that used to live here — "the demo list keeps a single asset per system
   site" — is gone: it collapsed a real register to five rows and left the client's assets
   unlisted while they stayed in ASSETS. The list now shows exactly what the register
   holds, and alHealRows() below keeps the two in step. */
/* Every asset in the register needs a row in the list. A build that trimmed the rows once
   left real assets unlisted; a number that is not listed can only ever answer
   "already exists" when the client tries to add it back, so the row is put back here. */
function alHealRows(){
  if(typeof ASSETS === 'undefined' || typeof ASSET_ROWS === 'undefined') return 0;
  const have = new Set(ASSET_ROWS.map(r=>r.no));
  const missing = ASSETS.filter(a=>a && a.no && !have.has(a.no));
  if(!missing.length) return 0;
  missing.slice().reverse().forEach(a=>{
    const meta = (typeof ASSET_META !== 'undefined' && ASSET_META[a.no]) || {};
    ASSET_ROWS.unshift({
      no:a.no, name:a.name || a.no, sec:a.sec || '', loc:a.loc || '', site:a.site || '',
      grp:a.group || a.grp || '', upd: meta.acq || alToday(),
      st: /in/i.test(assetStatusOf(a)) ? 'INACTIVE' : 'ACTIVE',
      badge:'', pm:0, cm:0, real:true
    });
  });
  return missing.length;
}
function alFindAsset(no){
  /* a real asset is a real asset even when it is not one of the rows on show */
  const known = ASSETS.find(x=>x.no===no);
  if(known) return known;
  const r = ASSET_ROWS.find(x=>x.no===no && x.real);
  if(r) return ASSETS.find(a=>a.no===no) || null;
  const s = ASSET_ROWS.find(x=>x.no===no);
  if(!s){
    /* an unknown number still opens a page — the asset exists, it is just not in the sample rows */
    const key = String(no||'').toUpperCase();
    const siteKey = Object.keys(AL_SITE_NAMES).find(k=>k && key.indexOf(k)===0);
    const pre = (key.match(/[A-Z]+/) || [''])[0];
    return {no:String(no), name:String(no), site:siteKey||'', loc:'', sec:'',
            group:AL_PREFIX_GROUP[pre]||pre||'', type:'Contractual', status:'Active',
            make:'—', model:'—', serial:'—', fn:'—', fc:'', tpl:''};
  }
  return {no:s.no, name:s.name, site:s.site, loc:s.loc, sec:s.sec, group:s.grp, type:'Contractual',
          status:s.st==='ACTIVE'?'Active':'In-Active', make:'—', model:'—', serial:'—',
          fn:'—', fc:'', tpl:''};
}

const ALV = {tab:'all', sort:'', site:'', field:'Asset Name', q:'', page:1, size:16, menu:false, adv:null,
             flt:null, sel:new Set()};
/* Import / Export menu on Assets > List: open state only, the three entries do nothing yet */
const IEV = {open:false};
/* the List menu, the Filter dialog and the Search box — one set of filters, shared by
   the Assets list and the Unscheduled page it opens */
function alFilterRows(rows){
  if(ALV.site===AL_OTHER) rows = rows.filter(r=>!r.site);
  else if(ALV.site) rows = rows.filter(r=>r.site===ALV.site);
  /* Filter dialog: the site is the same value the List menu sets, and the location /
     section are multi-picks kept in ALV.flt */
  if(ALV.flt){
    if(ALV.flt.locs && ALV.flt.locs.length) rows = rows.filter(r=>ALV.flt.locs.indexOf(r.loc) >= 0);
    if(ALV.flt.secs && ALV.flt.secs.length) rows = rows.filter(r=>ALV.flt.secs.indexOf(r.sec) >= 0);
  }
  const q = (ALV.q||'').trim().toLowerCase();
  if(q){
    const pick = {'Asset Name':r=>r.name, 'Asset No':r=>r.no, 'Asset Section':r=>r.sec,
      'Asset Location':r=>r.loc, 'System Site':r=>alSiteName(r.site), 'Asset Group':r=>r.grp}[ALV.field] || (r=>r.name);
    rows = rows.filter(r=>String(pick(r)||'').toLowerCase().includes(q));
  }
  return rows;
}
/* the active assets with no schedule set — the list behind the No Schedule count */
function alUnschedBase(){ return ASSET_ROWS.filter(r=>r.st==='ACTIVE' && !alHasSched(r.no)); }
function alUnschedCount(){ return alFilterRows(alUnschedBase()).length; }
function alRows(){
  let rows = AL_UNSCHED ? alUnschedBase() : ASSET_ROWS;
  if(!AL_UNSCHED){
    if(ALV.tab==='active')   rows = rows.filter(r=>r.st==='ACTIVE');
    if(ALV.tab==='inactive') rows = rows.filter(r=>r.st==='INACTIVE');
    /* the Last Update header is the sort control — it does what Recent used to do */
    if(ALV.sort==='desc') rows = rows.slice().sort((a,b)=> a.upd < b.upd ? 1 : a.upd > b.upd ? -1 : 0);
    if(ALV.sort==='asc')  rows = rows.slice().sort((a,b)=> a.upd > b.upd ? 1 : a.upd < b.upd ? -1 : 0);
  }
  return alFilterRows(rows);
}
/* 'OTHER' is the rows with no system site (image-2's N/A) */
const AL_OTHER = 'OTHER';
function alMenuHtml(){
  const item = (v,label,on)=>`<button class="al-mi ${on?'on':''}" data-act="al-site" data-s="${esc(v)}">${esc(label)}</button>`;
  return `<div class="al-menu ${ALV.menu?'show':''}" id="alMenu">
      ${item('','All', ALV.site==='')}
      <div class="al-msect">SYSTEM SITES</div>
      ${['HQ','SUNWAY','KLCC','PHKL','JC'].map(c=>item(c, alSiteName(c), ALV.site===c)).join('')}
      <div class="al-msect">OTHER</div>
      ${item(AL_OTHER,'N/A', ALV.site===AL_OTHER)}
    </div>`;
}
function alPager(pages){
  const out = [];
  const btn = (n,l,cls)=>`<button class="${cls||''} ${n===ALV.page&&!cls?'on':''}" data-act="al-page" data-p="${n}">${l||n}</button>`;
  out.push(`<button data-act="al-page" data-p="${ALV.page-1}" ${ALV.page===1?'disabled':''}>Previous</button>`);
  if(pages<=7){ for(let i=1;i<=pages;i++) out.push(btn(i)); }
  else { [1,2,3,4,5].forEach(i=>out.push(btn(i)));
         out.push('<span style="color:var(--muted)">…</span>');
         out.push(btn(pages)); }
  out.push(`<button data-act="al-page" data-p="${ALV.page+1}" ${ALV.page>=pages?'disabled':''}>Next</button>`);
  return out.join('');
}
function alTableHtml(){
  const rows = alRows();
  const pages = Math.max(1, Math.ceil(rows.length / ALV.size));
  if(ALV.page > pages) ALV.page = pages;
  const start = (ALV.page-1) * ALV.size, slice = rows.slice(start, start + ALV.size);
  const showStatus = ALV.tab === 'all';
  const pageNos = slice.map(r=>r.no);
  const allSel = pageNos.length > 0 && pageNos.every(n=>ALV.sel.has(n));
  const sortIcon = ALV.sort==='asc' ? '&#8593;' : ALV.sort==='desc' ? '&#8595;' : '&#8597;';
  const badge = b => b==='Under PM' ? `<div class="al-badge pm"><span class="dot"></span>Under PM</div>`
                   : b==='Faulty' ? `<div class="al-badge faulty"><span class="dot"></span>Faulty</div>` : '';
  return `<div class="tbl-wrap"><table class="tbl teal pm-tbl al-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="al-check-all"${allSel?' checked':''}></th>
      <th style="width:42px">#</th>
      <th style="width:130px">Asset No.</th>
      <th style="width:180px">Name</th>
      <th style="width:180px">Asset Section</th>
      <th style="width:180px">Asset Location</th>
      <th style="width:110px">System Site</th>
      <th style="width:190px">Asset Group</th>
      <th style="width:120px"><button class="al-sortbtn ${ALV.sort?'on':''}" data-act="al-sort"
        title="Sort by last update">Last Update <span class="al-sort">${sortIcon}</span></button></th>
      ${showStatus?'<th style="width:96px">Status</th>':''}
    </tr></thead><tbody>
    ${slice.length ? slice.map((r,i)=>`<tr class="${r.badge==='Under PM'?'al-row-pm':r.badge==='Faulty'?'al-row-bad':''}">
      <td><input type="checkbox" data-act="al-check" data-no="${esc(r.no)}" ${ALV.sel.has(r.no)?'checked':''}></td>
      <td class="al-num">${start+i+1}</td>
      <td><a class="al-no" href="#/asset/${encodeURIComponent(r.no)}">${esc(r.no)}</a>${badge(r.badge)}</td>
      <td>${esc(r.name)}</td>
      <td>${esc(r.sec)}</td>
      <td>${esc(r.loc)}</td>
      <td>${esc(alSiteName(r.site))}</td>
      <td>${esc(r.grp)}</td>
      <td class="mono al-upd" style="font-size:11px">${pmDmy(r.upd)}${r.updAt?`<span>${esc(r.updAt)}</span>`:''}</td>
      ${showStatus?`<td><span class="al-status ${r.st==='ACTIVE'?'on':'off'}">${esc(r.st)}</span></td>`:''}
    </tr>`).join('') : `<tr><td colspan="${showStatus?10:9}"><div class="empty">No asset matches these filters.</div></td></tr>`}
    </tbody></table></div>
    <div class="al-foot pm-foot">
      <div>Showing ${rows.length?start+1:0} to ${Math.min(start+ALV.size, rows.length)} of ${rows.length.toLocaleString('en-US')} entries</div>
      <div class="al-pg pg pm-pg">${alPager(pages)}</div>
    </div>`;
}
/* the All list has no bulk status button — the Active / Inactive views do */
function alBulkTarget(){
  if(AL_UNSCHED) return '';               /* the Unscheduled page has no bulk status */
  const view = ALV.tab;
  if(!view || view === 'all') return '';
  return view === 'inactive' ? 'Active' : 'In-Active';      /* flip towards the other list */
}
/* the bulk status button lives in the toolbar row, beside Filter — not in a bar under
   the register, where nothing else was */
function alBulkHtml(){
  const to = alBulkTarget();
  if(!to) return '';
  const n = ALV.sel.size;
  const on = to === 'Active';
  return `<button class="btn btn-sm ${on?'al-bulk-on':'al-bulk-off'}" data-act="al-bulk" data-st="${esc(to)}"
      title="${n ? 'Set the selected asset(s) to ' + to : 'Select one or more assets to change their status'}">
      ${icon(on?'play':'pause','i')}Bulk ${on?'Active':'Inactive'}</button>`;
}
/* No Schedule counts the Active assets with no schedule, and opens the page that lists
   them. It is a toolbar button, so it is drawn like Filter and the other small buttons. */
function alNoSchedHtml(){
  if(AL_UNSCHED || ALV.tab !== 'active') return '';
  const n = alUnschedCount();
  return `<a class="btn btn-sm al-bulk-nosched" href="#/assets/unscheduled"
      title="${n} active asset(s) have no schedule">${icon('cal','i')}No Schedule <b>${n}</b></a>`;
}
/* the same row on the Unscheduled page: Add Schedules sits beside Filter */
function alAddSchedHtml(){
  if(!AL_UNSCHED) return '';
  const n = ALV.sel.size;
  return `<button class="btn btn-sm btn-primary" data-act="al-addsched"
      title="${n ? 'Add schedules to the ' + n + ' selected asset(s)' : 'Select one or more assets first'}">
      ${icon('plus','i')}Add Schedules</button>`;
}
function alPageBody(){
  return `<div class="card" id="alWrap">
    <div class="al-bar">
      <div class="al-left">
        ${AL_UNSCHED ? '' : `<div class="pm-pills">
          <button class="pm-pill ${ALV.tab==='all'?'on':''}" data-act="al-tab" data-t="all">
            All <span class="pm-cnt">${alPillCount('all')}</span></button>
          <button class="pm-pill ${ALV.tab==='active'?'on':''}" data-act="al-tab" data-t="active">
            Active <span class="pm-cnt">${alPillCount('active')}</span></button>
          <button class="pm-pill ${ALV.tab==='inactive'?'on':''}" data-act="al-tab" data-t="inactive">
            Inactive <span class="pm-cnt">${alPillCount('inactive')}</span></button>
        </div>`}
        <div class="al-menu-wrap">
          <button class="pm-pill status al-listbtn ${ALV.site?'on':''}" data-act="al-menu">${icon('filter','i')}<span>List</span>${icon('chev','i')}</button>
          ${alMenuHtml()}
        </div>
      </div>
      <div class="al-right">
        ${alNoSchedHtml()}
        ${alBulkHtml()}
        ${AL_UNSCHED ? alAddSchedHtml() : `<button class="btn btn-sm" disabled aria-disabled="true">${icon('qr','i')}Generate QR Code</button>
        ${ieWrapHtml()}`}
        <button class="btn btn-sm${alFilterOn()?' pm-filter has':''}" data-act="al-filter">${icon('filter','i')}Filter${alFilterOn()?'<span class="pm-fdot"></span>':''}</button>
      </div>
    </div>
    ${alChips()}
    <div class="al-sub">
      <label class="set-bar">Show
        <select class="inp-mini" data-al-size>${[16,25,50,100].map(x=>`<option ${x===ALV.size?'selected':''}>${x}</option>`).join('')}</select>
        entries</label>
      <div class="al-search">
        <span>Search:</span>
        <select class="inp-mini" data-al-field>
          ${AL_FIELDS.map(f=>`<option ${f===ALV.field?'selected':''}>${esc(f)}</option>`).join('')}</select>
        <input class="inp-mini" data-al-q value="${esc(ALV.q)}" style="width:230px">
      </div>
    </div>
    <div id="alTable">${alTableHtml()}</div>
  </div>`;
}
function refreshAl(){ const w = document.getElementById('alWrap'); if(w) w.outerHTML = alPageBody(); }
/* keep the bar and the header box in step while a selection is being built */
function alSyncBulk(){
  const n = ALV.sel.size;
  const bulkBtn = document.querySelector('[data-act="al-bulk"]');
  if(bulkBtn){
    bulkBtn.title = n ? 'Set the selected asset(s) to ' + bulkBtn.dataset.st
                      : 'Select one or more assets to change their status';
  }
  const addBtn = document.querySelector('[data-act="al-addsched"]');
  if(addBtn){
    addBtn.title = n ? 'Add schedules to the ' + n + ' selected asset(s)' : 'Select one or more assets first';
  }
  const head = document.querySelector('[data-act="al-check-all"]');
  if(head){
    const rows = alRows().slice((ALV.page-1)*ALV.size, (ALV.page-1)*ALV.size + ALV.size);
    const allOn = rows.length > 0 && rows.every(r=>ALV.sel.has(r.no));
    head.checked = allOn;
    head.indeterminate = !allOn && rows.some(r=>ALV.sel.has(r.no));
  }
}
function refreshAlTable(){ const t = document.getElementById('alTable'); if(t) t.innerHTML = alTableHtml(); }
function alOpenFilter(){ flOpen('assets'); }
function alApplyFilter(){ flApply(); }
function handleAlAct(el){
  const act = el.dataset.act;
  switch(act){
    case 'al-tab': { ALV.tab = el.dataset.t; ALV.page = 1; ALV.menu = false; ALV.sel.clear(); refreshAl(); break; }
    case 'al-sort': { ALV.sort = ALV.sort==='desc' ? 'asc' : 'desc'; ALV.page = 1; refreshAlTable(); break; }
    case 'al-menu': { ALV.menu = !ALV.menu; refreshAl(); break; }
    case 'al-site': { ALV.site = el.dataset.s; ALV.menu = false; ALV.page = 1; ALV.sel.clear(); refreshAl(); break; }
    case 'al-page': { ALV.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshAlTable(); break; }
    case 'al-filter': { alOpenFilter(); break; }
    case 'al-ie': { IEV.open = !IEV.open; repaintIe(); break; }
    case 'al-ie-pick': {
      IEV.open = false; repaintIe();
      if(el.dataset.k === 'excel') exOpen();
      else if(el.dataset.k === 'replace') ieReplacePick();
      else if(el.dataset.k === 'add') ieBulkPick();
      break;
    }
    case 'al-apply': { alApplyFilter(); break; }
    case 'al-addsched': {
      if(!ALV.sel.size){ toast('Select at least one asset first'); break; }
      location.hash = '#/assets/unscheduled/add';
      break;
    }
    case 'al-check': {
      if(el.checked) ALV.sel.add(el.dataset.no); else ALV.sel.delete(el.dataset.no);
      alSyncBulk(); break;
    }
    case 'al-check-all': {
      const rows = alRows().slice((ALV.page-1)*ALV.size, (ALV.page-1)*ALV.size + ALV.size);
      const allOn = rows.length > 0 && rows.every(r=>ALV.sel.has(r.no));
      const want = allOn ? false : !!el.checked;      /* a fully selected page always clears */
      rows.forEach(r=>{ if(want) ALV.sel.add(r.no); else ALV.sel.delete(r.no); });
      refreshAlTable(); break;
    }
    case 'al-bulk': {
      const to = el.dataset.st;
      const nos = [...ALV.sel];
      if(!nos.length){ toast('Select at least one asset first'); break; }
      const n = alSetStatus(nos, to);
      ALV.sel.clear();
      if(AL_UNSCHED) render(); else refreshAl();
      toast(n + ' asset(s) set to ' + to);
      break;
    }
    default: break;
  }
}
function assetsList(){
  AL_UNSCHED = false;                  /* the list, not the Unscheduled page it opens */
  ALV.page = ALV.page || 1;
  return pageHead({crumb:['Assets','List'], title:'Assets', sub:'List of Assets',
    body: alPageBody()});
}
const AN_REQ = [['no','Asset No'],['name','Asset Name'],['sec','Asset Section'],
                ['loc','Asset Location'],['site','System Site'],['grp','Asset Group']];
const ANV = { site:'', loc:'', sec:'', no:'', name:'', grp:'', caption:'', files:[], status:'Active',
  atype:'', acq:TODAY, exp:'', expd:'', altNo:'', altName:'', model:'', serial:'', supplier:'',
  supplierSince:'', scan:'', mfr:'', brand:'', origin:'', possession:'', critical:'', remarks:'' };
/* the asset the Edit Asset page is working on, and the New Asset draft parked
   while the same form is borrowed for editing */
const ANED = { no:null, name:'', status:'', acq:'' };
let ANV_DRAFT = null;
let AN_VERB = 'Add';   // "…saved to Assets Setting when you press Add / Update"
/* everything the Asset Information + Technical Information panels hold, per asset.
   A key that is present (even '') wins over the derived default, so a cleared field stays cleared. */
const ASSET_META = {};
const AN_META_KEYS = ['atype','acq','exp','expd','altNo','altName','model','serial','supplier',
  'supplierSince','scan','mfr','brand','origin','possession','critical','remarks'];
const AN_META_LABEL = {atype:'Asset Type', acq:'Acquired Date', exp:'Expiration / Renewal Date',
  expd:'Expired Date', altNo:'Alternate Asset No', altName:'Alternate Asset Name', model:'Model Number',
  serial:'Serial Number', supplier:'Supplier', supplierSince:'Supplier Since', scan:'Scan Code',
  mfr:'Manufacturer', brand:'Brand', origin:'Origin Country', possession:'Possession',
  critical:'Criticality Code', remarks:'Remarks'};
function anAssetRec(no){
  return ASSETS.find(x=>x.no===no)
    || (typeof alFindAsset === 'function' ? alFindAsset(no) : null)
    || {no:no};
}
function adAcq(a){
  if(a && a.acq) return a.acq;
  const hs = adHash((a && a.no) || '');
  return new Date(Date.parse('2026-01-20T00:00:00') - (hs % 2400)*86400000).toISOString().slice(0,10);
}
function anMetaDefaults(no, rec){
  const a = rec || anAssetRec(no);
  const hs = adHash(a.no || no || '');
  const site = (typeof alSiteName === 'function' ? alSiteName(a.site || '') : '') || '';
  return {
    atype: a.type || 'Contractual',
    acq: adAcq(a),
    exp: '', expd: '',
    altNo: '1',
    altName: String(a.no || no || '').split('-')[0] || '',
    model: a.model || '',
    serial: a.serial || '',
    supplier: site ? (site + ' ' + (a.group || '')).trim() : '',
    supplierSince: site ? (MON[hs % 12] + ' ' + (2019 + (hs % 7))) : '',
    scan: a.no || no || '',
    mfr: a.make || '',
    brand: '', origin: '', possession: '', critical: '', remarks: ''
  };
}
function anMetaView(no, rec){
  const k = String(no || '');
  const d = anMetaDefaults(k, rec), m = ASSET_META[k] || {}, out = {};
  Object.keys(d).forEach(key=>{ out[key] = (key in m) ? (m[key] || '') : d[key]; });
  return out;
}
function anMetaSave(no, values){
  const k = String(no || '');
  if(!k) return;
  ASSET_META[k] = Object.assign({}, values);
}
/* commit a typed date into ANV and the hidden native input — no re-render, so the caret stays */
function anTypedDate(el, onlyWhenComplete){
  const key = el.dataset.anDate;
  const raw = String(el.value || '').trim();
  if(onlyWhenComplete && !/^\d{1,2}[\/\-.]\d{1,2}[\/\-.](\d{4})$/.test(raw)) return false;
  const iso = schParseDate(raw);
  if(iso === null){ toast('Type the date as DD/MM/YYYY'); el.value = schDmy(ANV[key] || ''); return false; }
  ANV[key] = iso;
  const wrap = el.closest('.as-date');
  const nat = wrap ? wrap.querySelector('.as-date-native') : null;
  if(nat) nat.value = iso;
  return true;
}
function anMetaCollect(){
  const out = {};
  AN_META_KEYS.forEach(k=>{ out[k] = String(ANV[k]===undefined ? '' : ANV[k]).trim(); });
  return out;
} 
function anGroups(){
  return [...new Set([...AL_GROUPS, ...ASSETS.map(a=>a.group).filter(Boolean), ...asGroupNames()])].sort();
}
/* values maintained in Settings → Assets (only present once the script has initialised them) */
function asGroupNames(){
  try { return AS_ROWS.group.map(r=>r.n).filter(Boolean); } catch(e){ return []; }
}
function asLocNamesFor(site){
  if(!site) return [];
  try { return AS_ROWS.location.filter(r=>r.site===site).map(r=>r.n).filter(Boolean); } catch(e){ return []; }
}
function asSecNamesFor(site, loc){
  if(!site || !loc) return [];
  try {
    const r = AS_ROWS.location.find(x=>x.site===site && x.n.toLowerCase()===loc.toLowerCase());
    return r ? (r.secs||[]).slice() : [];
  } catch(e){ return []; }
}
/* System Site values come from Settings → General → Project Sites */
function anSiteNames(){ return GS_SITES.map(s=>s.n).filter(Boolean); }
function anSiteCode(name){ return name ? npmSiteKey(name) : ''; }
/* locations are only the ones assets already sit in at that system site */
function anLocsFor(siteName){
  const code = anSiteCode(siteName);
  if(!code) return [];
  return [...new Set([...ASSET_ROWS.filter(r=>r.site===code).map(r=>r.loc).filter(Boolean),
    ...asLocNamesFor(siteName)])].sort();
}
/* sections are only the ones assets sit in at that site + location */
function anSecsFor(siteName, loc){
  const code = anSiteCode(siteName);
  if(!code || !loc) return [];
  return [...new Set([...ASSET_ROWS.filter(r=>r.site===code && r.loc===loc).map(r=>r.sec).filter(Boolean),
    ...asSecNamesFor(siteName, loc)])].sort();
}
/* ---- searchable pickers that can also take a brand-new value (finalised on Add) ---- */
const ANC = { open:'', q:{loc:'', sec:'', grp:''}, pend:{loc:'', sec:'', grp:''} };
const AN_KIND = { loc:'location', sec:'section', grp:'group' };
function anComboOptions(field){
  if(field==='loc') return anLocsFor(ANV.site);
  if(field==='sec') return anSecsFor(ANV.site, ANV.loc);
  return anGroups();
}
function anPopRows(field){
  const list = anComboOptions(field);
  const typed = (ANC.q[field]||'').trim();
  const q = typed.toLowerCase();
  const hit = list.filter(o=>!q || o.toLowerCase().includes(q));
  let rows = hit.map(o=>`<div class="an-opt ${ANV[field]===o?'on':''}" data-act="an-pick" data-field="${field}" data-v="${esc(o)}">
      <span>${esc(o)}</span>${ANV[field]===o?'<b>✓</b>':''}</div>`).join('');
  if(typed && !list.some(o=>o.toLowerCase()===q))
    rows += `<div class="an-opt as-new" data-act="an-create" data-field="${field}" data-v="${esc(typed)}">+ Add “${esc(typed)}” as a new ${AN_KIND[field]}</div>`;
  if(!rows) rows = `<div class="an-opt none">${list.length ? 'No match' : 'Nothing to pick yet'}</div>`;
  return rows;
}
function anCombo(field, placeholder, disabled, hint){
  const val = ANV[field] || '';
  const open = ANC.open === field;
  return `<div class="an-combo ${open?'on':''}" data-combo="${field}">
      <input class="inp an-combo-inp" id="anInp-${field}" data-act="an-combo" data-combo-inp="${field}" data-field="${field}"
        value="${esc(val)}" placeholder="${esc(disabled ? hint : placeholder)}" autocomplete="off" ${disabled?'disabled':''}>
      <span class="an-combo-car">▾</span>
      <div class="an-pop" id="anPop-${field}" ${open?'':'hidden'}>${anPopRows(field)}</div>
    </div>
    <div class="an-pendline" id="anPend-${field}" ${ANC.pend[field] && ANC.pend[field]===val ? '' : 'hidden'}>
      New ${AN_KIND[field]} — saved to Assets Setting when you press ${AN_VERB}</div>`;
}
function anSyncCombos(){
  ['loc','sec','grp'].forEach(f=>{
    const wrap = document.querySelector('.an-combo[data-combo="'+f+'"]');
    const pop = document.getElementById('anPop-'+f);
    if(!wrap || !pop) return;
    const open = ANC.open === f;
    pop.hidden = !open;
    wrap.classList.toggle('on', open);
    if(open) pop.innerHTML = anPopRows(f);
  });
}
function anPendHints(){
  ['loc','sec','grp'].forEach(f=>{
    const el = document.getElementById('anPend-'+f);
    if(el) el.hidden = !(ANC.pend[f] && ANC.pend[f]===ANV[f]);
  });
}
/* the new values only reach Settings → Assets when the asset itself is added */
function anCommitSettings(){
  if(typeof AS_ROWS === 'undefined') return [];
  const saved = [];
  const grp = String(ANV.grp||'').trim(), loc = String(ANV.loc||'').trim(), sec = String(ANV.sec||'').trim(), site = ANV.site;
  if(grp && !AS_ROWS.group.some(r=>r.n.toLowerCase()===grp.toLowerCase())){
    AS_ROWS.group.push({id:'as'+(++AS_SEQ), n:grp, r:''}); saved.push(grp);
  }
  if(loc){
    let row = AS_ROWS.location.find(r=>r.site===site && r.n.toLowerCase()===loc.toLowerCase());
    if(!row){ row = {id:'as'+(++AS_SEQ), n:loc, site:site, secs:[], r:''}; AS_ROWS.location.push(row); saved.push(loc); }
    if(sec && !(row.secs||[]).some(x=>x.toLowerCase()===sec.toLowerCase())){ row.secs.push(sec); saved.push(sec); }
  }
  ANC.pend = {loc:'', sec:'', grp:''};
  return saved;
}
/* a Day/Month/Year box with the native calendar behind it — the same contract as the schedule page */
function anDate(key, iso, label){
  return `<span class="as-date">
      <input class="inp as-date-txt" value="${esc(schDmy(iso || ''))}" placeholder="DD/MM/YYYY"
        data-an-date="${key}" autocomplete="off" aria-label="${esc(label)} date, day/month/year">
      <button type="button" class="as-cal" data-act="an-pick-date" data-f="${key}" title="Open the calendar"
        aria-label="Open the calendar">${icon('cal','i')}</button>
      <input class="as-date-native" type="date" tabindex="-1" aria-hidden="true"
        data-an-native="${key}" value="${esc(iso || '')}">
    </span>`;
}
/* the Asset Type values come from Settings → Assets → Asset Type */
function asTypeNames(){
  try { return AS_ROWS.atype.map(r=>r.n).filter(Boolean); }
  catch(e){ return ['CONTRACTUAL','NON-CONTRACTUAL']; }
}
function anTypeMatch(v){
  const hit = asTypeNames().find(n=>n.toLowerCase() === String(v||'').toLowerCase());
  return hit || v || '';
}
function anTile(label, control, wide){
  return `<div class="an-f${wide ? ' wide' : ''}"><label>${esc(label)}</label>${control}</div>`;
}
function anStatusNorm(v){ return /^in/i.test(String(v || '')) ? 'In-Active' : 'Active'; }
function anRow(label, control, req){
  return `<div class="an-row"><label for="">${esc(label)}${req?'<span class="an-req">**</span>':''}</label>
    <span class="cl">:</span><div>${control}</div></div>`;
}
/* the three panels are shared: New Asset registers a unit, Edit Asset reworks one */
function anPanels(statusLabel, acqLabel, canStatus){
  const sites = anSiteNames();
  const selv  = (list, val) => list.map(v=>`<option value="${esc(v)}" ${v===val?'selected':''}>${esc(v)}</option>`).join('');
  const detail = `
    <div class="card">
      <div class="card-h"><h3>${icon('clip','i')}Asset Details</h3></div>
      <div class="an-body">
        ${anRow('System Site',`<select class="inp" data-an="site"><option value="">--</option>${selv(sites, ANV.site)}</select>`,true)}
        ${anRow('Asset Location', anCombo('loc','Search or type a new location', !ANV.site, 'Pick a system site first'), true)}
        ${anRow('Asset Section', anCombo('sec','Search or type a new section', !ANV.loc, 'Pick a location first'), true)}
        ${anRow('Asset No',`<input class="inp" data-an="no" value="${esc(ANV.no)}" placeholder="e.g. SUNWAY-AHU-014">`,true)}
        ${anRow('Asset Name',`<input class="inp" data-an="name" value="${esc(ANV.name)}" placeholder="e.g. AHU Level 14 West">`,true)}
        ${anRow('Asset Group', anCombo('grp','Search or type a new group', false, ''), true)}
      </div>
    </div>`;
  const typeNames = asTypeNames();
  const info = `
    <div class="card">
      <div class="card-h"><h3>${icon('edit','i')}Asset Information</h3></div>
      <div class="an-body">
        ${anRow('Status', canStatus
          ? `<select class="inp" data-an="status">${['Active','In-Active'].map(x=>
              `<option ${anStatusNorm(ANV.status)===x?'selected':''}>${x}</option>`).join('')}</select>`
          : `<input class="inp" value="${esc(statusLabel||'Active')}" readonly data-an-ro="status">`)}
        ${anRow('Asset Type',`<select class="inp" data-an="atype">
            <option value="">--</option>
            ${typeNames.map(n=>`<option value="${esc(n)}" ${anTypeMatch(ANV.atype)===n?'selected':''}>${esc(n)}</option>`).join('')}</select>`)}
        ${anRow('Acquired Date', anDate('acq', ANV.acq, 'Acquired'), false)}
        ${anRow('Expiration / Renewal Date', anDate('exp', ANV.exp, 'Expiration or renewal'), false)}
        ${anRow('Expired Date', anDate('expd', ANV.expd, 'Expired'), false)}
        <div class="an-opt">Optional — leave any of these blank.</div>
      </div>
    </div>`;
  const f = (key, label, ph, wide) => anTile(label,
    `<input class="inp" data-an="${key}" value="${esc(ANV[key] || '')}" placeholder="${esc(ph || '')}" autocomplete="off">`, wide);
  const tech = `
    <div class="card">
      <div class="card-h"><h3>${icon('cog','i')}Technical Information</h3></div>
      <div class="an-body">
        <div class="an-fgrid">
          ${f('altNo','Alternate Asset No','e.g. 1')}
          ${f('altName','Alternate Asset Name','e.g. SUNWAY')}
          ${f('model','Model Number','e.g. NB80-200')}
          ${f('serial','Serial Number','e.g. GF-778120')}
          ${f('supplier','Supplier','e.g. Sunway CHWP')}
          ${f('supplierSince','Supplier Since','e.g. Oct 2024')}
          ${f('scan','Scan Code','e.g. SUNWAY-CHWP-007')}
          ${f('mfr','Manufacturer','e.g. Grundfos')}
          ${f('brand','Brand','')}
          ${f('origin','Origin Country','')}
          ${f('possession','Possession','')}
          ${f('critical','Criticality Code','')}
          ${f('remarks','Remarks','', true)}
        </div>
        <div class="an-opt">All fields are optional.</div>
      </div>
    </div>`;
  const docs = `
    <div class="card">
      <div class="card-h"><h3>${icon('file','i')}Documents &amp; Attachments</h3></div>
      <div class="an-body">
        <div class="an-cap">Caption</div>
        <input class="inp" data-an="caption" value="${esc(ANV.caption)}" placeholder="Optional" style="width:100%;margin-bottom:10px">
        <label class="drop an-drop"><input type="file" multiple data-an="files" style="display:none">
          <span style="font-size:12px">${icon('upload','i')} &nbsp;<b>Click</b> or drag to upload (multiple files)</span></label>
        <div class="an-files" id="anFiles">No files selected</div>
        <div style="margin-top:10px"><button class="btn btn-primary btn-sm" data-act="an-upload" style="width:100%;justify-content:center">
          ${icon('upload','i')}Upload</button></div>
      </div>
    </div>`;
  return {detail, info, tech, docs};
}
function assetNew(){
  AN_VERB = 'Add';
  const {detail, info, tech, docs} = anPanels();
  return pageHead({crumb:['Assets','New Asset'], title:'New Asset',
    sub:'Register a unit against a system site, location and section.',
    body:`<div class="an-cols"><div>${detail}${info}</div>${tech}${docs}</div>
      <div class="an-foot">
        <button class="btn btn-primary an-add" data-act="an-add" ${AN_REQ.some(([k])=>!String(ANV[k]||'').trim())?'disabled':''}>Add</button>
        <div class="an-miss" id="anMiss">${(()=>{const m=AN_REQ.filter(([k])=>!String(ANV[k]||'').trim()).map(r=>r[1]);
          return m.length ? 'Missing: '+m.join(', ') : 'All required fields are filled — Add is enabled.';})()}</div>
      </div>`});
}

/* ---------------- Edit Asset ---------------- */
function anSiteNameForCode(code){
  if(!code) return '';
  const hit = (typeof GS_SITES !== 'undefined' ? GS_SITES : []).find(s=>anSiteCode(s.n)===code);
  if(hit) return hit.n;
  const site = SITES.find(s=>s.code===code);
  return site ? site.name : code;
}
/* a fresh New Asset form: every field empty, Status Active, Acquired Date = the device's date.
   Runs once each time the page is opened, so a previously visited asset never leaks into it. */
let AN_NEW = false;
function anEnterNew(){
  if(AN_NEW) return;
  AN_NEW = true;
  anLeaveEdit();                       /* drop any edit session and its parked draft */
  ANV_DRAFT = null;
  Object.keys(ANV).forEach(k=>{ if(k !== 'files') ANV[k] = ''; });
  ANV.files = [];
  ANV.status = 'Active';
  ANV.acq = alToday();
  ANC.open = ''; ANC.pend = {loc:'', sec:'', grp:''};
  AN_VERB = 'Add';
}
function anEnterEdit(no){
  if(ANED.no === no) return;
  const a = ASSETS.find(x=>x.no===no);
  const row = (typeof ASSET_ROWS !== 'undefined') ? ASSET_ROWS.find(x=>x.no===no) : null;
  const rec = a || (row ? {no:row.no, name:row.name, site:row.site, loc:row.loc, sec:row.sec,
                            group:row.grp, status:(row.st==='ACTIVE'?'Active':'In-Active'), acq:row.upd}
                        : alFindAsset(no));
  const meta = anMetaView(no, rec);
  if(ANED.no === null) ANV_DRAFT = Object.assign({}, ANV, {files:[...(ANV.files||[])]});
  ANED.no = no;
  ANED.name = rec.name || no;
  ANED.status = anStatusNorm(rec.status || 'Active');
  ANED.acq = meta.acq || TODAY;
  Object.assign(ANV, {
    site: anSiteNameForCode(rec.site), loc: rec.loc || '', sec: rec.sec || '',
    no: rec.no || no, name: rec.name || '', grp: rec.group || '', caption: '', files: [],
    status: anStatusNorm(rec.status || 'Active')
  }, meta);
  ANC.open = '';
  ANC.q = {loc:ANV.loc, sec:ANV.sec, grp:ANV.grp};
  ANC.pend = {loc:'', sec:'', grp:''};
}
function anLeaveEdit(){
  if(ANED.no === null) return;
  ANED.no = null; ANED.name = ''; ANED.status = ''; ANED.acq = '';
  if(ANV_DRAFT){ Object.assign(ANV, ANV_DRAFT); ANV_DRAFT = null; }
  ANV.status = 'Active';            /* a new asset always starts Active */
  ANC.open = ''; ANC.pend = {loc:'', sec:'', grp:''};
  closeAdDelete();
}
function assetEditPage(no){
  anEnterEdit(no);
  AN_VERB = 'Update';
  const {detail, info, tech, docs} = anPanels(ANED.status, pmDmy(ANED.acq), true);
  return pageHead({crumb:['Assets','List','Detail','Edit'], crumbStyle:'slash', title:'Edit Asset',
    sub:'Update the asset details, or remove the asset from the register.',
    body:`<div class="an-cols"><div>${detail}${info}</div>${tech}${docs}</div>
      <div class="an-foot">
        <div class="an-foot-row">
          <button class="btn btn-ok an-pill" data-act="an-update">Update</button>
          <button class="btn btn-bad an-pill" data-act="an-delete">Delete</button>
        </div>
        <div class="an-note">Note : Any changes on asset will not affect current work order.</div>
      </div>`});
}
function anUpdateAsset(){
  const miss = anMissing();
  if(miss.length){ toast('Missing: ' + miss.join(', ')); return; }
  const oldNo = ANED.no;
  if(!oldNo) return;
  const no = String(ANV.no || '').trim();
  const name = String(ANV.name || '').trim();
  /* the asset itself is not a duplicate of itself */
  const why = anCheckAsset(no, name, oldNo);
  if(why){ toast(why + ' — nothing was saved'); return; }
  const siteCode = anSiteCode(ANV.site) || 'HQ';
  const savedVals = anCommitSettings();
  alogList(oldNo);                  /* the registration entry keeps the name the asset had */
  const metaWas = anMetaView(oldNo);
  const meta = anMetaCollect();
  if(oldNo !== no) delete ASSET_META[oldNo];
  anMetaSave(no, meta);
  const a = ASSETS.find(x=>x.no===oldNo);
  const before = a ? {no:a.no, name:a.name, site:a.site, loc:a.loc, sec:a.sec, group:a.group, status:a.status} : null;
  const status = anStatusNorm(ANV.status);
  if(a) Object.assign(a, {no, name, site:siteCode, loc:ANV.loc, sec:ANV.sec, group:ANV.grp,
    status, type: meta.atype || a.type, acq: meta.acq || a.acq, model: meta.model || a.model,
    serial: meta.serial || a.serial, make: meta.mfr || a.make});
  ANED.status = status;
  {
    const after = {no, name, site:siteCode, loc:ANV.loc, sec:ANV.sec, group:ANV.grp};
    const lab = {no:'Asset No', name:'Asset Name', site:'System Site', loc:'Location', sec:'Section', group:'Group'};
    const diffs = before ? Object.keys(lab)
      .filter(k=>String(before[k]||'') !== String(after[k]||''))
      .map(k=>lab[k]+': "'+(before[k]||'')+'" \u2192 "'+(after[k]||'')+'"') : [];
    /* the status is tracked too */
    if(before && anStatusNorm(before.status) !== status)
      diffs.push('Status: "' + anStatusNorm(before.status) + '" \u2192 "' + status + '"');
    /* the Asset / Technical Information panels are tracked the same way */
    Object.keys(AN_META_LABEL).forEach(k=>{
      const was = String(metaWas[k]||''), now = String(meta[k]||'');
      if(was !== now){
        const show = v => /^\d{4}-\d{2}-\d{2}$/.test(v) ? schDmy(v) : v;
        diffs.push(AN_META_LABEL[k]+': "'+show(was)+'" \u2192 "'+show(now)+'"');
      }
    });
    alogAdd(no, 'Updated the asset details', diffs.length ? diffs.join('; ') : 'No field changed');
  }
  const row = (typeof ASSET_ROWS !== 'undefined') ? ASSET_ROWS.find(x=>x.no===oldNo) : null;
  if(row) Object.assign(row, {no, name, site:siteCode, loc:ANV.loc, sec:ANV.sec, grp:ANV.grp,
    st: status==='Active' ? 'ACTIVE' : 'INACTIVE'});
  alTouch(no);                       /* Last Update always follows the change */
  toast('Asset '+no+' updated' + (savedVals.length ? ' — '+savedVals.join(', ')+' saved to Assets Setting' : ''));
  anLeaveEdit();
  location.hash = '#/asset/' + encodeURIComponent(no);
}
/* delete confirmation (image-99) */
function openAdDelete(){
  closeAdDelete();
  const no = ANED.no || '';
  const el = document.createElement('div');
  el.className = 'pmr-modal-wrap';
  el.id = 'adDelModal';
  el.innerHTML = `<div class="pmr-modal-back" data-act="an-del-no"></div>
    <div class="pmr-modal" role="dialog" aria-modal="true" aria-label="Delete asset">
      <button class="pmr-modal-x" data-act="an-del-no" aria-label="Close">×</button>
      <div class="pmr-modal-ic">!</div>
      <h3>Are you sure to delete asset ${esc(no)}?</h3>
      <p>You won't be able to revert this!</p>
      <div class="pmr-modal-btns">
        <button class="btn btn-bad an-pill" data-act="an-del-yes" data-no="${esc(no)}">Yes, delete it!</button>
        <button class="btn ad-cancel an-pill" data-act="an-del-no">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>{ const m = document.getElementById('adDelModal'); if(m) m.classList.add('show'); });
}
function closeAdDelete(){
  const m = document.getElementById('adDelModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function anDeleteAsset(no){
  const raw = no || ANED.no;
  if(!raw) return;
  /* the number in the dialog may still carry an encoding, a stray space or a
     different case — match the register loosely, so Delete really deletes */
  const key = decodeSeg(raw).trim();
  const same = v => String(v == null ? '' : v).trim().toLowerCase() === key.toLowerCase();
  const real = ASSETS.findIndex(x=>x.no===raw || x.no===key || same(x.no));
  const row  = (typeof ASSET_ROWS !== 'undefined') ? ASSET_ROWS.findIndex(x=>x.no===raw || x.no===key || same(x.no)) : -1;
  if(real < 0 && row < 0){
    closeAdDelete();
    toast('Asset ' + key + ' is not in the register — nothing to delete');
    anLeaveEdit();
    location.hash = '#/assets/list';
    return;
  }
  const gone = real >= 0 ? ASSETS[real].no : ASSET_ROWS[row].no;
  if(real >= 0) ASSETS.splice(real, 1);
  if(row >= 0) ASSET_ROWS.splice(row, 1);
  if(typeof ASSET_META !== 'undefined' && ASSET_META[gone]) delete ASSET_META[gone];
  alogAdd(gone, 'Deleted the asset ' + gone + ' from the asset register');
  closeAdDelete();
  toast('Asset ' + gone + ' deleted');
  anLeaveEdit();
  location.hash = '#/assets/list';
  try { if(typeof storeSave === 'function') storeSave(); } catch(e){}
}

function anMissing(){
  const miss = [];
  AN_REQ.forEach(([k,label])=>{
    const el = document.querySelector('[data-an="'+k+'"], [data-combo-inp="'+k+'"]');
    if(!el || !String(el.value||'').trim()) miss.push(label);
  });
  return miss;
}
function refreshAnGate(){
  const miss = anMissing();
  const btn = document.querySelector('[data-act="an-add"]');
  const note = document.getElementById('anMiss');
  if(btn) btn.disabled = miss.length > 0;
  if(note){
    note.textContent = miss.length
      ? 'Missing: ' + miss.join(', ')
      : 'All required fields are filled — Add is enabled.';
    note.style.color = miss.length ? '' : '#0b7a72';
  }
}
/* ---------------- what an asset may be called, and whether it is already here ---------------- */
/* Brackets are allowed — real numbers and names carry them: AN-AHU-01 (LEFT),
   CHWP[2], PUMP {A}. Only a straight quote is refused: the address bar and every list
   link carry the number as a URL segment, and a quote in it is what once produced an
   asset that could not be opened or deleted. Brackets need no escape in a fragment. */
const AN_BAD = /["']/;
function anBadChar(v){ const m = String(v == null ? '' : v).match(AN_BAD); return m ? m[0] : ''; }
function anKey(v){ return String(v == null ? '' : v).trim().toLowerCase(); }
/* the register, plus the real rows of the list — a sample row is not an asset */
function anRegister(){
  const out = ASSETS.slice();
  if(typeof ASSET_ROWS !== 'undefined')
    ASSET_ROWS.forEach(r=>{ if(r && r.real && !out.some(a=>a.no===r.no)) out.push({no:r.no, name:r.name || ''}); });
  return out;
}
/* which of the two fields is taken, and by which asset number */
function anDuplicates(no, name, ignoreNo){
  const reg = anRegister().filter(a=>!(ignoreNo && anKey(a.no) === anKey(ignoreNo)));
  const dup = {no:'', name:''};
  if(String(no || '').trim()){
    const hit = reg.find(a=>anKey(a.no) === anKey(no));
    if(hit) dup.no = hit.no;
  }
  if(String(name || '').trim()){
    const hit = reg.find(a=>a.name && anKey(a.name) === anKey(name));
    if(hit) dup.name = hit.no;
  }
  return dup;
}
/* the field itself is marked, not just the note at the bottom of the page */
function anMarkField(key, msg){
  const el = document.querySelector('[data-an="' + key + '"], [data-combo-inp="' + key + '"]');
  if(!el) return;
  el.classList.add('an-bad');
  el.setAttribute('aria-invalid', 'true');
  const host = el.parentNode;
  if(!host) return;
  let tip = host.querySelector('.an-err');
  if(!tip){ tip = document.createElement('div'); tip.className = 'an-err'; host.appendChild(tip); }
  tip.textContent = msg;
}
function anClearMarks(){
  document.querySelectorAll('.an-bad').forEach(el=>{ el.classList.remove('an-bad'); el.removeAttribute('aria-invalid'); });
  document.querySelectorAll('.an-err').forEach(el=>el.remove());
}
/* '' when the asset may be written; otherwise the fields are marked and the reason returned */
function anCheckAsset(no, name, ignoreNo){
  anClearMarks();
  const badNo = anBadChar(no), badName = anBadChar(name), dup = anDuplicates(no, name, ignoreNo);
  if(badNo)   anMarkField('no',   'Remove the quote: ' + badNo);
  if(badName) anMarkField('name', 'Remove the quote: ' + badName);
  if(dup.no)   anMarkField('no',   'Already used by ' + dup.no);
  if(dup.name) anMarkField('name', 'Already used by ' + dup.name);
  const parts = [];
  if(badNo)   parts.push('Asset No. cannot contain a quote (' + badNo + ')');
  if(badName) parts.push('Asset Name cannot contain a quote (' + badName + ')');
  if(dup.no)   parts.push('Asset No. is already used by ' + dup.no);
  if(dup.name) parts.push('Asset Name is already used by ' + dup.name);
  return parts.join(' · ');
}

function anAddAsset(){
  if(anMissing().length) return;
  const v = k => String(ANV[k]===undefined ? ((document.querySelector('[data-an="'+k+'"]')||{}).value||'') : ANV[k]);
  const no = v('no').trim(), name = v('name').trim();
  /* duplicates and impossible characters are caught before anything is written — the
     field that matches an existing asset is marked, and no row is added */
  const why = anCheckAsset(no, name, '');
  if(why){
    const note = document.getElementById('anMiss');
    if(note){ note.textContent = why + ' — nothing was added.'; note.style.color = '#b4291f'; }
    return;
  }
  const meta = anMetaCollect();
  const rec = {no, name:v('name').trim(), site:anSiteCode(v('site')) || 'HQ',
    loc:v('loc'), sec:v('sec'), group:v('grp'), type: meta.atype || 'Contractual', status:'Active',
    make: meta.mfr || '—', model: meta.model || '—', serial: meta.serial || '—',
    fn:'—', fc:'', tpl:'', acq: meta.acq || TODAY};
  anMetaSave(no, meta);
  const savedVals = anCommitSettings();
  ASSETS.unshift(rec);
  if(typeof ASSET_ROWS !== 'undefined')
    ASSET_ROWS.unshift({no:rec.no, name:rec.name, sec:rec.sec, loc:rec.loc, site:rec.site, grp:rec.group,
      upd:alToday(), updAt:alNow().at, st:'ACTIVE', badge:'', pm:0, cm:0, real:true});
  ASSET_LOGS[rec.no] = [];          /* a brand new asset has no history before this entry */
  alogAdd(rec.no, 'Add the new Asset Name: ' + rec.name + '. Asset No: ' + rec.no);
  toast('Asset '+rec.no+' added' + (savedVals.length ? ' — '+savedVals.join(', ')+' saved to Assets Setting' : ''));
  Object.assign(ANV, {site:'', loc:'', sec:'', no:'', name:'', grp:'', caption:'', files:[]});
  location.hash = '#/assets/list';
}

function assetsImport(){
  return pageHead({crumb:['Assets','Import / Export'], title:'Import & export',
    sub:'The asset master list is maintained as a spreadsheet and re-imported (MCUBE-F-OE01).',
    body:`<div class="grid g-2" style="margin-bottom:14px">
      <div class="card"><div class="card-h"><h3>${icon('dl')}Export</h3></div><div class="card-b">
        <p style="font-size:12.5px;color:var(--ink-2);margin-bottom:14px">Export the full master list or one site, edit in Excel, then re-import. This is also how bulk de-activation is done.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn" data-act="export">${icon('dl')}Export All Assets</button>
          <button class="btn" data-act="export">${icon('dl')}Export by Site</button>
          <button class="btn" data-act="export">${icon('dl')}Export Schedule (All)</button></div>
        <div class="note note-warn" style="margin-top:14px">${icon('alert')}<span><b>Bulk In-Active:</b> export → filter to the site → set <b>Status</b> to <span class="mono">In-Active</span> → import. Case matters.</span></div></div></div>
      <div class="card"><div class="card-h"><h3>${icon('upload')}Import</h3></div><div class="card-b">
        <div class="drop" style="margin-bottom:14px">${icon('upload')}<div style="margin-top:6px">Drop the asset master list (.csv / .xlsx) or tap to browse</div></div>
        <div style="font-size:11.5px;font-weight:700;margin-bottom:7px">Import rules</div>
        <div style="font-size:12px;color:var(--ink-2);line-height:1.7">
          <div>· <b style="color:var(--ink)">Type</b> must be exactly <span class="mono">Contractual</span> or <span class="mono">Non-Contractual</span></div>
          <div>· <b style="color:var(--ink)">Status</b> must be exactly <span class="mono">Active</span> or <span class="mono">In-Active</span></div>
          <div>· Existing Asset No. updates the record; new Asset No. creates one</div>
          <div>· Rows that fail validation are rejected and listed — nothing is partially written</div></div>
        <div style="display:flex;gap:8px;margin-top:14px">
          <button class="btn" data-act="export">${icon('dl')}Template</button>
          <button class="btn btn-primary" data-act="upload">${icon('upload')}Validate &amp; import</button></div></div></div>
    </div>
    <div class="card"><div class="card-h"><h3>Recent imports</h3><div class="right"><span class="sub">Last 4</span></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>File</th><th>Uploaded by</th><th>When</th><th>Created</th><th>Updated</th><th>Rejected</th><th>Result</th></tr></thead>
      <tbody>
        ${importsRows()}
      </tbody></table></div></div>`});
}
function assetsSummary(){
  const groups = [...new Set(ASSETS.map(a=>a.group))];
  return pageHead({crumb:['Assets','Summary'], title:'Asset summary',
    sub:'Counts by site, group and contractual type — the numbers a client audit asks for first.',
    body:`<div class="grid g-side">
      <div class="card"><div class="card-h"><h3>Assets by site and type</h3></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>System site</th><th>Client</th><th>Contractual</th><th>Non-Contractual</th><th>Active</th><th>In-Active</th><th>Total</th></tr></thead>
        <tbody>${SITES.map(s=>{const l=ASSETS.filter(a=>a.site===s.code);return `<tr>
          <td style="font-weight:650">${esc(s.name)}</td><td class="muted">${esc(s.client)}</td>
          <td class="num">${l.filter(a=>a.type==='Contractual').length}</td>
          <td class="num">${l.filter(a=>a.type==='Non-Contractual').length}</td>
          <td class="num">${l.filter(a=>a.status==='Active').length}</td>
          <td class="num">${l.filter(a=>a.status!=='Active').length}</td>
          <td class="num" style="font-weight:700">${l.length}</td></tr>`;}).join('')}
        <tr style="background:var(--surface-2)"><td colspan="2" style="font-weight:700">Total</td>
          <td class="num" style="font-weight:700">${ASSETS.filter(a=>a.type==='Contractual').length}</td>
          <td class="num" style="font-weight:700">${ASSETS.filter(a=>a.type!=='Contractual').length}</td>
          <td class="num" style="font-weight:700">${ASSETS.filter(a=>a.status==='Active').length}</td>
          <td class="num" style="font-weight:700">${ASSETS.filter(a=>a.status!=='Active').length}</td>
          <td class="num" style="font-weight:700">${ASSETS.length}</td></tr></tbody></table></div></div>
      <div class="card"><div class="card-h"><h3>By asset group</h3></div><div class="card-b flush">
        ${groups.map(g=>{const n=ASSETS.filter(a=>a.group===g).length;return `<div class="list-item"><span class="li-ic tint-brand">${icon('box')}</span>
          <span class="li-main"><b>${esc(g)}</b></span><div class="progress" style="width:70px"><i style="width:${n/Math.max(...groups.map(x=>ASSETS.filter(a=>a.group===x).length))*100}%;background:var(--brand)"></i></div>
          <b style="font-size:12px;margin-left:8px;width:16px;text-align:right">${n}</b></div>`;}).join('')}</div></div>
    </div>`});
}
function assetsReport(){
  return pageHead({crumb:['Assets','Report'], title:'Asset report',
    sub:'Export the asset master list with the current schedule attached.',
    actions:`<button class="btn" data-act="view-report">${icon('chart')}View Report</button><button class="btn btn-primary" data-act="export">${icon('dl')}Export Data</button>`,
    body:`<div class="card" style="margin-bottom:14px"><div class="card-b"><div class="form-grid" style="grid-template-columns:repeat(3,1fr)">
        ${fld('Sites',`<select class="inp">${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
        ${fld('Asset group',`<select class="inp"><option>All groups</option>${[...new Set(ASSETS.map(a=>a.group))].map(g=>`<option>${g}</option>`).join('')}</select>`)}
        ${fld('Include schedule',`<select class="inp"><option>Yes — with PM schedule</option><option>No — master list only</option></select>`)}
      </div></div></div>
      <div class="card">${assetsSummaryTable()}</div>`});
}
function assetsSummaryTable(){
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Asset No.</th><th>Name</th><th>Site</th><th>Group</th><th>Type</th><th>Status</th><th>Frequency</th><th>Next PM</th></tr></thead>
    <tbody>${ASSETS.map(a=>{const s=SCHEDULES.find(x=>x.asset===a.no);return `<tr data-href="#/asset/${encodeURIComponent(a.no)}">
      <td class="mono" style="font-weight:650">${esc(a.no)}</td><td>${esc(a.name)}</td><td>${esc(siteOf(a.site).name)}</td>
      <td class="muted">${esc(a.group)}</td><td class="muted">${esc(a.type)}</td><td>${assetStatusPill(a.status)}</td>
      <td class="muted">${s?esc(s.freq):'—'}</td><td class="muted">${s?fmtDate(s.next):'—'}</td></tr>`;}).join('')}</tbody></table></div>`;
}
/* ================= Asset — Detail (image-88 / image-89) ================= */
const ADV = { more:false, hide:{ info:false, tech:false } };
function adHash(s){ let x=0; for(let i=0;i<s.length;i++) x=(x*31 + s.charCodeAt(i)) % 99991; return x; }
function adQrSvg(){
  const n=13, s=100/n, dots=[]; let seed=11;
  const rnd=()=>{ seed=(seed*1103515245 + 12345) % 2147483648; return seed/2147483648; };
  const finder=(ox,oy)=>`<rect x="${ox*s+2}" y="${oy*s+2}" width="${3*s-4}" height="${3*s-4}" fill="none"
      stroke="#0e1b2c" stroke-width="${s*0.55}"/><rect x="${(ox+1)*s}" y="${(oy+1)*s}" width="${s}" height="${s}" fill="#0e1b2c"/>`;
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    if((x<3&&y<3)||(x>n-4&&y<3)||(x<3&&y>n-4)) continue;
    if(rnd() > 0.52) dots.push(`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="#0e1b2c"/>`);
  }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="display:block;width:100%;height:auto">
    ${finder(0,0)}${finder(n-3,0)}${finder(0,n-3)}${dots.join('')}</svg>`;
}
function adFacts(a){
  const V = anMetaView(a.no, a);
  const clean = v => (v===undefined || v===null || v==='' || v==='\u2014') ? '' : v;
  const dmy = v => clean(v) ? pmDmy(v) : '';
  return {
    acq: V.acq,
    info: [
      ['Asset type', clean(V.atype)],
      ['Acquired date', dmy(V.acq)],
      ['Start operational', a.status==='Active' ? dmy(V.acq) : ''],
      ['Expiration / renewal date', dmy(V.exp)],
      ['Expired date', dmy(V.expd)],
      ['Disposal date', '']
    ].map(([k,v])=>({k, v, empty:!v})),
    tech: [
      ['Alternate asset no', clean(V.altNo)],
      ['Alternate asset name', clean(V.altName)],
      ['Model number', clean(V.model)],
      ['Serial number', clean(V.serial)],
      ['Supplier', clean(V.supplier)],
      ['Supplier since', clean(V.supplierSince)],
      ['Scan code', clean(V.scan)],
      ['Manufacturer', clean(V.mfr)],
      ['Brand', clean(V.brand)],
      ['Origin country', clean(V.origin)],
      ['Possession', clean(V.possession)],
      ['Criticality code', clean(V.critical)],
      ['Remarks', clean(V.remarks)]
    ].map(([k,v])=>({k, v, empty:!v}))
  };
}
function adFieldGrid(rows, key){
  const hide = ADV.hide[key];
  const shown = hide ? rows.filter(r=>!r.empty) : rows;
  return `<div class="dtl-fgrid">${shown.map(r=>
      `<div class="dtl-f"><div class="k">${esc(r.k)}</div>
        <div class="v ${r.empty?'is-empty':''}">${r.empty ? '—' : esc(r.v)}</div></div>`).join('')}</div>
    <button class="dtl-hidebtn" data-act="dtl-hide" data-key="${key}">
      ${icon(hide?'plus':'x','i')}${hide ? 'Show empty fields' : 'Hide empty fields'}</button>`;
}
function adMoreHtml(){
  const item = (ic,label)=>`<button class="al-mi" data-act="dtl-more-item" data-n="${esc(label)}">
      ${icon(ic,'i')}${esc(label)}</button>`;
  return `<div class="dtl-more-menu ${ADV.more?'show':''}" id="adMore">
      <div class="al-msect">ASSET PAGES</div>
      ${item('arrow','Movement')}
      ${item('link','Asset Relation')}
      ${item('layers','Spare Part')}
      ${item('gauge','Meters')}
      <div class="dtl-more-rule"></div>
      <div class="al-msect">TOOLS &amp; DATA</div>
      ${item('bell','Notification')}
      ${item('alert','Unresolved Findings')}
    </div>`;
}
function assetDetail(no){
  const a = ASSETS.find(x=>x.no===no) || alFindAsset(no) || ASSETS[0];
  const F = adFacts(a);
  const hist = WOS.filter(w=>w.asset===a.no);
  const bd = hist.filter(w=>/corrective|^cm$/i.test(w.type||'') || /^CM/i.test(w.no||'')).length;
  const siteN = alSiteName(a.site || '') || siteOf(a.site||'').name || '—';
  const assetName = a.name || a.no;
  const assetStatus = assetStatusOf(a);
  const isActive = assetStatus === 'Active';
  const meta = (k, ic, v) => `<div class="dtl-mi"><div class="k">${icon(ic,'i')}${esc(k)}</div>
      <div class="v ${v?'':'is-empty'}">${v ? esc(v) : '—'}</div></div>`;
  return `<div class="page">
    <div class="crumb">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'], ['List','#/assets/list'], ['Detail', null]])}</div>
    <div class="dtl-bar">
      <a class="dtl-exit" href="#/assets/list"><span style="font-size:13px;line-height:1">&#8592;</span>Exit</a>
      ${schTabs(a, 'general')}
      <div class="dtl-actions">
        <button class="btn btn-sm ${isActive ? 'al-bulk-off' : 'al-bulk-on'}" data-act="ad-status"
          data-no="${esc(a.no)}" data-to="${isActive ? 'In-Active' : 'Active'}"
          title="${isActive ? 'Stop this asset from generating new PMs' : 'Let this asset generate PMs again'}"
          >${icon(isActive ? 'pause' : 'play','i')}Set ${isActive ? 'Inactive' : 'Active'}</button>
        <button class="btn btn-sm btn-primary" disabled>${icon('wrench','i')}New CM</button>
        <a class="btn btn-sm" href="#/preventive/new/${encodeURIComponent(a.no)}">${icon('plus','i')}New PM</a>
        <button class="btn btn-sm" data-act="ad-edit" data-no="${esc(a.no)}">${icon('edit','i')}Edit</button>
        <button class="dtl-round" disabled title="Print asset label">${icon('printer','i')}</button>
      </div>
    </div>

    <div class="card dtl-hero">
      <div class="dtl-hero-l">
        <div class="dtl-title"><span class="dtl-av">${icon('box','i')}</span><h2>${esc(a.no)}</h2></div>
        ${a.name && a.name !== a.no ? `<div class="dtl-name">${esc(a.name)}</div>` : ''}
        <div class="dtl-chips">
          <button class="dtl-chip teal ad-copy" data-act="ad-copy" data-v="${esc(assetName)}"
            title="Copy the asset name">${icon('copy','i')}${esc(assetName)}</button>
          <span class="dtl-chip ${isActive ? 'ok' : 'off'}" data-status="${esc(assetStatus)}">
            ${icon(isActive ? 'check' : 'pause','i')}${esc(assetStatus)}</span>
        </div>
        <div class="dtl-chips">
          <button class="dtl-chip teal ad-loc" data-act="ad-loc"
            title="${esc(siteN)} &middot; ${esc(a.loc||'—')} &middot; ${esc(a.sec||'—')} &middot; ${esc(assetName)}">
            ${icon('layers','i')}${esc(siteN)} &middot; ${esc(a.loc||'—')} &middot; ${esc(a.sec||'—')} &middot; ${esc(assetName)}
            <span class="ext">&#8599;</span></button>
        </div>
      </div>
      <div class="dtl-meta">
        ${meta('System site','layers', a.site ? siteN : '')}
        ${meta('Asset location','grid', a.loc)}
        ${meta('Asset section','box', a.sec)}
        ${meta('Asset group','box', a.group)}
      </div>
      <div class="dtl-qr" aria-disabled="true" title="QR scan is disabled in this demo">
        <div class="qr">${adQrSvg()}</div><div class="cap">Scan to view</div>
      </div>
    </div>

    <div class="card dtl-ov">
      <div style="padding:12px 18px 0"><div class="dtl-eyebrow">Asset overview</div></div>
      <div class="dtl-ov-h">
        <h3>${icon('clip','i')}Asset Summary</h3>
        <div class="right">${bd===0 ? `<span class="dtl-ok">${icon('check','i')}Running Well</span>` :
          `<span class="dtl-ok" style="background:#fdeceb;color:#b4291f">${icon('alert','i')}Attention</span>`}</div>
      </div>
      <div class="dtl-ov-b">${bd} breakdown(s) in the last 12 months</div>
      <div class="dtl-todo">
        <div class="t">What to do</div>
        <ol><li>Fill these in on the asset record.</li></ol>
        <div class="m">Missing: purchase date.</div>
        <div class="m">Based on rules from your PM and CM records.</div>
      </div>
      <div class="dtl-ov-f">
        <button class="dtl-ghost" disabled>Show Details (3 facts &middot; 5 related assets)</button>
      </div>
    </div>

    <div class="dtl-cols">
      <div class="card">
        <div class="dtl-card-h"><div class="dtl-eyebrow">Asset details &amp; timeline</div>
          <h3>${icon('clip','i')}Asset Information</h3></div>
        ${adFieldGrid(F.info,'info')}
      </div>
      <div class="card">
        <div class="dtl-card-h"><div class="dtl-eyebrow">Specifications</div>
          <h3>${icon('cog','i')}Technical Information</h3></div>
        ${adFieldGrid(F.tech,'tech')}
      </div>
      <div>
        <div class="card">
          <div class="dtl-card-h"><h3>${icon('cam','i')}Asset Images</h3></div>
          <div class="dtl-empty">No images yet &middot; <button disabled>Add in Edit</button></div>
        </div>
        <div class="card">
          <div class="dtl-card-h"><h3>${icon('file','i')}Documents &amp; Attachments</h3></div>
          <div class="dtl-empty">Nothing attached to this asset.</div>
        </div>
      </div>
    </div></div>`;
}
function handleAdAct(el){
  switch(el.dataset.act){
    case 'dtl-tab': {
      const no = el.dataset.no || '';
      if(el.dataset.t==='maintenance') location.hash = '#/asset/'+encodeURIComponent(no)+'/maintenance';
      else if(el.dataset.t==='general') location.hash = '#/asset/'+encodeURIComponent(no);
      else render();
      break;
    }
    /* ---- Asset Logs ---- */
    case 'alog-view': {
      STATE.alogTable = !STATE.alogTable; refreshAlog(); break;
    }
    case 'alog-page': {
      STATE.alogPage = Math.max(1, parseInt(el.dataset.p,10)||1); refreshAlog(); break;
    }
    /* ---- Asset Schedule ---- */
    case 'sch-pick': {
      const wrap = el.closest('.as-date');
      const nat = wrap ? wrap.querySelector('.as-date-native') : null;
      if(!nat) break;
      try{
        if(typeof nat.showPicker === 'function') nat.showPicker();
        else { nat.focus(); nat.click(); }
      }catch(_){ try{ nat.focus(); }catch(__){} }
      break;
    }
    case 'sch-rmtype': {
      const k = el.dataset.k;
      SCHD.items = SCHD.items.filter(it=>it.k!==k);
      renderKeepScroll(); break;
    }
    case 'sch-del': {
      const k = el.dataset.k;
      SCHD.items = SCHD.items.filter(it=>it.k!==k);
      renderKeepScroll(); toast(k + ' schedule removed'); break;
    }
    case 'sch-addtask': {
      const it = SCHD.items.find(x=>x.k===el.dataset.k);
      if(it){ it.tasks.push({x:'', type:'Description', opt:'', attach:'', req:false}); renderKeepScroll(); }
      break;
    }
    case 'sch-rmtask': {
      const it = SCHD.items.find(x=>x.k===el.dataset.k);
      const i = parseInt(el.dataset.i,10);
      if(it && it.tasks[i] !== undefined){ it.tasks.splice(i,1); renderKeepScroll(); }
      break;
    }
    case 'sch-clearopt': {
      const it = SCHD.items.find(x=>x.k===el.dataset.k);
      const i = parseInt(el.dataset.i,10);
      if(it && it.tasks[i]){ it.tasks[i].opt=''; renderKeepScroll(); }
      break;
    }
    case 'sch-genpm': {
      schGenPm(el.dataset.no || (currentRoute().sec || ''), el.dataset.k || '');
      break;
    }
    case 'sch-showcl': {
      const no = (currentRoute().sec || '');
      const it = (SCH_DATA[no] || []).find(x=>x.k===el.dataset.k);
      if(it){ it.open = !it.open; renderKeepScroll(); }
      break;
    }
    case 'sch-save': {
      const no = SCHD.no;
      if(!no) break;
      const bad = SCHD.items.find(it=>!it.last);
      if(bad){ toast('Set the last maintenance date for the ' + bad.k + ' schedule'); break; }
      const prevItems = (SCH_DATA[no] || []).slice();
      const prev = prevItems.map(it=>it.k);
      const next = SCHD.items.map(it=>it.k);
      SCH_DATA[no] = SCHD.items.map(it=>({...it, tasks:(it.tasks||[]).map(k=>({...k}))}));
      const lines = [];
      next.filter(k=>!prev.includes(k)).forEach(k=>lines.push('Added the Maintenance schedule: ' + k));
      prev.filter(k=>!next.includes(k)).forEach(k=>lines.push('Removed the Maintenance schedule: ' + k));
      SCHD.items.forEach(it=>{
        const was = prevItems.find(x=>x.k===it.k);
        if(was && it.last && was.last !== it.last)
          lines.push(it.k + ' last maintenance: ' + (schDmy(was.last) || '\u2014') + ' \u2192 ' + schDmy(it.last)
            + ', next: ' + (schDmy(it.next) || '\u2014'));
      });
      /* the same save feeds the Forecast / Schedule list: add, update in place, or drop.
         PM work orders are never touched — only the forecast rows move. */
      const sync = (typeof fcSyncAsset === 'function') ? fcSyncAsset(no) : {added:0, updated:0, removed:0};
      const bits = [];
      if(sync.added)   bits.push(sync.added + ' added');
      if(sync.updated) bits.push(sync.updated + ' updated');
      if(sync.removed) bits.push(sync.removed + ' removed');
      if(bits.length) lines.push('Forecast / Schedule: ' + bits.join(', '));
      alogAdd(no, 'Updated the asset maintenance schedule', lines.join('; ') || 'No schedule changed');
      alTouch(no);                     /* a schedule change is a change on the asset too */
      SCHD.no = ''; SCHD.items = [];
      toast(bits.length ? 'Schedule saved — forecast ' + bits.join(', ') : 'Schedule saved');
      location.hash = '#/asset/' + encodeURIComponent(no) + '/schedule';
      break;
    }
    /* ---- Asset Maintenance ---- */
    case 'maint-tgl': { MAINT.open[el.dataset.k] = !MAINT.open[el.dataset.k]; renderKeepScroll(); break; }
    case 'maint-range': { MAINT.pick = !MAINT.pick; renderKeepScroll(); break; }
    case 'maint-range-done': { MAINT.pick = false; renderKeepScroll(); break; }
    case 'maint-range-clear': {
      MAINT.start = MAINT.end = ''; MAINT.from = MAINT.to = '';
      renderKeepScroll(); toast('Date range cleared'); break;
    }
    case 'maint-apply': {
      if(!MAINT.start || !MAINT.end){
        toast('Pick a start date and an end date first');
        MAINT.pick = true; renderKeepScroll(); break;
      }
      if(MAINT.start > MAINT.end){
        toast('The start date must come before the end date'); break;
      }
      MAINT.from = MAINT.start; MAINT.to = MAINT.end; MAINT.pick = false;
      renderKeepScroll();
      toast('Report filtered to ' + maintDmy(MAINT.from) + ' - ' + maintDmy(MAINT.to));
      break;
    }
    case 'dtl-more': { ADV.more = !ADV.more;
      const m = document.getElementById('adMore'); if(m) m.classList.toggle('show', ADV.more); break; }
    case 'dtl-more-item': { ADV.more = false; const m = document.getElementById('adMore');
      if(m) m.classList.remove('show'); toast(el.dataset.n + ' — not available in this demo'); break; }
    case 'dtl-hide': { const k = el.dataset.key; ADV.hide[k] = !ADV.hide[k]; render(); break; }
    default: break;
  }
}

/* ---------------- settings ---------------- */
function administrationOverview(){
  const tab = STATE.naTab || 'action';
  const rows = ATTENTION[tab] || ATTENTION.action;
  const tip = (n,t,d)=>`<div style="display:flex;gap:9px;align-items:flex-start">
      <span style="width:19px;height:19px;border-radius:50%;background:var(--brand);color:#fff;font-size:10.5px;font-weight:750;display:flex;align-items:center;justify-content:center;flex:0 0 19px">${n}</span>
      <div><div style="font-size:12px;font-weight:700;margin-bottom:2px">${t}</div>
        <div style="font-size:11.5px;color:var(--ink-2);line-height:1.45">${d}</div></div></div>`;
  const stats = [
    ['Active staff','301','6 online · 157 inactive',''],
    ['New joiners','6','last 30 days · 49 in 12 months',''],
    ['Pending sign-ups','0','nothing waiting',''],
    ['Expired certificates','0','0 expiring ≤ 90 days (0 ≤ 30)',''],
    ['Contracts ending','62','62 already ended · 0 ≤ 30 days','bad'],
    ['Unused accounts','197','no sign-in for 90 days','']
  ];
  const dotCol = tab==='action' ? 'var(--bad)' : tab==='soon' ? 'var(--warn)' : '#b6c2d2';
  const howto = STATE.howto === false ? '' : `
    <div class="card" style="margin-bottom:14px;border-color:#d9e6f8">
      <div style="display:flex;align-items:center;gap:8px;padding:11px 16px;border-bottom:1px solid var(--line-2);background:linear-gradient(180deg,#f5f9ff,#fff)">
        <span class="li-ic tint-brand" style="width:24px;height:24px">${icon('clock')}</span>
        <b style="font-size:12.5px">How to use this page</b>
        <span class="muted" style="font-size:11.5px">— four things this screen is for</span>
        <button class="btn btn-sm btn-ok" style="margin-left:auto" data-act="howto-dismiss">${icon('check')}Got it</button>
      </div>
      <div class="card-b">
        <p style="font-size:12px;color:var(--ink-2);margin-bottom:14px">This page shows the health of your staff records in one place: who needs a certificate or contract renewed, who is waiting for approval, which accounts are no longer used and which records are incomplete.</p>
        <div class="grid g-4">
          ${tip(1,"Work through “Needs attention”","Red = act now (expired, or expiring within 30 days). Orange = within 90 days. Grey = tidy up the records.")}
          ${tip(2,'Plan renewals','The “Certificates expiring” chart shows how many certificates lapse each month. Book courses early for busy months.')}
          ${tip(3,'Close unused accounts','Active accounts with no sign-in for 90 days are often staff who have left. Set them to In-Active.')}
          ${tip(4,'Keep records complete','Missing department, position or site makes reports and job assignment wrong.')}
        </div>
      </div>
    </div>`;
  const kpiStrip = `
    <div class="card" style="margin-bottom:14px">
      <div class="card-h">
        <span class="muted" style="font-size:11.5px">As of today (08 Dec 2026). Counts exclude system engineer accounts.</span>
        <div class="right" style="display:flex;align-items:center;gap:8px">
          <select class="inp-mini"><option>All my sites</option>${SITES.map(x=>`<option>${esc(x.name)}</option>`).join('')}</select>
          <button class="btn btn-sm btn-ok" data-act="export">${icon('dl')}Export to full list (CSV)</button>
        </div>
      </div>
      <div class="card-b"><div class="stat-strip">
        ${stats.map(([l,v,sub,tone])=>`<div class="stat">
          <div class="lbl">${l} <span class="ibadge">i</span></div>
          <div class="val" style="color:${tone==='bad'?'var(--bad)':'var(--ink)'}">${v}</div>
          <div class="sub">${sub}</div></div>`).join('')}
      </div></div>
    </div>`;
  const attention = `
    <div class="card">
      <div class="card-h" style="align-items:center">
        <h3 style="display:flex;align-items:center;gap:7px"><span style="color:var(--warn)">${icon('alert')}</span>Needs attention</h3>
        <div class="right" style="display:flex;align-items:center;gap:6px">
          ${NA_TABS.map(([k,l,n])=>`<button class="btn btn-sm ${tab===k?'btn-primary':''}" data-act="na-tab" data-tab="${k}">${l} (${n})</button>`).join('')}
        </div>
      </div>
      <div>${rows.map(([nm,pos,ended,msg])=>`
        <div class="na-item">
          <div class="top">
            <span class="dot" style="background:${dotCol}"></span>
            <div><span class="nm">${esc(nm)}</span> <span class="muted" style="font-size:11.5px">${esc(pos)}</span>
              <span class="msg"> — ${esc(msg)}</span></div>
          </div>
          <a class="lnk" href="#/administration/staff">→ Extend the contract date, or set the staff to In-Active if they have left.</a>
        </div>`).join('')}
      </div>
      <div style="padding:11px 16px;border-top:1px solid var(--line-2);display:flex;align-items:center">
        <a class="link" href="#/administration/staff" style="font-size:11.5px">Show all (64) ${icon('arrow','i')}</a>
        <span class="muted" style="margin-left:auto;font-size:11px">Showing ${rows.length} of ${NA_TABS.find(t=>t[0]===tab)[2]} in this sample</span>
      </div>
    </div>`;
  const certStatus = `
    <div class="card" style="margin-bottom:14px">
      <div class="card-h"><h3>Certificate status</h3></div>
      <div class="card-b">
        <p class="muted" style="font-size:11.5px;margin-bottom:10px">All tracked certificates held by active staff — 0 staff have at least one expired.</p>
        <div style="border:1px dashed var(--line);border-radius:9px;padding:16px;text-align:center;color:var(--muted);font-size:11.5px">No dated certificates recorded yet.</div>
      </div>
    </div>`;
  const recent = `
    <div class="card">
      <div class="card-h"><h3>Recent changes</h3></div>
      <div class="card-b" style="padding-bottom:6px">
        ${RECENT_CHANGES.map(([who,act,at])=>`<div style="padding:7px 0;border-bottom:1px solid var(--line-2)">
          <div style="display:flex;gap:8px;align-items:baseline">
            <b style="font-size:11.5px;color:var(--brand)">${esc(who)}</b>
            <span class="muted" style="font-size:10.5px;margin-left:auto;white-space:nowrap">${esc(at)}</span></div>
          <div style="font-size:11.5px;color:var(--ink-2);line-height:1.4;margin-top:2px">${esc(act)}</div></div>`).join('')}
        <a class="link" href="#/administration/logs" style="font-size:11.5px;display:inline-block;margin-top:9px">See all logs ${icon('arrow','i')}</a>
      </div>
    </div>`;
  return pageHead({crumb:['Administration','Overview'], title:'Administration Overview',
    sub:'Staff, certificates, contracts and accounts at a glance.',
    body:`${howto}${kpiStrip}
      <div class="grid g-side">${attention}
        <div class="stack">${certStatus}${recent}</div></div>`});
}
const STAFF_COLS = [
  ['name','Name'],['username','Username'],['userId','User ID'],['dept','Department'],
  ['sites','Sites'],['position','Position'],['dateJoin','Date Join'],['status','Status'],
  ['contact','Contact'],['dateConfirm','Date Confirm'],['contractEnd','Contract End']
];
function staffColSet(){
  if(!STATE.staffCols) STATE.staffCols = new Set(STAFF_COLS.map(c=>c[0]));
  return STATE.staffCols;
}
function staffCell(k,s){
  if(k==='name')   return `<div style="display:flex;align-items:center;gap:8px">${avatar(s.name)}<b style="font-size:12.5px">${esc(s.name)}</b></div>`;
  if(k==='sites')  return `<span style="font-size:11.5px">${esc(siteLabel(s.site))}</span>${s.access.length>1?` <span class="pill p-muted" style="height:16px;font-size:10px">+${s.access.length-1}</span>`:''}`;
  if(k==='status') return `<span class="pill ${s.status==='Active'?'p-ok':'p-muted'}">${esc(s.status)}</span>`;
  if(k==='userId') return `<span class="mono" style="font-size:11.5px">${esc(s.userId)}</span>`;
  if(k==='dateJoin'||k==='dateConfirm') return `<span class="muted" style="font-size:11.5px">${s[k]?fmtDate(s[k]):'—'}</span>`;
  if(k==='username') return `<span style="font-size:11.5px;color:var(--ink-2)">${esc(s.username||'—')}</span>`;
  if(k==='contractEnd'){
    const live = s.contractEnd && daysFrom(s.contractEnd) < 0;
    if(!s.contractEnd) return `<span class="muted">—</span>`;
    return `<span class="pill ${live?'p-bad':'p-muted'}" style="height:19px">${fmtDate(s.contractEnd)}</span>`;
  }
  return `<span style="font-size:11.5px">${esc(s[k]||'—')}</span>`;
}
function staffRowsHtml(){
  const cols = staffColSet();
  const q = (STATE.staffQ||'').trim().toLowerCase();
  const sort = STATE.staffSort || {k:'name', d:1};
  let list = internalStaff().filter(s=>{
    if(!q) return true;
    return (s.name+' '+s.username+' '+s.userId+' '+s.dept+' '+s.position+' '+siteLabel(s.site)).toLowerCase().includes(q);
  });
  list = list.slice().sort((a,b)=>{
    const va = sort.k==='sites' ? siteLabel(a.site) : (a[sort.k]||'');
    const vb = sort.k==='sites' ? siteLabel(b.site) : (b[sort.k]||'');
    return String(va).localeCompare(String(vb)) * sort.d;
  });
  if(!list.length) return `<tr><td colspan="${cols.size+2}"><div class="empty">No staff match that search.</div></td></tr>`;
  return list.map((s,idx)=>`<tr data-href="#/administration/staff/${encodeURIComponent(s.userId || s.username)}">
    <td style="width:26px"><input type="checkbox" class="ckbox" data-act="staff-check"></td>
    <td class="muted" style="font-size:11px;width:22px">${idx+1}</td>
    ${STAFF_COLS.filter(c=>cols.has(c[0])).map(c=>`<td>${staffCell(c[0],s)}</td>`).join('')}
  </tr>`).join('');
}
function staffRecords(){
  const cols = staffColSet();
  const sort = STATE.staffSort || {k:'name', d:1};
  const arrow = k => sort.k===k ? (sort.d>0?'▲':'▼') : '⇅';
  return pageHead({crumb:['Administration','Staff Records'], title:'Staff Records',
    sub:'List of Registered Staff.',
    body:`
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <div class="player">Show
          <select class="inp-mini" data-act="staff-per"><option>16</option><option>25</option><option>50</option><option>100</option></select>
          entries</div>
        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
          <div style="position:relative"><input class="inp-mini" id="staffSearch" data-staff-q style="height:32px;padding-left:29px;width:210px" placeholder="Search name, user ID, department…" value="${esc(STATE.staffQ||'')}">
            <span style="position:absolute;left:9px;top:7px;color:var(--muted)">${icon('search','i')}</span></div>
          <button class="btn btn-sm" data-act="toast" data-msg="Filter panel opened">${icon('filter')}Filter</button>
          <button class="btn btn-sm" data-act="export">${icon('dl')}Import / Export</button>
          <button class="btn btn-sm" data-act="staff-cols">${icon('layers')}Columns</button>
        </div>
      </div>
      <div class="tbl-wrap"><table class="tbl nw">
        <thead><tr>
          <th style="width:26px"><input type="checkbox" class="ckbox" data-act="staff-check-all"></th>
          <th style="width:22px"></th>
          ${STAFF_COLS.filter(c=>cols.has(c[0])).map(([k,l])=>
            `<th><button class="sorth" data-act="staff-sort" data-k="${k}">${l} <span style="opacity:.55;font-size:9px">${arrow(k)}</span></button></th>`).join('')}
        </tr></thead>
        <tbody id="staffBody">${staffRowsHtml()}</tbody>
      </table></div>
      <div style="padding:11px 16px;display:flex;align-items:center;gap:10px;background:var(--surface-2);border-top:1px solid var(--line-2)">
        <span class="muted" style="font-size:11.5px">Showing 1 to ${internalStaff().length} of ${internalStaff().length} entries · sample of a 438-staff register</span>
        <div style="display:flex;gap:4px;margin-left:auto">
          <button class="btn btn-sm" disabled style="opacity:.5">‹</button>
          <button class="btn btn-sm btn-primary">1</button>
          <button class="btn btn-sm" data-act="toast" data-msg="Page 2 — sample data only">2</button>
          <button class="btn btn-sm" data-act="toast" data-msg="Page 3 — sample data only">3</button>
          <button class="btn btn-sm" data-act="toast" data-msg="Next page — sample data only">›</button>
        </div>
      </div>
    </div>`});
}
function openStaffColumns(){
  const cols = staffColSet();
  openSheet('Columns shown in the register', `
    <p class="muted" style="font-size:12px;margin-bottom:12px">Column choice is remembered for this session. Name is always shown.</p>
    ${STAFF_COLS.map(([k,l])=>`<label class="list-item" style="width:100%;cursor:pointer;border-bottom:1px solid var(--line-2)">
      <input type="checkbox" class="ckbox" data-act="staff-col" data-k="${k}" ${cols.has(k)?'checked':''} ${k==='name'?'disabled':''}>
      <span class="li-main" style="padding-left:8px"><b style="font-weight:600;font-size:12.5px">${l}</b></span></label>`).join('')}
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn" style="flex:1;justify-content:center" data-act="staff-cols-all">Show all</button>
      <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="closesheet">Done</button></div>`);
}
/* ================= Administration — Staff Preview (hidden route) ================= */
const SP_SITE_NAME = {HQ:'HQ', SUNWAY:'Sunway', KLCC:'KLCC', PHKL:'PHKL', JC:'Johnson Control', PERNAS:'PERNAS'};
function spStaff(id){
  const key = decodeURIComponent(id||'');
  return STAFF.find(s=>s.userId===key) || STAFF.find(s=>s.username===key) || null;
}
function spSites(s){
  return (s.access||[]).map(a=>SP_SITE_NAME[a]||a).join(', ');
}
function spHero(s){
  return `<div class="card sp-hero">
    ${sfaAvatar(s)}
    <div class="sp-hero-l">
      <h2>${esc(s.name)}</h2>
      <div class="sp-pills">
        <span class="sp-pill">${icon('user','i')}${esc(s.username)}</span>
        <span class="sp-pill">${icon('clip','i')}${esc(s.userId)}</span>
      </div>
    </div>
    <div class="sp-facts">
      <div class="sp-fact"><span class="sp-f-l">${icon('grid','i')}Position</span><b>${esc(s.position||'—')}</b></div>
      <div class="sp-fact"><span class="sp-f-l">${icon('layers','i')}Department</span><b>${esc(s.dept||'—')}</b></div>
      <div class="sp-fact"><span class="sp-f-l">${icon('box','i')}Site</span><b>${esc(siteLabel(s.site))}</b></div>
      <div class="sp-fact"><span class="sp-f-l">${icon('user','i')}NRIC</span><b>${esc(s.nric||'—')}</b></div>
      <div class="sp-fact wide"><span class="sp-f-l">${icon('layers','i')}System Sites</span><b>${esc(spSites(s)||'—')}</b></div>
    </div>
  </div>`;
}
function spRO(l, ic, v){
  return `<div class="sp-f"><span class="sp-f-l">${icon(ic,'i')}${l}</span><b>${esc(v||'—')}</b></div>`;
}
function spPreviewBody(s){
  return `${spHero(s)}
  <div class="grid g-2">
    <div class="card"><div class="card-h"><h3>${icon('users')}Contact &amp; Employment</h3></div><div class="card-b">
      <div class="sp-grid2">
        ${spRO('Gender','user',s.gender)}
        ${spRO('Employment','clip',s.emp)}
        ${spRO('Status','check',s.status)}
        ${spRO('Email','send',s.email)}
        ${spRO('Contact','bell',s.contact)}
        ${spRO('Emergency Contact','bell',s.emergency)}
      </div></div></div>
    <div class="card"><div class="card-h"><h3>${icon('cal')}Key Dates</h3></div><div class="card-b">
      <div class="sp-grid2">
        ${spRO('Date Join','cal',s.dateJoin?fmtDate(s.dateJoin):'')}
        ${spRO('Date Confirm','cal',s.dateConfirm?fmtDate(s.dateConfirm):'')}
        ${spRO('Contract End','cal',s.contractEnd?fmtDate(s.contractEnd):'')}
      </div></div></div>
  </div>`;
}
function spRow(l, ctrl, req){
  return `<div class="frow"><label>${l}${req?' <span style="color:var(--bad)">*</span>':''}</label><span class="colon">:</span><div>${ctrl}</div></div>`;
}
function spSelect(id, list, val, ph){
  const known = list.some(([v])=>v===val);
  const all = val && !known ? [[val, val], ...list] : list;
  const opts = all.map(([v,t])=>`<option value="${esc(v)}" ${v===val?'selected':''}>${esc(t)}</option>`).join('');
  return `<select class="inp" id="${id}">${ph?`<option value="">${esc(ph)}</option>`:''}${opts}</select>`;
}
function spEditBody(s){
  const sfaKey = s.userId || s.username;
  const posList = [...new Set([...(typeof POSITIONS!=='undefined'?POSITIONS:['Engineer']).filter(x=>x!=='None'),
    ...STAFF.map(x=>x.position).filter(Boolean)])].sort().map(x=>[x,x]);
  const deptList = [...new Set([...(typeof DEPARTMENTS!=='undefined'?DEPARTMENTS:['Operation']),
    ...STAFF.map(x=>x.dept).filter(Boolean)])].sort().map(x=>[x,x]);
  const siteList = SITES.map(x=>[x.code, siteLabel(x.code)]);
  const empList = (typeof EMP_TYPES!=='undefined'?EMP_TYPES:['Permanent','Contract','Intern']).map(x=>[x,x]);
  const mgrList = STAFF.filter(x=>x.name!==s.name).map(x=>[x.name,x.name]);
  const opts = {req:true};
  return `<div class="card sp-hero">
      <div class="sp-av-col">
        ${sfaAvatar(s)}
        <button class="btn btn-sm sp-upload" data-act="sp-photo" data-u="${esc(sfaKey)}">${icon('upload')}${s.photo?'Change photo':'Upload photo'}</button>
      </div>
      <div class="sp-hero-l">
        <h2>${esc(s.name)}</h2>
        <div class="sp-pills">
          <span class="sp-pill">${icon('user','i')}${esc(s.username)}</span>
          <span class="sp-pill">${icon('clip','i')}${esc(s.userId)}</span>
        </div>
      </div>
    </div>
    <div class="grid g-2">
      <div class="card"><div class="card-h"><h3>${icon('user')}Staff Information</h3></div><div class="card-b"><div class="sp-form">
        ${spRow('Name',`<input class="inp" id="sfName" value="${esc(s.name)}">`,true)}
        ${spRow('Username',`<input class="inp" id="sfUsername" value="${esc(s.username||'')}">`,true)}
        ${spRow('User ID',`<input class="inp mono" id="sfUserId" value="${esc(s.userId)}" readonly>`,true)}
        ${spRow('Position',spSelect('sfPosition',posList,s.position),true)}
        ${spRow('Department',spSelect('sfDept',deptList,s.dept),true)}
        ${spRow('Site',spSelect('sfSite',siteList,s.site),true)}
        ${spRow('NRIC',`<input class="inp" id="sfNric" value="${esc(s.nric||'')}">`)}
      </div></div></div>
      <div class="card"><div class="card-h"><h3>${icon('users')}Contact &amp; Employment</h3></div><div class="card-b"><div class="sp-form">
        ${spRow('Gender',spSelect('sfGender',[['Male','Male'],['Female','Female']],s.gender),true)}
        ${spRow('Email',`<input class="inp" id="sfEmail" value="${esc(s.email||'')}">`,true)}
        ${spRow('Contact',`<input class="inp" id="sfContact" value="${esc(s.contact||'')}">`)}
        ${spRow('Emergency Contact',`<input class="inp" id="sfEmergency" value="${esc(s.emergency||'')}">`)}
        ${spRow('Employment',spSelect('sfEmp',empList,s.emp),true)}
        ${spRow('Status',spSelect('sfStatus',[['Active','Active'],['In-Active','In-Active']],s.status),true)}
      </div></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="card-h"><h3>${icon('cal')}Key Dates</h3></div><div class="card-b">
      <div class="sp-kd">
        <div class="sp-form">${spRow('Date Join',`<input class="inp" id="sfJoin" type="date" value="${esc(s.dateJoin||'')}">`,true)}</div>
        <div class="sp-form">${spRow('Date Confirm',`<input class="inp" id="sfConfirm" type="date" value="${esc(s.dateConfirm||'')}">`)}</div>
        <div class="sp-form">${spRow('Contract End',`<input class="inp" id="sfEnd" type="date" value="${esc(s.contractEnd||'')}">`)}</div>
      </div>
    </div></div>
    <div style="display:flex;gap:10px;justify-content:center;padding:18px 0 4px">
      <button class="btn" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="sp-delete" data-u="${esc(sfaKey)}">Delete staff</button>
      <button class="btn btn-primary sp-save" data-act="sp-save" data-u="${esc(sfaKey)}">Save</button>
    </div>`;
}
function sfaLogStamp(iso){
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const p = n => (n < 10 ? '0' : '') + n;
  let h = d.getHours();
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12; if (!h) h = 12;
  return p(d.getDate()) + '/' + p(d.getMonth()+1) + '/' + d.getFullYear() + ' · '
    + p(h) + ':' + p(d.getMinutes()) + ' ' + ap;
}
function sfaLogLine(c){
  return c.label + ' changed from "' + (c.from || '—') + '" to "' + (c.to || '—') + '"';
}
/* the register stores the edits; this turns each one into a line per field so a
   save that touched three fields shows all three */
function spLogData(s){
  const list = Array.isArray(s.logs) ? s.logs : [];
  const out = [];
  list.forEach(entry => {
    const at = entry.at || '';
    const day = String(at).slice(0, 10);
    const changes = Array.isArray(entry.changes) ? entry.changes : [];
    if (!changes.length) return;
    out.push({
      who: entry.by || s.username || '',
      act: changes.length > 1
        ? 'Edit his/her Information on user`s page — ' + changes.length + ' fields'
        : 'Edit his/her Information on user`s page',
      lines: changes.map(sfaLogLine),
      at: sfaLogStamp(at),
      day,
    });
  });
  return out;
}
function sfaLogFiltered(s){
  const q = (STATE.spLogQ || '').trim().toLowerCase();
  let rows = spLogData(s);
  if (sfaLogFrom) rows = rows.filter(r => r.day && r.day >= sfaLogFrom);
  if (sfaLogTo) rows = rows.filter(r => r.day && r.day <= sfaLogTo);
  if (q) rows = rows.filter(r => (r.who + ' ' + r.act + ' ' + r.lines.join(' ') + ' ' + r.at).toLowerCase().includes(q));
  if (STATE.spLogSort === 'old') rows = rows.slice().reverse();
  return rows;
}
function spLogRows(s){
  const rows = sfaLogFiltered(s);
  const total = spLogData(s).length;
  if (!rows.length) {
    if (sfaLogFrom && sfaLogTo && sfaLogFrom > sfaLogTo) return `<div class="empty">The start date is after the end date.</div>`;
    if (!total) return `<div class="empty">No changes recorded yet — edits made on the Edit Staff page will appear here.</div>`;
    if (sfaLogFrom || sfaLogTo) return `<div class="empty">Nothing logged between ${esc(sfaRangeFmt(sfaLogFrom) || 'the beginning')} and ${esc(sfaRangeFmt(sfaLogTo) || 'today')}.</div>`;
    return `<div class="empty">No activity matches that search.</div>`;
  }
  return rows.map(r=>`<div class="log-row">
    <span class="avatar" style="margin-top:1px">${esc(initials(r.who))}</span>
    <div style="flex:1;min-width:0">
      <div class="sp-logw">${esc(r.who)}</div>
      <div class="act">${esc(r.act)}${r.lines.length?' :':''}</div>
      ${r.lines.map(l=>`<div class="log-line"><span class="li-ic tint-info" style="width:15px;height:15px;flex:0 0 15px;margin-top:1px">${icon('chev','i')}</span><span>${esc(l)}</span></div>`).join('')}
    </div>
    <span class="muted" style="font-size:10.5px;white-space:nowrap;margin-left:10px">${esc(r.at)}</span>
  </div>`).join('');
}
function spLogsBody(s){
  const rows = sfaLogFiltered(s);
  return `<div class="card" style="margin-bottom:12px"><div class="card-b">
      <div class="form-grid" style="grid-template-columns:1.3fr 1.3fr .9fr">
        ${fld('Search',`<input class="inp" data-sp-log-q placeholder="Name, activity, or date" value="${esc(STATE.spLogQ||'')}">`)}
        ${fld('Date Range', sfaRangeHtml('staff'))}
        ${fld('Sort by',`<select class="inp" data-sp-log-sort><option value="new" ${(STATE.spLogSort||'new')==='new'?'selected':''}>Newest first</option><option value="old" ${STATE.spLogSort==='old'?'selected':''}>Oldest first</option></select>`)}
      </div>
      <div class="sp-logmeta">
        <span class="muted" style="font-size:11.5px">Per page</span>
        <select class="inp-mini"><option>15</option><option>30</option><option>50</option></select>
        <button class="btn btn-sm btn-primary">${icon('grid')}Table</button>
        <span class="muted" id="spLogCount" style="font-size:11.5px;margin-left:auto">${rows.length ? 'Showing 1–'+rows.length+' of '+rows.length : 'No activity to show'}</span>
      </div>
    </div></div>
    <div id="spLogList">${spLogRows(s)}</div>`;
}
function refreshSpLogs(){
  const box = document.getElementById('spLogList');
  if(!box) return;
  const s = spStaff(lastRoute.param);
  if(!s) return;
  box.innerHTML = spLogRows(s);
  const count = document.getElementById('spLogCount');
  if(count){
    const n = sfaLogFiltered(s).length;
    count.textContent = n ? 'Showing 1–'+n+' of '+n : 'No activity to show';
  }
}
function staffPreview(userId, view){
  const s = spStaff(userId);
  if(!s) return notFoundCard('Staff '+(userId||'')+' not found','#/administration/staff','Back to Staff Records');
  const v = view==='edit' ? 'edit' : view==='logs' ? 'logs' : 'preview';
  const base = '#/administration/staff/'+encodeURIComponent(s.userId || s.username);
  const sub = v==='edit' ? 'Edit Staff Information' : v==='logs' ? ('Logs for '+s.username) : 'Staff Information';
  const tail = v==='edit' ? 'Edit Staff' : v==='logs' ? 'Staff Detail Logs' : 'Preview';
  const bar = v==='preview'
    ? `<div class="sp-bar">
        <a class="btn btn-sm sp-exit" href="#/administration/staff">‹ Exit</a>
        <span class="sp-tab off" aria-disabled="true" title="Not available yet">${icon('users')}Staff Access</span>
        <a class="sp-tab" href="${base}/logs">${icon('file')}Logs Detail</a>
        <a class="sp-tab" href="${base}/edit">${icon('pen')}Edit Staff</a>
      </div>`
    : v==='edit'
    ? `<div class="sp-bar">
        <a class="btn btn-sm sp-exit" href="${base}">‹ Exit</a>
        <button class="btn btn-sm btn-bad" data-act="sp-reset-pw" data-u="${esc(s.username)}">${icon('lock')}Reset Password</button>
      </div>`
    : `<div class="sp-bar"><a class="btn btn-sm sp-exit" href="${base}">‹ Back</a></div>`;
  const body = v==='preview' ? spPreviewBody(s) : v==='edit' ? spEditBody(s) : spLogsBody(s);
  return pageHead({crumb:['Administration','Staff Records', tail], title:'Staff Records', sub, body: bar + body});
}
function openResetPw(username){
  openSheet('Reset login password', `
    <p class="muted" style="font-size:12.5px;margin-bottom:14px;line-height:1.6">Sets a new password for <b style="color:var(--ink)">${esc(username)}</b>. The previous password will stop working after you confirm.</p>
    <div class="fld"><label>New Password</label><input class="inp" id="spNewPw" type="password" value=""></div>
    <label style="display:inline-flex;align-items:center;gap:7px;margin-top:12px;font-size:12px;cursor:pointer">
      <input type="checkbox" data-act="pw-show"> Show password</label>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="pw-save" data-u="${esc(username)}">${icon('check')}Save</button>
    </div>`);
}

const PERM_SECTIONS = [
  {sec:'Dashboard', cards:[
    {id:'dash', icon:'grid', label:'Dashboard', tickAll:true, cols:1, groups:[[
      ['dash-pm','Preventive Maintenance Overview'],
      ['dash-cm','Corrective Overview'],
      ['dash-sp','Spare Part Overview'],
      ['dash-custom','Can Customise Dashboard']]]},
    {id:'assetmap', icon:'layers', label:'Asset Map'}
  ]},
  {sec:'Operations', cards:[
    {id:'op-pm', icon:'cal', label:'Preventive Maintenance', tickAll:true, groups:[
      [['pm-overview','Overview'],['pm-new','New PM'],['pm-list','List'],['pm-logs','Logs'],
       ['pm-report','Report'],['pm-insert','Insert Report'],['pm-forecast','Forecast / Schedule'],['pm-sched','Schedule Edit']],
      [['pm-assign','Assign'],['pm-verify','Verify'],['pm-action','Action'],['pm-confirm','Confirm']],
      [['pm-view','View work order detail'],['pm-edit','Edit'],['pm-cancel','Cancel'],['pm-delete','Delete'],
       ['pm-spare','Select Spare Part'],['pm-logdetail','View log details'],['pm-resend','Resend Notification'],
       ['pm-extsig','External Signature'],['pm-extact','External Action'],['pm-onhold','Approve On-Hold'],
       ['pm-client','Client Account','red']]]},
    {id:'op-cm', icon:'wrench', label:'Corrective', tickAll:true, groups:[
      [['cm-overview','Overview'],['cm-request','Request Work Order'],['cm-create','Create Work Order'],['cm-list','List'],
       ['cm-report','Report'],['cm-insert','Insert Work Order'],['cm-logs','Logs']],
      [['cm-attend','Attend'],['cm-verify','Verify'],['cm-action','Action'],['cm-confirm','Confirm']],
      [['cm-view','View work order detail'],['cm-edit','Edit'],['cm-cancel','Cancel'],['cm-delete','Delete'],
       ['cm-spare','Select Spare Part'],['cm-approve-req','Approve Requested work order'],['cm-logdetail','View log details'],
       ['cm-resend','Resend Notification'],['cm-extsig','External Signature'],['cm-extact','External Action'],
       ['cm-onhold','Approve On-Hold'],['cm-client','Client Account','red']]]},
    {id:'op-assets', icon:'box', label:'Assets Management', tickAll:true, groups:[
      [['as-overview','Overview'],['as-list','List'],['as-add','New Asset'],['as-summary','Summary'],
       ['as-report','Report'],['as-movement','Movement'],['as-logs','Logs']],
      [['as-edit','Edit'],['as-import','Import'],['as-qr','Link QR Scan Code'],['as-delete','Delete']],
      [['as-mvdetail','Asset Movement Details'],['as-maint','Maintenance'],['as-sched','Schedule'],
       ['as-sched-edit','Schedule Edit'],['as-newcm','New Corrective'],['as-spare','Spare Part'],
       ['as-relation','Asset Relation'],['as-meters','Asset Meters']]]},
    {id:'op-scm', icon:'clip', label:'SCM / Project', tickAll:true, header:[['scm-requester','Requester']], groups:[
      [['scm-overview','Overview'],['scm-new','New Work Request'],['scm-pending','Pending'],['scm-report','Report'],['scm-logs','Logs']],
      [['scm-approve','Approve'],['scm-verify','Verify'],['scm-action','Action'],['scm-confirm','Confirm']],
      [['scm-view','View work order detail'],['scm-edit','Edit'],['scm-logdetail','View log details'],
       ['scm-resend','Resend Notification'],['scm-extsig','External Signature'],['scm-client','Client Account','red']]]},
    {id:'wir', icon:'file', label:'WIR', level:'WIR Access Level', header:[['wir-admin','Admin'],['wir-client','Client']]},
    {id:'wcr', icon:'pen', label:'WCR', level:'WCR Access Level', header:[['wcr-admin','Admin'],['wcr-client','Client']]}
  ]},
  {sec:'System', cards:[
    {id:'sys-admin', icon:'users', label:'Administration', allNone:true, cols:1, groups:[[
      ['ad-position','Position'],['ad-dept','Department'],['ad-sites','Project Sites'],
      ['ad-cert','Cert'],['ad-fields','Staff Fields'],['ad-access','Access']]]},
    {id:'sys-settings', icon:'cog', label:'Settings', wide:true, nested:[
      {id:'set-access', icon:'shield', label:'Admin Access', note:'Users Access Control.'}
    ]}
  ]},
  {sec:'Other Access', cards:[
    {id:'other', icon:'lock', label:'Other Access', cols:1, groups:[[
      ['nonworker','Set user as Non-worker',null,'Hide user’s nickname in dropdown menu for attend by, assign to, complete by and worker list in PM & CM.'],
      ['developer','Developer Option',null,'Set user as developer so they can see API link and Token to get our data. This option will be displayed in Help & Info › under For Developers.'],
      ['widget','Widget Setting',null,'Enable this option to allow users to configure the widget setting. (This option will be displayed in Home › Custom Dashboard › Widget Setting.)']]]}
  ]}
];
function permIds(card){
  if(card.nested) return card.nested.map(n=>n.id);
  if(card.header || card.level) return (card.header||[]).map(h=>h[0]);
  return (card.groups||[]).flatMap(g=>g.map(it=>it[0]));
}
function permSet(){
  if(!STATE.perms) STATE.perms = new Set(['dash-pm','dash-cm','dash-custom','assetmap','pm-overview','pm-list','cm-overview','cm-list','as-list']);
  return STATE.perms;
}
function permRow([id,label,red,note]){
  const perms = permSet();
  return `<div>
    <label class="perm-row" style="cursor:pointer;${red?'color:var(--bad)':''}">
      <input type="checkbox" class="ckbox" data-act="perm" data-id="${id}" ${perms.has(id)?'checked':''}><span>${label}</span>
      <span class="ibadge" style="margin-left:2px">i</span></label>
    ${note?`<div class="perm-note">${note}</div>`:''}</div>`;
}
function permCards(){
  const perms = permSet();
  const collapsed = STATE.permCollapsed || new Set();
  const cardHtml = c=>{
    const ids = permIds(c);
    const allOn = ids.length>0 && ids.every(id=>perms.has(id));
    const shut = collapsed.has(c.id);
    const head = `<div class="ph">
        <input type="checkbox" class="ckbox" data-act="perm" data-id="${c.id}" ${allOn?'checked':''}>
        <span style="margin-left:1px;display:inline-flex;align-items:center;gap:6px">${icon(c.icon)}${c.label}</span>
        <span class="ibadge" style="margin-left:2px">i</span>
        <span class="muted" style="margin-left:auto;display:flex;gap:6px;align-items:center">
          ${c.tickAll?`<button class="btn btn-sm" style="height:22px;padding:0 7px;font-size:10.5px" data-act="perm-all" data-card="${c.id}">Tick All</button>`:''}
          ${c.allNone?`<button class="btn btn-sm" style="height:22px;padding:0 7px;font-size:10.5px" data-act="perm-all" data-card="${c.id}">All</button>
            <button class="btn btn-sm" style="height:22px;padding:0 7px;font-size:10.5px" data-act="perm-none" data-card="${c.id}">None</button>`:''}
          <button class="btn btn-sm" style="height:22px;padding:0 7px;font-size:12px" data-act="perm-collapse" data-card="${c.id}">${shut?'+':'−'}</button></span>
      </div>`;
    if(!c.groups && !c.header && !c.level && !c.nested){
      return `<label class="perm-card" style="display:flex;align-items:flex-start;gap:8px;cursor:pointer">
        <input type="checkbox" class="ckbox" data-act="perm" data-id="${c.id}" ${perms.has(c.id)?'checked':''}>
        <span class="ph" style="margin:0">${icon(c.icon)}${c.label} <span class="ibadge">i</span></span></label>`;
    }
    let inner = '';
    if(c.header) inner += `<div class="perm-cols" style="margin:2px 0 8px">${c.header.map(permRow).join('')}</div>`;
    if(c.level){
      inner += `<div style="font-size:11px;font-weight:650;color:var(--ink-2);margin:8px 0 5px">${c.level}: <span class="ibadge">i</span></div>
        <select class="inp" style="height:32px"><option>None</option><option>Verify</option><option>Confirm</option></select>`;
    }
    if(c.groups) inner += c.groups.map((g,gi)=>`${gi?'<div class="perm-div"></div>':''}<div class="perm-cols${c.cols===1?' one':''}">${g.map(permRow).join('')}</div>`).join('');
    if(c.nested) inner = `<div class="perm-grid" style="margin-top:8px">${c.nested.map(n=>`
        <label class="perm-card" style="display:flex;align-items:flex-start;gap:8px;cursor:pointer">
          <input type="checkbox" class="ckbox" data-act="perm" data-id="${n.id}" ${perms.has(n.id)?'checked':''}>
          <span><span class="ph" style="margin:0">${icon(n.icon)}${n.label} <span class="ibadge">i</span></span>
          ${n.note?`<div class="perm-note" style="padding-left:0">${n.note}</div>`:''}</span></label>`).join('')}</div>`;
    return `<div class="perm-card${c.wide?' wide':''}">${head}${shut?'':inner}</div>`;
  };
  return PERM_SECTIONS.map(g=>`
    <div class="sec-label">${g.sec}</div>
    <div class="perm-grid">
      ${g.cards.map(cardHtml).join('')}
    </div>`).join('');
}
function newStaffForm(){
  const f = (label,ctrl,opts={}) => `<div class="frow"><label>${opts.icon||''}${label}${opts.req?' <span style="color:var(--bad)">*</span>':''}${opts.q?` <span class="pill p-info" style="height:15px;padding:0 5px;font-size:9.5px">?</span>`:''}</label><div>${ctrl}</div></div>`;
  const sel = (o,ph) => `<select class="inp"><option>${ph||'--'}</option>${o.filter(x=>x!==ph).map(x=>`<option>${esc(x)}</option>`).join('')}</select>`;
  return pageHead({crumb:['Administration','Add New Staff'], title:'Staff Records',
    sub:'Add New Staff.',
    body:`
    <div class="card" style="margin-bottom:14px">
      <div class="hero-mini">
        <div class="avatar-xl">${icon('user')}</div>
        <div>
          <span class="pill p-muted" style="height:17px;font-size:9.5px;letter-spacing:.06em">NEW STAFF</span>
          <div style="font-size:17px;font-weight:750;letter-spacing:-.01em;margin-top:5px">Add new staff</div>
        </div>
        <button class="btn btn-sm" style="margin-left:auto" data-act="upload">${icon('upload')}Upload photo</button>
      </div>
    </div>

    <div class="grid g-2" style="margin-bottom:14px">
      <div class="card"><div class="card-h"><h3>${icon('user')}Staff Information</h3></div><div class="card-b">
        ${f('Name',`<input class="inp" placeholder="">`,{req:true})}
        ${f('Username',`<input class="inp" placeholder="">`,{req:true})}
        ${f('User ID',`<input class="inp mono" value="" placeholder="e.g. HQ-010">`,{req:true})}
        ${f('Position',`<select class="inp"><option>None</option>${POSITIONS.filter(x=>x!=='None').map(x=>`<option>${esc(x)}</option>`).join('')}</select>`,{q:true})}
        ${f('Department',sel(DEPARTMENTS),{req:true})}
        ${f('Site',`<select class="inp"><option>--</option>${SITES.map(x=>`<option>${esc(siteLabel(x.code))}</option>`).join('')}</select>`,{req:true})}
        ${f('NRIC',`<input class="inp" placeholder="000000-00-0000">`)}
        ${f('Default password',`<button class="btn" style="width:100%;justify-content:center;background:var(--ok-soft);border-color:transparent;color:#0a7a55;font-family:monospace" data-act="reveal-pw">** Click to reveal password **</button>`,{q:true})}
      </div></div>
      <div class="card"><div class="card-h"><h3>${icon('users')}Contact &amp; Employment</h3></div><div class="card-b">
        ${f('Gender',`<select class="inp"><option>Male</option><option>Female</option></select>`,{req:true})}
        ${f('Email',`<input class="inp" placeholder="name@m-cube.com.my">`,{req:true})}
        ${f('Contact',`<input class="inp" placeholder="012-000 0000">`)}
        ${f('Emergency Contact',`<input class="inp" placeholder="012-000 0000">`)}
        ${f('Employment',`<select class="inp">${EMP_TYPES.map(x=>`<option ${x==='Contract'?'selected':''}>${x}</option>`).join('')}</select>`)}
        ${f('Status',`<select class="inp"><option>Active</option><option>In-Active</option></select>`)}
      </div></div>
    </div>

    <div class="card" style="margin-bottom:14px"><div class="card-h"><h3>${icon('cal')}Key Dates</h3></div><div class="card-b">
      <div style="max-width:560px">
        ${f('Date Join',`<input class="inp" type="date">`)}
        ${f('Date Confirm',`<input class="inp" type="date">`)}
        ${f('Contract End',`<input class="inp" type="date">`)}
      </div>
    </div></div>

    <div class="card" style="margin-bottom:14px"><div class="card-b">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;margin-bottom:12px">${icon('users')}User System Site <span style="color:var(--bad)">*</span></div>
      <div style="max-width:420px">${sfaSiteSelectHtml()}</div>
      <div class="hint muted" style="font-size:11px;margin-top:6px">Access is granted per System Site — tick every site this person works on.</div>
    </div></div>

    <div class="card" style="margin-bottom:14px">
      <div class="card-h"><h3>${icon('lock')}Access Control for New User <span class="pill p-info" style="height:15px;padding:0 5px;font-size:9.5px">?</span></h3>
        <div class="right"><button class="btn btn-sm" data-act="perm-reset">Clear all</button></div></div>
      <div class="card-b">${permCards()}</div>
    </div>

    <div style="display:flex;gap:14px;justify-content:center;padding:6px 0 10px">
      <button class="btn" style="min-width:230px;justify-content:center;height:40px;background:#f5b301;border-color:#e2a600;color:#3a2a00;font-weight:700" data-act="staff-reset">Reset</button>
      <button class="btn" style="min-width:230px;justify-content:center;height:40px;background:#0e9f6e;border-color:#0b8a5f;color:#fff;font-weight:700" data-act="staff-add">Add</button>
    </div>`});
}
function accessRights(){
  return pageHead({crumb:['Admin Access','Module Rights'], title:'Admin access',
    sub:'Modules are switched off entirely for roles that are not entitled — not just hidden.',
    actions:`<button class="btn btn-primary" data-act="toast" data-msg="Module rights saved">${icon('check')}Save rights</button>`,
    body:`<div class="grid g-3" style="margin-bottom:16px">
      ${ACCESS_TIERS.map(t=>`<div class="card"><div class="card-h"><h3 style="font-size:12.5px">${esc(t.tier)}</h3></div>
        <div class="card-b"><div class="chips" style="justify-content:flex-start">${t.modules.map(m=>`<span class="chip on">${esc(m)}</span>`).join('')}</div>
        <div class="muted" style="font-size:11.5px;margin-top:10px">${esc(t.note)}</div></div></div>`).join('')}
    </div>
    <div class="card"><div class="card-h"><h3>Open access to users</h3><div class="right"><span class="sub">Grant a module to a named user without changing the role</span></div></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>User</th><th>Role</th><th>SCM / Project</th><th>WIR</th><th>WCR</th><th>Settings</th><th>Verify</th></tr></thead>
      <tbody>${STAFF.filter(s=>s.tier!=='Client').map((s,i)=>`<tr>
        <td><div style="display:flex;align-items:center;gap:8px">${avatar(s.name)}<b style="font-size:12.5px">${esc(s.name)}</b></div></td>
        <td class="muted">${esc(s.tier)}</td>
        ${['SCM','WIR','WCR','Settings','Verify'].map((m,j)=>`<td><button class="seg" style="padding:0"><button class="${(i%3!==0&&j!==3)||i<2?'on':''}" data-act="toggle-chip" style="min-width:44px">${(i%3!==0&&j!==3)||i<2?'On':'Off'}</button></button></td>`).join('')}
      </tr>`).join('')}</tbody></table></div></div>`});
}
/* ================= Settings — overview + administration ================= */
function mkOpts(kind, arr){ return arr.map((x,i)=>({id:kind+i, no:i+1, n:x[0], r:x[1]||'', hot:!!x[2]})); }

const SET_POSITIONS = mkOpts('pos',[
  ['Assistant Operation Manager','New Option from Administration page'],
  ['Assistant Purchasing Manager','New Option from Administration page'],
  ['Business Development Engineer','New Option from Administration page'],
  ['Chargeman','New Option from Administration page'],
  ['Chief of Operation','New Option from Administration page'],
  ['Client','New Option from Administration page'],
  ['Contractual Operation Manager','Operation Department: HQ',1],
  ['Engineer','New Option from Administration page'],
  ['Engineer (I)','New Option from Administration page'],
  ['Head of Service','New Option from Administration page',1],
  ['Head of Site','New Option from Administration page'],
  ['Intern','New Option from Administration page'],
  ['Intern (Engineer)','New Option from Administration page'],
  ['Intern (Technician)','New Option from Administration page'],
  ['Inventory Officer','New Option from Administration page'],
  ['IT Executive','New Option from Administration page'],
  ['Maintenance Manager',''],
  ['Operation Executive','New Option from Administration page'],
  ['Operation Manager',''],
  ['Operation Supervisor','New Option from Administration page'],
  ['Project Engineer',''],
  ['Project Manager','New Option from Administration page'],
  ['Purchasing Executive',''],
  ['Purchasing Manager','New Option from Administration page'],
  ['Quality Assurance Executive',''],
  ['Quantity Surveyor','New Option from Administration page'],
  ['Safety & Health Officer',''],
  ['Sales Executive','New Option from Administration page'],
  ['Sales Manager',''],
  ['Secretary','New Option from Administration page'],
  ['Service Coordinator',''],
  ['Site Engineer','New Option from Administration page'],
  ['Site Supervisor',''],
  ['Store Keeper','New Option from Administration page'],
  ['Technical Assistant',''],
  ['Technical Executive','New Option from Administration page'],
  ['Technician',''],
  ['Technician (Air-Cond)','New Option from Administration page'],
  ['Technician (Electrical)',''],
  ['Admin Assistant','New Option from Administration page']
]);

const SET_DEPARTMENTS = mkOpts('dep',[
  ['Admin',''],
  ['Administration',''],
  ['Business Development',''],
  ['Client','New Option from Administration page'],
  ['department_sample','New Option from Administration page'],
  ['Engineering','New Option from Administration page'],
  ['FM','New Option from Administration page'],
  ['Human Resource',''],
  ['Operation',''],
  ['Operation (Beacon)','New Option from Administration page'],
  ['Operation (DC)',''],
  ['Operation (KLCC)',''],
  ['Operation (M1S)','New Option from Administration page'],
  ['Operation (MBC)',''],
  ['Operation (MST)',''],
  ['Operation (NU)',''],
  ['Operation (PERNAS)','New Option from Administration page'],
  ['Operation (SUNWAY)',''],
  ['Purchasing',''],
  ['Quality & Systems Development','New Option from Administration page'],
  ['Sales & Marketing',''],
  ['Management',''],
  ['Operation (HQ)','New Option from Administration page']
]);

const SET_SITES = mkOpts('site',[
  ['AFFIN BANK (AB)',''],
  ['AMCORP MALL (AM)','New Option from Administration page'],
  ['BANGSAR SOUTH (BS)',''],
  ['Beacon (BCN)','New Option from Administration page'],
  ['Columbia Hospital (CH)',''],
  ['Damansara Specialist (DSH)','New Option from Administration page'],
  ['Gleneagles Hospital (GH)',''],
  ['Great Eastern Mall (GEM)','New Option from Administration page'],
  ['Hospital Kuala Lumpur (HKL)',''],
  ['Intermark Mall (IM)','New Option from Administration page'],
  ['KL Sentral (KLS)',''],
  ['KLCC (KLC)','New Option from Administration page'],
  ['Menara Mesiniaga (MM)',''],
  ['Mid Valley Megamall (MVM)','New Option from Administration page'],
  ['Pavilion Kuala Lumpur (PKL)',''],
  ['M-Cube Headquarters (HQ)',''],
  ['MENARA 1 SENTRUM','New Option from Administration page'],
  ['Menara Bumiputera-Commerce (MBC)',''],
  ['MST','New Option from Administration page'],
  ['MST Green','New Option from Administration page'],
  ['NU SENTRAL','New Option from Administration page'],
  ['Pantai Hospital Kuala Lumpur (PHKL)',''],
  ['PAVI DAMANSARA','New Option from Administration page'],
  ['PERNAS','New Option from Administration page'],
  ['PUBLIKA','New Option from Administration page'],
  ['Roopi Medical Centre (RMC)','',1],
  ['site_sample','New Option from Administration page'],
  ['Sunway Medical Centre (SMC)',''],
  ['Suria KLCC','']
]);

const SET_KINDS = {
  position:   {one:'Position',     title:'Position setting',   list:'Position List', add:'Add New Position',   rows:SET_POSITIONS,
               sub:'Job titles offered in the Position dropdown when a staff record is created.'},
  department: {one:'Department',   title:'Department setting', list:'Department List', add:'Add New Department', rows:SET_DEPARTMENTS,
               sub:'Departments carried by staff records, work orders and reports.'},
  sites:      {one:'Project Site', title:'Site setting',       list:'Sites List', add:'Add Project',            rows:SET_SITES,
               sub:'Project sites and client sites available across the CMMS.', col:'Sites'}
};
const SET_VIEW = {};
function setView(k){
  if(!SET_VIEW[k]) SET_VIEW[k] = {page:1, size:15, q:'', sort:'no', dir:1, sel:new Set()};
  return SET_VIEW[k];
}
function setFiltered(k){
  const v = setView(k), q = v.q.trim().toLowerCase();
  let rows = SET_KINDS[k].rows.filter(r=>!q || (r.n+' '+r.r).toLowerCase().includes(q));
  rows = rows.slice().sort((a,b)=>{
    const x = v.sort==='no' ? a.no : String(a[v.sort]||'').toLowerCase();
    const y = v.sort==='no' ? b.no : String(b[v.sort]||'').toLowerCase();
    return x<y?-1:x>y?1:0;
  });
  if(v.dir<0) rows.reverse();
  return rows;
}
function setListInner(k){
  const c = SET_KINDS[k], v = setView(k), rows = setFiltered(k);
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page > pages) v.page = pages;
  const start = (v.page-1)*v.size, slice = rows.slice(start, start+v.size);
  const allSel = slice.length>0 && slice.every(r=>v.sel.has(r.id));
  const ar = key=> v.sort===key ? (v.dir>0?'▲':'▼') : '⇅';
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="set-all" data-kind="${k}" ${allSel?'checked':''}></th>
      <th class="srt" data-act="set-sort" data-kind="${k}" data-k="no"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="set-sort" data-kind="${k}" data-k="n">${c.col||c.one} <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="set-sort" data-kind="${k}" data-k="r">Remarks <span class="ar">${ar('r')}</span></th>
    </tr></thead><tbody>${slice.map(r=>`<tr>
      <td><input type="checkbox" data-act="set-check" data-kind="${k}" data-id="${r.id}" ${v.sel.has(r.id)?'checked':''}></td>
      <td class="num">${r.no}</td>
      <td ${r.hot?'style="color:#0f766e;font-weight:600"':''}>${esc(r.n)}</td>
      <td class="muted">${esc(r.r||'')}</td></tr>`).join('')}
      ${slice.length?'':'<tr><td colspan="4" class="muted" style="padding:22px;text-align:center">No entries match that search.</td></tr>'}
    </tbody></table></div>
    <div class="set-foot"><span>Showing ${rows.length?start+1:0} to ${Math.min(start+v.size, rows.length)} of ${rows.length} entries</span>
      <div class="pg">
        <button data-act="set-page" data-kind="${k}" data-p="${v.page-1}" ${v.page===1?'disabled':''}>‹</button>
        ${Array.from({length:pages},(_,i)=>`<button class="${i+1===v.page?'on':''}" data-act="set-page" data-kind="${k}" data-p="${i+1}">${i+1}</button>`).join('')}
        <button data-act="set-page" data-kind="${k}" data-p="${v.page+1}" ${v.page===pages?'disabled':''}>›</button>
      </div></div>`;
}
function refreshSetList(k){
  const host = document.getElementById('setList');
  if(host) host.innerHTML = setListInner(k);
  const n = document.getElementById('setSelCount');
  if(n){ const c = setView(k).sel.size; n.textContent = c ? c+' selected' : 'No rows selected'; }
}
function setListBody(k){
  const c = SET_KINDS[k], v = setView(k);
  const n = v.sel.size;
  return `<div class="card">
    <div class="card-h"><h3>${c.list}</h3><div class="right">
      <button class="btn btn-primary btn-sm" data-act="set-add" data-kind="${k}">${icon('plus')}${c.add}</button></div></div>
    <div class="card-b" style="padding:14px 16px 0">
      <div class="set-toolbar">
        <label class="set-bar">Show
          <select class="inp-mini" data-set-size data-kind="${k}">${[10,15,25,50].map(x=>`<option ${x===v.size?'selected':''}>${x}</option>`).join('')}</select>
          entries</label>
        <label class="set-bar">Search:
          <input class="inp-mini" data-set-q data-kind="${k}" value="${esc(v.q)}" style="width:220px" placeholder="Filter ${c.one.toLowerCase()}…"></label>
      </div>
    </div>
    <div id="setList">${setListInner(k)}</div>
  </div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:14px">
    <button class="btn btn-sm" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="set-bulk" data-kind="${k}">${icon('x')}Bulk Delete</button>
    <span class="muted" style="font-size:11.5px" id="setSelCount">${n?n+' selected':'No rows selected'}</span>
  </div>`;
}

/* ---- staff fields ---- */
const SF_TABS = ['Add Staff','Edit Staff','Staff Preview','User Profile','Register'];
const SF_GROUPS = [
  {g:'Staff information', f:[
    ['photo','Profile Photo',      {show:1,edit:1,req:0}],
    ['name','Name',                {show:1,edit:1,req:1,q:1}],
    ['username','Username',        {show:1,edit:1,req:1,q:1}],
    ['userid','User ID',           {show:1,edit:1,req:1,q:1}],
    ['position','Position',        {show:1,edit:1,req:1}],
    ['department','Department',    {show:1,edit:1,req:1}],
    ['site','Site',                {show:1,edit:1,req:1,q:1}],
    ['nric','NRIC',                {show:1,edit:1,req:0}],
    ['sites','System Sites',       {show:0,edit:1,req:0}]
  ]},
  {g:'Contact & employment', f:[
    ['gender','Gender',            {show:1,edit:1,req:0}],
    ['email','Email',              {show:1,edit:1,req:0}],
    ['contact','Contact',          {show:1,edit:1,req:0}],
    ['emergency','Emergency Contact',{show:1,edit:1,req:0}],
    ['employment','Employment',    {show:1,edit:1,req:0}],
    ['status','Status',            {show:1,edit:1,req:0}]
  ]},
  {g:'Key dates', f:[
    ['join','Date Join',           {show:1,edit:1,req:0}],
    ['confirm','Date Confirm',     {show:1,edit:1,req:0}],
    ['end','Contract End',         {show:1,edit:1,req:0}]
  ]}
];
const SF_STORE = {};
function sfData(tab){
  if(!SF_STORE[tab]) SF_STORE[tab] = SF_GROUPS.map(g=>({g:g.g, f:g.f.map(x=>({k:x[0], l:x[1], q:!!x[2].q, show:x[2].show, edit:x[2].edit, req:x[2].req}))}));
  return SF_STORE[tab];
}
function staffFieldsBody(){
  const tab = SF_TABS.includes(STATE.sfTab) ? STATE.sfTab : 'Add Staff';
  const data = sfData(tab);
  const toggle = (l, cls, on, w)=>`<button class="sf-tag ${on?cls:''}" data-act="sf-toggle" data-tab="${tab}" data-f="${l}" data-w="${w}">${icon(w==='req'?(on?'alert':'x'):(on?'check':'x'))}${on?(w==='show'?'Show':w==='edit'?'Editable':'Required'):(w==='show'?'Hide':w==='edit'?'Read-only':'Non-Required')}</button>`;
  return `<div class="card"><div class="card-b">
    <div style="display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:240px">
        <h3 style="font-size:15px;font-weight:750;display:flex;align-items:center;gap:7px">${icon('shield')}Staff Field Visibility</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-top:5px;line-height:1.55;max-width:760px">
          Choose what each staff page shows. Display keeps a field visible and read-only. Required applies only when the field is editable.</p>
      </div>
      <button class="btn btn-sm" data-act="sf-default" data-tab="${tab}">${icon('arrow')}Default</button>
    </div>
    <div class="tabs" style="margin:16px 0 12px">${SF_TABS.map(t=>`<button class="tab ${t===tab?'active':''}" data-act="sf-tab" data-t="${t}">${t}</button>`).join('')}</div>
    <div class="sf-note">Name, Username, User ID and Site stay shown and required so a staff record can still be updated.</div>
    ${data.map(g=>`<div class="sf-grp">${esc(g.g)}</div>
      <div class="sf-grid">${g.f.map(x=>`<div class="sf-row">
        <span class="sf-l">${esc(x.l)}${x.q?'<span class="q">?</span>':''}</span>
        <span class="sf-tags">${toggle(x.k,'on',x.show,'show')}${toggle(x.k,'edit',x.edit,'edit')}${toggle(x.k,'req',x.req,'req')}</span>
      </div>`).join('')}</div>`).join('')}
    <div style="text-align:center;margin-top:20px"><button class="btn btn-primary" data-act="sf-save" data-tab="${tab}">${icon('check')}Save</button></div>
  </div></div>`;
}

/* ---- module access ---- */
const ACC_MODULES = ['Dashboard','Asset Map','Preventive','Corrective','Assets','SCM / Project','WIR','WCR'];
const ACC_SETS = [
  [['Preventive','None']],
  [['Dashboard','None'],['Preventive','None'],['Corrective','None'],['SCM / Project','None'],['WIR','None'],['WCR','Custom']],
  [['Dashboard','Custom'],['Preventive','None'],['Corrective','None'],['Asset Map','None'],['SCM / Project','None'],['WIR','None'],['WCR','Custom']],
  [['Dashboard','Custom'],['Asset Map','None'],['Preventive','None'],['Corrective','None'],['Assets','None'],['SCM / Project','None'],['WIR','None'],['WCR','Custom']]
];
const ACC_LVL = [2,0,0,3,0,3,0,0,3,3,0,0,3,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1];
const ACC = {q:'', mod:'all', size:15, page:1, sort:1, sel:new Set()};
function accSource(){
  return SET_POSITIONS.map((p,i)=>({id:p.id, n:p.n, sub:p.r||'—', mods:ACC_SETS[ACC_LVL[i]||0]}));
}
function accFiltered(){
  const q = ACC.q.trim().toLowerCase();
  let rows = accSource().filter(r=>!q || (r.n+' '+r.sub).toLowerCase().includes(q));
  if(ACC.mod!=='all') rows = rows.filter(r=>r.mods.some(m=>m[0]===ACC.mod));
  rows = rows.slice().sort((a,b)=> a.n.toLowerCase()<b.n.toLowerCase()? -ACC.sort : a.n.toLowerCase()>b.n.toLowerCase()? ACC.sort : 0);
  return rows;
}
function accListInner(){
  const rows = accFiltered(), pages = Math.max(1, Math.ceil(rows.length/ACC.size));
  if(ACC.page>pages) ACC.page = pages;
  const start = (ACC.page-1)*ACC.size, slice = rows.slice(start, start+ACC.size);
  const allSel = slice.length>0 && slice.every(r=>ACC.sel.has(r.id));
  return `<div class="card-b" style="padding:2px 16px 0">
      <div class="set-toolbar">
        <label class="set-bar"><input type="checkbox" data-act="acc-all" ${allSel?'checked':''}> Select All</label>
        <label class="set-bar">Per page <select class="inp-mini" data-acc-size>${[15,25,50].map(x=>`<option ${x===ACC.size?'selected':''}>${x}</option>`).join('')}</select></label>
      </div>
      <div class="set-bar" style="padding-bottom:12px">Showing <b style="margin:0 3px">${rows.length?start+1:0}-${Math.min(start+ACC.size,rows.length)}</b> of <b style="margin:0 3px">${rows.length}</b></div>
      ${slice.map(r=>`<div class="acc-row">
        <div class="acc-top">
          <input type="checkbox" data-act="acc-check" data-id="${r.id}" ${ACC.sel.has(r.id)?'checked':''}>
          ${avatar(r.n)}
          <span class="acc-name"><b>${esc(r.n)}</b><span>${esc(r.sub)}</span></span>
          <button class="acc-chev" data-act="acc-open" data-id="${r.id}" aria-label="Open module access">›</button>
        </div>
        <div class="acc-mods"><span class="acc-cap">MODULE ACCESS</span>
          <span class="chips">${r.mods.map(m=>`<span class="chip on">${esc(m[0])}<i class="chip-b">${m[1]}</i></span>`).join('')}</span></div>
      </div>`).join('')}
      ${slice.length?'':'<div class="muted" style="padding:22px;text-align:center;font-size:12.5px">Nothing matches that filter.</div>'}
      <div class="set-foot"><span></span><div class="pg">
        <button data-act="acc-page" data-p="${ACC.page-1}" ${ACC.page===1?'disabled':''}>‹</button>
        ${Array.from({length:pages},(_,i)=>`<button class="${i+1===ACC.page?'on':''}" data-act="acc-page" data-p="${i+1}">${i+1}</button>`).join('')}
        <button data-act="acc-page" data-p="${ACC.page+1}" ${ACC.page===pages?'disabled':''}>›</button>
      </div></div>
    </div>`;
}
function refreshAcc(){
  const host = document.getElementById('accList');
  if(host) host.innerHTML = accListInner();
}
function accessBody(){
  return `<div class="card">
    <div class="card-h"><h3>Module Access</h3><div class="right">
      <input class="inp-mini" data-acc-q value="${esc(ACC.q)}" placeholder="Nickname, name, department, site…" style="width:260px"></div></div>
    <div class="card-b" style="padding:14px 16px 0">
      <div class="set-toolbar">
        <label class="set-bar">Module
          <select class="inp-mini" data-acc-mod><option value="all">All Modules</option>${ACC_MODULES.map(m=>`<option ${ACC.mod===m?'selected':''}>${m}</option>`).join('')}</select></label>
        <label class="set-bar">Sort by
          <select class="inp-mini" data-acc-sort><option ${ACC.sort===1?'selected':''}>Position A-Z</option><option ${ACC.sort===-1?'selected':''}>Position Z-A</option></select></label>
      </div>
    </div>
    <div id="accList">${accListInner()}</div>
  </div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
    <button class="btn btn-sm" data-act="toast" data-msg="Module access exported as CSV">${icon('dl')}Export</button>
    <button class="btn btn-sm" data-act="toast" data-msg="Export emailed to you">${icon('send')}Export email</button>
    <button class="btn btn-sm" style="background:var(--warn);border-color:var(--warn);color:#fff" data-act="toast" data-msg="Selected users marked In-Active">${icon('pause')}In-Activ</button>
    <button class="btn btn-sm" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="toast" data-msg="Module access removed for the selected users">${icon('x')}Remove Access</button>
  </div>`;
}

/* ---- administration shell ---- */
const SET_TABS = [['position','Position'],['department','Department'],['sites','Project Sites'],['staff-fields','Staff Fields'],['access','Access']];
function settingsAdministration(sec){
  const key = SET_TABS.some(t=>t[0]===sec) ? sec : 'position';
  const c = SET_KINDS[key];
  const title = key==='staff-fields' ? 'Staff Fields' : key==='access' ? 'Access' : c.title;
  const sub = key==='staff-fields' ? 'Which fields each staff screen shows, and whether they stay editable or required.'
            : key==='access'  ? 'Per-position module rights. Open a row to see the module list handed to that position.'
            : c.sub;
  return pageHead({
    crumb:['Settings','Administration', title],
    title: title,
    sub: sub,
    actions:`<a class="btn" href="#/settings/overview">${icon('arrow')}Exit</a>`,
    tabs:`<div class="tabs">${SET_TABS.map(([id,l])=>`<a class="tab ${id===key?'active':''}" href="#/settings/administration/${id}">${l}</a>`).join('')}</div>`,
    body: key==='staff-fields' ? staffFieldsBody() : key==='access' ? accessBody() : setListBody(key)
  });
}

/* ---- settings overview ---- */
const SET_OVER_CARDS = [
  {g:'System', d:'Manage access, communications and system configuration.', cards:[
    {i:'users',  t:'Administration',      d:'Positions, staff fields and access permissions.', go:'#/settings/administration/position', hi:true},
    {i:'send',   t:'Notification',        d:'Delivery channels, recipient groups and messages.', go:'#/settings/notification'},
    {i:'filter', t:'Rules & Automations', d:'Conditions, assignments, form fill and automated notifications.', go:'#/settings/rules'},
    {i:'cog',    t:'General Setting',     d:'Security, system sites, calendar and system defaults.', go:'#/settings/general'}
  ]},
  {g:'Operations', d:'Configure the modules used to run your daily operations.', cards:[
    {i:'cal',    t:'Preventive',   d:'Maintenance teams, work templates and service targets.', go:'#/settings/preventive'},
    {i:'wrench', t:'Corrective',   d:'Work order categories, teams and response targets.', go:'#/settings/corrective'},
    {i:'layers', t:'Assets',       d:'Asset categories, locations and lifecycle references.', go:'#/settings/assets'},
    {i:'box',    t:'Spare Part',   d:'Stock flow, item categories and store references.', go:'#/settings/sparepart'},
    {i:'clip',   t:'MCUBE Setting',d:'Client and site configuration for MCUBE.', go:'#/settings/mcube'}
  ]}
];
function setCardsHtml(){
  const q = (STATE.setQ||'').trim().toLowerCase();
  const card = o => {
    const head = `<span class="set-ic">${icon(o.i)}</span>
      <span class="set-t">${esc(o.t)}${icon('chev','i set-chev')}</span>
      <span class="set-d">${esc(o.d)}</span>`;
    return o.go
      ? `<a class="set-card ${o.hi?'hi':''}" href="${o.go}">${head}</a>`
      : `<button class="set-card" data-act="toast" data-msg="${esc(o.t)} settings are outside this prototype">${head}</button>`;
  };
  const groups = SET_OVER_CARDS.map(g=>{
    const cards = g.cards.filter(o=>!q || (o.t+' '+o.d).toLowerCase().includes(q));
    if(!cards.length) return '';
    return `<div class="set-grp"><div class="set-grp-h">${esc(g.g)}</div><div class="set-grp-d">${esc(g.d)}</div>
      <div class="set-cards">${cards.map(card).join('')}</div></div>`;
  }).join('');
  return groups || '<div class="card"><div class="empty">No setting matches that search.</div></div>';
}
function refreshSetCards(){
  const host = document.getElementById('setCards');
  if(host) host.innerHTML = setCardsHtml();
}
function settingsOverview(){
  return pageHead({
    crumb:['Settings','Overview'], title:'Settings',
    sub:'One place for system configuration, module defaults and access.',
    actions:`<button class="btn" style="background:var(--brand-soft);border-color:#c3d8f8;color:var(--brand-ink)" data-act="set-logs">${icon('clock')}Settings Logs</button>
      <div style="position:relative"><span style="position:absolute;left:10px;top:9px;color:var(--muted)">${icon('search','i')}</span>
      <input class="inp" id="setFind" data-set-find value="${esc(STATE.setQ||'')}" placeholder="Find a setting…" style="width:250px;padding-left:31px"></div>`,
    body:`<div id="setCards">${setCardsHtml()}</div>
      <div class="hint muted" style="font-size:11.5px;margin-top:6px">Built out: <a class="link" href="#/settings/general">General Setting</a> (welcome text, system sites, security, work orders), <a class="link" href="#/settings/administration/position">Administration</a> and <a class="link" href="#/settings/mcube">MCUBE Setting</a> → Client. The other cards open a map of what belongs in that area.</div>`
  });
}
const SET_LOGS = [
  ['pos-12','Position','Intern added','Tan Wei Ming','08 Dec 2026 · 09:12'],
  ['dep-06','Department','Engineering remarks updated','Farah Idris','07 Dec 2026 · 16:40'],
  ['acc-31','Access','WCR set to Custom for Site Engineer','Tan Wei Ming','07 Dec 2026 · 11:03'],
  ['sf-Add','Staff Fields','NRIC switched to hide on Add Staff','Farah Idris','06 Dec 2026 · 17:22'],
  ['site-23','Project Sites','PAVI DAMANSARA added','Suresh Kumar','06 Dec 2026 · 10:05'],
  ['pos-04','Position','Chargeman access expanded to 8 modules','Tan Wei Ming','05 Dec 2026 · 14:58'],
  ['dep-05','Department','department_sample renamed','Farah Idris','05 Dec 2026 · 09:31'],
  ['acc-06','Access','Client position granted WIR access','Tan Wei Ming','04 Dec 2026 · 15:47']
];
function openSetLogs(){
  openSheet('Settings logs', `<div class="list-item" style="background:var(--surface-2)">
      <span class="li-main" style="font-size:11px;color:var(--muted)">8 of 412 changes · newest first</span></div>
    ${SET_LOGS.map(([id,area,what,who,when])=>`<div class="list-item">
      <span class="li-ic tint-brand">${icon('cog')}</span>
      <span class="li-main"><b>${esc(what)}</b><span>${esc(area)} · ${esc(who)}</span></span>
      <span class="muted" style="font-size:11px;white-space:nowrap">${esc(when)}</span></div>`).join('')}`);
}
function openSetAdd(kind){
  const c = SET_KINDS[kind] || SET_KINDS.position;
  openSheet(c.add, `<div class="form-grid">
      <div class="full">${fld(c.one+' name',`<input class="inp" id="setAddName" placeholder="e.g. ${kind==='sites'?'NEW SITE (NS)':'Operation Manager'}">`)}</div>
      <div class="full">${fld('Remarks',`<input class="inp" id="setAddRemarks" placeholder="New Option from Administration page">`)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" data-act="set-add-save" data-kind="${kind}">${icon('plus')}Save</button></div>`);
}
function accessDetail(id){
  const r = accSource().find(x=>x.id===id); if(!r) return;
  openSheet(r.n, `<div class="list-item" style="background:var(--surface-2)"><span class="li-main" style="font-size:11.5px;color:var(--muted)">Position · ${esc(r.sub)}</span></div>
    ${ACC_MODULES.map(m=>{
      const hit = r.mods.find(x=>x[0]===m);
      return `<div class="list-item"><span class="li-ic ${hit?'tint-brand':'tint-muted'}">${icon('shield')}</span>
        <span class="li-main"><b>${esc(m)}</b></span>
        <span class="pill ${hit? (hit[1]==='Custom'?'p-info':'p-muted') : 'p-muted'}">${hit?hit[1]:'No access'}</span></div>`;
    }).join('')}`);
}

/* ================= Settings — General Setting ================= */
const GS_SITES = [
  {no:1, code:'00', n:'HQ',              r:''},
  {no:2, code:'01', n:'Sunway',          r:''},
  {no:3, code:'02', n:'PHKL',            r:''},
  {no:4, code:'03', n:'Johnson Control', r:''},
  {no:5, code:'04', n:'KLCC',            r:''}
];
function openGsSite(no){
  const row = GS_SITES.find(s=>String(s.no)===String(no));
  const nextCode = String(GS_SITES.reduce((m,s)=>Math.max(m,s.no),0)).padStart(2,'0');
  openSheet(row ? 'Edit System Site' : 'Add New System Site', `<div class="form-grid">
      <div class="full">${fld('Code',`<input class="inp mono" id="gsCode" value="${row?esc(row.code):nextCode}" placeholder="05">`)}</div>
      <div class="full">${fld('Sites Name',`<input class="inp" id="gsName" value="${row?esc(row.n):''}" placeholder="e.g. Menara 1 Sentrum">`)}</div>
      <div class="full">${fld('Remarks',`<input class="inp" id="gsRemarks" value="${row?esc(row.r):''}" placeholder="Optional">`)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" data-act="gs-site-save">${icon('check')}Save</button>
    </div>`);
}
function openGsRemove(no){
  const row = GS_SITES.find(s=>String(s.no)===String(no));
  if(!row) return;
  openSheet('Remove System Site', `<div class="list-item" style="background:var(--surface-2)">
      <span class="li-ic tint-bad">${icon('alert')}</span>
      <span class="li-main"><b>${esc(row.n)}</b><span>Code ${esc(row.code)}</span></span></div>
    <p style="font-size:12.5px;color:var(--ink-2);line-height:1.6;margin:14px 0 0">
      Removing a system site takes it out of this list and out of every site picker. Staff records, work orders and history already recorded against it are kept.</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="gs-del-confirm" data-no="${row.no}">${icon('x')}Remove</button>
    </div>`);
}
function saveGsSite(){
  const name = (document.getElementById('gsName').value || '').trim();
  if(!name){ toast('Sites Name is required'); return; }
  const code = (document.getElementById('gsCode').value || '').trim();
  const rem  = (document.getElementById('gsRemarks').value || '').trim();
  const editing = STATE.gsNo != null ? GS_SITES.find(s=>String(s.no)===String(STATE.gsNo)) : null;
  if(editing){ Object.assign(editing, {code:code||editing.code, n:name, r:rem}); toast(name+' updated'); }
  else {
    const next = GS_SITES.reduce((m,s)=>Math.max(m,s.no),0) + 1;
    GS_SITES.push({no:next, code:code||String(next-1).padStart(2,'0'), n:name, r:rem});
    toast(name+' added to System Sites');
  }
  STATE.gsNo = null;
  closeSheet(); render();
}
const GS_SEC = [
  ['password','Password Policy','lock'],
  ['brute','Brute-Force Protection','shield'],
  ['sessions','Sessions','clock'],
  ['activity','Activity','filter'],
  ['concurrent','Concurrent Users','users'],
  ['inactive','Inactive Users','user']
];
const GS_WELCOME = `Welcome to {system_name}. Thank you for joining us. To keep you notify for any work updates from the system, please follow these steps:<ul><li>Download <a href="#">Telegram</a> app from <a href="#">Play Store</a> or <a href="#">App Store</a>.</li><li>Next, open the Telegram application and complete the registration.</li><li>Go to the search button (top right corner) and type <b>{bot_name}</b>.</li><li>Click the Start button and type your full name <b>{full_name}</b> in the app and click Send.</li><li>Done!</li></ul>`;
const GS_VARS = {'{system_name}':'yCloudx','{bot_name}':'M-Cube_yCloudx','{full_name}':'Akmal Faiz bin Abdul Rahim'};

function gsBand(ic, title, sub){
  return `<div class="gs-band">${icon(ic,'i')}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></div>`;
}
function gsField(label, control, note){
  return `<div class="gs-field"><label class="gs-lab">${label}</label>${control}${note?`<div class="gs-note">${note}</div>`:''}</div>`;
}
function gsToggle(key, title, sub, glyph, tint){
  const on = !!STATE.tog[key];
  return `<div class="gs-row">
    <span class="ic" style="background:${tint.bg};color:${tint.fg}">${glyph}</span>
    <span class="li-main"><b>${title}</b>${sub?`<span>${sub}</span>`:''}</span>
    <button class="switch ${on?'on':''}" data-act="gsw" data-k="${key}" aria-label="${esc(title)}"></button></div>`;
}
const TINT_OK = {bg:'var(--ok-soft)', fg:'#0a7a55'};
const TINT_BRAND = {bg:'var(--brand-soft)', fg:'var(--brand-ink)'};
const TINT_INFO = {bg:'var(--info-soft)', fg:'#07778f'};
const TINT_BAD = {bg:'var(--bad-soft)', fg:'#b91c1c'};
const TINT_WARN = {bg:'var(--warn-soft)', fg:'#a3610a'};

function gsWelcome(){
  const body = STATE.welcomeHtml || GS_WELCOME;
  const preview = body.replace(/\{system_name\}|\{bot_name\}|\{full_name\}/g, m=>GS_VARS[m]);
  return `<div class="gs-panel">
    ${gsBand('pen','New User Welcome','New User Welcome')}
    <div class="gs-body">
      <p class="gs-lede">This Text Is Shown on the Home Page Under Get Started, and in the New User Notification.</p>
      <p class="gs-note" style="margin-bottom:12px">Use {system_name}, {bot_name}, and {full_name}. They Are Filled In Automatically.</p>
      <div class="gs-toolbar">
        ${[['bold','B','font-weight:800'],['italic','I','font-style:italic'],['underline','U','text-decoration:underline'],
           ['insertUnorderedList','≡',''],['insertOrderedList','1.',''],['justifyLeft','⇤',''],['justifyCenter','↔','']]
          .map(([cmd,l,s])=>`<button data-act="gs-rt" data-cmd="${cmd}" style="${s}">${l}</button>`).join('')}
        <button data-act="gs-rt" data-cmd="formatBlock" data-arg="H3" title="Heading">TT</button>
        <button data-act="gs-rt" data-cmd="createLink" title="Link">🔗</button>
      </div>
      <div class="gs-editor" id="gsEditor" contenteditable="true" spellcheck="false">${body}</div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <button class="btn btn-primary" data-act="gs-save-welcome">${icon('check')}Save</button>
        <button class="btn" data-act="gs-reset-welcome">${icon('arrow')}Reset to Default</button>
      </div>
      <div class="gs-sect">Preview</div>
      <div class="gs-preview"><div class="gp-head">${icon('star','i')}Get Started:</div><div class="gp-body">${preview}</div></div>
    </div></div>`;
}
function gsSitesInner(){
  const v = STATE.gsSort || {k:'no', d:1};
  const q = (STATE.gsQ||'').trim().toLowerCase();
  let rows = GS_SITES.filter(s=>!q || (s.code+' '+s.n+' '+s.r).toLowerCase().includes(q));
  rows = rows.slice().sort((a,b)=>{
    const x = v.k==='no' ? a.no : String(a[v.k]||'').toLowerCase();
    const y = v.k==='no' ? b.no : String(b[v.k]||'').toLowerCase();
    return x<y?-1:x>y?1:0;
  });
  if(v.d<0) rows.reverse();
  const ar = k=> v.k===k ? (v.d>0?'▲':'▼') : '⇅';
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th class="srt" data-act="gs-sort" data-k="no" style="width:70px"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="gs-sort" data-k="code">Code <span class="ar">${ar('code')}</span></th>
      <th class="srt" data-act="gs-sort" data-k="n">Sites Name <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="gs-sort" data-k="r">Remarks <span class="ar">${ar('r')}</span></th>
      <th style="width:150px"></th>
    </tr></thead><tbody>${rows.map(s=>`<tr>
      <td class="num">${s.no}</td><td class="mono">${esc(s.code)}</td>
      <td style="color:var(--brand-ink);font-weight:600">${esc(s.n)}</td>
      <td class="muted">${esc(s.r||'')}</td>
      <td style="white-space:nowrap"><button class="btn btn-sm" data-act="gs-edit" data-no="${s.no}">Edit</button>
        <button class="btn btn-sm" style="color:#b91c1c;border-color:#f3cccc" data-act="gs-del" data-no="${s.no}">Remove</button></td></tr>`).join('')}
      ${rows.length?'':'<tr><td colspan="5" class="muted" style="text-align:center;padding:20px">No site matches that search.</td></tr>'}
    </tbody></table></div>`;
}
function gsSites(){
  return `<div class="gs-panel">
    <div class="card-h" style="padding:14px 16px"><h3>${icon('users')}System Sites List</h3>
      <div class="right"><button class="btn btn-primary btn-sm" data-act="gs-add">${icon('plus')}Add New System Site</button></div></div>
    <div class="card-b" style="padding-bottom:0">
      <div class="set-toolbar" style="justify-content:flex-end">
        <label class="set-bar">Search: <input class="inp-mini" data-gs-q value="${esc(STATE.gsQ||'')}" style="width:220px"></label>
      </div>
    </div>
    <div id="gsBody">${gsSitesInner()}</div>
    <div class="set-foot"><span>${GS_SITES.length} system site${GS_SITES.length===1?'':'s'}</span><span></span></div>
  </div>
  <div class="hint muted" style="font-size:11.5px;margin-top:8px">System Sites is the top-level site key used by Staff Information, Work Orders and every report. Project Sites under Administration are the client-facing site list.</div>`;
}
function refreshGsBody(){
  const h = document.getElementById('gsBody');
  if(h) h.innerHTML = gsSitesInner();
}

/* ---------- security ---------- */
function gsSecPanel(){
  const t = STATE.gsec || 'password';
  if(t==='brute')    return gsBrute();
  if(t==='sessions') return gsSessions();
  if(t==='activity') return gsActivity();
  if(t==='concurrent') return gsConcurrent();
  if(t==='inactive') return gsInactive();
  return gsPassword();
}
function gsSecurity(){
  return `<div class="gs-seg">${GS_SEC.map(([k,l,ic])=>
      `<button class="${k===(STATE.gsec||'password')?'on':''}" data-act="gsec" data-t="${k}">${icon(ic,'i')}${l}</button>`).join('')}</div>
    <div id="secPanel">${gsSecPanel()}</div>`;
}
function refreshSecPanel(){
  const h = document.getElementById('secPanel');
  if(h) h.innerHTML = gsSecPanel();
  document.querySelectorAll('.gs-seg button').forEach(b=>b.classList.toggle('on', b.dataset.t===STATE.gsec));
}
function gsPassword(){
  return `<div class="gs-panel">
    ${gsBand('lock','Password Restriction For All User','Security')}
    <div class="gs-body">
      <label class="gs-lab">Default Password <span class="q">?</span></label>
      <button class="btn btn-sm" id="gsPw" data-act="reveal-pw" style="font-family:ui-monospace,monospace;background:var(--ok-soft);border-color:transparent;color:#0a7a55">** Click to reveal password **</button>
      <div class="gs-grid4 gs-grid3" style="margin:16px 0 4px">
        ${gsField('Minimum password length','<input class="inp" type="number" value="4">')}
        ${gsField('All user required to change password every','<input class="inp" type="number" value="0">')}
        ${gsField('Month / Year','<select class="inp"><option>--</option><option>Month</option><option>Year</option></select>')}
      </div>
      <div style="margin-top:14px">
        ${gsToggle('pw-upper','Required lower &amp; uppercase character','eg: a,b,c,D,E,F..','A',TINT_OK)}
        ${gsToggle('pw-special','Required atleast 1 special character','eg: .%,^,&amp;,&#92;(','✻',TINT_INFO)}
        ${gsToggle('pw-number','Required atleast 1 number','eg: 1,2,3,4,5..','⇅',TINT_BRAND)}
        ${gsToggle('pw-force','Force all user to change password immediately','Tick this option will force all user to change their password immediately.','🔒',TINT_BAD)}
      </div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" data-act="toast" data-msg="Password policy updated">Update</button>
    </div></div>`;
}
function gsBrute(){
  return `<div class="gs-panel">
    ${gsBand('shield','Enable Brute-Force Protection','Security')}
    <div class="gs-body">
      <p class="gs-lede">Locks sign-in for a username (and optionally an IP address) after too many wrong passwords. Applies to everyone who signs in with a username and password. SSO sign-ins (Microsoft, Google…) are protected by the provider.</p>
      <div style="margin:14px 0 4px">
        ${gsToggle('bf-on','Enable Brute-Force Protection','','⚑',TINT_BRAND)}
      </div>
      <div class="gs-grid4" style="margin-top:10px">
        ${gsField('Wrong Passwords Per User','<input class="inp" type="number" value="5">')}
        ${gsField('Within (Minutes)','<input class="inp" type="number" value="15">')}
        ${gsField('Lock For (Minutes)','<input class="inp" type="number" value="15">','0 = Locked Until An Admin Unlocks It')}
        ${gsField('Wrong Passwords Per IP (0 = Off)','<input class="inp" type="number" value="30">')}
      </div>
      <div style="margin-top:16px">
        ${gsToggle('bf-mail','Email The User When Their Sign-In Is Locked','','✉',TINT_INFO)}
        ${gsToggle('bf-mail-admins','Email These Admins When An Account Is Locked (Wrong Passwords Or Wrong Two-Step Codes)','','⚑',TINT_WARN)}
      </div>
      <textarea class="inp" style="height:60px;padding:9px 11px;width:100%;resize:vertical">admin@company.com, it@company.com</textarea>
      <div class="gs-note">Separate addresses with commas. Invalid addresses are dropped when saved.</div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:14px" data-act="toast" data-msg="Brute-force protection updated">Update</button>
    </div></div>`;
}
function gsSessions(){
  return `<div class="gs-panel">
    ${gsBand('clock','Sessions','Security')}
    <div class="gs-body">
      <p class="gs-lede">Applies to all web sessions, including users who signed in with SSO. Put 0 to turn a limit off. Background refreshes do not count as activity. The mobile app is not affected.</p>
      <div class="gs-grid4" style="margin-top:14px">
        ${gsField('Sign Out After Idle (Minutes)','<input class="inp" type="number" value="0">','Without Remember Me, Each Full Page Starts These Minutes Again. 0 Ends The Login When The Browser Closes.')}
        ${gsField('Maximum Session Length (Hours)','<input class="inp" type="number" value="0">','Ends A Sign-In Without Remember Me This Many Hours After Sign-In, Even While It Is Still In Use. 0 Turns This Off.')}
        ${gsField('&quot;Remember Me&quot; Lasts (Days)','<input class="inp" type="number" value="90">','How Long Remember Me Keeps The Person Signed In After The Browser Closes.')}
        ${gsField('Close Unfinished Sign-Ins After (Days)','<input class="inp" type="number" value="7">','Unfinished Web Sign-Ins With No End Time Are Marked Session Expired After This Many Days. Remember Me And The Mobile App Are Not Included.')}
      </div>
      <div style="margin-top:8px">
        ${gsToggle('ss-new','Email The User When They Sign In From A New Device (Not Sent For Their First Device)','','▭',TINT_INFO)}
        ${gsToggle('ss-takeover','Ask Before Taking Over An Open Sign-In','When This Username Already Has An Open Web Sign-In, The Login Page Asks Before Continuing.','⇥',TINT_BRAND)}
      </div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" data-act="toast" data-msg="Session settings updated">Update</button>
    </div></div>`;
}
function gsActivity(){
  return `<div class="gs-panel">
    ${gsBand('filter','Activity','Recent Failed Sign-Ins')}
    <div class="gs-body">
      <div class="gs-stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <div class="gs-stat"><b>0</b><span>Locked Now</span></div>
        <div class="gs-stat"><b>0</b><span>Failed Sign-Ins Today</span></div>
      </div>
      <div class="gs-warn">Brute-Force Protection Is Off — Failed Sign-Ins Are Not Recorded Or Locked.</div>
      <div class="gs-sect2">Locked Accounts</div>
      <div class="tbl-wrap" style="border:1px solid var(--line);border-radius:9px;overflow:hidden">
        <table class="tbl"><thead><tr><th>Name</th><th>Nickname</th><th>Unlocks In</th></tr></thead>
        <tbody><tr><td colspan="3" class="muted" style="text-align:center;padding:18px">No Locked Accounts.</td></tr></tbody></table></div>
      <div class="gs-sect2">Sign A User Out Everywhere</div>
      <p class="gs-lede">Ends all of the user's web sessions (they notice within about 30 seconds), removes their "remember me" and remembered devices. Use it for a lost laptop or a leaving staff member.</p>
      <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">
        <select class="inp" style="width:320px"><option>-- Select User --</option>${internalStaff().map(s=>`<option>${esc(s.name)}</option>`).join('')}</select>
        <button class="btn btn-sm" style="border-color:#f6b6b6;color:#b91c1c" data-act="toast" data-msg="Sign-out request sent to every device">${icon('logout')}Sign Out Everywhere</button>
      </div>
      <div class="gs-sect2">Recent Failed Sign-Ins</div>
      <div class="tbl-wrap" style="border:1px solid var(--line);border-radius:9px;overflow:hidden">
        <table class="tbl"><thead><tr><th>Time</th><th>Username</th><th>IP</th></tr></thead>
        <tbody><tr><td colspan="3" class="muted" style="text-align:center;padding:18px">None Recorded.</td></tr></tbody></table></div>
    </div></div>`;
}
function gsConcurrent(){
  return `<div class="gs-panel">
    ${gsBand('users','Concurrent Users','How Many People Can Use The System At The Same Time')}
    <div class="gs-body">
      <div class="gs-stats">
        <div class="gs-stat"><b>0</b><span>Seats In Use Now</span></div>
        <div class="gs-stat"><b>—</b><span>Logins Refused From</span></div>
        <div class="gs-stat"><b>0</b><span>Peak Today</span></div>
        <div class="gs-stat"><b>0</b><span>Peak This Month</span></div>
      </div>
      <div class="gs-warn">No seat limit is set — anyone can sign in. Seats are only counted once a limit is set.</div>
      <div class="gs-sect2">Seat Settings</div>
      <div class="gs-note" style="display:flex;align-items:center;gap:6px;margin-bottom:6px">${icon('lock','i')}Only YCloudx System Engineers can change these settings.</div>
      <p class="gs-lede">One seat = one person, however many devices they use. Web and SSO sign-ins only — the mobile app does not take a seat. When every seat is taken, new sign-ins are refused until someone signs out or their seat is released.</p>
      <div class="gs-grid4" style="margin-top:14px">
        ${gsField('Seats (0 = No Limit)','<input class="inp" type="number" value="0">','How many people can be signed in at the same time.')}
        ${gsField('Grace Allowance (%)','<input class="inp" type="number" value="0">','Extra seats allowed above the limit before sign-ins are refused, e.g. 10 = 50 seats allow 55.')}
        ${gsField('Devices Per Person (0 = No Limit)','<input class="inp" type="number" value="0">','Signing in on one more device signs out their oldest session. Stops one login being shared.')}
        ${gsField('Free A Closed Tab&#39;s Seat After (Minutes)','<input class="inp" type="number" value="5">','An open page keeps its seat. Once every tab is closed, the seat is free after this many minutes.')}
      </div>
      <div class="gs-grid4 gs-grid2" style="margin-top:6px">
        ${gsField('Positions That Always Get In','<input class="inp" placeholder="Search and pick">')}
        ${gsField('Users That Always Get In','<input class="inp" placeholder="Search and pick">')}
      </div>
      <div class="gs-note">These people are never refused, but still count towards the seats in use. YCloudx System Engineers always get in and do not use a seat.</div>
      <div class="gs-sect2">Using A Seat Now</div>
      <div class="tbl-wrap" style="border:1px solid var(--line);border-radius:9px;overflow:hidden">
        <table class="tbl"><thead><tr><th>Name</th><th>Nickname</th><th>Position</th><th>Devices</th><th>Last Active</th><th>Action</th></tr></thead>
        <tbody><tr><td colspan="6" class="muted" style="text-align:center;padding:18px">Nobody is using a seat right now.</td></tr></tbody></table></div>
      <div class="gs-sect2">Daily Peak (Last 31 Days)</div>
      <div class="tbl-wrap" style="border:1px solid var(--line);border-radius:9px;overflow:hidden">
        <table class="tbl"><thead><tr><th>Day</th><th>Peak Seats</th><th>Reached At</th></tr></thead>
        <tbody><tr><td colspan="3" class="muted" style="text-align:center;padding:18px">None recorded.</td></tr></tbody></table></div>
    </div></div>`;
}
function gsInactive(){
  return `<div class="gs-panel">
    ${gsBand('user','User Inactive Management','User Inactive Management')}
    <div class="gs-body">
      <div class="gs-grid4 gs-grid2">
        ${gsField('Set user to In-Active after not login for','<input class="inp" type="number" value="0">')}
        ${gsField('Month / Year','<select class="inp"><option>-- Disabled --</option><option>Month</option><option>Year</option></select>')}
      </div>
      <div style="margin-top:12px">${gsField('Select Positions <span class="q">?</span>','<input class="inp" placeholder="Select positions">')}</div>
      <div class="gs-dang" style="margin-top:14px">
        <span class="ic" style="background:var(--bad-soft);color:#b91c1c">🗑</span>
        <span class="li-main"><b>Delete inactive users</b>
          <span>Note: Users will be automatically set to In-Active status if they haven't logged in for the specified period. Set frequency to 0 or leave frequency type empty to disable this feature. If "Delete the user" is checked, users will be permanently removed based on the same period. Changes will be processed by the system automatically.</span></span>
        <button class="switch ${STATE.tog['iu-delete']?'on':''}" data-act="gsw" data-k="iu-delete" aria-label="Delete inactive users"></button>
      </div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:14px" data-act="toast" data-msg="Inactive user policy updated">Update</button>
    </div></div>`;
}
function settingsGeneral(sec){
  const key = ['welcome','sites','security','work-orders'].includes(sec) ? sec : 'welcome';
  const meta = {
    welcome: ['New User Welcome','The welcome text shown on the home page under Get Started and in the new user notification.'],
    sites:   ['System Sites','The system-level site list used by staff, work orders and reports.'],
    security:['Security','Password policy, sign-in protection, sessions, activity, seats and inactive users.'],
    'work-orders':['Work Order Templates','Checklist templates, task types, the task library and the multiple option sets.']
  }[key];
  return pageHead({
    crumb:['Settings','General Setting', meta[0]],
    title: meta[0], sub: meta[1],
    actions:`<a class="btn" href="#/settings/overview">${icon('arrow')}Exit</a>`,
    tabs:`<div class="tabs">${[['welcome','New User Welcome'],['sites','System Sites'],['security','Security'],['work-orders','Work Order Templates']]
      .map(([id,l])=>`<a class="tab ${id===key?'active':''}" href="#/settings/general/${id}">${l}</a>`).join('')}</div>`,
    body: key==='welcome' ? gsWelcome() : key==='sites' ? gsSites() : key==='security' ? gsSecurity() : gsWorkOrders()
  });
}

/* ---------- settings sub-modules that are mapped but not built out ---------- */
const SET_MODULES = {
  notification:{t:'Notification', d:'Delivery channels, recipient groups and messages.', ic:'send',
    items:['Email, WhatsApp and in-app delivery channels','Recipient groups per site and role','Message copy for each trigger, with the variables it accepts']},
  rules:{t:'Rules & Automations', d:'Conditions, assignments, form fill and automated notifications.', ic:'filter',
    items:['Condition builder for automatic assignment','Form-fill rules per work order type','Automated notification triggers and escalation']},
  preventive:{t:'Preventive', d:'Maintenance teams, work templates and service targets.', ic:'cal',
    items:['Service targets and PM frequency per asset class','Teams, schedulers and coverage windows','Reference lists the PM module reads at run time']},
  corrective:{t:'Corrective', d:'Work order categories, teams and response targets.', ic:'wrench',
    items:['Response and attendance targets','Work order categories and priorities','Teams and escalation paths']},
  assets:{t:'Assets', d:'Asset categories, locations and lifecycle references.', ic:'layers',
    items:['Asset categories and criticality','Location and lifecycle references','Movement and meter settings']},
  sparepart:{t:'Spare Part', d:'Stock flow, item categories and store references.', ic:'box',
    items:['Item categories and units of measure','Store and stock-flow references','Reorder thresholds and approvals']}
};
function settingsSimple(key){
  const m = SET_MODULES[key] || SET_MODULES.notification;
  return pageHead({
    crumb:['Settings', m.t], title:m.t, sub:m.d,
    actions:`<a class="btn" href="#/settings/overview">${icon('arrow')}Exit</a>`,
    body:`<div class="gs-panel">${gsBand(m.ic, m.t, 'Settings')}
      <div class="gs-body">
        <p class="gs-lede">${esc(m.d)}</p>
        <div class="gs-note" style="margin:14px 0 10px">This area is mapped in the Settings overview. Its detailed screens are outside this prototype.</div>
        ${m.items.map(x=>`<div class="list-item" style="border:1px solid var(--line);border-radius:9px;margin-bottom:8px">
          <span class="li-ic tint-brand">${icon('check')}</span>
          <span class="li-main"><b style="white-space:normal">${esc(x)}</b></span></div>`).join('')}
        <div class="hint muted" style="font-size:11.5px;margin-top:12px">Built out so far:
          <a class="link" href="#/settings/general">General Setting</a> ·
          <a class="link" href="#/settings/administration/position">Administration</a> ·
          <a class="link" href="#/settings/mcube">MCUBE Setting</a>.</div>
      </div></div>`
  });
}

/* ================= MCUBE Setting — eight master lists ================= */
const MCU_TABS = [
  ['client','Client'],['status','Status'],['reference','Reference'],['vehicle','Vehicle'],
  ['parts','Parts'],['problem','Problem'],['action','Proposed Action'],['scope','Work Scope']
];
const MC_LABEL = Object.fromEntries(MCU_TABS.map(([k,l])=>[k,l]));
const MC_SIDED = {vehicle:1, parts:1, problem:1, action:1, scope:1};

/* ---------- seeded masters (client's own rows first) ---------- */
const MC_CLIENTS = [
  {id:'c1',  name:'Kiara MC',        company:'Kiara Medical Centre', site:'', addr:'244, Jalan Sultan Azlan Shah (Jalan Ipoh), 51200 Kuala Lumpur, Malaysia', pic:'', phone:'', remarks:''},
  {id:'c2',  name:'M-CUBE SITE (AIMS CJ)', company:'M-Cube Engineering Sdn Bhd (AIMS CJ OFFICE)', site:'AIMS CJ', addr:'AIMS Cyberjaya CJ1 Data Centre, Jalan Cyber Point 4, Cyber 8, 63000 Cyberjaya, Selangor,', pic:'ARIF SBU GREEN', phone:'019-3367169', remarks:''},
  {id:'c3',  name:'Mr Amirul Faiz',  company:'KNIGHT FRANK PROPERTY MANAGEMENT SDN BHD (BANGUNAN MALAYSIAN RE)', site:'Bangunan Malaysia RE', addr:'MANAGEMENT OFFICE, BASEMENT PARKING B1, BANGUNAN MALAYSIAN RE, NO. 17, LORONG DUNGUN, DAMANSARA HEIGHTS, 50490 KUALA LUMPUR', pic:'Mr Amirul Faiz', phone:'+60 17-709 9632', remarks:''},
  {id:'c4',  name:'En Ammar',        company:'Perbadanan Nasional Berhad (PERNAS)', site:'Menara Pernas', addr:'Level 16, Tower 7, Avenue 7, Bangsar South, 59200 Kuala Lumpur, Federal Territory of Kuala Lumpur', pic:'En Ammar', phone:'+60 11-3202 3890', remarks:''},
  {id:'c5',  name:'Mr Jalil',        company:'Picaso Hospital', site:'Picaso Hospital', addr:'110, Jalan Professor Khoo Kay Khim, Seksyen 19, 46300 Petaling Jaya Selangor', pic:'Mr Jalil', phone:'+60126026320', remarks:''},
  {id:'c6',  name:'Selgate Specialist Hospital Rawang', company:'Selgate Healthcare Sdn. Bhd', site:'SELGATE', addr:'Persiaran Anggun Ria, Sungai Bakau, 48000 Rawang, Selangor', pic:'Mr.Hezreen', phone:'0176961021', remarks:''},
  {id:'c7',  name:'Dunham Bush',     company:'Dunham Bush', site:'F1 Sepang Circuit', addr:'', pic:'Tony', phone:'0176795225', remarks:''},
  {id:'c8',  name:'En. Hakim',       company:'ZM Property Management Sdn. Bhd.', site:'NU Sentral', addr:'201, Jalan Tun Sambanthan, Brickfields, 50470 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur', pic:'En. Hakim', phone:'019-542 9426', remarks:''},
  {id:'c9',  name:'KUNG FU PARADISE SDN BHD', company:'BLOCK C-33-2, Level 2, ZENITH CORPORATE PARK, KELANA JAYA, 47301', site:'ParaThai PDH', addr:'ParaThai Pavilion Damansara Height', pic:'Reeve', phone:'+60 17-215 0817', remarks:''},
  {id:'c10', name:'Mr Faizal',       company:'Sunway Property Management Sdn Bhd', site:'Sunway Pyramid', addr:'3, Jalan PJS 11/15, Bandar Sunway, 47500 Subang Jaya, Selangor', pic:'Mr Faizal', phone:'03-7494 1200', remarks:''},
  {id:'c11', name:'Ms Tan',          company:'KLCC Urus Harta Sdn Bhd', site:'Menara 3 Petronas', addr:'Level 42, Menara 3 Petronas, KLCC, 50088 Kuala Lumpur', pic:'Ms Tan', phone:'03-2331 5500', remarks:''},
  {id:'c12', name:'En Rizal',        company:'Cyberview Sdn Bhd', site:'Cyberjaya CS2', addr:'Persiaran Multimedia, Cyber 12, 63000 Cyberjaya, Selangor', pic:'En Rizal', phone:'03-8314 2000', remarks:''},
  {id:'c13', name:'Mr Ganesh',       company:'Damansara Realty Sdn Bhd', site:'Damansara Intan', addr:'Jalan SS 20/27, Damansara Intan, 47400 Petaling Jaya, Selangor', pic:'Mr Ganesh', phone:'03-7722 8800', remarks:''},
  {id:'c14', name:'Ms Lim',          company:'Pavilion REIT Management Sdn Bhd', site:'Pavilion KL', addr:'168, Jalan Bukit Bintang, 55100 Kuala Lumpur', pic:'Ms Lim', phone:'03-2118 8800', remarks:''},
  {id:'c15', name:'Mr Wong',         company:'Menara Holdings Sdn Bhd', site:'Menara TA One', addr:'22, Jalan P. Ramlee, 50250 Kuala Lumpur', pic:'Mr Wong', phone:'03-2161 3300', remarks:''}
];
(function mcFillClients(){
  const N = ['Mr Faizal','Ms Tan','En Rizal','Mr Ganesh','Ms Lim','Mr Wong','En Azlan','Ms Ng','Mr Kumar','Ms Siti'];
  const C = ['Sunway Property Management Sdn Bhd','KLCC Urus Harta Sdn Bhd','Pernas Properties Sdn Bhd','Zenith Property Management Sdn Bhd','Damansara Realty Sdn Bhd','Pavilion REIT Management Sdn Bhd','Menara Holdings Sdn Bhd','Cyberview Sdn Bhd','AIMS Data Centre','Selgate Healthcare Sdn Bhd'];
  const SI = ['HQ','KLCC','PHKL','Sunway','Johnson Control','AIMS CJ','Bangsar South','Cyberjaya','Damansara Heights','Kelana Jaya'];
  const A = ['Jalan Ampang, 50450 Kuala Lumpur','Jalan PJU 8/5, Damansara Perdana, 47820 Petaling Jaya, Selangor','Persiaran Multimedia, 63000 Cyberjaya, Selangor','Lebuh Bandar Utama, 47800 Petaling Jaya, Selangor','Jalan SS 15/4, 47500 Subang Jaya, Selangor','Jalan Sultan Ismail, 50250 Kuala Lumpur'];
  const P = ['012-3456789','019-223 4411','03-5569 1200','016-778 3399','011-2345 6789','017-889 0022'];
  let k = 0;
  while(MC_CLIENTS.length < 293){
    const co = C[k % C.length] + (k >= C.length ? ' (' + (Math.floor(k / C.length) + 1) + ')' : '');
    MC_CLIENTS.push({
      id:'c' + (MC_CLIENTS.length + 1),
      name: N[k % N.length] + (k >= N.length ? ' ' + String(Math.floor(k / N.length) + 1) : ''),
      company: co, site: SI[k % SI.length], addr: A[k % A.length],
      pic: N[(k + 3) % N.length], phone: P[k % P.length], remarks: ''
    });
    k++;
  }
})();

const MC_STATUS = [
  ['NULL',''],['29/6/2022',''],['30/6/2022',''],['ACTIVE',''],['CHANGE BI-MONTHLY TO MONTHLY',''],
  ['External WO',''],['IN -ACTIVE',''],['IN-ACTIVE',''],['Internal WO',''],
  ['KLCC-ACSU (DX)-CA-JAN 23','New Option from Assets page'],
  ['KLCC-AHU-CA-JAN 23','New Option from Assets page'],
  ['KLCC-AIR RELEASE VALVE-CA-JAN 23',''],
  ['KLCC-CEILING CASSETTE (CHW)-CA-JAN 23','New Option from Assets page'],
  ['KLCC-CEILING EXPOSED (DX)-CA-JAN 23',''],
  ['KLCC-EXPANSION TANK-CA-JAN 23',''],
  ['PENDING',''],['COMPLETED',''],['CANCELLED',''],['ON HOLD',''],['PROPOSED',''],['APPROVED',''],
  ['REJECTED',''],['DONE',''],['IN PROGRESS',''],['CLOSED',''],['OPEN',''],['RE-OPEN',''],
  ['SCHEDULED',''],['DRAFT',''],['ARCHIVED','']
].map((r,i)=>({id:'s'+(i+1), status:r[0], sites:['All'], remarks:r[1]}));

const MC_REFS = [
  {id:'r1', refno:'ATC0002', name:'SCO', sites:['PHKL'], remarks:'', files:['ATC0002_15954047851.xlsx']}
];

const MC_VEHICLES = ['4X4 (WC 5298)','4X4 (WPL 998)','Lorry (WSK 2441)','Lorry (WWS 3299)','Sedan (BHK 1033)','Sedan (WWL 4822)','Van (BJC 5898)','Van (MBF 6273)']
  .map((n,i)=>({id:'v'+(i+1), name:n, remarks:''}));

const MC_PART_NAMES = [
  'Access Valve','Actuator Valve','Air Damper','Air Grill','Ball Valve','Belting','Blower','Blower Pulley',
  'Blower/Fan Bearing','Body','Bolt & Nuts','Butterfly Valve','Chilled Water Pipe','Coil','Cold Water Basin',
  'Compressor','Condenser Coil','Condenser Fan','Condensing Unit','Contactor','Control Board','Cooling Tower',
  'Copper Pipe','Coupling','Damper Motor','Drier Filter','Duct','Duct Insulation','Evaporator Coil',
  'Expansion Valve','Fan Blade','Fan Motor','Filter','Filter Drier','Flexible Duct','Float Valve',
  'Fresh Air Grille','Fuse','Gasket','Gas Charging Valve','Hand Valve','Heat Exchanger','Humidifier',
  'Ignition Board','Insulation Sheet','Motor Mount','Oil Separator','Overload Relay','PCB Board',
  'Pressure Gauge','Pressure Switch','Pulley Belt','Pump','Receiver Tank','Relay','Return Air Grille',
  'Roller Bearing','Rotary Compressor','Schrader Valve','Screw Compressor','Servo Motor','Sight Glass',
  'Solenoid Valve','Strainer','Thermostat','Vibration Isolator','Water Pump','Zone Damper'
];
const MC_PROBLEMS = [
  'Abnormal Noise','Accessibility','Bad Air Change','Blocked/ Clogged','Coil Corrosion',
  'Component/ Assembly Missing','Damaged/ Torn','Dirty','Error Code Displayed','Faulty','High Humidity',
  'Ice Formation','Improper Installation','Improper Location','Improper size',
  'Air Leak','Alignment Issue','Bearing Worn','Belt Broken','Blockage','Compressor Failure',
  'Condenser Choked','Control Failure','Corrosion','Drain Choked','Electrical Fault','Fan Failure',
  'Filter Dirty','Gas Leak','Leakage','Low Airflow','Low Pressure','Motor Burnt','Not Running',
  'Overload Trip','PCB Fault','Refrigerant Shortage','Tripping','Vibration'
];
const MC_ACTIONS = [
  'Anti-Bacterial Treatment','Blower Alignment','Chemical Cleaning','Condenser Tube Cleaning',
  'Dismantlement','Drain Flushing','Drainage Rework','Duct Cleaning','Electrical Rectification',
  'Equipment Tagging/ Asset Labelling','Further Checking','Gas Recharging (Vacuuming)',
  'Leak Test (Nitrogen Pressure Test)','New Installation','Noise Reduction Work',
  'Overhaul Compressor','Parts Replacement','Pipe Insulation Work','Refrigerant Top Up',
  'Sensor Calibration','Valve Replacement','Vibration Analysis','Wiring Rectification'
];
const MC_SCOPES = [
  'Adjustment/ Rectification','Checking/ Inspection','Chemical Cleaning',
  'Civil Work Support (Painting/Skimming/etc)','Condenser Tube Cleaning','Condition Appraisal',
  'Contractual Site Ad-Hoc (Site Visit)','Contractual Site Ad-Hoc (Work Execution)',
  'Contractual Site BD (Attendance)','Contractual Site BD (Re-Attend/ Follow Up)',
  'Contractual Site BD (Support)','Contractual Site PPM (Support)','Contractual Site PPM (Work Execution)',
  'Dispatch','Duct Cleaning & Sanitizing',
  'Electrical Work','Gas Top Up','General Cleaning','Installation Work','Lubrication Service',
  'Major Overhaul','Minor Repair','Motor Replacement','Overhaul','Preventive Maintenance',
  'Repair & Rectification','Replacement Work','Testing & Commissioning','Trouble Shooting',
  'Warranty Visit','Water Treatment','Welding Work','Zone Balancing'
];
const mcNameRows = (pfx, names) => names.map((n,i)=>({id:pfx+(i+1), name:n, remarks:''}));
const MC_PARTS    = mcNameRows('p',  MC_PART_NAMES);
const MC_PROBLEMSR= mcNameRows('pb', MC_PROBLEMS);
const MC_ACTIONSR = mcNameRows('a',  MC_ACTIONS);
const MC_SCOPESR  = mcNameRows('w',  MC_SCOPES);

const MC_ROWS = {
  client:MC_CLIENTS, status:MC_STATUS, reference:MC_REFS, vehicle:MC_VEHICLES,
  parts:MC_PARTS, problem:MC_PROBLEMSR, action:MC_ACTIONSR, scope:MC_SCOPESR
};
const mcView = () => ({page:1, size:15, q:'', sort:'no', dir:1, sel:new Set(), id:null});
const MCU = {cur:'client', client:mcView(), status:mcView(), reference:mcView(), vehicle:mcView(),
  parts:mcView(), problem:mcView(), action:mcView(), scope:mcView()};
const MC_COLS = {
  client:[
    {k:'name', l:'Client', primary:true, w:'124px'},
    {k:'company', l:'Client Company Name', w:'152px'},
    {k:'site', l:'Site', w:'86px'},
    {k:'addr', l:'Site Address', w:'auto'},
    {k:'pic', l:'External PIC', w:'94px'},
    {k:'phone', l:'Contact No.', w:'102px'}
  ],
  status:[
    {k:'status', l:'Status', primary:true},
    {k:'siteStr', l:'System Sites', w:'22%'},
    {k:'remarks', l:'Remarks', w:'26%'}
  ],
  reference:[
    {k:'name', l:'Name', primary:true, w:'22%'},
    {k:'refno', l:'Ref No', w:'15%'},
    {k:'remarks', l:'Remarks'},
    {k:'siteStr', l:'Site', w:'13%'},
    {k:'files', l:'Attachment', w:'14%'}
  ],
  vehicle:[{k:'name', l:'Vehicle', primary:true, w:'55%'},{k:'remarks', l:'Remarks'}],
  parts:[{k:'name', l:'Parts', primary:true, w:'55%'},{k:'remarks', l:'Remarks'}],
  problem:[{k:'name', l:'Problem', primary:true, w:'55%'},{k:'remarks', l:'Remarks'}],
  action:[{k:'name', l:'Proposed Action', primary:true, w:'55%'},{k:'remarks', l:'Remarks'}],
  scope:[{k:'name', l:'Work Scope', primary:true, w:'55%'},{k:'remarks', l:'Remarks'}]
};
function mcVal(r, k){
  if(k==='siteStr') return (r.sites||[]).join(', ');
  if(k==='files') return (r.files||[]).length;
  return r[k]==null ? '' : r[k];
}
function mcRows(tab){
  const v = MCU[tab], q = v.q.trim().toLowerCase();
  let rows = MC_ROWS[tab].map(r=>({r}));
  if(q) rows = rows.filter(x=>Object.keys(x.r).filter(k=>k!=='id').map(k=>mcVal(x.r,k)).join(' ').toLowerCase().includes(q));
  if(v.sort!=='no'){
    const dir = v.dir;
    rows = rows.slice().sort((a,b)=>{
      const x = String(mcVal(a.r, v.sort)).toLowerCase(), y = String(mcVal(b.r, v.sort)).toLowerCase();
      return x<y ? -dir : x>y ? dir : 0;
    });
  } else if(v.dir<0){ rows = rows.slice().reverse(); }
  return rows;
}
function mcPager(tab, pages){
  const v = MCU[tab], out = [];
  const add = n => out.push(`<button class="${n===v.page?'on':''}" data-act="mc-page" data-tab="${tab}" data-p="${n}">${n}</button>`);
  out.push(`<button data-act="mc-page" data-tab="${tab}" data-p="${v.page-1}" ${v.page===1?'disabled':''}>‹</button>`);
  if(pages<=7){ for(let i=1;i<=pages;i++) add(i); }
  else { [1,2,3,4,5].forEach(add); out.push('<span class="pg-gap">…</span>'); add(pages); }
  out.push(`<button data-act="mc-page" data-tab="${tab}" data-p="${v.page+1}" ${v.page===pages?'disabled':''}>›</button>`);
  return out.join('');
}
function mcTableHtml(tab){
  const cols = MC_COLS[tab], v = MCU[tab], rows = mcRows(tab);
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page>pages) v.page = pages;
  const start = (v.page-1)*v.size, slice = rows.slice(start, start+v.size);
  const allSel = slice.length>0 && slice.every(x=>v.sel.has(x.r.id));
  const ar = k => v.sort===k ? (v.dir>0?'▲':'▼') : '⇅';
  return `<div class="tbl-wrap"><table class="tbl teal mc-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="mc-all" data-tab="${tab}" ${allSel?'checked':''}></th>
      <th class="srt" data-act="mc-sort" data-tab="${tab}" data-k="no" style="width:44px"># <span class="ar">${ar('no')}</span></th>
      ${cols.map(c=>`<th class="srt" data-act="mc-sort" data-tab="${tab}" data-k="${c.k}" ${c.w?`style="width:${c.w}"`:''}>${c.l} <span class="ar">${ar(c.k)}</span></th>`).join('')}
    </tr></thead><tbody>
      ${slice.map((x,i)=>{
        const cur = v.id===x.r.id;
        return `<tr class="${cur?'on':''}" data-act="mc-row" data-tab="${tab}" data-id="${esc(x.r.id)}">
          <td><input type="checkbox" data-act="mc-check" data-tab="${tab}" data-id="${esc(x.r.id)}" ${v.sel.has(x.r.id)?'checked':''}></td>
          <td class="num">${start+i+1}</td>
          ${cols.map(c=>`<td class="${c.primary?'mc-key':''}">${esc(String(mcVal(x.r, c.k)))}</td>`).join('')}
        </tr>`;}).join('')}
      ${slice.length?'':`<tr><td colspan="${cols.length+2}" class="muted" style="text-align:center;padding:22px">No ${MC_LABEL[tab].toLowerCase()} matches that search.</td></tr>`}
    </tbody></table></div>
    <div class="set-foot"><span>Showing ${rows.length?start+1:0} to ${Math.min(start+v.size, rows.length)} of ${rows.length} entries</span>
      <div class="pg">${mcPager(tab, pages)}</div></div>`;
}
function mcRefresh(){
  const tab = MCU.cur;
  const h = document.getElementById('mcList');
  if(h) h.innerHTML = mcTableHtml(tab);
  const c = document.getElementById('mcSelCount');
  if(c) c.textContent = MCU[tab].sel.size ? MCU[tab].sel.size+' selected' : 'No rows selected';
}
function mcCard(tab){
  const v = MCU[tab], label = MC_LABEL[tab];
  return `<div class="mc-col"><div class="card">
      <div class="card-h"><h3>${label} List</h3></div>
      <div class="card-b" style="padding:14px 16px 0">
        <div class="set-toolbar">
          <label class="set-bar">Show
            <select class="inp-mini" data-mc-size data-tab="${tab}">${[10,15,25,50].map(x=>`<option ${x===v.size?'selected':''}>${x}</option>`).join('')}</select>
            entries</label>
          <label class="set-bar">Search:
            <input class="inp-mini" data-mc-q data-tab="${tab}" value="${esc(v.q)}" style="width:190px"></label>
        </div>
      </div>
      <div id="mcList">${mcTableHtml(tab)}</div>
    </div>
    <div class="mc-foot">
      <button class="btn btn-sm" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="mc-bulk" data-tab="${tab}">${icon('x')}Bulk Delete</button>
      <span class="muted" style="font-size:11.5px" id="mcSelCount">${v.sel.size?v.sel.size+' selected':'No rows selected'}</span>
    </div></div>`;
}
function mcRowField(l, id, val, ta, ph){
  return `<div class="frow"><label>${l}</label><span class="colon">:</span><div>${ta
    ? `<textarea class="inp" id="${id}" rows="2" placeholder="${esc(ph||'')}">${esc(val||'')}</textarea>`
    : `<input class="inp" id="${id}" value="${esc(val||'')}" placeholder="${esc(ph||'')}">`}</div></div>`;
}
function mcClientPanel(){
  const v = MCU.client;
  const cur = v.id ? MC_CLIENTS.find(r=>r.id===v.id) : null;
  const form = `<div class="mc-form">
      ${mcRowField('Client','mcName',cur&&cur.name,false)}
      ${mcRowField('Client Company Name','mcCompany',cur&&cur.company,true)}
      ${mcRowField('Site Name','mcSite',cur&&cur.site,false)}
      ${mcRowField('Site Address','mcAddr',cur&&cur.addr,true)}
      ${mcRowField('External PIC','mcPic',cur&&cur.pic,false)}
      ${mcRowField('Contact No.','mcPhone',cur&&cur.phone,false)}
      ${mcRowField('Remark','mcRemark',cur&&cur.remarks,true)}
    </div>`;
  const btns = cur
    ? `<div class="mc-btns">
        <button class="btn btn-bad" data-act="mc-client-del">${icon('x')}Delete</button>
        <button class="btn btn-primary" data-act="mc-client-save">${icon('check')}Update</button>
      </div>
      <button class="btn mc-btn-full btn-dup" style="margin-top:10px" data-act="mc-client-dup">${icon('copy')}Duplicate Client</button>`
    : `<button class="btn btn-primary mc-btn-full" style="margin-top:6px" data-act="mc-client-add">${icon('plus')}Add</button>`;
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit Client':'New Client'}</h3></div>
    <div class="card-b">${form}${btns}</div></div>`;
}
function mcSimplePanel(tab){
  const label = MC_LABEL[tab];
  return `<div class="card mc-panel"><div class="card-h"><h3>New ${label}</h3></div>
    <div class="card-b"><div class="mc-form">
      ${mcRowField(label,'mcName','',true)}
      ${mcRowField('Remarks','mcRemark','',true)}
    </div>
    <button class="btn btn-primary mc-btn-full" data-act="mc-add" data-tab="${tab}">${icon('plus')}Add</button></div></div>`;
}
/* Vehicle / Parts / Problem / Proposed Action / Work Scope — edited in the right column, never a left drawer */
function mcSimpleEditPanel(tab){
  const cur = MCU[tab].id ? MC_ROWS[tab].find(r=>r.id===MCU[tab].id) : null;
  const label = MC_LABEL[tab];
  return `<div class="card mc-panel" id="mcPanel"><div class="card-h"><h3>${cur?'Edit '+label:'New '+label}</h3></div>
    <div class="card-b"><div class="mc-form">
      ${mcRowField(label,'mcName',cur&&cur.name,true)}
      ${mcRowField('Remarks','mcRemark',cur&&cur.remarks,true)}
    </div>${mcPanelBtns(tab, !!cur)}</div></div>`;
}
/* ---------- shared site chip field (All + system sites) ---------- */
function mcSiteFieldInner(){
  const sites = STATE.mcSites || [];
  const chips = sites.map(s=>`<span class="mc-chip">${esc(s)}<button type="button" data-act="mc-site-del" data-s="${esc(s)}" aria-label="Remove ${esc(s)}">×</button></span>`).join('');
  const rest = ['All', ...GS_SITES.map(x=>x.n)].filter(x=>!sites.includes(x));
  return `${chips || '<span class="muted" style="font-size:11.5px">Can select multiple site</span>'}
    <select class="inp" data-mc-site-add style="width:100%;margin-top:6px;height:32px;font-size:11.5px">
      <option value="">+ Add system site…</option>${rest.map(x=>`<option>${esc(x)}</option>`).join('')}
    </select>`;
}
function mcSiteField(){ return `<div class="mc-sites-box" id="mcSitesWrap">${mcSiteFieldInner()}</div>`; }
function repaintMcSites(){ const w = document.getElementById('mcSitesWrap'); if(w) w.innerHTML = mcSiteFieldInner(); }
function mcNextRefNo(){
  const max = MC_REFS.reduce((m,r)=>Math.max(m, parseInt(String(r.refno).replace(/\D/g,''),10)||0), 0);
  return 'ATC' + String(max+1).padStart(4,'0');
}
function mcSheetBtns(tab, editing){
  return `<div class="mc-btns" style="margin-top:14px">
      ${editing?`<button class="btn btn-bad" data-act="mc-del" data-tab="${tab}">${icon('x')}Delete</button>`:''}
      <button class="btn btn-primary" style="flex:${editing?1:2}" data-act="${editing?'mc-save':'mc-create'}" data-tab="${tab}">${icon('check')}${editing?'Update':'Add'}</button>
    </div>`;
}
function mcPanelBtns(tab, editing){
  return editing
    ? `<div class="mc-btns"><button class="btn btn-bad" data-act="mc-panel-del" data-tab="${tab}">${icon('x')}Delete</button>
        <button class="btn btn-primary" data-act="mc-panel-save" data-tab="${tab}">${icon('check')}Update</button></div>`
    : `<button class="btn btn-primary mc-btn-full" data-act="mc-panel-add" data-tab="${tab}">${icon('plus')}Add</button>`;
}
function mcStatusPanel(){
  const cur = MCU.status.id ? MC_STATUS.find(r=>r.id===MCU.status.id) : null;
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit Status':'New Status'}</h3></div>
    <div class="card-b"><div class="mc-form">
      <div class="frow"><label>System Site</label><span class="colon">:</span><div>${mcSiteField()}</div></div>
      ${mcRowField('Status','mcStatus',cur&&cur.status,true)}
      ${mcRowField('Remarks','mcRemark',cur&&cur.remarks,true)}
    </div>${mcPanelBtns('status', !!cur)}</div></div>`;
}
function mcRefPanel(){
  const cur = MCU.reference.id ? MC_REFS.find(r=>r.id===MCU.reference.id) : null;
  const files = (cur&&cur.files)||[];
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit Reference':'New Reference'}</h3></div>
    <div class="card-b"><div class="mc-form">
      <div class="frow"><label>Ref No</label><span class="colon">:</span><div><input class="inp mc-ref" id="mcRefNo" value="${esc(cur?cur.refno:mcNextRefNo())}" readonly></div></div>
      <div class="frow"><label>System Site</label><span class="colon">:</span><div>${mcSiteField()}</div></div>
      ${mcRowField('Name','mcName',cur&&cur.name,false,'Reference name')}
      ${mcRowField('Remarks','mcRemark',cur&&cur.remarks,true)}
    </div>
    <div class="mc-hint" style="margin:-4px 0 0 122px">Type exactly "Compound" to use this reference on the Compound page only. It will then be hidden from work orders.</div>
    <div class="mc-div"></div>
    <div class="mc-up">You can upload multiple file</div>
    <input type="file" id="mcFile" multiple class="mc-file">
    ${files.map(f=>`<div class="mc-file-c">${icon('file')}${esc(f)}</div>`).join('')}
    ${mcPanelBtns('reference', !!cur)}</div></div>`;
}
function mcSimpleEditForm(tab, r){
  return `<div class="mc-form">
      ${mcRowField(MC_LABEL[tab],'mcName',r.name,true)}
      ${mcRowField('Remarks','mcRemark',r.remarks,true)}
    </div>${mcSheetBtns(tab, true)}`;
}
function openMcEdit(tab, id){
  const r = MC_ROWS[tab].find(x=>x.id===id);
  if(!r) return;
  STATE.mcEdit = {tab, id};
  openSheet('Edit '+MC_LABEL[tab], mcSimpleEditForm(tab, r));
}
function mcFieldValue(id){ const el = document.getElementById(id); return el ? (el.value||'').trim() : ''; }
function handleMcAct(el){
  const act = el.dataset.act, tab = el.dataset.tab, v = tab ? MCU[tab] : null;
  switch(act){
    case 'mc-page': { v.page = Math.max(1, parseInt(el.dataset.p,10)||1); mcRefresh(); break; }
    case 'mc-sort': {
      const k = el.dataset.k;
      if(v.sort===k) v.dir = -v.dir; else { v.sort = k; v.dir = 1; }
      v.page = 1; mcRefresh(); break;
    }
    case 'mc-check': {
      if(v.sel.has(el.dataset.id)) v.sel.delete(el.dataset.id); else v.sel.add(el.dataset.id);
      const c = document.getElementById('mcSelCount');
      if(c) c.textContent = v.sel.size ? v.sel.size+' selected' : 'No rows selected';
      break;
    }
    case 'mc-all': {
      const rows = mcRows(tab), start = (v.page-1)*v.size;
      rows.slice(start, start+v.size).forEach(x=>{ if(el.checked) v.sel.add(x.r.id); else v.sel.delete(x.r.id); });
      mcRefresh(); break;
    }
    case 'mc-bulk': {
      if(!v.sel.size){ toast('Select at least one row first'); break; }
      const n = v.sel.size, arr = MC_ROWS[tab];
      for(let i=arr.length-1;i>=0;i--) if(v.sel.has(arr[i].id)) arr.splice(i,1);
      v.sel.clear(); v.page = 1; if(v.id) v.id = null;
      render(); toast(n+' row'+(n>1?'s':'')+' deleted'); break;
    }
    case 'mc-row': {
      v.id = (v.id===el.dataset.id ? null : el.dataset.id);
      const row = v.id ? MC_ROWS[tab].find(x=>x.id===v.id) : null;
      if(tab!=='client') STATE.mcSites = row ? (row.sites||[]).slice() : (tab==='status'?['All']:[]);
      render();
      break;
    }
    case 'mc-client-add': {
      const name = mcFieldValue('mcName');
      if(!name){ toast('Client name is required'); break; }
      MC_CLIENTS.unshift({id:'c'+Date.now(), name, company:mcFieldValue('mcCompany'), site:mcFieldValue('mcSite'),
        addr:mcFieldValue('mcAddr'), pic:mcFieldValue('mcPic'), phone:mcFieldValue('mcPhone'), remarks:mcFieldValue('mcRemark')});
      MCU.client.page = 1; MCU.client.id = null; render(); toast(name+' added to Client List'); break;
    }
    case 'mc-client-save': {
      const r = MC_CLIENTS.find(x=>x.id===MCU.client.id); if(!r) break;
      const name = mcFieldValue('mcName');
      if(!name){ toast('Client name is required'); break; }
      Object.assign(r, {name, company:mcFieldValue('mcCompany'), site:mcFieldValue('mcSite'), addr:mcFieldValue('mcAddr'),
        pic:mcFieldValue('mcPic'), phone:mcFieldValue('mcPhone'), remarks:mcFieldValue('mcRemark')});
      MCU.client.id = null; render(); toast(name+' updated'); break;
    }
    case 'mc-client-del': {
      const i = MC_CLIENTS.findIndex(x=>x.id===MCU.client.id); if(i<0) break;
      const nm = MC_CLIENTS[i].name; MC_CLIENTS.splice(i,1); MCU.client.id = null;
      render(); toast(nm+' deleted from Client List'); break;
    }
    case 'mc-client-dup': {
      const r = MC_CLIENTS.find(x=>x.id===MCU.client.id); if(!r) break;
      MC_CLIENTS.unshift(Object.assign({}, r, {id:'c'+Date.now(), name:r.name+' (copy)'}));
      MCU.client.page = 1; MCU.client.id = null; render(); toast('Client duplicated'); break;
    }
    case 'mc-add': {
      const name = mcFieldValue('mcName');
      if(!name){ toast(MC_LABEL[tab]+' is required'); break; }
      MC_ROWS[tab].unshift({id:tab+Date.now(), name, remarks:mcFieldValue('mcRemark')});
      v.page = 1; render(); toast(name+' added to '+MC_LABEL[tab]+' List'); break;
    }
    case 'mc-panel-add': {
      if(MC_SIDED[tab]){
        const n = mcFieldValue('mcName');
        if(!n){ toast(MC_LABEL[tab]+' is required'); break; }
        MC_ROWS[tab].unshift({id:'m'+Date.now(), name:n, remarks:mcFieldValue('mcRemark')});
        v.page = 1;
      } else if(tab==='status'){
        const s = mcFieldValue('mcStatus');
        if(!s){ toast('Status is required'); break; }
        MC_STATUS.unshift({id:'s'+Date.now(), status:s, sites:(STATE.mcSites||[]).slice(), remarks:mcFieldValue('mcRemark')});
      } else {
        const n = mcFieldValue('mcName');
        if(!n){ toast('Name is required'); break; }
        const files = [...(document.getElementById('mcFile')?.files||[])].map(f=>f.name);
        MC_REFS.unshift({id:'r'+Date.now(), refno:document.getElementById('mcRefNo').value,
          name:n, sites:(STATE.mcSites||[]).slice(), remarks:mcFieldValue('mcRemark'), files});
      }
      v.page = 1; STATE.mcSites = tab==='status' ? ['All'] : [];
      render(); toast('Added to '+MC_LABEL[tab]+' List'); break;
    }
    case 'mc-panel-save': {
      const r = MC_ROWS[tab].find(x=>x.id===v.id); if(!r) break;
      if(MC_SIDED[tab]){
        const n = mcFieldValue('mcName');
        if(!n){ toast(MC_LABEL[tab]+' is required'); break; }
        Object.assign(r, {name:n, remarks:mcFieldValue('mcRemark')});
      } else if(tab==='status'){
        const s = mcFieldValue('mcStatus');
        if(!s){ toast('Status is required'); break; }
        Object.assign(r, {status:s, sites:(STATE.mcSites||[]).slice(), remarks:mcFieldValue('mcRemark')});
      } else {
        const n = mcFieldValue('mcName');
        if(!n){ toast('Name is required'); break; }
        const add = [...(document.getElementById('mcFile')?.files||[])].map(f=>f.name);
        Object.assign(r, {name:n, sites:(STATE.mcSites||[]).slice(), remarks:mcFieldValue('mcRemark'),
          files:[...(r.files||[]), ...add]});
      }
      v.id = null; STATE.mcSites = tab==='status' ? ['All'] : [];
      render(); toast(MC_LABEL[tab]+' updated'); break;
    }
    case 'mc-panel-del': {
      const arr = MC_ROWS[tab], i = arr.findIndex(x=>x.id===v.id); if(i<0) break;
      const nm = arr[i].status || arr[i].refno || arr[i].name;
      arr.splice(i,1); v.id = null; v.page = 1;
      STATE.mcSites = tab==='status' ? ['All'] : [];
      render(); toast(nm+' deleted'); break;
    }
    case 'mc-save': {
      const e = STATE.mcEdit; if(!e) break;
      const r = MC_ROWS[e.tab].find(x=>x.id===e.id); if(!r) break;
      const n = mcFieldValue('mcName');
      if(!n){ toast(MC_LABEL[e.tab]+' is required'); break; }
      Object.assign(r, {name:n, remarks:mcFieldValue('mcRemark')});
      STATE.mcEdit = null; closeSheet(); render(); toast(MC_LABEL[e.tab]+' updated'); break;
    }
    case 'mc-del': {
      const e = STATE.mcEdit; if(!e) break;
      const arr = MC_ROWS[e.tab], i = arr.findIndex(x=>x.id===e.id);
      if(i<0) break;
      const nm = arr[i].name || arr[i].status || arr[i].refno;
      arr.splice(i,1); STATE.mcEdit = null; MCU[e.tab].page = 1;
      closeSheet(); render(); toast(nm+' deleted'); break;
    }
    case 'mc-site-del': {
      const s = el.dataset.s;
      STATE.mcSites = (STATE.mcSites||[]).filter(x=>x!==s);
      repaintMcSites(); break;
    }
    default: break;
  }
}
/* ================= Settings → Assets: Group / Location / Section (image-94) ================= */
const AS_TABS = [['group','Group'],['location','Location & Section'],['sched','Schedule Type'],['atype','Asset Type']];
const AS_LABEL = {group:'Group', location:'Location', sched:'Schedule Type', atype:'Asset Type'};
const AS_TAB_LABEL = {group:'Group', location:'Location & Section', sched:'Schedule Type', atype:'Asset Type'};
function asView(){ return {q:'', size:15, page:1, sort:'no', dir:1, sel:new Set(), id:null, open:new Set(), sites:new Set()}; }
let AS_SEQ = 0;
function asMake(list){ return list.map(x=>{
  const o = Array.isArray(x)
    ? {n:x[0], site:x[1], secs:(x[2]||[]).slice(), r:(typeof x[3]==='string'?x[3]:'')}
    : {n:x, r:''};
  o.id = 'as' + (++AS_SEQ); return o; }); }
let AS_ROWS = {
  group: asMake([['AHU','','','Air handling unit'],['FCU','','','Fan coil unit'],['ACSU','','','Air cooled split unit'],['CHWP','','','Chilled water pump'],
    ['CT','','','Cooling tower'],['PAHU','','','Precision air handling unit'],['CU','','','Condensing unit'],['HX','','','Heat exchanger'],
    ['CWP','','','Condenser water pump'],['GEN','','','Generator set'],['ELEC','','','Electrical board'],['LIFT','','','Lift car'],
    ['FIRE','','','Fire protection'],['CHILLER','','','Chiller plant']]),
  location: asMake([
    ['Level 12','Sunway',['East Wing','West Wing']], ['Plant Room','Sunway',['Pump Room']],
    ['Roof','KLCC',['Tower Deck','East Wing']], ['Level 21','KLCC',['Office']],
    ['Lift Motor Room','KLCC',['Roof']], ['Meeting Room','PHKL',['Level 3']],
    ['Level 5','PHKL',['East Wing','Common Area']], ['Chiller Hall','Johnson Control',['Plant Room']],
    ['Generator Room','HQ',['Common Area']], ['Switch Room','HQ',['Common Area']],
    ['Level 3','HQ',['West Wing']], ['SUNMED RESIDENCE','Sunway',['BLOCK B, LEVEL 5']],
    ['Level 1 - L1-LG','PHKL',['Level 1 - L1-LG']], ['Level 2','Johnson Control',['Level 2']]
  ]),
  /* the nine schedule types of image-1 — the picker on Assets → Schedule reads this list */
  sched: SCH_TYPES.map(t=>({id:'as'+(++AS_SEQ), n:t.l, every:t.n, unit:t.unit, time:'00:00',
    disDay:'', disMonth:'', r:''})),
  /* the asset types of image-4 */
  atype: [['NULL',''],['BI-MONTHLY',''],['CONTRACTUAL','New Option from Assets page'],
    ['MONTHLY','New Option from Assets page'],['NON-CONTRACTUAL','New Option from Assets page']]
    .map(([n,r])=>({id:'as'+(++AS_SEQ), n, site:'All', r}))
};
const ASU = {cur:'group', group:asView(), location:asView(), sched:asView(), atype:asView()};
function asSortVal(r,k){
  if(k==='n') return String(r.n||'').toLowerCase();
  if(k==='secs') return (r.secs||[]).join(', ').toLowerCase();
  if(k==='r') return String(r.r||'').toLowerCase();
  if(k==='freq') return schFreq(r.every, r.unit).toLowerCase();
  if(k==='time') return String(r.time||'').toLowerCase();
  if(k==='site') return String(r.site||'').toLowerCase();
  return '';
}
function asSortRows(rows, v){
  if(v.sort==='no') return v.dir<0 ? rows.slice().reverse() : rows;
  const val = asSortVal;
  return rows.slice().sort((a,b)=>{ const x=val(a,v.sort), y=val(b,v.sort);
    return x<y ? -v.dir : x>y ? v.dir : 0; });
}
function asRowsDef(sec){
  const v = ASU[sec], q = v.q.trim().toLowerCase();
  const extra = sec==='sched'
    ? (x=>schFreq(x.every, x.unit)+' '+schTimeLabel(x.time))
    : (x=>String(x.site||''));
  const rows = AS_ROWS[sec].filter(r=>!q ||
    (r.n+' '+(r.r||'')+' '+(r.secs||[]).join(' ')+' '+extra(r)).toLowerCase().includes(q));
  return asSortRows(rows, v);
}
function asSiteGroups(){
  const v = ASUU(), q = v.q.trim().toLowerCase();
  const rows = asSortRows(AS_ROWS.location.filter(r=>!q ||
    (r.n+' '+(r.site||'')+' '+(r.secs||[]).join(' ')+' '+(r.r||'')).toLowerCase().includes(q)), v);
  const names = GS_SITES.map(s=>s.n);
  const out = names.map(n=>({site:n, rows: rows.filter(r=>(r.site||'')===n)}));
  const rest = rows.filter(r=>!names.includes(r.site||''));
  if(rest.length) out.push({site:'No system site', rows:rest});
  return out;
}
function ASUU(){ return ASU.location; }
function asSiteTableHtml(g){
  const v = ASUU();
  const ar = k => v.sort===k ? (v.dir>0?'▲':'▼') : '⇅';
  const th = (k,w,l) => `<th class="srt" data-act="as-sort" data-sec="location" data-k="${k}" ${w?`style="width:${w}"`:''}>${l} <span class="ar">${ar(k)}</span></th>`;
  const body = g.rows.map((r,i)=>{
    const exp = v.open.has(r.id), cur = v.id===r.id, secs = r.secs||[];
    return `<tr class="${cur?'on':''}" data-act="as-pick" data-sec="location" data-id="${esc(r.id)}">
        <td><input type="checkbox" data-act="as-check" data-sec="location" data-id="${esc(r.id)}" ${v.sel.has(r.id)?'checked':''}></td>
        <td class="num">${i+1}</td>
        <td class="mc-key">${esc(r.n)}</td>
        <td><div class="as-sec-wrap">
          ${secs.length
            ? `<button class="as-exp" data-act="as-sec-toggle" data-id="${esc(r.id)}" title="${exp?'Hide':'Show'} the section list">${exp?'▾':'▸'}</button>
               <div class="as-cell-chips ${exp?'open':''}">${secs.map(s=>`<span class="as-chip">${esc(s)}</span>`).join('')}</div>`
            : `<span class="muted" style="font-size:11.5px">No sections</span>`}
        </div></td>
        <td class="muted">${esc(r.r||'')}</td></tr>`; }).join('');
  return `<div class="tbl-wrap"><table class="tbl teal mc-tbl"><thead><tr>
      <th style="width:34px"></th>
      <th class="srt" data-act="as-sort" data-sec="location" data-k="no" style="width:44px"># <span class="ar">${ar('no')}</span></th>
      ${th('n','28%','LOCATION')}${th('secs','','SECTIONS')}${th('r','22%','REMARKS')}
    </tr></thead><tbody>
      ${body || `<tr><td colspan="5" class="muted" style="text-align:center;padding:16px">No location in this system site.</td></tr>`}
    </tbody></table></div>`;
}
function asLocationListHtml(){
  const v = ASUU(), searching = !!v.q.trim();
  const groups = asSiteGroups();
  const shown = groups.filter(g=>g.rows.length>0 || !searching);
  if(!shown.length) return `<div class="muted" style="padding:26px 0;text-align:center">No location or section matches that search.</div>`;
  return shown.map(g=>{
    const shut = v.sites.has(g.site);
    const nSec = g.rows.reduce((a,r)=>a+(r.secs||[]).length,0);
    return `<div class="as-site">
        <div class="as-site-h" data-act="as-site-toggle" data-site="${esc(g.site)}">
          <span class="as-caret">${shut?'▸':'▾'}</span><b>${esc(g.site)}</b>
          <span class="as-cnt">${g.rows.length} location${g.rows.length===1?'':'s'} · ${nSec} section${nSec===1?'':'s'}</span>
        </div>
        ${shut?'':asSiteTableHtml(g)}
      </div>`; }).join('');
}
function asListHtml(sec){
  if(sec==='location') return asLocationListHtml();
  if(sec==='sched') return asSchedTableHtml();
  if(sec==='atype') return asAtypeTableHtml();
  return asTableHtml(sec);
}
function asFootHtml(sec){
  const v = ASU[sec];
  if(sec==='location'){
    const groups = asSiteGroups(), total = groups.reduce((a,g)=>a+g.rows.length,0);
    return `<span>${groups.length} system site${groups.length===1?'':'s'} · ${total} location${total===1?'':'s'} listed</span>`;
  }
  const rows = asRowsDef(sec);
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page>pages) v.page = pages;
  const start = (v.page-1)*v.size;
  return `<span>Showing ${rows.length?start+1:0} to ${Math.min(start+v.size, rows.length)} of ${rows.length} entries</span>
    <div class="pg">${asPager(sec, pages)}</div>`;
}
function asTableHtml(sec){
  const v = ASU[sec], rows = asRowsDef(sec), label = AS_LABEL[sec];
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page > pages) v.page = pages;
  const start = (v.page-1)*v.size, slice = rows.slice(start, start+v.size);
  const allSel = slice.length>0 && slice.every(r=>v.sel.has(r.id));
  const ar = k => v.sort===k ? (v.dir>0?'▲':'▼') : '⇅';
  return `<div class="tbl-wrap"><table class="tbl teal mc-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="as-all" data-sec="${sec}" ${allSel?'checked':''}></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="no" style="width:64px"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="n" style="width:46%">${esc(label.toUpperCase())} <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="r">REMARKS <span class="ar">${ar('r')}</span></th>
    </tr></thead><tbody>
      ${slice.map((r,i)=>{
        const cur = v.id===r.id;
        return `<tr class="${cur?'on':''}" data-act="as-pick" data-sec="${sec}" data-id="${esc(r.id)}">
          <td><input type="checkbox" data-act="as-check" data-sec="${sec}" data-id="${esc(r.id)}" ${v.sel.has(r.id)?'checked':''}></td>
          <td class="num">${start+i+1}</td>
          <td class="mc-key">${esc(r.n)}</td>
          <td class="muted">${esc(r.r||'')}</td></tr>`; }).join('')}
      ${slice.length?'':`<tr><td colspan="4" class="muted" style="text-align:center;padding:22px">No ${label.toLowerCase()} matches that search.</td></tr>`}
    </tbody></table></div>`;
}
function asSchedTableHtml(){
  const sec = 'sched', v = ASU[sec], rows = asRowsDef(sec);
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page > pages) v.page = pages;
  const start = (v.page-1)*v.size, slice = rows.slice(start, start+v.size);
  const allSel = slice.length>0 && slice.every(r=>v.sel.has(r.id));
  const ar = k => v.sort===k ? (v.dir>0?'\u25b2':'\u25bc') : '\u21c5';
  return `<div class="tbl-wrap"><table class="tbl teal mc-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="as-all" data-sec="${sec}" ${allSel?'checked':''}></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="no" style="width:64px"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="n" style="width:34%">NAME <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="freq" style="width:34%">FREQUENCY <span class="ar">${ar('freq')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="time">GENERATE TIME <span class="ar">${ar('time')}</span></th>
    </tr></thead><tbody>
      ${slice.map((r,i)=>{
        const cur = v.id===r.id;
        return `<tr class="${cur?'on':''}" data-act="as-pick" data-sec="${sec}" data-id="${esc(r.id)}">
          <td><input type="checkbox" data-act="as-check" data-sec="${sec}" data-id="${esc(r.id)}" ${v.sel.has(r.id)?'checked':''}></td>
          <td class="num">${start+i+1}</td>
          <td class="mc-key">${esc(r.n)}</td>
          <td class="muted">${r.once?'One time only':esc(schFreq(r.every, r.unit))}</td>
          <td class="muted">${esc(schTimeLabel(r.time))}</td></tr>`; }).join('')}
      ${slice.length?'':`<tr><td colspan="5" class="muted" style="text-align:center;padding:22px">No schedule type matches that search.</td></tr>`}
    </tbody></table></div>`;
}
function asAtypeTableHtml(){
  const sec = 'atype', v = ASU[sec], rows = asRowsDef(sec);
  const pages = Math.max(1, Math.ceil(rows.length/v.size));
  if(v.page > pages) v.page = pages;
  const start = (v.page-1)*v.size, slice = rows.slice(start, start+v.size);
  const allSel = slice.length>0 && slice.every(r=>v.sel.has(r.id));
  const ar = k => v.sort===k ? (v.dir>0?'\u25b2':'\u25bc') : '\u21c5';
  return `<div class="tbl-wrap"><table class="tbl teal mc-tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="as-all" data-sec="${sec}" ${allSel?'checked':''}></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="no" style="width:64px"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="n" style="width:34%">TYPE <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="site" style="width:26%">SYSTEM SITES <span class="ar">${ar('site')}</span></th>
      <th class="srt" data-act="as-sort" data-sec="${sec}" data-k="r">REMARKS <span class="ar">${ar('r')}</span></th>
    </tr></thead><tbody>
      ${slice.map((r,i)=>{
        const cur = v.id===r.id;
        return `<tr class="${cur?'on':''}" data-act="as-pick" data-sec="${sec}" data-id="${esc(r.id)}">
          <td><input type="checkbox" data-act="as-check" data-sec="${sec}" data-id="${esc(r.id)}" ${v.sel.has(r.id)?'checked':''}></td>
          <td class="num">${start+i+1}</td>
          <td class="mc-key">${esc(r.n)}</td>
          <td class="muted">${esc(r.site || 'All')}</td>
          <td class="muted">${esc(r.r||'')}</td></tr>`; }).join('')}
      ${slice.length?'':`<tr><td colspan="5" class="muted" style="text-align:center;padding:22px">No asset type matches that search.</td></tr>`}
    </tbody></table></div>`;
}
function schTimeLabel(v){
  const p = String(v||'00:00').split(':');
  let h = parseInt(p[0],10) || 0; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return h + ':' + (p[1]||'00') + ' ' + ap;
}
function asPager(sec, pages){
  const v = ASU[sec], out = [];
  out.push(`<button data-act="as-page" data-sec="${sec}" data-p="${v.page-1}" ${v.page===1?'disabled':''}>‹</button>`);
  const nums = pages<=7 ? Array.from({length:pages},(_,i)=>i+1) : [1,2,3,4,5,pages];
  nums.forEach(n=>{
    if(n===pages && pages>7) out.push('<span class="muted" style="padding:0 2px">…</span>');
    out.push(`<button class="${n===v.page?'on':''}" data-act="as-page" data-sec="${sec}" data-p="${n}">${n}</button>`);
  });
  out.push(`<button data-act="as-page" data-sec="${sec}" data-p="${v.page+1}" ${v.page>=pages?'disabled':''}>›</button>`);
  return out.join('');
}
function asCard(sec){
  const v = ASU[sec], label = AS_LABEL[sec], isLoc = sec==='location';
  const sizeCtl = isLoc ? '' : `<label class="set-bar">Show
            <select class="inp-mini" data-as-size data-sec="${sec}">${[10,15,25,50].map(x=>`<option ${x===v.size?'selected':''}>${x}</option>`).join('')}</select>
            entries</label>`;
  return `<div class="mc-col"><div class="card">
      <div class="card-h"><h3>${isLoc ? 'Location &amp; Section List' : esc(label)+' List'}</h3></div>
      <div class="card-b" style="padding:14px 16px 0">
        <div class="set-toolbar">
          ${sizeCtl}
          <label class="set-bar" ${isLoc?'style="margin-left:auto"':''}>Search:
            <input class="inp-mini" data-as-q data-sec="${sec}" value="${esc(v.q)}" style="width:220px"></label>
        </div>
      </div>
      <div id="asList">${asListHtml(sec)}</div>
      <div class="set-foot" id="asFoot">${asFootHtml(sec)}</div>
    </div>
    <div class="mc-foot">
      <button class="btn btn-sm" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="as-bulk" data-sec="${sec}">${icon('x')}Bulk Delete</button>
      <span class="muted" style="font-size:11.5px" id="asSelCount">${v.sel.size?v.sel.size+' selected':'No rows selected'}</span>
    </div></div>`;
}
function asSecRowHtml(v){
  return `<div class="as-sec-row"><input class="inp" data-as-sec value="${esc(v||'')}" placeholder="Section name">
    <button class="btn btn-sm btn-bad" data-act="as-sec-del" title="Remove section">${icon('x')}</button></div>`;
}
function asReadSecs(){
  return Array.from(document.querySelectorAll('[data-as-sec]')).map(i=>i.value.trim()).filter(Boolean);
}
function asReadSite(){
  const s = document.getElementById('asSite');
  return s ? s.value : '';
}
function asReadVal(id, dflt){
  const el = document.getElementById(id);
  return el ? String(el.value || '') : (dflt === undefined ? '' : dflt);
}
function asReadNum(id, dflt){
  const n = parseInt(asReadVal(id, ''), 10);
  return isNaN(n) || n < 1 ? dflt : n;
}
function asRemarkVal(){
  const el = document.getElementById('asRemark');
  return el ? String(el.value || '').trim() : '';
}
function asSchedPanel(sec){
  const v = ASU[sec];
  const cur = v.id ? AS_ROWS[sec].find(r=>r.id===v.id) : null;
  const units = ['Day','Week','Month','Year'];
  const val = (k, d) => esc((cur && cur[k] !== undefined && cur[k] !== '') ? cur[k] : (d === undefined ? '' : d));
  /* a one-time type never repeats: it generates a single work order and no schedule
     after it, which is why the repeat fields below go dead when it is picked */
  const once = !!(cur && cur.once);
  const form = `<div class="mc-form">
      <div class="frow"><label>Name</label><span class="colon">:</span>
        <div><input class="inp" id="asName" value="${esc(cur?cur.n:'')}" placeholder="e.g. Quarterly"></div></div>
      <div class="frow"><label>Schedule use <span class="npm-info" title="A one-time type generates one work order and no next maintenance date">i</span></label><span class="colon">:</span>
        <div><select class="inp" id="asOnce">
            <option value=""${once?'':' selected'}>Repeatable</option>
            <option value="1"${once?' selected':''}>One time only</option>
          </select>${once?'<div class="as-hint">One-time type: the schedule is not repeated once its work order is generated.</div>':''}</div></div>
      <div class="frow"><label>Repeats every</label><span class="colon">:</span>
        <div class="as-every">
          <input class="inp" id="asEvery" value="${esc(cur?(cur.every||1):1)}" inputmode="numeric" placeholder="1"${once?' disabled':''}>
          <select class="inp" id="asUnit"${once?' disabled':''}>
            ${units.map(u=>`<option ${((cur&&cur.unit)||'Day')===u?'selected':''}>${u}</option>`).join('')}
          </select>
        </div></div>
      <div class="frow"><label>Generate Time <span class="npm-info" title="The time of day this schedule generates its work order">i</span></label><span class="colon">:</span>
        <div><input class="inp" type="time" id="asTime" value="${esc((cur&&cur.time)||'00:00')}"></div></div>
      <div class="frow"><label>Disable &amp; Postpone schedule based on day</label><span class="colon">:</span>
        <div><input class="inp" id="asDisDay" value="${val('disDay')}" placeholder="Optional"></div></div>
      <div class="frow"><label>Disable &amp; Postpone schedule based on month</label><span class="colon">:</span>
        <div><input class="inp" id="asDisMonth" value="${val('disMonth')}" placeholder="Optional"></div></div>
    </div>`;
  const btns = cur
    ? `<div class="mc-btns">
        <button class="btn btn-bad" style="flex:1;justify-content:center" data-act="as-del" data-sec="${sec}">${icon('x')}Delete</button>
        <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="as-update" data-sec="${sec}">${icon('check')}Update</button>
      </div>`
    : `<button class="btn btn-primary mc-btn-full" data-act="as-add" data-sec="${sec}">${icon('plus')}Add</button>`;
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit Schedule Type':'New Schedule Type'}</h3></div>
    <div class="card-b">${form}${btns}</div></div>`;
}
function asAtypePanel(sec){
  const v = ASU[sec];
  const cur = v.id ? AS_ROWS[sec].find(r=>r.id===v.id) : null;
  const form = `<div class="mc-form">
      <div class="frow"><label>Type</label><span class="colon">:</span>
        <div><textarea class="inp" id="asName" rows="2" placeholder="Enter asset type">${esc(cur?cur.n:'')}</textarea></div></div>
      <div class="frow"><label>System Site</label><span class="colon">:</span>
        <div><select class="inp" id="asSite">
          <option value="All" ${((cur&&cur.site)||'All')==='All'?'selected':''}>All</option>
          ${GS_SITES.map(s=>`<option ${cur && cur.site===s.n?'selected':''}>${esc(s.n)}</option>`).join('')}
        </select></div></div>
      <div class="frow"><label>Remarks</label><span class="colon">:</span>
        <div><textarea class="inp" id="asRemark" rows="3" placeholder="Optional">${esc(cur?cur.r:'')}</textarea></div></div>
    </div>`;
  const btns = cur
    ? `<div class="mc-btns">
        <button class="btn btn-bad" style="flex:1;justify-content:center" data-act="as-del" data-sec="${sec}">${icon('x')}Delete</button>
        <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="as-update" data-sec="${sec}">${icon('check')}Update</button>
      </div>`
    : `<button class="btn btn-primary mc-btn-full" data-act="as-add" data-sec="${sec}">${icon('plus')}Add</button>`;
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit Asset Type':'New Asset Type'}</h3></div>
    <div class="card-b">${form}${btns}</div></div>`;
}
function anSecPanel(sec){
  if(sec === 'sched') return asSchedPanel(sec);
  if(sec === 'atype') return asAtypePanel(sec);
  const v = ASU[sec], label = AS_LABEL[sec];
  const cur = v.id ? AS_ROWS[sec].find(r=>r.id===v.id) : null;
  const isLoc = sec === 'location';
  const siteField = isLoc ? `<div class="frow"><label>System Site</label><span class="colon">:</span>
        <div><select class="inp" id="asSite"><option value="">--</option>
          ${GS_SITES.map(s=>`<option ${cur && cur.site===s.n ? 'selected' : ''}>${esc(s.n)}</option>`).join('')}
        </select></div></div>` : '';
  const secField = isLoc ? `<div class="frow"><label>Sections</label><span class="colon">:</span>
        <div><div class="as-secs" id="asSecs">${((cur&&cur.secs)||[]).map(v=>asSecRowHtml(v)).join('')}</div>
          <div class="as-hint">No section added yet.</div>
          <button class="btn btn-sm" data-act="as-sec-add" style="margin-top:6px">${icon('plus')}Add section</button></div></div>` : '';
  const form = `<div class="mc-form">
      <div class="frow"><label>${esc(label)}</label><span class="colon">:</span>
        <div><textarea class="inp" id="asName" rows="2" placeholder="Enter ${esc(label.toLowerCase())}">${esc(cur?cur.n:'')}</textarea></div></div>
      ${siteField}${secField}
      <div class="frow"><label>Remarks</label><span class="colon">:</span>
        <div><textarea class="inp" id="asRemark" rows="3" placeholder="Optional">${esc(cur?cur.r:'')}</textarea></div></div>
    </div>`;
  const btns = cur
    ? `<div class="mc-btns">
        <button class="btn btn-bad" style="flex:1;justify-content:center" data-act="as-del" data-sec="${sec}">${icon('x')}Delete</button>
        <button class="btn btn-primary" style="flex:1;justify-content:center" data-act="as-update" data-sec="${sec}">${icon('check')}Update</button>
      </div>`
    : `<button class="btn btn-primary mc-btn-full" data-act="as-add" data-sec="${sec}">${icon('plus')}Add</button>`;
  return `<div class="card mc-panel"><div class="card-h"><h3>${cur?'Edit '+esc(label):'New '+esc(label)}</h3></div>
    <div class="card-b">${form}${btns}</div></div>`;
}
/* the tab bar switches on state, not on the hash — a route that never arrives cannot strand the page */
function asTabGo(sec){
  if(!AS_TABS.some(([k])=>k===sec)) return;
  ASU.pin = sec; ASU.pending = sec; ASU.sec = sec;
  const hash = '#/settings/assets/' + sec;
  let moved = false;
  try { if(location.hash !== hash){ history.replaceState(null, '', hash); } } catch(err){}
  if(location.hash === hash){ moved = true; ASU.seenHash = hash; }
  /* a host that refuses the route still gets the page: the section lives in app state */
  try { render(); }
  catch(err){ asShowError(sec, err); return; }
  setTimeout(()=>{
    if(ASU.cur === sec) return;
    const head = document.querySelector('#view .page-head');
    if(!head || document.getElementById('asWarn')) return;
    const d = document.createElement('div');
    d.id = 'asWarn'; d.className = 'as-warn';
    d.textContent = 'This host blocked the section switch (' + (moved ? 'route moved, page did not' : 'URL could not change')
      + '). ' + AS_TAB_LABEL[sec] + ' is open — if the list below still shows another section, reload the page once.';
    head.appendChild(d);
  }, 450);
}
let AS_LAST_ERR = '';
function asShowError(sec, err){
  AS_LAST_ERR = (err && (err.message || String(err))) || 'unknown error';
  try{ console.error('[mcube] could not open', sec, err); }catch(e){}
  const head = document.querySelector('#view .page-head');
  if(!head || document.getElementById('asWarn')) return;
  const d = document.createElement('div');
  d.id = 'asWarn'; d.className = 'as-warn';
  d.textContent = 'This section could not be drawn: ' + AS_LAST_ERR
    + ' — please send this line to support, it names the missing piece.';
  head.appendChild(d);
}
function settingsAssets(sec){
  const isTab = AS_TABS.some(([k])=>k===sec);
  if(isTab) ASU.pin = sec;
  /* only a route that really changed may overrule the section kept in state */
  const raw = String(location.hash || '');
  if(isTab){
    if(raw !== ASU.seenHash){ ASU.seenHash = raw; if(!ASU.pending) ASU.sec = sec; }
  } else if(sec){
    ASU.sec = 'group'; ASU.seenHash = raw;          /* an unknown section falls back to Group */
  }
  if(AS_TABS.some(([k])=>k===ASU.pending)){ ASU.sec = ASU.pending; ASU.seenHash = '#/settings/assets/' + ASU.pending; }
  ASU.pending = null;
  const cur = AS_TABS.some(([k])=>k===ASU.sec) ? ASU.sec : 'group';
  if(!ASU[cur] || typeof ASU[cur] !== 'object') ASU[cur] = asView();
  if(ASU.cur !== cur){ ASU.cur = cur; ASU[cur].id = null; }
  const label = AS_TAB_LABEL[cur];
  return pageHead({
    crumb:['Settings','Assets', label],
    title:'Assets Setting',
    sub:`${label} setting — the master values shared by assets, work orders and checklists.`,
    actions:`<div style="display:flex;align-items:center;gap:8px">
      <select class="inp as-switch" data-act="as-switch" aria-label="Assets setting section">
        ${AS_TABS.map(([k,l])=>`<option value="${k}" ${k===cur?'selected':''}>${l}</option>`).join('')}
      </select>
      <a class="btn" href="#/settings/overview">${icon('arrow')}Exit</a></div>`,
    tabs:`<div class="tabs">${AS_TABS.map(([k,l])=>`<button type="button" class="tab ${k===cur?'active':''}"
        role="tab" aria-selected="${k===cur?'true':'false'}" data-act="as-tab" data-sec="${k}"
        title="${l}">${l}</button>`).join('')}</div>`,
    body:`<div class="mcb-2">${asCard(cur)}${anSecPanel(cur)}</div>
      <div class="as-meta" id="asMeta">${asMetaLine(cur)}</div>`
  });
}
/* what this page can tell about the host it is running in (support line, one row, small type) */
let MC_CLICKS = 0;
document.addEventListener('click', ()=>{ MC_CLICKS++; }, true);
function storageWorks(){
  try{ localStorage.setItem('__mcube_probe','1'); localStorage.removeItem('__mcube_probe'); return true; }
  catch(err){ return false; }
}
function asMetaLine(cur){
  const framed = (window.top !== window.self) ? 'inside a frame' : 'top window';
  return `build v1.40.0 · ${framed} · storage ${storageWorks() ? 'working' : 'BLOCKED'}`
    + ` · today ${pmDmy(alToday())} · clicks seen ${MC_CLICKS} · section ${cur}`
    + (MC_HEALED ? ` · snapshot repaired ${MC_HEALED}` : '')
    + (AS_LAST_ERR ? ' · last error: ' + AS_LAST_ERR : '');
}
function refreshAs(){
  const sec = ASU.cur;
  const h = document.getElementById('asList');
  if(h) h.innerHTML = asListHtml(sec);
  const f = document.getElementById('asFoot');
  if(f) f.innerHTML = asFootHtml(sec);
  const c = document.getElementById('asSelCount');
  if(c) c.textContent = ASU[sec].sel.size ? ASU[sec].sel.size+' selected' : 'No rows selected';
}
function handleAsAct(el){
  const sec = el.dataset.sec || ASU.cur, v = ASU[sec];
  const rows = AS_ROWS[sec];
  switch(el.dataset.act){
    case 'as-pick': { v.id = (v.id===el.dataset.id ? null : el.dataset.id); render(); break; }
    case 'as-sec-toggle': {
      const id = el.dataset.id;
      if(v.open.has(id)) v.open.delete(id); else v.open.add(id);
      refreshAs(); break;
    }
    case 'as-site-toggle': {
      const s = el.dataset.site;
      if(v.sites.has(s)) v.sites.delete(s); else v.sites.add(s);
      refreshAs(); break;
    }
    case 'as-sec-add': {
      const box = document.getElementById('asSecs');
      if(box){ box.insertAdjacentHTML('beforeend', asSecRowHtml(''));
        const last = box.lastElementChild && box.lastElementChild.querySelector('input');
        if(last) last.focus(); }
      break;
    }
    case 'as-sec-del': { const row = el.closest('.as-sec-row'); if(row) row.remove(); break; }
    case 'as-add': {
      const n = (document.getElementById('asName').value || '').trim();
      if(!n){ toast(AS_LABEL[sec] + ' is required'); return; }
      const row = {id:'as'+(++AS_SEQ), n, r:asRemarkVal()};
      if(sec==='location'){ row.site = asReadSite(); row.secs = asReadSecs(); }
      if(sec==='sched'){
        row.once = asReadVal('asOnce') === '1';
        row.every = asReadNum('asEvery', 1); row.unit = asReadVal('asUnit', 'Day');
        row.time = asReadVal('asTime', '00:00');
        row.disDay = asReadVal('asDisDay'); row.disMonth = asReadVal('asDisMonth');
      }
      if(sec==='atype'){ row.site = asReadVal('asSite', 'All'); }
      rows.push(row);
      v.page = Math.max(1, Math.ceil(rows.length / v.size));
      render(); toast(n + ' added to ' + AS_TAB_LABEL[sec] + ' List'); break;
    }
    case 'as-update': {
      const r = rows.find(x=>x.id===v.id);
      if(!r) return;
      const n = (document.getElementById('asName').value || '').trim();
      if(!n){ toast(AS_LABEL[sec] + ' is required'); return; }
      r.n = n; r.r = asRemarkVal();
      if(sec==='location'){ r.site = asReadSite(); r.secs = asReadSecs(); }
      if(sec==='sched'){
        r.once = asReadVal('asOnce') === '1';
        r.every = asReadNum('asEvery', 1); r.unit = asReadVal('asUnit', 'Day');
        r.time = asReadVal('asTime', '00:00');
        r.disDay = asReadVal('asDisDay'); r.disMonth = asReadVal('asDisMonth');
      }
      if(sec==='atype'){ r.site = asReadVal('asSite', 'All'); }
      v.id = null; render(); toast('Updated'); break;
    }
    case 'as-del': {
      const i = rows.findIndex(x=>x.id===v.id);
      if(i<0) return;
      const gone = rows.splice(i,1)[0];
      v.id = null; v.page = 1; render(); toast(gone.n + ' deleted'); break;
    }
    case 'as-check': {
      if(el.checked) v.sel.add(el.dataset.id); else v.sel.delete(el.dataset.id);
      refreshAs(); break;
    }
    case 'as-all': {
      const page = asRowsDef(sec).slice((v.page-1)*v.size, (v.page-1)*v.size + v.size);
      if(el.checked) page.forEach(r=>v.sel.add(r.id)); else page.forEach(r=>v.sel.delete(r.id));
      refreshAs(); break;
    }
    case 'as-bulk': {
      if(!v.sel.size){ toast('No rows selected'); return; }
      const n = v.sel.size;
      AS_ROWS[sec] = rows.filter(r=>!v.sel.has(r.id));
      v.sel.clear(); v.page = 1; v.id = null; render(); toast(n + ' row(s) deleted'); break;
    }
    case 'as-page': { v.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshAs(); break; }
    case 'as-sort': {
      const k = el.dataset.k;
      if(k==='no'){ v.sort = 'no'; v.dir = v.dir>0 ? -1 : 1; }
      else if(v.sort===k){ v.dir = -v.dir; }
      else { v.sort = k; v.dir = 1; }
      refreshAs(); break;
    }
    default: break;
  }
}

function settingsMcube(tab){
  const t = MCU_TABS.some(([k])=>k===tab) ? tab : 'client';
  const label = MC_LABEL[t];
  if(MCU.cur !== t){
    MCU.cur = t;
    MCU[t].id = null;
    STATE.mcSites = t==='status' ? ['All'] : [];
  }
  const body = t==='client' ? `<div class="mcb-2">${mcCard('client')}${mcClientPanel()}</div>`
    : t==='status' ? `<div class="mcb-2">${mcCard('status')}${mcStatusPanel()}</div>`
    : t==='reference' ? `<div class="mcb-2">${mcCard('reference')}${mcRefPanel()}</div>`
    : MC_SIDED[t] ? `<div class="mcb-2">${mcCard(t)}${mcSimpleEditPanel(t)}</div>`
    : mcCard(t);
  return pageHead({
    crumb:['Settings','MCUBE Setting', label],
    title:'MCUBE Setting',
    sub:`${label} setting — the master values shared by work orders, checklists and assets.`,
    actions:`<a class="btn" href="#/settings/overview">${icon('arrow')}Exit</a>`,
    tabs:`<div class="tabs">${MCU_TABS.map(([k,l])=>`<a class="tab ${k===t?'active':''}" href="#/settings/mcube/${k}">${l}</a>`).join('')}</div>`,
    body
  });
}

/* ---------- Work Orders section: templates, option sets, categories ---------- */
function refreshWo(){
  const h = document.getElementById('woPanel');
  if(h) h.innerHTML = woPanel();
  document.querySelectorAll('.gs-seg [data-act="wo-tab"]').forEach(b=>b.classList.toggle('on', b.dataset.t === (STATE.woTab||'template')));
}

/* ================= Work Order Templates (checklists, task types, tasks, option sets) ================= */
const ATTACH_OPTS = ['Non Required','Non Required + Mobile Camera Only','Required','Required + Mobile Camera Only'];

/* ---- task input type: base types, then every Multiple Option set as a group ---- */
const OPT_TYPE_LABEL = 'Multiple Options';
const OPT_TYPE_PREFIX = OPT_TYPE_LABEL + ' -- ';
function optSetName(typeStr){
  const s = String(typeStr||'');
  return s.indexOf(OPT_TYPE_PREFIX)===0 ? s.slice(OPT_TYPE_PREFIX.length) : '';
}
function typeIdFor(typeStr){
  const set = optSetName(typeStr);
  if(set) return 'option';
  const byLabel = TASK_TYPES.find(x=>x.l===typeStr);
  if(byLabel) return byLabel.id;
  if(typeStr==='meter') return 'meters';
  return TASK_TYPES[0].id;
}
function typeLabelFor(idOrLabel, opt){
  if(idOrLabel==='option') return OPT_TYPE_PREFIX + (opt || OPTION_SETS[0].name);
  const t = TASK_TYPES.find(x=>x.id===idOrLabel) || TASK_TYPES.find(x=>x.l===idOrLabel);
  return t ? t.l : String(idOrLabel||'');
}
/* base types first, "Multiple Options" is an <optgroup> label (never selectable),
   the sets follow inside it, and the pick reads back as "Multiple Options -- GAB" */
function typeSelectHtml(current, attrs){
  const base = TASK_TYPES.filter(t=>t.id!=='option');
  const cur = String(current || base[0].l);
  const known = base.some(t=>t.l===cur) || OPTION_SETS.some(o=>OPT_TYPE_PREFIX+o.name===cur);
  return `<select class="inp" ${attrs||''}>
      ${known?'':`<option selected>${esc(cur)}</option>`}
      ${base.map(t=>`<option ${t.l===cur?'selected':''}>${esc(t.l)}</option>`).join('')}
      <optgroup label="${OPT_TYPE_LABEL}">
        ${OPTION_SETS.map(o=>{ const v = OPT_TYPE_PREFIX + o.name;
          return `<option ${v===cur?'selected':''}>${esc(v)}</option>`; }).join('')}
      </optgroup>
    </select>`;
}
function mkTypeLabel(i){
  const base = TASK_TYPES.filter(t=>t.id!=='option'), n = base.length + OPTION_SETS.length, k = i % n;
  return k < base.length ? base[k].l : OPT_TYPE_PREFIX + OPTION_SETS[k - base.length].name;
}
const TASK_POOL = [];


/* a task is {t:type-id, x:its text}. The generated CA templates used to put the text
   in `t`, which left every page printing a numbered row with nothing beside it. */
function mkTypeId(i){
  const base = TASK_TYPES.filter(t=>!['description','subtitle','break','option'].includes(t.id));
  const n = base.length + OPTION_SETS.length, k = i % n;
  return k < base.length ? base[k].id : 'option';
}
function mkTasks(n, seed){
  const base = TASK_TYPES.filter(t=>!['description','subtitle','break','option'].includes(t.id));
  const out = [];
  for(let i=0;i<n;i++){
    const k = i % (base.length + OPTION_SETS.length);
    const id = k < base.length ? base[k].id : 'option';
    const set = k < base.length ? null : OPTION_SETS[k - base.length];
    out.push({ t: id,
               x: TASK_POOL[(i+seed) % TASK_POOL.length] + (i >= TASK_POOL.length ? ' ' + (Math.floor(i/TASK_POOL.length)+1) : ''),
               type: set ? OPT_TYPE_PREFIX + set.name : typeLabelFor(id),
               opt: set ? set.name : undefined,
               attach: ATTACH_OPTS[i % ATTACH_OPTS.length],
               req: i % 5 === 0 });
  }
  return out;
}
/* the client's page-1 checklist rows, then generated templates up to 128 entries */
const CL_IMG = [
  ['CA ACSU','','HQ',['HQ'],71],
  ['CA AHU','','HQ, Sunway, PHKL, Johnson Control, KLCC',['HQ','Sunway','PHKL','Johnson Control','KLCC'],134],
  ['CA AIR COOLED PACKAGE UNIT','','HQ',['HQ'],103],
  ['CA AIR RELEASE VALVE (KLCC-JAN-23)','','KLCC',['KLCC'],7],
  ['CA CEILING CASSETTE','','HQ, KLCC',['HQ','KLCC'],44],
  ['CA CEILING EXPOSED','','HQ, KLCC',['HQ','KLCC'],44],
  ['CA CHILLER','','HQ',['HQ'],70],
  ['CA CONDENSING UNIT (VRF)','','HQ',['HQ'],56],
  ['CA FAN','','HQ',['HQ'],67],
  ['CA FCU (CHW)','','HQ',['HQ'],132],
  ['CA FCU (DX)','','HQ',['HQ'],104],
  ['CA FCU (VRF)','','HQ',['HQ'],96],
  ['CA HEAT EXCHANGER (KLCC-JAN-23)','','HQ, KLCC',['HQ','KLCC'],18],
  ['CA HEAT WHEEL','','HQ',['HQ'],36],
  ['CA PAHU','','HQ',['HQ'],137]
];
const CL_GEN = ['COOLING TOWER','CHILLED WATER PUMP','CONDENSER WATER PUMP','AHU (VSD)','FCU (4-PIPE)',
  'VRV CONDENSING UNIT','SPLIT UNIT','WATER COOLED CHILLER','AIR COOLED CHILLER','EXHAUST FAN','SUPPLY FAN',
  'FRESH AIR UNIT','ENERGY RECOVERY UNIT','VRF OUTDOOR','PRECISION ACU','DX PACKAGE UNIT','AIR CURTAIN',
  'CAR PARK FAN','FIRE PUMP','DOMESTIC PUMP','COOLING TOWER (VSD)','CHILLER (VSD)','AHU (KLCC-JAN-23)',
  'FCU (KLCC-JAN-23)','PAHU (SUNWAY-MAR-24)','CEILING CASSETTE (KLCC-MAY-24)','SPLIT UNIT (PERNAS-MAY-24)'];
let TASKS = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL.TASKS)
  ? MCUBE_TPL.TASKS.slice() : [];


/* ---------- checklist list ---------- */
const CLV = {page:1, size:15, q:'', sort:'no', dir:1, sel:new Set()};
function clFiltered(){
  const q = CLV.q.trim().toLowerCase();
  let rows = TEMPLATES.map((t,i)=>({t, no:i+1}))
    .filter(r=>!q || (r.t.name+' '+r.t.site+' '+(r.t.remarks||'')).toLowerCase().includes(q));
  rows = rows.slice().sort((a,b)=>{
    const get = r => CLV.sort==='no' ? r.no
      : CLV.sort==='n' ? r.t.name.toLowerCase()
      : CLV.sort==='site' ? String(r.t.site||'').toLowerCase()
      : CLV.sort==='count' ? tplTaskCount(r.t)
      : String(r.t.remarks||'').toLowerCase();
    const x = get(a), y = get(b);
    return x<y?-1:x>y?1:0;
  });
  if(CLV.dir<0) rows.reverse();
  return rows;
}
function clPager(pages){
  const out = [];
  const add = n => out.push(`<button class="${n===CLV.page?'on':''}" data-act="cl-page" data-p="${n}">${n}</button>`);
  if(pages <= 7){ for(let i=1;i<=pages;i++) add(i); }
  else {
    [1,2,3,4,5].forEach(add);
    out.push('<span class="pg-gap">…</span>');
    add(pages);
  }
  return out.join('');
}
function clInner(){
  const rows = clFiltered(), pages = Math.max(1, Math.ceil(rows.length/CLV.size));
  if(CLV.page > pages) CLV.page = pages;
  const start = (CLV.page-1)*CLV.size, slice = rows.slice(start, start+CLV.size);
  const allSel = slice.length>0 && slice.every(r=>CLV.sel.has(r.t.code));
  const ar = k=> CLV.sort===k ? (CLV.dir>0?'▲':'▼') : '⇅';
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th style="width:34px"><input type="checkbox" data-act="cl-all" ${allSel?'checked':''}></th>
      <th class="srt" data-act="cl-sort" data-k="no" style="width:60px"># <span class="ar">${ar('no')}</span></th>
      <th class="srt" data-act="cl-sort" data-k="n">Template Name <span class="ar">${ar('n')}</span></th>
      <th class="srt" data-act="cl-sort" data-k="r">Remarks <span class="ar">${ar('r')}</span></th>
      <th class="srt" data-act="cl-sort" data-k="site" style="width:230px">Site <span class="ar">${ar('site')}</span></th>
      <th class="srt" data-act="cl-sort" data-k="count" style="width:110px">No of Task <span class="ar">${ar('count')}</span></th>
    </tr></thead><tbody>${slice.map(r=>`<tr data-act="cl-edit" data-code="${r.t.code}">
      <td><input type="checkbox" data-act="cl-check" data-code="${r.t.code}" ${CLV.sel.has(r.t.code)?'checked':''}></td>
      <td class="num">${r.no}</td>
      <td style="color:var(--brand-ink);font-weight:600">${esc(r.t.name)}</td>
      <td class="muted">${esc(r.t.remarks||'')}</td>
      <td class="muted" style="font-size:11.5px">${esc(r.t.site||'')}</td>
      <td class="num">${tplTaskCount(r.t)}</td></tr>`).join('')}
      ${slice.length?'':'<tr><td colspan="6" class="muted" style="text-align:center;padding:20px">No checklist matches that search.</td></tr>'}
    </tbody></table></div>
    <div class="set-foot"><span>Showing ${rows.length?start+1:0} to ${Math.min(start+CLV.size, rows.length)} of ${rows.length} entries</span>
      <div class="pg">
        <button data-act="cl-page" data-p="${CLV.page-1}" ${CLV.page===1?'disabled':''}>Previous</button>
        ${clPager(pages)}
        <button data-act="cl-page" data-p="${CLV.page+1}" ${CLV.page===pages?'disabled':''}>Next</button>
      </div></div>`;
}
function refreshCl(){
  const h = document.getElementById('clList');
  if(h) h.innerHTML = clInner();
  const n = document.getElementById('clSelCount');
  if(n) n.textContent = CLV.sel.size ? CLV.sel.size+' selected' : 'No rows selected';
}
function checklistPanel(){
  return `<div class="card">
    <div class="card-h"><h3>Checklist Template List</h3><div class="right">
      <button class="btn btn-sm" style="background:var(--info-soft);border-color:#bfe6ee;color:#07778f" data-act="toast" data-msg="How to: pick New Template, choose the system sites, then add each checklist task.">${icon('alert')}How To?</button>
      <button class="btn btn-sm" data-act="toast" data-msg="Import / Export — CSV of every checklist template">${icon('dl')}Import / Export</button>
      <button class="btn btn-primary btn-sm" data-act="cl-new">${icon('plus')}New Template</button></div></div>
    <div class="card-b" style="padding:14px 16px 0">
      <div class="set-toolbar">
        <label class="set-bar">Show
          <select class="inp-mini" data-cl-size>${[10,15,25,50].map(x=>`<option ${x===CLV.size?'selected':''}>${x}</option>`).join('')}</select>
          entries</label>
        <label class="set-bar">Search:
          <input class="inp-mini" data-cl-q value="${esc(CLV.q)}" style="width:220px"></label>
      </div>
    </div>
    <div id="clList">${clInner()}</div>
  </div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:14px">
    <button class="btn btn-sm" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="cl-bulk">${icon('x')}Bulk Delete</button>
    <span class="muted" style="font-size:11.5px" id="clSelCount">${CLV.sel.size?CLV.sel.size+' selected':'No rows selected'}</span>
  </div>`;
}

/* ---------- checklist add / edit sheet ---------- */
function tplSheetHtml(){
  const d = STATE.tplDraft;
  const chips = d.sites.map(s=>`<span class="tpl-chip">${esc(s)}<button data-act="tpl-site" data-s="${esc(s)}" aria-label="Remove ${esc(s)}">×</button></span>`).join('');
  const rest = ['ALL', ...GS_SITES.map(x=>x.n)].filter(x=>!d.sites.includes(x));
  return `<div class="form-grid">
      <div class="full"><label class="gs-lab">System Site</label>
        <div class="tpl-sites" id="tplSites">${chips || '<span class="muted" style="font-size:12px">Multiple Site Select</span>'}</div>
        <select class="inp" data-tpl-site-add style="margin-top:8px">
          <option value="">+ Add system site…</option>
          ${rest.map(x=>`<option>${esc(x)}</option>`).join('')}
        </select>
      </div>
      <div class="full">${fld('Template Name',`<input class="inp" id="tplName" value="${esc(d.name)}">`)}</div>
      <div class="full">${fld('Remarks',`<textarea class="inp" id="tplRemarks" style="height:64px;padding:9px 11px;resize:vertical">${esc(d.remarks)}</textarea>`)}</div>
    </div>
    <div class="gs-sect">${icon('file','i')} Checklist Task</div>
    <datalist id="taskPool">${TASKS.map(t=>`<option value="${esc(t.name)}">`).join('')}</datalist>
    <div id="tplRows">${d.tasks.map((t,i)=>`<div class="tpl-row">
      <span class="tpl-handle">≡</span>
      <div class="tpl-main">
        <input class="inp" list="taskPool" data-f="name" value="${esc(t.name)}" placeholder="Search a task, or type a new one">
        <div class="tpl-sub">
          <button type="button" class="link" data-act="toast" data-msg="Task attachment picked">Task attachment</button>
          <label style="display:inline-flex;align-items:center;gap:5px"><input type="checkbox" data-f="req" ${t.req?'checked':''}> Required result</label>
        </div>
      </div>
      <div class="tpl-side">
        ${typeSelectHtml(t.type, 'data-f="type"')}
        <select class="inp" data-f="attach">${ATTACH_OPTS.map(a=>`<option ${a===t.attach?'selected':''}>${esc(a)}</option>`).join('')}</select>
      </div>
      <button class="tpl-del" data-act="tpl-del-row" data-i="${i}" aria-label="Remove task">−</button>
    </div>`).join('')}</div>
    <button class="btn" style="width:100%;justify-content:center;margin-top:4px" data-act="tpl-add-row">${icon('plus')}Add New Task</button>
    <div class="tpl-actions">
      ${d.code?`<button class="btn" style="background:var(--bad);border-color:var(--bad);color:#fff;flex:1;justify-content:center" data-act="tpl-delete">${icon('x')}Delete</button>`:''}
      <button class="btn btn-primary" style="flex:2;justify-content:center" data-act="tpl-save">${d.code?'Update':'Add'}</button>
    </div>`;
}
function openChecklist(code){
  const cl = code ? TEMPLATES.find(t=>t.code===code) : null;
  STATE.tplDraft = cl
    ? { code:cl.code, name:cl.name, remarks:cl.remarks||'', sites:(cl.sites||[]).slice(),
        tasks: cl.tasks.map(k=>({name:k.x||k.t, type:typeLabelFor(k.t, k.opt),
          attach:k.attach||ATTACH_OPTS[0], req:!!k.req, unit:k.unit||''})) }
    : { code:null, name:'', remarks:'', sites:[], tasks:[{name:'', type:tplDefaultType(), attach:ATTACH_OPTS[0], req:false, unit:''}] };
  openSheet(cl ? 'Edit Template' : 'New Template', tplSheetHtml(), true);
}
function readTplDraft(){
  const d = STATE.tplDraft; if(!d) return;
  const n = document.getElementById('tplName'), r = document.getElementById('tplRemarks');
  if(n) d.name = n.value;
  if(r) d.remarks = r.value;
  d.tasks = [...document.querySelectorAll('#tplRows .tpl-row')].map(row=>({
    name: (row.querySelector('[data-f="name"]').value || '').trim(),
    type: row.querySelector('[data-f="type"]').value,
    attach: row.querySelector('[data-f="attach"]').value,
    req: row.querySelector('[data-f="req"]').checked
  }));
}
function repaintTpl(){ const b = document.getElementById('sheetBody'); if(b) b.innerHTML = tplSheetHtml(); }
function saveChecklist(){
  readTplDraft();
  const d = STATE.tplDraft;
  const name = (d.name||'').trim();
  if(!name){ toast('Template Name is required'); return; }
  const tasks = d.tasks.filter(t=>t.name);
  if(!tasks.length){ toast('Add at least one checklist task'); return; }
  if(!d.sites.length){ toast('Pick at least one System Site'); return; }
  tasks.forEach(t=>{
    if(!TASKS.some(x=>x.name.toLowerCase()===t.name.toLowerCase()))
      TASKS.push({id:'tk'+(TASKS.length+1), name:t.name, type:t.type, attach:t.attach});
  });
  const mapped = tasks.map(t=>({t:typeIdFor(t.type), x:t.name, opt:optSetName(t.type)||undefined,
                                unit:t.unit||undefined, attach:t.attach, req:t.req}));
  const siteStr = d.sites.join(', ');
  if(d.code){
    const cl = TEMPLATES.find(t=>t.code===d.code);
    Object.assign(cl, {name, remarks:(d.remarks||'').trim(), sites:d.sites.slice(), site:siteStr, tasks:mapped});
    toast(name+' updated');
  } else {
    TEMPLATES.unshift({ code:'CA-'+String(TEMPLATES.length+1).padStart(3,'0'), name, remarks:(d.remarks||'').trim(),
      sites:d.sites.slice(), site:siteStr, type:'CA', tasks:mapped });
    toast(name+' added to the checklist list');
  }
  STATE.tplDraft = null;
  closeSheet(); render();
}

/* ---------- task types ---------- */
/* "Used in" counts checklist rows, not task-library names.
   A task name can carry only one type in the Task list, so a name that is a
   Multiple Option row in one checklist and a Sub-Title in another hides the
   second use — which is exactly why Sub-Title read 0 while the sheet has two
   of them. Counting the rows of every template answers the question the
   column is asking: how much of the work actually uses this type. */
function tplTypeUse(id){
  var n = 0, i, j, rows;
  for(i = 0; i < TEMPLATES.length; i++){
    rows = (TEMPLATES[i] && TEMPLATES[i].tasks) || [];
    for(j = 0; j < rows.length; j++) if((rows[j].t || '') === id) n++;
  }
  return n;
}
function taskTypesPanel(){
  return `<div class="card">
    <div class="card-h"><h3>Task Types</h3><div class="right">
      <button class="btn btn-primary btn-sm" data-act="tt-add">${icon('plus')}New Task Type</button></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th style="width:60px">#</th><th>Task Type</th><th>Behaviour</th><th style="width:100px">Used in</th><th style="width:150px"></th>
    </tr></thead><tbody>${TASK_TYPES.map((t,i)=>`<tr>
      <td class="num">${i+1}</td>
      <td style="font-weight:600">${esc(t.l)}</td>
      <td class="muted">${esc(t.hint)}</td>
      <td class="num" title="Checklist rows that use this type">${tplTypeUse(t.id)}</td>
      <td style="white-space:nowrap"><button class="btn btn-sm" data-act="tt-edit" data-i="${i}">Edit</button>
        <button class="btn btn-sm" style="color:#b91c1c;border-color:#f3cccc" data-act="tt-del" data-i="${i}">Remove</button></td>
    </tr>`).join('')}</tbody></table></div>
  </div>`;
}
/* ---------- task library ---------- */
/* ---------- task library ----------
   The sheet brought 1,196 tasks, so the list is paged and searchable like the
   checklist list: the toolbar stays put and only the rows, the count and the
   pager repaint (a full render would drop the caret mid-typing). */
var TKV = {q:'', page:1, size:50};
function tkFiltered(){
  var q = TKV.q.trim().toLowerCase();
  return TASKS.map(function(t,i){ return {t:t, i:i}; }).filter(function(r){
    return !q || (r.t.name+' '+(r.t.type||'')+' '+(r.t.attach||'')).toLowerCase().indexOf(q) >= 0;
  });
}
function tkRowsHtml(){
  var rows = tkFiltered(), pages = Math.max(1, Math.ceil(rows.length/TKV.size));
  if(TKV.page > pages) TKV.page = pages;
  var start = (TKV.page-1)*TKV.size, slice = rows.slice(start, start+TKV.size);
  if(!slice.length)
    return '<tr><td colspan="5" class="muted" style="padding:22px;text-align:center">No task matches that search.</td></tr>';
  return slice.map(function(r){
    return '<tr>'
      + '<td class="num">'+(r.i+1)+'</td>'
      + '<td style="font-weight:600">'+esc(r.t.name)+'</td>'
      + '<td class="muted">'+esc(r.t.type)+'</td>'
      + '<td class="muted" style="font-size:11.5px">'+esc(r.t.attach)+'</td>'
      + '<td style="white-space:nowrap"><button class="btn btn-sm" data-act="tk-edit" data-i="'+r.i+'">Edit</button>'
      + ' <button class="btn btn-sm" style="color:#b91c1c;border-color:#f3cccc" data-act="tk-del" data-i="'+r.i+'">Remove</button></td>'
      + '</tr>';
  }).join('');
}
function tkCountText(){
  var n = tkFiltered().length;
  if(!n) return 'No task to show';
  var start = (TKV.page-1)*TKV.size;
  return 'Showing ' + (start+1) + '–' + Math.min(start+TKV.size, n) + ' of ' + n;
}
function tkPagesHtml(){
  var pages = Math.max(1, Math.ceil(tkFiltered().length/TKV.size));
  if(TKV.page > pages) TKV.page = pages;
  return '<button class="btn btn-sm" data-act="tk-page" data-p="'+(TKV.page-1)+'"'+(TKV.page===1?' disabled':'')+'>Previous</button>'
    + '<span class="muted" style="font-size:11.5px;padding:0 8px">Page '+TKV.page+' of '+pages+'</span>'
    + '<button class="btn btn-sm" data-act="tk-page" data-p="'+(TKV.page+1)+'"'+(TKV.page===pages?' disabled':'')+'>Next</button>';
}
function refreshTk(){
  var b = document.getElementById('tkBody'); if(b) b.innerHTML = tkRowsHtml();
  var c = document.getElementById('tkCount'); if(c) c.textContent = tkCountText();
  var p = document.getElementById('tkPages'); if(p) p.innerHTML = tkPagesHtml();
}
function tasksPanel(){
  return `<div class="card">
    <div class="card-h"><h3>Task</h3><div class="right">
      <button class="btn btn-primary btn-sm" data-act="tk-add">${icon('plus')}New Task</button></div></div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--line)">
      <label class="muted" style="font-size:11.5px">Search:
        <input class="inp-mini" data-tk-q value="${esc(TKV.q)}" style="width:240px" placeholder="Filter task or type…"></label>
      <span class="muted" style="font-size:11.5px;margin-left:auto" id="tkCount">${tkCountText()}</span>
      <span id="tkPages" style="display:flex;align-items:center;gap:6px">${tkPagesHtml()}</span>
    </div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th style="width:60px">#</th><th>Task</th><th style="width:200px">Task Type</th><th style="width:260px">Attachment</th><th style="width:150px"></th>
    </tr></thead><tbody id="tkBody">${tkRowsHtml()}</tbody></table></div>
  </div>
  <div class="hint muted" style="font-size:11.5px;margin-top:8px">Every task typed into a checklist is added here automatically, and each task name is kept unique.</div>`;
}
function openTask(idx){
  const t = idx!=null ? TASKS[idx] : null;
  openSheet(t?'Edit Task':'New Task', `<div class="form-grid">
      <div class="full">${fld('Task',`<input class="inp" id="tkName" value="${t?esc(t.name):''}" placeholder="e.g. Clean filter">`)}</div>
      <div class="full">${fld('Task Type', typeSelectHtml(t?t.type:'', 'id="tkType"'))}</div>
      <div class="full">${fld('Attachment',`<select class="inp" id="tkAttach">${ATTACH_OPTS.map(a=>`<option ${t&&a===t.attach?'selected':''}>${esc(a)}</option>`).join('')}</select>`)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" data-act="tk-save" data-i="${idx!=null?idx:''}">${icon('check')}Save</button></div>`);
}
function saveTask(idx){
  const name = (document.getElementById('tkName').value||'').trim();
  if(!name){ toast('Task name is required'); return; }
  const type = document.getElementById('tkType').value, attach = document.getElementById('tkAttach').value;
  if(TASKS.some((t,i)=>t.name.toLowerCase()===name.toLowerCase() && String(i)!==String(idx))){ toast('That task already exists'); return; }
  const opt = optSetName(type) || undefined;
  if(idx!=='' && idx!=null) TASKS[idx] = {id:TASKS[idx].id, name, type, attach, opt};
  else TASKS.push({id:'tk'+(TASKS.length+1), name, type, attach, opt});
  closeSheet(); render(); toast(name+' saved');
}
function openTaskType(idx){
  const t = idx!=null ? TASK_TYPES[idx] : null;
  openSheet(t?'Edit Task Type':'New Task Type', `<div class="form-grid">
      <div class="full">${fld('Task Type',`<input class="inp" id="ttName" value="${t?esc(t.l):''}" placeholder="e.g. Numeric Reading">`)}</div>
      <div class="full">${fld('Behaviour',`<input class="inp" id="ttHint" value="${t?esc(t.hint):''}" placeholder="What the technician sees">`)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" data-act="tt-save" data-i="${idx!=null?idx:''}">${icon('check')}Save</button></div>`);
}
function saveTaskType(idx){
  const l = (document.getElementById('ttName').value||'').trim();
  const hint = (document.getElementById('ttHint').value||'').trim();
  if(!l){ toast('Task Type name is required'); return; }
  if(idx!=='' && idx!=null) TASK_TYPES[idx] = {id:TASK_TYPES[idx].id, l, hint};
  else TASK_TYPES.push({id:'tt'+TASK_TYPES.length, l, hint});
  closeSheet(); render(); toast(l+' saved');
}

/* ---------- multiple option sets ---------- */
function optionPanel(){
  return `<div class="card">
    <div class="card-h"><h3>Multiple Option Sets</h3><div class="right">
      <button class="btn btn-primary btn-sm" data-act="op-add">${icon('plus')}New Option Set</button></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th style="width:60px">#</th><th style="width:220px">Set name</th><th style="width:110px">Mode</th><th>Options</th><th style="width:150px"></th>
    </tr></thead><tbody>${OPTION_SETS.map((o,i)=>`<tr>
      <td class="num">${i+1}</td>
      <td style="font-weight:650;font-size:12.5px">${esc(o.name)}</td>
      <td><span class="pill ${o.mode==='Multi'?'p-purple':'p-info'}">${o.mode}-select</span></td>
      <td><div class="chips" style="justify-content:flex-start">${o.options.map(x=>`<span class="chip on" style="font-size:10.5px">${esc(x)}</span>`).join('')}</div></td>
      <td style="white-space:nowrap"><button class="btn btn-sm" data-act="op-edit" data-i="${i}">Edit</button>
        <button class="btn btn-sm" style="color:#b91c1c;border-color:#f3cccc" data-act="op-del" data-i="${i}">Remove</button></td>
    </tr>`).join('')}</tbody></table></div>
  </div>
  <div class="card" style="margin-top:14px"><div class="card-h"><h3>How it behaves</h3></div><div class="card-b" style="font-size:12.5px;color:var(--ink-2);line-height:1.65">
    <p style="margin-bottom:10px"><b style="color:var(--ink)">Single-select</b> behaves like a radio group — ideal for Pass / Fail / N/A style answers.</p>
    <p style="margin-bottom:10px"><b style="color:var(--ink)">Multi-select</b> allows several values, stored alongside the task in the completed checklist.</p>
    <p style="margin:0">Renaming a set updates every template that references it. Deleting one is blocked while in use.</p></div></div>`;
}
function openOption(idx){
  const o = idx!=null ? OPTION_SETS[idx] : null;
  openSheet(o?'Edit Option Set':'New Option Set', `<div class="form-grid">
      <div class="full">${fld('Set name',`<input class="inp" id="opName" value="${o?esc(o.name):''}" placeholder="e.g. Pass | Fail">`)}</div>
      <div class="full">${fld('Mode',`<select class="inp" id="opMode"><option ${o&&o.mode==='Single'?'selected':''}>Single</option><option ${o&&o.mode==='Multi'?'selected':''}>Multi</option></select>`)}</div>
      <div class="full">${fld('Options (comma separated)',`<input class="inp" id="opOptions" value="${o?esc(o.options.join(', ')):''}" placeholder="Good, Bad, N/A">`)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
      <button class="btn" data-act="closesheet">Cancel</button>
      <button class="btn btn-primary" data-act="op-save" data-i="${idx!=null?idx:''}">${icon('check')}Save</button></div>`);
}
function saveOption(idx){
  const name = (document.getElementById('opName').value||'').trim();
  if(!name){ toast('Set name is required'); return; }
  const mode = document.getElementById('opMode').value;
  const options = (document.getElementById('opOptions').value||'').split(',').map(x=>x.trim()).filter(Boolean);
  if(!options.length){ toast('Add at least one option'); return; }
  if(idx!=='' && idx!=null) OPTION_SETS[idx] = {name, mode, options};
  else OPTION_SETS.push({name, mode, options});
  closeSheet(); render(); toast(name+' saved');
}

/* ---------- shell ---------- */
const WO_TABS = [['checklist','Checklist'],['types','Task Types'],['task','Task'],['option','Multiple Option']];
function woPanel(){
  const t = STATE.woTab || 'checklist';
  if(t==='types') return taskTypesPanel();
  if(t==='task') return tasksPanel();
  if(t==='option') return optionPanel();
  return checklistPanel();
}
function refreshWo(){
  const h = document.getElementById('woPanel');
  if(h) h.innerHTML = woPanel();
  document.querySelectorAll('.gs-seg [data-act="wo-tab"]').forEach(b=>b.classList.toggle('on', b.dataset.t === (STATE.woTab||'checklist')));
}
function gsWorkOrders(){
  return `<div class="gs-seg">${WO_TABS.map(([k,l])=>
      `<button class="${k===(STATE.woTab||'checklist')?'on':''}" data-act="wo-tab" data-t="${k}">${l}</button>`).join('')}</div>
    <div id="woPanel">${woPanel()}</div>`;
}

function templateBuilder(code){
  const t = TEMPLATES.find(x=>x.code===code)||TEMPLATES[0];
  return pageHead({crumb:['Settings','Checklist Template'], title:t.name,
    sub:`${t.code} · ${t.site} · ${t.type}`,
    actions:`<a class="btn" href="#/settings/general/work-orders">Back to list</a><button class="btn btn-primary" data-act="toast" data-msg="Template saved">${icon('check')}Save template</button>`,
    body:`<div class="grid g-side-l">
      <div class="card"><div class="card-h"><h3>Task palette</h3></div><div class="card-b flush">
        ${TASK_TYPES.map(x=>`<div class="list-item"><span class="li-ic tint-brand">${icon('layers')}</span>
          <span class="li-main"><b>${esc(x.l)}</b><span>${esc(x.h)}</span></span>
          <button class="btn btn-sm" data-act="task-add" data-type="${x.k}">Add</button></div>`).join('')}
        <div style="padding:12px 16px;background:var(--surface-2);font-size:11.5px;color:var(--muted);border-top:1px solid var(--line-2)">
          Multiple Option tasks must reference a set from <a class="link" href="#/settings/general/work-orders">Multiple Option Template</a>.</div>
      </div></div>
      <div class="card"><div class="card-b">
        <div class="form-grid" style="margin-bottom:16px">
          ${fld('Site name',`<select class="inp"><option>${esc(t.site)}</option>${SITES.map(s=>`<option>${s.name}</option>`).join('')}</select>`)}
          ${fld('Template name',`<input class="inp" value="${esc(t.name)}">`)}
          ${fld('Template code',`<input class="inp mono" value="${esc(t.code)}">`)}
          ${fld('Type',`<select class="inp"><option ${t.type==='MIS'?'selected':''}>MIS</option><option ${t.type==='CA'?'selected':''}>CA</option></select>`)}
          <div class="full">${fld('Remarks',`<input class="inp" value="${esc(t.remarks||'')}">`)}</div>
        </div>
        <div class="sect-title">Checklist task</div>
        <div class="checklist" style="border:1px solid var(--line);border-radius:9px;overflow:hidden">${t.tasks.map((tk,i)=>taskRow('tpl',tk,i,{})).join('')}</div>
        <div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-sm" data-act="task-add" data-type="text">${icon('plus')}Add task</button>
          <button class="btn btn-sm" data-act="print">${icon('file')}Preview as PDF</button></div>
      </div></div></div>`});
}
function sfaAlogFiltered(){
  const q = (STATE.logQ || '').trim().toLowerCase();
  const from = sfaAlogFrom, to = sfaAlogTo;
  let list = (Array.isArray(STAFF_ACTIVITY) ? STAFF_ACTIVITY : []).slice();
  list = list.map(e => ({
    who: e.by || 'System',
    act: e.act || '',
    lines: Array.isArray(e.lines) ? e.lines : [],
    at: sfaLogStamp(e.at),
    day: String(e.at || '').slice(0, 10),
  }));
  if (from) list = list.filter(r => r.day && r.day >= from);
  if (to) list = list.filter(r => r.day && r.day <= to);
  if (q) list = list.filter(r => (r.who + ' ' + r.act + ' ' + r.lines.join(' ') + ' ' + r.at).toLowerCase().includes(q));
  if ((STATE.logOrder || 'new') === 'old') list = list.reverse();
  return list;
}
function logRowsHtml(){
  const list = sfaAlogFiltered();
  const total = (Array.isArray(STAFF_ACTIVITY) ? STAFF_ACTIVITY : []).length;
  if (!list.length) {
    if (!total) return `<div class="empty">No staff activity recorded yet. Adding, editing or removing a staff member will show up here.</div>`;
    if (sfaAlogFrom && sfaAlogTo && sfaAlogFrom > sfaAlogTo) return `<div class="empty">The start date is after the end date.</div>`;
    if (sfaAlogFrom || sfaAlogTo) return `<div class="empty">Nothing logged between ${esc(sfaRangeFmt(sfaAlogFrom) || 'the beginning')} and ${esc(sfaRangeFmt(sfaAlogTo) || 'today')}.</div>`;
    return `<div class="empty">No activity matches that search.</div>`;
  }
  return list.map(l=>`<div class="log-row">
    <span class="avatar" style="margin-top:1px">${esc(initials(l.who.replace('.',' ')))}</span>
    <div style="flex:1;min-width:0">
      <div style="font-size:10.5px;font-weight:700;color:var(--brand)">${esc(l.who)}</div>
      <div class="act">${esc(l.act)}</div>
      ${l.lines.map(x=>`<div class="log-line"><span class="li-ic tint-info" style="width:15px;height:15px;flex:0 0 15px;margin-top:1px">${icon('chev','i')}</span><span>${esc(x)}</span></div>`).join('')}
    </div>
    <span class="muted" style="font-size:10.5px;white-space:nowrap;margin-left:10px">${esc(l.at)}</span>
  </div>`).join('');
}
function activityLogs(){
  const rows = sfaAlogFiltered();
  return pageHead({crumb:['Administration','Logs'], title:'Staff',
    sub:'Activity log — every staff member added, edited or removed.',
    body:`
    <div class="card" style="margin-bottom:12px">
      <div class="card-b">
        <div class="form-grid" style="grid-template-columns:1.5fr 1.3fr .9fr">
          ${fld('Search',`<input class="inp" id="logSearch" data-log-q placeholder="Name, activity, or date" value="${esc(STATE.logQ||'')}">`)}
          ${fld('Date Range', sfaRangeHtml('admin'))}
          ${fld('Sort by',`<select class="inp" data-log-order><option value="new" ${(STATE.logOrder||'new')==='new'?'selected':''}>Newest first</option><option value="old" ${STATE.logOrder==='old'?'selected':''}>Oldest first</option></select>`)}
        </div>
        <div style="display:flex;align-items:center;gap:9px;margin-top:13px">
          <span class="muted" style="font-size:11.5px">Per page</span>
          <select class="inp-mini"><option>15</option><option>30</option><option>50</option></select>
          <button class="btn btn-sm btn-primary">${icon('grid')}Table</button>
          <span class="muted" id="logCount" style="font-size:11.5px;margin-left:auto">${rows.length ? 'Showing 1–'+rows.length+' of '+rows.length : 'No activity to show'}</span>
        </div>
      </div>
    </div>
    <div id="logList">${logRowsHtml()}</div>`});
}
/* ---------------- verify (external link) ---------------- */
function verifyPage(token){
  const all = [...WIRS.map(d=>({...d,kind:'WIR'})),...WCRS.map(d=>({...d,kind:'WCR'}))];
  const doc = all.find(d=>d.no===token) || null;
  if(!doc) return `<div class="verify-wrap"><div class="verify-card" style="text-align:center;padding:36px 24px">
    <span class="li-ic tint-bad" style="width:40px;height:40px;margin:0 auto 12px">${icon('lock')}</span>
    <div style="font-size:15px;font-weight:700;margin-bottom:6px">This verification link is not valid</div>
    <p class="muted" style="font-size:12.5px">It may have expired, or the document was withdrawn. Ask M-Cube to send a new link.</p>
    <a class="btn btn-primary" style="margin-top:16px" href="#/dashboard/overview">Back to CMMS</a></div></div>`;
  return `<div class="verify-wrap">
    <div class="verify-card">
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:18px">
        <span class="brand-mark">${icon('cube')}</span>
        <div><div style="font-weight:750;font-size:13px;letter-spacing:-.01em">M-Cube</div>
          <div class="muted" style="font-size:10.5px">Document verification</div></div>
        <span class="pill p-brand" style="margin-left:auto">${doc.kind}</span></div>
      <h1 style="font-size:19px;margin-bottom:4px">${esc(doc.title)}</h1>
      <p class="muted" style="font-size:12.5px;margin-bottom:16px">${doc.no} · ${esc(siteOf(doc.site).name)} · ${fmtDate(doc.date)}</p>
      <div class="grid g-2" style="margin-bottom:16px">
        <div class="kv"><span>Asset</span><b class="mono">${esc(doc.asset)}</b></div>
        <div class="kv"><span>Prepared by</span><b>${esc(doc.by)}</b></div>
        <div class="kv"><span>Client</span><b style="font-size:11.5px">${esc(doc.client)}</b></div>
        <div class="kv"><span>Status</span><b>${ST[doc.status].l}</b></div>
      </div>
      <div class="note note-info" style="margin-bottom:16px">${icon('shield')}<span>You are verifying this document on behalf of the client. Your signature is stored with a timestamp and the report becomes CONFIRM when you submit.</span></div>
      <div class="form-grid" style="margin-bottom:14px">
        ${fld('Your name',`<input class="inp" value="En. Razif Hamzah">`)}
        ${fld('Your position',`<input class="inp" value="Building Manager">`)}
      </div>
      <div class="fld" style="margin-bottom:16px"><label>Signature</label>
        <div class="sigpad"><canvas data-sig="ext"></canvas><div class="ph">Sign with finger or mouse</div></div></div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;height:42px" data-act="ext-sign">${icon('pen')}Sign &amp; confirm</button>
      <p class="muted" style="font-size:10.5px;text-align:center;margin-top:12px">Link issued for ${esc(doc.no)} — do not forward outside the client organisation.</p>
    </div></div>`;
}

/* ---------------- global search ---------------- */
function openSearch(q){
  const term = (q||'').trim().toLowerCase();
  if(term.length < 2){ closeSheet(); return; }
  const wos = WOS.filter(w=>!['ack','quoted','cancel'].includes(w.status) && (w.no+' '+w.title+' '+w.asset).toLowerCase().includes(term)).slice(0,5);
  const assets = ASSETS.filter(a=>(a.no+' '+a.name).toLowerCase().includes(term)).slice(0,4);
  const docs = [...WIRS,...WCRS].filter(d=>(d.no+' '+d.title).toLowerCase().includes(term)).slice(0,3);
  const line = (href,ic,title,sub,pill)=>`<a class="list-item" href="${href}" data-act="closesheet">
    <span class="li-ic tint-brand">${icon(ic)}</span><span class="li-main"><b>${title}</b><span>${sub}</span></span>${pill||''}</a>`;
  openSheet('Search · '+esc(q), `
    <div class="muted" style="font-size:11.5px;margin-bottom:12px">${wos.length+assets.length+docs.length} results across work orders, assets and documents</div>
    ${wos.length?`<div class="sect-title" style="margin-top:0">Work orders</div>`+wos.map(w=>line('#/wo/'+w.no,'clip','<span class="mono">'+w.no+'</span> '+esc(w.title),esc(siteOf(w.site).name)+' · '+esc(w.assign||'unassigned'),stPill(w.status))).join(''):''}
    ${assets.length?`<div class="sect-title">Assets</div>`+assets.map(a=>line('#/asset/'+a.no,'box',esc(a.name),'<span class="mono">'+esc(a.no)+'</span> · '+esc(siteOf(a.site).name))).join(''):''}
    ${docs.length?`<div class="sect-title">Documents</div>`+docs.map(d=>line('#/wir/pending','file','<span class="mono">'+d.no+'</span> '+esc(d.title),esc(d.client),stPill(d.status))).join(''):''}
    ${(!wos.length&&!assets.length&&!docs.length)?'<div class="empty">Nothing matched. Try an asset number like SUNWAY-AHU-012.</div>':''}
    <div class="note note-info" style="margin-top:14px">${icon('search')}<span>Search covers the current site access only.</span></div>`);
}

/* ---------------- router ---------------- */
function parseHash(){
  const h = (location.hash||'').replace(/^#\/?/,'');
  const p = h.split('/').filter(Boolean);
  if(!p.length) return {mod:'dashboard', sec:'overview', param:null};
  return {mod:p[0], sec:p[1]||'', param:p[2]||null, param2:p[3]||null};
}
/* a hash segment arrives percent-encoded — the Asset No `"SU-A-01" (Must be unique)`
   travels as %22SU-A-01%22%20(Must%20be%20unique). Decode it exactly once before use,
   or the page looks up a number that does not exist: the asset opens as a made-up
   row and Delete has nothing to remove. */
function decodeSeg(v){
  const s = v == null ? '' : String(v);
  try { return decodeURIComponent(s); } catch(e){ return s; }
}
let lastRoute = {mod:'dashboard', sec:'overview', param:null};
function currentRoute(){ return lastRoute; }

/* ---------------- user profile ---------------- */
const USIG = {};                       /* staff username → saved signature (data URI) */
const UPROF = { tab:'profile', pad:false };
function profStaff(){ return (typeof authStaff === 'function' ? authStaff() : null) || STAFF[0] || null; }
function profKey(){ const s = profStaff(); return s ? s.username : ''; }
function profSig(){ return USIG[profKey()] || ''; }
function upDate(v){
  if(!v) return '';
  const m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? m[3] + '/' + m[2] + '/' + m[1] : String(v);
}
function upField(label, value, wide, ic){
  return `<div class="pf-field${wide?' wide':''}${value?'':' empty'}">
    <span>${icon(ic||'clip','i')}${esc(label)}</span><b>${value?esc(value):'—'}</b></div>`;
}
function profHead(s){
  const photo = s.photo ? `<img src="${s.photo}" alt="${esc(s.name)}">` : esc(initials(s.name));
  return `<div class="pf-head card">
    <div class="pf-id">
      <span class="pf-ava" id="pfAva">${photo}</span>
      <div class="pf-idtxt">
        <h2 id="pfName">${esc(s.name)}</h2>
        <div class="pf-chips">
          <span class="pf-chip">${icon('user','i')}${esc(s.username)}</span>
          <span class="pf-chip">${icon('box','i')}${esc(s.userId)}</span>
        </div>
        <label class="pf-upload">${icon('upload','i')}Upload
          <input type="file" accept="image/*" id="pfPhoto" hidden></label>
      </div>
    </div>
    <div class="pf-facts">
      <div class="pf-fact"><span>${icon('clip','i')}Position</span><b>${esc(s.position || '—')}</b></div>
      <div class="pf-fact"><span>${icon('clip','i')}Department</span><b>${esc(s.dept || '—')}</b></div>
      <div class="pf-fact"><span>${icon('clip','i')}Site</span><b>${esc(siteLabel(s.site))}</b></div>
      <div class="pf-fact"><span>${icon('clip','i')}NRIC</span><b>${esc(s.nric || '—')}</b></div>
      <div class="pf-fact wide"><span>${icon('clip','i')}System Sites</span><b>${esc(spSites(s))}</b></div>
    </div>
  </div>`;
}
function profProfileTab(s){
  return `<div class="pf-cols">
    <div class="pf-col">
      <div class="card">
        <div class="card-h"><h3>${icon('user','i')} Contact &amp; Employment</h3></div>
        <div class="card-b">
          <div class="pf-grid">
            ${upField('Gender', s.gender, false, 'user')}
            ${upField('Employment', s.emp, false, 'clip')}
            ${upField('Status', s.status, false, 'clip')}
            ${upField('Telegram ID', s.telegram, false, 'send')}
            ${upField('Email', s.email, true, 'mail')}
            ${upField('Contact', s.contact, false, 'clip')}
            ${upField('Emergency Contact', s.emergency, false, 'clip')}
          </div>
          <div class="pf-foot">
            <span class="pf-note">Open the editor to update the profile fields you are allowed to change.</span>
            <button class="btn btn-primary btn-sm" data-act="up-edit">${icon('edit','i')}Update My Profile</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-h"><h3>${icon('cal','i')} Key Dates</h3></div>
        <div class="card-b"><div class="pf-grid">
          ${upField('Date Join', upDate(s.dateJoin), false, 'cal')}
          ${upField('Date Confirm', upDate(s.dateConfirm), false, 'cal')}
          ${upField('Contract End', upDate(s.contractEnd), true, 'cal')}
        </div></div>
      </div>
      <div class="card">
        <div class="card-h"><h3>${icon('file','i')} More Information &amp; Certificates</h3></div>
        <div class="card-b"><div class="pf-empty"><span>NO CERTIFICATES YET.</span><span>ADD BELOW IF AVAILABLE</span></div></div>
      </div>
    </div>
    <div class="pf-col">
      <div class="card pf-sigcard">
        <div class="card-h"><h3>${icon('pen','i')} My Digital Signature</h3>
          <div class="right">${profSig()
            ? `<button class="btn btn-sm" data-act="up-sig-open">${icon('edit','i')}Edit</button>`
            : `<button class="btn btn-sm btn-primary" data-act="up-sig-open">${icon('plus','i')}Add</button>`}</div></div>
        <div class="card-b">
          ${UPROF.pad ? `<div class="po-sighead"><b>${profSig()?'Replace your signature':'Sign here'}</b>
              <button class="po-usesig" disabled aria-disabled="true">${icon('pen','i')}Use my signature</button></div>
            <div class="sigpad"><canvas data-sig="up"></canvas><div class="ph">Sign here</div></div>
            <div class="po-sigfoot" style="margin-bottom:10px">
              <button class="po-sigreset" data-act="up-sig-clear">${icon('clock','i')}Reset</button>
              <button class="po-sigsave" data-act="up-sig-save">${icon('check','i')}Save Signature</button>
            </div>` : ''}
          <div class="pf-sigbox">${profSig()
            ? `<img src="${profSig()}" alt="Digital signature">`
            : `<span class="pf-empty" style="border:0;background:none">NO SIGNATURE YET</span>`}</div>
          <div class="pf-sigfoot">
            <span class="pf-note" style="font-size:10.5px;color:var(--muted)">${profSig()
              ? 'This signature is used on the work orders you sign.' : 'Add a signature to sign work orders in one tap.'}</span>
            <button class="pf-del" data-act="up-sig-del" ${profSig()?'':'disabled'}>
              ${icon('x','i')}Delete saved</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
function profPasswordTab(s){
  return `<div class="pf-cols" style="grid-template-columns:1fr">
    <div class="card pf-pw">
      <div class="card-h"><h3>${icon('lock','i')} Password</h3></div>
      <div class="card-b">
        <p class="up-sub">Choose a new password for <b>${esc(s.username)}</b>. You will stay signed in on this device.</p>
        <label class="auth-f"><span>Current password</span>
          <div class="pw-wrap"><input id="upOld" type="password" autocomplete="current-password" placeholder="Your password">
            <button class="pw-eye" data-act="pw-eye" data-for="upOld" aria-label="Show password">${icon('eye','i')}</button></div></label>
        <label class="auth-f"><span>New password</span>
          <div class="pw-wrap"><input id="upNew" type="password" autocomplete="new-password" placeholder="At least ${cloudMinPw} characters">
            <button class="pw-eye" data-act="pw-eye" data-for="upNew" aria-label="Show password">${icon('eye','i')}</button></div></label>
        <label class="auth-f"><span>Confirm new password</span>
          <div class="pw-wrap"><input id="upNew2" type="password" autocomplete="new-password" placeholder="Type it again">
            <button class="pw-eye" data-act="pw-eye" data-for="upNew2" aria-label="Show password">${icon('eye','i')}</button></div></label>
        <ul class="auth-rules" id="upRules">
          <li data-rule="len"><span class="tick"></span>At least ${cloudMinPw} characters</li>
          <li data-rule="case"><span class="tick"></span>Upper and lower case letters</li>
          <li data-rule="num"><span class="tick"></span>At least one number</li>
          <li data-rule="same"><span class="tick"></span>Both new passwords match</li>
        </ul>
        <div class="auth-err" id="upPwErr"></div>
        <button class="btn btn-primary btn-sm" data-act="up-pw-save">${icon('check','i')}Update password</button>
      </div>
    </div>
  </div>`;
}
function userProfilePage(){
  const s = profStaff();
  if(!s) return pageHead({crumb:['User Profile'], title:'User Profile', sub:'', body:''});
  const body = profHead(s) +
    `<div class="pf-tabs card">
      <button class="pf-tab${UPROF.tab==='profile'?' on':''}" data-act="up-tab" data-t="profile">${icon('user','i')}My profile</button>
      <button class="pf-tab${UPROF.tab==='password'?' on':''}" data-act="up-tab" data-t="password">${icon('lock','i')}Password</button>
    </div>` +
    (UPROF.tab === 'password' ? profPasswordTab(s) : profProfileTab(s));
  return pageHead({crumb:['User Profile'], title:'User Profile', sub:'', body});
}
/* ---------- update-my-profile dialog ---------- */
function closeUpModal(){
  const m = document.getElementById('upModal');
  if(m){ m.classList.remove('show'); setTimeout(()=>{ if(m.parentNode) m.remove(); }, 160); }
}
function openUpModal(){
  closeUpModal();
  const s = profStaff();
  if(!s) return;
  const wrap = document.createElement('div');
  wrap.className = 'pmr-modal-wrap show';
  wrap.id = 'upModal';
  wrap.innerHTML = `<div class="pmr-modal-back" data-act="up-edit-back"></div>
    <div class="pmr-modal up-modal" role="dialog" aria-modal="true" aria-label="Update My Profile">
      <div class="up-modal-h">${icon('user','i')}<h3>Update My Profile</h3>
        <button class="pmr-modal-x" data-act="up-edit-cancel" aria-label="Close">×</button></div>
      <div class="up-modal-b">
        <p class="up-sub">These details are saved with your profile. Notification email toggles are under the Notification tab.</p>
        <div class="up-form">
          <label class="up-f"><span>Contact Number</span>
            <input id="upContact" value="${esc(s.contact||'')}" placeholder="Enter contact number"></label>
          <label class="up-f"><span>Emergency Contact</span>
            <input id="upEmergency" value="${esc(s.emergency||'')}" placeholder="Enter emergency contact"></label>
          <label class="up-f wide"><span>Email Address</span>
            <input id="upEmail" value="${esc(s.email||'')}" placeholder="name@m-cube.com.my"></label>
        </div>
      </div>
      <div class="up-modal-f">
        <button class="btn" data-act="up-edit-cancel">Cancel</button>
        <button class="btn btn-primary" data-act="up-edit-save">${icon('check','i')}Save Changes</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
}
function upPwRulesPaint(){
  const nEl = document.getElementById('upNew'), cEl = document.getElementById('upNew2');
  if(!nEl) return;
  const n = nEl.value || '', c = cEl ? (cEl.value || '') : '';
  const rules = {len:n.length >= cloudMinPw, case:/[A-Z]/.test(n) && /[a-z]/.test(n), num:/[0-9]/.test(n), same:!!n && n === c};
  Object.keys(rules).forEach(k=>{
    const li = document.querySelector('#upRules [data-rule="' + k + '"]');
    if(li) li.classList.toggle('ok', !!rules[k]);
  });
}
const VIEWS = {
  'user/profile':userProfilePage,
  'dashboard/overview':dashboardOverview, 'dashboard/wos':dashboardWos, 'dashboard/assets':dashboardAssets,
  'dashboard/docs':dashboardDocs, 'dashboard/all':dashboardAll,
  'preventive/overview':preventiveOverview, 'preventive/new':newPmForm, 'preventive/list':preventiveList,
  'preventive/forecast':preventiveForecast, 'preventive/report':preventiveReport,
  'corrective/overview':correctiveOverview, 'corrective/new':newCmForm, 'corrective/list':correctiveList,
  'corrective/report':correctiveReport,
  'assets/overview':assetsOverview, 'assets/list':assetsList, 'assets/new':assetNew, 'assets/import':assetsImport,
  'assets/unscheduled':unscheduledPage,
  'assets/summary':assetsSummary, 'assets/report':assetsReport,
  'scm/overview':scmOverview, 'scm/new':newRequestForm, 'scm/pending':scmPending, 'scm/report':scmReport,
  'wir/overview':()=>docOverview('WIR'), 'wir/new':()=>docNew('WIR'), 'wir/pending':()=>docPending('WIR'), 'wir/report':()=>docReport('WIR'),
  'wcr/overview':()=>docOverview('WCR'), 'wcr/new':()=>docNew('WCR'), 'wcr/pending':()=>docPending('WCR'), 'wcr/report':()=>docReport('WCR'),
  'administration/overview':administrationOverview, 'administration/staff':staffRecords,
  'administration/new-staff':newStaffForm, 'administration/logs':activityLogs,
  'settings/overview':settingsOverview, 'settings/general':()=>settingsGeneral('welcome'),
  'settings/notification':()=>settingsSimple('notification'), 'settings/rules':()=>settingsSimple('rules'),
  'settings/preventive':()=>settingsSimple('preventive'), 'settings/corrective':()=>settingsSimple('corrective'),
  'settings/assets':settingsAssets, 'settings/sparepart':()=>settingsSimple('sparepart'),
  'settings/mcube':settingsMcube,
  'access/overview':accessRights
};
function notFoundCard(what, href, label){
  return pageHead({crumb:['Not found'], title:what,
    sub:'This record does not exist, or you do not have access to its System Site.',
    body:`<div class="card"><div class="empty">Nothing to show for <span class="mono">${esc(location.hash)}</span>.
      <br><br><a class="btn btn-primary btn-sm" href="${href}">${icon('arrow')}${label}</a></div></div>`});
}
function resolveRoute(r){
  if(r.mod==='wo') return WOS.some(w=>w.no===r.sec)
    ? ()=>woDetail(r.sec)
    : ()=>notFoundCard('Work order '+(r.sec||'')+' not found','#/dashboard/wos','Back to work orders');
  if(r.mod==='assets' && r.sec==='edit' && r.param) return ()=>assetEditPage(decodeSeg(r.param));
  if(r.mod==='assets' && r.sec==='unscheduled' && r.param==='add') return ()=>unscheduledAddPage();
  if(r.mod==='asset' && r.param==='schedule' && r.param2==='edit') return ()=>assetScheduleEdit(decodeSeg(r.sec) || ASSETS[0].no);
  if(r.mod==='asset' && r.param==='schedule') return ()=>assetSchedule(decodeSeg(r.sec) || ASSETS[0].no);
  if(r.mod==='asset' && r.param==='logs') return ()=>assetLogs(decodeSeg(r.sec) || ASSETS[0].no);
  if(r.mod==='asset' && r.param==='maintenance') return ()=>assetMaintenance(decodeSeg(r.sec) || ASSETS[0].no);
  if(r.mod==='asset') return ()=>assetDetail(decodeSeg(r.sec) || ASSETS[0].no);
  if(r.mod==='settings' && r.sec==='template' && r.param) return ()=>templateBuilder(r.param);
  if(r.mod==='settings' && r.sec==='administration') return ()=>settingsAdministration(r.param||'position');
  if(r.mod==='settings' && r.sec==='general') return ()=>settingsGeneral(r.param||'welcome');
  if(r.mod==='settings' && r.sec==='mcube') return ()=>settingsMcube(r.param||'client');
  if(r.mod==='settings' && r.sec==='assets') return ()=>settingsAssets(r.param||'group');
  if(r.mod==='administration' && r.sec==='staff' && r.param) return ()=>staffPreview(r.param, r.param2||'preview');
  if(r.mod==='preventive' && r.sec==='forecast' && r.param==='generate') return ()=>fcGeneratePage();
  if(r.mod==='preventive' && r.sec==='report' && r.param2==='assign') return ()=>pmAssignPage(decodeURIComponent(r.param));
  if(r.mod==='preventive' && r.sec==='report' && r.param2==='open') return ()=>pmOpenPage(decodeURIComponent(r.param));
  if(r.mod==='preventive' && r.sec==='report' && r.param2==='verify') return ()=>pmVerifyPage(decodeURIComponent(r.param));
  if(r.mod==='preventive' && r.sec==='report' && r.param2==='edit') return ()=>pmEditPage(decodeURIComponent(r.param));
  if(r.mod==='preventive' && r.sec==='report' && r.param2==='confirm') return ()=>pmConfirmPage(decodeURIComponent(r.param));
  if(r.mod==='corrective' && r.sec==='report' && r.param2==='confirm') return ()=>cmVerifyPage(decodeURIComponent(r.param),'confirm');
  if(r.mod==='corrective' && r.sec==='report' && r.param2==='verify') return ()=>cmVerifyPage(decodeURIComponent(r.param));
  if(r.mod==='corrective' && r.sec==='report' && r.param2==='action') return ()=>cmActionPage(decodeURIComponent(r.param));
  if(r.mod==='corrective' && r.sec==='report' && r.param2==='attend')
    return ()=>cmAttendPage(decodeURIComponent(r.param));
  if(r.mod==='corrective' && r.sec==='report' && r.param2==='edit')
    return ()=>cmEditPage(decodeURIComponent(r.param));
  if(r.mod==='corrective' && r.sec==='report' && r.param)
    return ()=>cmReportPage(decodeURIComponent(r.param));
  if(r.mod==='preventive' && r.sec==='report' && r.param)
    return ()=>pmReportPage(decodeURIComponent(r.param), r.param2||'');
  return VIEWS[r.mod+'/'+(r.sec||'overview')] || null;
}
const DEFAULT_SEC = {dashboard:'overview',preventive:'overview',corrective:'overview',assets:'overview',scm:'overview',wir:'overview',wcr:'overview',administration:'overview',settings:'overview',access:'overview'};
function render(){
  /* nothing renders before the sign-in gate lets it through */
  if(!AUTH.user){ renderSignIn(); return; }
  if(!authStaff()){ AUTH.user = ''; AUTH.temp = false; renderSignIn(); return; }
  if(AUTH.temp){ renderChangePw(); return; }
  const authHost = document.getElementById('authHost');
  if(authHost && !authHost.hidden){ authHost.hidden = true; authHost.innerHTML = ''; }
  document.body.classList.remove('auth-mode');
  try{ pmClaimDemo(); }catch(err){}
  try{ cmClaimDemo(); }catch(err){}
  syncHeaderUser();
  const r = parseHash();
  const prevRoute = lastRoute;
  lastRoute = r;
  /* the page always opens on My profile, and the editor never survives a route change */
  if(!(r.mod === 'user' && r.sec === 'profile')){
    closeUpModal();
    if(UPROF.tab !== 'profile' || UPROF.pad) { UPROF.tab = 'profile'; UPROF.pad = false; }
  }else if(!(prevRoute && prevRoute.mod === 'user' && prevRoute.sec === 'profile')){
    UPROF.tab = 'profile'; UPROF.pad = false;
  }
  if(!(r.mod==='corrective' && r.sec==='report' && ['attend','action','verify','confirm'].includes(r.param2))) cmaLeave();
  if(!(r.mod==='preventive' && r.sec==='report' && r.param2==='assign')) PN.no = null;   /* leaving the assign page clears its picker */
  if(!(r.mod==='preventive' && r.sec==='report' && r.param2==='verify')) { PV.no = null; closePvModal(); }
  if(!(r.mod==='preventive' && r.sec==='report' && r.param2==='confirm')) { PC.no = null; closePcModal(); }
  if(!(r.mod==='assets' && r.sec==='edit' && r.param)) anLeaveEdit();
  if(r.mod==='assets' && r.sec==='new') anEnterNew(); else AN_NEW = false;
  /* the two schedule editors own the draft: it survives a re-render of their own page */
  const schDraftRoute = (r.mod==='asset' && r.param==='schedule' && r.param2==='edit')
    || (r.mod==='assets' && r.sec==='unscheduled' && r.param==='add');
  if(!schDraftRoute) schLeave();
  closeSignReminder();
  npmEnterRoute(r);
  if(r.mod==='settings'){
    if(r.sec==='client'){ location.hash = '#/settings/mcube'; return; }
    if(r.sec==='template' && !r.param){ STATE.woTab = 'checklist'; location.hash = '#/settings/general/work-orders'; return; }
    if(r.sec==='option'){ STATE.woTab = 'option'; location.hash = '#/settings/general/work-orders'; return; }
  }
  if(r.mod==='verify'){
    document.body.classList.add('verify-mode');
    $('#view').innerHTML = verifyPage(r.sec||'');
    renderSidebar(); initSigPads();
    return;
  }
  document.body.classList.remove('verify-mode');
  const modDef = MODULES.find(m=>m.id===r.mod);
  if(modDef && !r.sec && DEFAULT_SEC[r.mod]){ location.hash = '#/'+r.mod+'/'+DEFAULT_SEC[r.mod]; return; }
  if(modDef && !modDef.required && STATE.disabled.has(modDef.id)){
    toast('Module "'+modDef.label+'" is switched off for this account');
    location.hash = '#/dashboard/overview'; return;
  }
  const fn = resolveRoute(r);
  if(!fn && r.sec && DEFAULT_SEC[r.mod] && !VIEWS[r.mod+'/'+r.sec] && r.mod!=='settings'){
    $('#view').innerHTML = pageHead({crumb:[r.mod,'Not found'], title:'Section not available',
      sub:'That section does not exist in this module.', body:`<div class="card"><div class="empty">Route <span class="mono">#/${esc(r.mod)}/${esc(r.sec)}</span> is not part of this mockup.
      <br><br><a class="btn btn-primary btn-sm" href="#/${r.mod}/${DEFAULT_SEC[r.mod]}">Go to ${esc(r.mod)} overview</a></div></div>`});
    renderSidebar(); return;
  }
  $('#view').innerHTML = fn ? fn() : dashboardOverview();
  try{ lstDress(); }catch(_e){}
  renderSidebar();
  initSigPads();
  if(document.getElementById('anMiss')) refreshAnGate();
  const main = $('#view');
  if(main){ const sb = main.style.scrollBehavior; main.style.scrollBehavior='auto'; main.scrollTop = 0; main.style.scrollBehavior = sb; }
  try{ if('scrollRestoration' in history) history.scrollRestoration = 'manual'; }catch(_){}
  window.scrollTo(0,0);
  if(document.scrollingElement) document.scrollingElement.scrollTop = 0;
  const sb = $('#sidebar'); if(sb) sb.classList.remove('show');
}
function filterBase(){
  const r = currentRoute();
  if(r.mod==='preventive') return WOS.filter(w=>w.type==='PM');
  if(r.mod==='corrective') return WOS.filter(w=>w.type==='CM');
  return WOS;
}
function refreshWoTable(){
  const host = document.getElementById('woTableHost');
  if(host){ host.innerHTML = woTable(applyWoFilter(filterBase())); }
  else render();
  const c = document.getElementById('woCount');
  if(c){ const n = applyWoFilter(filterBase()).length; c.textContent = n+' result'+(n===1?'':'s'); }
}

/* ---------------- signature pads ---------------- */
let sigDrawn = {};
/* a pad is committed by its own button — never by lifting the pen */
const SIG_ROLE = {po:'tech', pv:'verify', pc:'confirm', edw:'tech', edv:'verify', edc:'confirm'};
function sigPadReset(ui){ if(ui) sigDrawn[ui] = false; }
function sigPadClear(ui){
  const cv = document.querySelector(`canvas[data-sig="${ui}"]`);
  if(!cv) return;
  const ctx = cv.getContext('2d');
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height); ctx.restore();
  sigDrawn[ui] = false;
  const ph = cv.parentElement.querySelector('.ph'); if(ph) ph.style.display = '';
}
function sigPadTake(ui){
  const cv = document.querySelector(`canvas[data-sig="${ui}"]`);
  if(!cv || !sigDrawn[ui]) return '';
  try { return cv.toDataURL('image/png'); } catch(e){ return ''; }
}
function initSigPads(){
  document.querySelectorAll('canvas[data-sig]').forEach(cv=>{
    const key = cv.dataset.sig;
    if(cv.dataset.init==='1') return;
    cv.dataset.init='1';
    const ratio = window.devicePixelRatio||1;
    const rect = cv.getBoundingClientRect();
    cv.width = Math.max(1,(rect.width||320)*ratio);
    cv.height = Math.max(1,(rect.height||120)*ratio);
    const ctx = cv.getContext('2d');
    ctx.scale(ratio,ratio);
    ctx.lineWidth = 1.9; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='#16273d';
    let down=false;
    const pos = e => { const r=cv.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
    const start = e => { down=true; const p=pos(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); sigDrawn[key]=true;
      const ph = cv.parentElement.querySelector('.ph'); if(ph) ph.style.display='none'; e.preventDefault(); };
    const move = e => { if(!down) return; const p=pos(e); ctx.lineTo(p.x,p.y); ctx.stroke(); e.preventDefault(); };
    const end = () => { down=false; };
    cv.addEventListener('pointerdown', start);
    cv.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    cv.addEventListener('pointerleave', end);
  });
}

/* ---------------- actions ---------------- */
function setWoStatus(no, to){
  const w = WOS.find(x=>x.no===no);
  if(!w) return;
  w.status = to;
  toast(no+' → '+ST[to].l);
  render();
}
async function handleAction(el){
  /* every click that touches a work order is bracketed by a snapshot, so the log
     page reports exactly what that click changed — whichever page it came from.
     (Async because the sign-in and password actions now call the Worker.) */
  const lg = pmLogBegin(el.dataset.act, el);
  try { await handleActionCore(el); }
  finally { pmLogEnd(lg); }
}
async function handleActionCore(el){
  const act = el.dataset.act;
  const no = el.dataset.no;
  switch(act){
    case 'nav-toggle': {
      const id = el.dataset.mod;
      if(STATE.expanded.has(id)) STATE.expanded.delete(id); else STATE.expanded.add(id);
      renderSidebar(); break;
    }
    case 'toggle-mod': {
      const id = el.dataset.mod;
      if(STATE.disabled.has(id)){ STATE.disabled.delete(id); toast('Module enabled'); }
      else { STATE.disabled.add(id); toast('Module disabled — nav and routes removed'); }
      renderSidebar();
      const r = currentRoute();
      if(r.mod===id) location.hash = '#/dashboard/overview';
      break;
    }
    case 'drawer': $('#sidebar').classList.toggle('show'); break;
    case 'alerts': openAlerts(); break;
    case 'profile': openProfile(); break;
    case 'tier': openTier(); break;
    case 'usermenu': {
      const m = document.getElementById('userMenu'), b = document.getElementById('userBtn');
      if(!m) break;
      const open = !m.classList.contains('show');
      closeUserMenu();
      if(open){ m.classList.add('show'); if(b) b.setAttribute('aria-expanded','true'); }
      break;
    }
    case 'user-profile': closeUserMenu(); location.hash = '#/user/profile'; break;
    case 'pmlog-page': PMLV.page = Math.max(1, Number(el.dataset.n) || 1); pmlogPaint(); break;
    case 'cm-tab': CMV.tab = el.dataset.t; CMV.page = 1; CMV.menu = false; refreshCmPage(); break;
    case 'cm-status-toggle': CMV.menu = !CMV.menu; refreshCmPage(); break;
    case 'cm-status': CMV.status = el.dataset.s || 'all'; CMV.page = 1; CMV.menu = false; refreshCmPage(); break;
    case 'cm-sort': {
      const k = el.dataset.k;
      if(CMV.sort === k) CMV.dir = -CMV.dir; else { CMV.sort = k; CMV.dir = 1; }
      refreshCmReg(); break;
    }
    case 'cm-page': {
      const p = Number(el.dataset.p) || 1, pages = Math.max(1, Math.ceil(cmFiltered().length / CMV.size));
      CMV.page = Math.min(Math.max(1, p), pages); refreshCmReg(); break;
    }
    case 'cmr-attend': { const w=cmAll().find(x=>x.no===el.dataset.no); if(w && (w.status==='attend'||w.status==='verify'||w.status==='confirm'||CM_ACTION_KIDS.includes(w.status))) location.hash='#/corrective/report/'+encodeURIComponent(w.no)+'/'+(w.status==='attend'?'attend':w.status==='verify'?'verify':w.status==='confirm'?'confirm':'action')+'/report'; break; }
    case 'cm-book': {
      const n = el.dataset.no;
      if(CM_BOOK.has(n)) CM_BOOK.delete(n); else CM_BOOK.add(n);
      storeSoon(); refreshCmPage(); break;
    }
    case 'cm-check': case 'cm-check-all': break;
    case 'cm-open-filter': CMV.menu = false; cmOpenFilter(); break;
    case 'cme-wt-add': { const e = cmeSync(); if(e){ e.wt.push({start:'', end:'', workers:[]}); CME.wtMenu=-1; renderKeepScroll(); } break; }
    case 'cme-wt-del': { const e = cmeSync(); if(e){ e.wt.splice(+el.dataset.i, 1); CME.wtMenu=-1; renderKeepScroll(); } break; }
    case 'cme-wt-wdel': { const e = cmeSync(); if(e && e.wt[+el.dataset.i]){
        e.wt[+el.dataset.i].workers.splice(+el.dataset.k, 1); renderKeepScroll(); } break; }
    case 'cme-task-add': { const e = cmeSync(); if(e){ e.tasks = e.tasks || []; e.tasks.push({x:''}); renderKeepScroll(); } break; }
    case 'cme-task-del': { const e = cmeSync(); if(e){ e.tasks.splice(+el.dataset.i, 1); renderKeepScroll(); } break; }
    case 'cme-suggest': { const e = cmeSync(); if(e){
        const list = cmeStaffFor(e.site).filter(n=>n !== e.assign);
        if(!list.length){ toast('Nobody else works at this site'); break; }
        e.assign = list[0]; renderKeepScroll(); toast('Suggested ' + e.assign); } break; }
    case 'cme-date-open': {
      const box = el.parentElement;
      const nat = box && box.querySelector('.cme-date-native');
      if(!nat) break;
      if(nat.showPicker){ try { nat.showPicker(); } catch(err){ nat.focus(); } }
      else nat.focus();
      break;
    }
    case 'cme-by-clear': { const e=cmeSync(); if(e){e[el.dataset.f]=''; renderKeepScroll();} break; }
    case 'cme-wt-menu': { const i=+el.dataset.i; CME.wtMenu=CME.wtMenu===i?-1:i; renderKeepScroll(); break; }
    case 'cme-wt-pick': { const e=cmeSync(), t=e && e.wt[+el.dataset.i]; if(t){t.workers=t.workers||[]; const k=t.workers.indexOf(el.dataset.n); if(k<0)t.workers.push(el.dataset.n); else t.workers.splice(k,1); renderKeepScroll();} break; }
    case 'cme-combo': {
      const box = el.parentElement.querySelector('.cme-combo-list');
      const inp = el.parentElement.querySelector('.cme-combo-in');
      if(box && inp){ if(box.hidden) cmeFillCombo(inp); else box.hidden = true; }
      break;
    }
    case 'cme-sig': { CME.sigOpen = CME.sigOpen === el.dataset.slot ? '' : el.dataset.slot;
      renderKeepScroll(); break; }
    case 'cme-sig-clear': { sigPadClear(CME_SIG_UI[CME.sigOpen]); renderKeepScroll(); break; }
    case 'cme-sig-save': {
      const e = cmeSync(); if(!e) break;
      const data = sigPadTake(CME_SIG_UI[el.dataset.slot]);
      if(!data){ toast('Sign on the pad first, then Save'); break; }
      e.sigs[el.dataset.slot] = data;
      CME.sigOpen = ''; storeSoon(); renderKeepScroll();
      toast('Signature saved');
      break; }
    case 'cme-usesig': {
      const e = cmeSync(); if(!e) break;
      const data = profSig();
      if(!data){ toast('No signature saved in your profile yet'); break; }
      e.sigs[el.dataset.slot] = data;
      CME.sigOpen = ''; storeSoon(); renderKeepScroll();
      toast('Signature taken from your profile');
      break; }
    case 'cme-sig-del': {
      const e = cmeSync(); if(!e) break;
      delete e.sigs[el.dataset.slot];
      CME.sigOpen = ''; storeSoon(); renderKeepScroll();
      toast('Signature deleted');
      break; }
    case 'cme-delete': openCmeDelete(CME.no); break;
    case 'cme-cancel': openCmCancel(el.dataset.no || CME.no); break;
    case 'cme-delete-yes': {
      const i = WOS.findIndex(x=>x.no === el.dataset.no);
      if(i < 0) break;
      const removed=WOS.splice(i, 1)[0];
      if(removed && removed.reportedMedia){const m=removed.reportedMedia; [m.video,...(m.attachments||[])].filter(Boolean).forEach(f=>{if(f.id)attRemove(f.id).catch(()=>{});});}
      storeSoon();
      closeCmeDelete();                 /* the overlay must not outlive the record */
      location.hash = '#/corrective/list';
      toast('Work order ' + el.dataset.no + ' deleted');
      break; }
    case 'cme-delete-no': case 'cme-delete-back': closeCmeDelete(); break;
    case 'cme-update': {
      const e = cmeSync(); if(!e) break;
      const w = cmeRow(); if(!w) break;
      const bad = cmeDateErrors(e);
      if(Object.keys(bad).length){ toast('Fix the dates first — Update is locked'); break; }
      e.cm = cmeFigures(e);            /* what Update commits */
      storeSoon();
      toast('Work order ' + w.no + ' updated');
      location.hash = '#/corrective/report/' + encodeURIComponent(w.no);
      break; }
    case 'cme-back': location.hash = '#/corrective/report/' + encodeURIComponent(CME.no); break;
    case 'cmr-external': toast('External signature is not part of this preview yet'); break;
    case 'cmr-upd-toggle': CMR.updOpen = !CMR.updOpen; renderKeepScroll(); break;
    case 'cmr-file-rm': CMR.pending.splice(+el.dataset.k, 1); renderKeepScroll(); break;
    case 'cmr-send': { attSaveCm(el.dataset.no, el); break; }
    case 'cmr-upd-del': {
      const wo = cmAll().find(x=>x.no === el.dataset.no);
      if(!wo || !wo.updates) break;
      const removed=wo.updates.splice(+el.dataset.id, 1)[0];
      (removed && removed.files || []).forEach(f=>{if(f.id) attRemove(f.id).catch(()=>{});});
      storeSoon(); renderKeepScroll();
      toast('Update deleted');
      break;
    }
    case 'cmr-cancel': openCmCancel(el.dataset.no || ''); break;
    case 'cmr-cancel-no': case 'cmr-cancel-back': closeCmCancel(); break;
    case 'cmr-cancel-yes': {
      const n = el.dataset.no || '';
      const w = cmAll().find(x=>x.no === n);
      const why = ((document.getElementById('cmCancelReason') || {}).value || '').trim();
      if(w){ w.status = 'cancelled'; if(why) w.cancelReason = why; }
      closeCmCancel();
      try{ storeSoon(); }catch(e){}
      location.hash = '#/corrective/list';
      toast('Work order ' + n + ' cancelled');
      break;
    }
    case 'cm-apply-filter': { flApply(); break; }
    case 'cm-chip': {
      const k = el.dataset.k;
      if(k === 'status' || k === 'sla'){ CMV.status = 'all'; }
      else if(CMV.adv){
        if(k === 'range'){ CMV.adv.from = ''; CMV.adv.to = ''; }
        else CMV.adv[k] = '';
        if(!Object.keys(CMV.adv).some(x=>CMV.adv[x])) CMV.adv = null;
      }
      CMV.page = 1; refreshCmPage();
      break;
    }
    case 'up-tab': UPROF.tab = el.dataset.t === 'password' ? 'password' : 'profile'; UPROF.pad = false; renderKeepScroll(); break;
    case 'up-edit': openUpModal(); break;
    case 'up-edit-cancel': case 'up-edit-back': closeUpModal(); break;
    case 'up-edit-save': {
      const s1 = profStaff();
      if(!s1) break;
      const contact   = ((document.getElementById('upContact') || {}).value || '').trim();
      const emergency = ((document.getElementById('upEmergency') || {}).value || '').trim();
      const email     = ((document.getElementById('upEmail') || {}).value || '').trim();
      if(email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ toast('That email address does not look right'); break; }
      s1.contact = contact; s1.emergency = emergency; s1.email = email;
      storeSoon(); closeUpModal(); renderKeepScroll(); toast('Profile updated');
      break;
    }
    case 'up-sig-open': UPROF.pad = true; sigPadReset('up'); renderKeepScroll(); break;
    case 'up-sig-clear': sigPadClear('up'); toast('Pad cleared — sign again, then Save'); break;
    case 'up-sig-save': {
      const s2 = profStaff();
      if(!s2) break;
      const data = sigPadTake('up');
      if(!data){ toast('Sign in the pad first'); break; }
      USIG[s2.username] = data;
      UPROF.pad = false;
      storeSoon(); renderKeepScroll(); toast('Signature saved');
      break;
    }
    case 'up-sig-del': {
      const s3 = profStaff();
      if(!s3 || !USIG[s3.username]) break;
      delete USIG[s3.username];
      UPROF.pad = false;
      storeSoon(); renderKeepScroll(); toast('Signature deleted');
      break;
    }
    case 'pw-eye': {
      const inp = document.getElementById(el.dataset.for || '');
      if(!inp) break;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      el.classList.toggle('on', show);
      el.innerHTML = icon(show ? 'eyeoff' : 'eye');
      el.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      inp.focus();
      break;
    }
    case 'up-pw-save': {
      const o = (document.getElementById('upOld') || {}).value;
      const n = (document.getElementById('upNew') || {}).value;
      const c = (document.getElementById('upNew2') || {}).value;
      const res = await authChangePw(o, n, c);
      const err = document.getElementById('upPwErr');
      if(!res || res.err){ if(err){ err.textContent = (res && res.err) || 'The password could not be changed.'; err.classList.add('on'); } break; }
      if(err){ err.textContent = ''; err.classList.remove('on'); }
      UPROF.tab = 'profile';
      renderKeepScroll(); toast('Password updated');
      break;
    }
    case 'logout': authSignOut(); break;
    case 'auth-login': {
      const u = (document.getElementById('authUser') || {}).value;
      const pw = (document.getElementById('authPw') || {}).value;
      const btn = document.querySelector('[data-act="auth-login"]');
      if(btn) btn.disabled = true;
      let res;
      try{ res = await authSignIn(u, pw); }
      finally{ if(btn) btn.disabled = false; }
      if(!res || res.err){ authErrShow((res && res.err) || 'Sign-in failed.'); break; }
      authErrShow('');
      /* with a server session the shared workspace must be fetched before the app
         paints, so reload and let boot() do it in the right order */
      if(res.reload){ location.reload(); break; }
      toast(res.temp ? 'Signed in with the temporary password — choose your own' : 'Signed in');
      if(!location.hash || location.hash === '#/login') location.hash = '#/dashboard/overview';
      render();
      break;
    }
    case 'auth-change': {
      const o = (document.getElementById('authOld') || {}).value;
      const n = (document.getElementById('authNew') || {}).value;
      const c = (document.getElementById('authNew2') || {}).value;
      const res = await authChangePw(o, n, c);
      if(!res || res.err){ authErrShow((res && res.err) || 'The password could not be changed.'); break; }
      authErrShow('');
      if(res.reload){ location.reload(); break; }
      toast('Password updated — welcome back');
      location.hash = '#/dashboard/overview';
      render();
      break;
    }
    case 'closesheet': closeSheet(); break;
    case 'goto': location.hash = el.dataset.href.replace(/^#/,'#'); closeSheet(); break;
    case 'toast': toast(el.dataset.msg||'Done'); break;

    case 'assign': openAssign(no); break;
    case 'assign-confirm': {
      const w = WOS.find(x=>x.no===no);
      if(w){ w.assign = el.dataset.who; if(w.status==='newassign') w.status='open'; }
      closeSheet(); toast(no+' assigned to '+el.dataset.who); render(); break;
    }
    case 'attend-sheet': openAttend(no); break;
    case 'wo-status': setWoStatus(no, el.dataset.to); break;
    case 'cancel-wo': {
      const w = WOS.find(x=>x.no===no);
      if(w){ w.status='cancel'; toast(no+' cancelled'); render(); }
      break;
    }
    case 'verify-link': openVerifyLink(no); break;
    case 'open-verify': location.hash = '#/verify/'+no; closeSheet(); break;
    case 'copy-verify': toast('Verify link copied — paste into email or WhatsApp'); break;
    case 'ext-sign': {
      const d = [...WIRS,...WCRS].find(x=>true);
      toast('Signature captured — document set to CONFIRM');
      setTimeout(()=>{ location.hash='#/wir/pending'; }, 700);
      break;
    }

    case 'mark': {
      const wo = el.dataset.wo, i = el.dataset.i;
      STATE.checklist[wo] = STATE.checklist[wo]||{};
      STATE.checklist[wo][i] = el.dataset.v;
      render(); break;
    }
    case 'option': {
      const wo = el.dataset.wo, i = el.dataset.i, v = el.dataset.v, multi = el.dataset.multi==='1';
      STATE.checklist[wo] = STATE.checklist[wo]||{};
      if(multi){
        const cur = String(STATE.checklist[wo][i]||'').split('|').filter(Boolean);
        const idx = cur.indexOf(v);
        if(idx>=0) cur.splice(idx,1); else cur.push(v);
        STATE.checklist[wo][i] = cur.join('|');
      } else {
        STATE.checklist[wo][i] = STATE.checklist[wo][i]===v ? '' : v;
      }
      render(); break;
    }
    case 'field': break;
    case 'timer': {
      const running = el.textContent.indexOf('Start')>=0;
      toast(running?'Timer started — duration is logged against the work order':'Timer stopped — duration saved');
      break;
    }

    case 'pm-next': STATE.pmStep = 2; render(); break;
    case 'pm-back': STATE.pmStep = 1; render(); break;
    case 'pm-create': STATE.pmStep = 1; toast('PM work order created at NEW / ASSIGN'); location.hash='#/preventive/list'; break;
    case 'schedule-add': openScheduleEditor(null); break;
    case 'schedule-edit': openScheduleEditor(el.dataset.asset); break;
    case 'schedule-save': closeSheet(); toast('Maintenance schedule updated'); render(); break;
    case 'cma-date-open': {const nat=el.parentElement.querySelector('[data-cma-native]');if(nat){try{nat.showPicker?nat.showPicker():nat.focus();}catch(_){nat.focus();}}break;}
    case 'cma-assign-menu': {CMA.menu=!CMA.menu;CMA.search='';renderKeepScroll();break;}
    case 'cma-assign-clear': {CMA.assign='';CMA.menu=false;CMA.search='';renderKeepScroll();break;}
    case 'cma-assign-pick': {CMA.assign=el.dataset.n;CMA.menu=false;CMA.search='';renderKeepScroll();break;}
    case 'cma-suggest': {const list=cmaStaff().filter(n=>n!==CMA.assign);if(!list.length){toast('Nobody else works at this site');break;}CMA.assign=list[0];CMA.menu=false;CMA.search='';renderKeepScroll();toast('Suggested '+CMA.assign);break;}
    case 'cma-pic-remove': {const item=CMA.pics[el.dataset.slot];if(item&&item.url)URL.revokeObjectURL(item.url);CMA.pics[el.dataset.slot]={file:null,url:'',src:'',name:''};renderKeepScroll();break;}
    case 'cma-submit': cmaSubmit(el); break;
    case 'cn-date-open': {const nat=el.parentElement.querySelector('[data-cn-native]');if(nat){try{nat.showPicker?nat.showPicker():nat.focus();}catch(_){nat.focus();}}break;}
    case 'cn-assign-menu': {CNE.menu=!CNE.menu;CNE.search='';renderKeepScroll();break;}
    case 'cn-assign-clear': {CNE.assign='';CNE.search='';CNE.menu=false;renderKeepScroll();break;}
    case 'cn-assign-pick': {CNE.assign=el.dataset.n;CNE.menu=false;CNE.search='';renderKeepScroll();break;}
    case 'cn-suggest': {const list=cneStaffForNew().filter(n=>n!==CNE.assign);if(!list.length){toast('Select a site with available staff');break;}CNE.assign=list[0];CNE.menu=false;CNE.search='';renderKeepScroll();toast('Suggested '+CNE.assign);break;}
    case 'cn-file-remove': {const slot=el.dataset.slot;if(slot==='attachments')CNE.attachments.splice(+el.dataset.i,1);else {if(slot==='pic' && CNE.picUrl){URL.revokeObjectURL(CNE.picUrl);CNE.picUrl='';}CNE[slot]=null;}renderKeepScroll();break;}
    case 'create-cm': cneSubmit(el); break;
    case 'create-scm': toast('Work request created at APPROVE — waiting for Operations Manager'); location.hash='#/scm/pending'; break;
    case 'create-asset': toast('Asset registered'); location.hash='#/assets/list'; break;
    case 'create-staff': sfaAddStaff(); break;

    case 'gs-add': STATE.gsNo = null; openGsSite(null); break;
    case 'gs-edit': STATE.gsNo = el.dataset.no; openGsSite(el.dataset.no); break;
    case 'gs-site-save': saveGsSite(); break;
    case 'gs-del': openGsRemove(el.dataset.no); break;
    case 'gs-del-confirm': {
      const no = el.dataset.no;
      const row = GS_SITES.find(s=>String(s.no)===String(no));
      if(row){
        GS_SITES.splice(GS_SITES.indexOf(row), 1);
        GS_SITES.forEach((s,i)=>{ s.no = i+1; });
        toast(row.n+' removed from System Sites');
      }
      closeSheet(); render(); break;
    }

    case 'cl-new': openChecklist(null); break;
    case 'cl-edit': openChecklist(el.dataset.code); break;
    case 'cl-check': {
      if(el.checked) CLV.sel.add(el.dataset.code); else CLV.sel.delete(el.dataset.code);
      refreshCl(); break;
    }
    case 'cl-all': {
      const rows = clFiltered().slice((CLV.page-1)*CLV.size, (CLV.page-1)*CLV.size+CLV.size);
      if(el.checked) rows.forEach(r=>CLV.sel.add(r.t.code)); else rows.forEach(r=>CLV.sel.delete(r.t.code));
      refreshCl(); break;
    }
    case 'cl-page': CLV.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshCl(); break;
    case 'cl-sort': {
      CLV.dir = CLV.sort===el.dataset.k ? -CLV.dir : 1; CLV.sort = el.dataset.k;
      refreshCl(); break;
    }
    case 'cl-bulk': {
      if(!CLV.sel.size){ toast('Select at least one checklist first'); break; }
      const n = CLV.sel.size;
      for(const code of [...CLV.sel]){ const i = TEMPLATES.findIndex(t=>t.code===code); if(i>=0) TEMPLATES.splice(i,1); }
      CLV.sel.clear(); CLV.page = 1;
      toast(n+' checklist'+(n>1?'s':'')+' deleted'); refreshCl(); break;
    }
    case 'tpl-add-row': {
      readTplDraft();
      STATE.tplDraft.tasks.push({name:'', type:tplDefaultType(), attach:ATTACH_OPTS[0], req:false});
      repaintTpl(); break;
    }
    case 'tpl-del-row': {
      readTplDraft();
      STATE.tplDraft.tasks.splice(parseInt(el.dataset.i,10), 1);
      if(!STATE.tplDraft.tasks.length) STATE.tplDraft.tasks.push({name:'', type:tplDefaultType(), attach:ATTACH_OPTS[0], req:false});
      repaintTpl(); break;
    }
    case 'tpl-site': {
      readTplDraft();
      const i = STATE.tplDraft.sites.indexOf(el.dataset.s);
      if(i>=0) STATE.tplDraft.sites.splice(i,1);
      repaintTpl(); break;
    }
    case 'tpl-save': saveChecklist(); break;
    case 'tpl-delete': {
      const code = STATE.tplDraft.code;
      const i = TEMPLATES.findIndex(t=>t.code===code);
      if(i>=0){ const nm = TEMPLATES[i].name; TEMPLATES.splice(i,1); toast(nm+' deleted'); }
      STATE.tplDraft = null; closeSheet(); render(); break;
    }
    case 'tt-add': openTaskType(null); break;
    case 'tt-edit': openTaskType(parseInt(el.dataset.i,10)); break;
    case 'tt-save': saveTaskType(el.dataset.i===''?null:parseInt(el.dataset.i,10)); break;
    case 'tt-del': {
      const i = parseInt(el.dataset.i,10);
      const nm = TASK_TYPES[i].l; TASK_TYPES.splice(i,1); render(); toast(nm+' removed'); break;
    }
    case 'tk-add': openTask(null); break;
    case 'tk-edit': openTask(parseInt(el.dataset.i,10)); break;
    case 'tk-save': saveTask(el.dataset.i===''?null:parseInt(el.dataset.i,10)); break;
    case 'tk-del': {
      const i = parseInt(el.dataset.i,10);
      const nm = TASKS[i].name; TASKS.splice(i,1); render(); toast(nm+' removed'); break;
    }
    case 'tk-page': TKV.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshTk(); break;
    case 'op-add': openOption(null); break;
    case 'op-edit': openOption(parseInt(el.dataset.i,10)); break;
    case 'op-save': saveOption(el.dataset.i===''?null:parseInt(el.dataset.i,10)); break;
    case 'op-del': {
      const i = parseInt(el.dataset.i,10);
      const nm = OPTION_SETS[i].name; OPTION_SETS.splice(i,1); render(); toast(nm+' removed'); break;
    }
    case 'wo-tab': STATE.woTab = el.dataset.t; refreshWo(); break;
    case 'gsw': {
      const k = el.dataset.k;
      STATE.tog[k] = !STATE.tog[k];
      el.classList.toggle('on', STATE.tog[k]);
      break;
    }
    case 'gsec': STATE.gsec = el.dataset.t; refreshSecPanel(); break;
    case 'gs-sort': {
      const v = STATE.gsSort || {k:'no', d:1};
      v.d = v.k===el.dataset.k ? -v.d : 1; v.k = el.dataset.k;
      STATE.gsSort = v; refreshGsBody(); break;
    }
    case 'gs-rt': {
      try{ document.execCommand(el.dataset.cmd, false, el.dataset.arg || null); }catch(_){}
      break;
    }
    case 'gs-save-welcome': {
      const ed = document.getElementById('gsEditor');
      if(ed) STATE.welcomeHtml = ed.innerHTML;
      render(); toast('Welcome message saved'); break;
    }
    case 'gs-reset-welcome': STATE.welcomeHtml = null; render(); toast('Welcome message reset to the default text'); break;

    case 'set-sort': {
      const k = el.dataset.kind, key = el.dataset.k, v = setView(k);
      v.dir = v.sort===key ? -v.dir : 1; v.sort = key; refreshSetList(k); break;
    }
    case 'set-page': {
      const v = setView(el.dataset.kind);
      v.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshSetList(el.dataset.kind); break;
    }
    case 'set-check': {
      const k = el.dataset.kind, v = setView(k), id = el.dataset.id;
      if(el.checked) v.sel.add(id); else v.sel.delete(id);
      refreshSetList(k); break;
    }
    case 'set-all': {
      const k = el.dataset.kind, v = setView(k);
      const rows = setFiltered(k).slice((v.page-1)*v.size, (v.page-1)*v.size+v.size);
      if(el.checked) rows.forEach(r=>v.sel.add(r.id)); else rows.forEach(r=>v.sel.delete(r.id));
      refreshSetList(k); break;
    }
    case 'set-bulk': {
      const k = el.dataset.kind, v = setView(k), c = SET_KINDS[k];
      if(!v.sel.size){ toast('Select at least one '+c.one.toLowerCase()+' first'); break; }
      const n = v.sel.size; v.sel.clear();
      toast(n+' '+c.one.toLowerCase()+(n>1?'s':'')+' deleted'); refreshSetList(k); break;
    }
    case 'set-add': openSetAdd(el.dataset.kind); break;
    case 'set-add-save': {
      const c = SET_KINDS[el.dataset.kind] || SET_KINDS.position;
      closeSheet(); toast(c.one+' added'); render(); break;
    }
    case 'set-logs': openSetLogs(); break;

    case 'sf-tab': STATE.sfTab = el.dataset.t; render(); break;
    case 'sf-toggle': {
      const tab = el.dataset.tab, key = el.dataset.f, w = el.dataset.w;
      const row = sfData(tab).flatMap(g=>g.f).find(x=>x.k===key);
      if(row){ row[w] = !row[w]; render(); }
      break;
    }
    case 'sf-save': toast('Staff field visibility saved for '+el.dataset.tab); break;
    case 'sf-default': { delete SF_STORE[el.dataset.tab]; render(); toast(el.dataset.tab+' reset to defaults'); break; }

    case 'acc-page': ACC.page = Math.max(1, parseInt(el.dataset.p,10)||1); refreshAcc(); break;
    case 'acc-check': {
      if(el.checked) ACC.sel.add(el.dataset.id); else ACC.sel.delete(el.dataset.id);
      refreshAcc(); break;
    }
    case 'acc-all': {
      const rows = accFiltered().slice((ACC.page-1)*ACC.size, (ACC.page-1)*ACC.size+ACC.size);
      if(el.checked) rows.forEach(r=>ACC.sel.add(r.id)); else rows.forEach(r=>ACC.sel.delete(r.id));
      refreshAcc(); break;
    }
    case 'acc-open': accessDetail(el.dataset.id); break;

    case 'asset-tab': STATE.assetTab = el.dataset.tab; render(); break;
    case 'toggle-chip': el.classList.toggle('on'); break;

    case 'doc-status': {
      const kind = el.dataset.kind, list = kind==='WIR'?WIRS:WCRS;
      const d = list.find(x=>x.no===el.dataset.no);
      if(d){ d.status = el.dataset.to; toast(d.no+' → '+ST[d.status].l); }
      render(); break;
    }
    case 'save-draft': toast('Saved as DRAFT — not visible to the client'); break;
    case 'publish-doc': toast('Report published — client notified by email / WhatsApp'); location.hash = '#/'+(currentRoute().mod)+'/pending'; break;
    case 'add-line': toast('Line item added'); break;
    case 'remove-line': toast('Line item removed'); break;
    case 'template-open': location.hash = '#/settings/template/'+el.dataset.code; break;
    case 'template-new': toast('New template draft created'); break;
    case 'task-add': toast('Task added to the checklist template'); break;

    case 'howto-dismiss': STATE.howto = false; render(); break;
    case 'na-tab': STATE.naTab = el.dataset.tab; render(); break;
    case 'staff-sort': {
      const k = el.dataset.k, cur = STATE.staffSort || {k:'name', d:1};
      STATE.staffSort = {k, d: cur.k===k ? -cur.d : 1};
      render(); break;
    }
    case 'staff-cols': openStaffColumns(); break;
    case 'staff-col': {
      const k = el.dataset.k, cols = staffColSet();
      if(el.checked) cols.add(k); else cols.delete(k);
      render(); break;
    }
    case 'staff-cols-all': {
      STATE.staffCols = new Set(STAFF_COLS.map(c=>c[0]));
      render(); openStaffColumns(); break;
    }
    case 'staff-check-all': {
      document.querySelectorAll('#staffBody input[type=checkbox]').forEach(cb=>{ cb.checked = el.checked; });
      break;
    }
    case 'perm': {
      const id = el.dataset.id, set = permSet();
      if(el.checked) set.add(id); else set.delete(id);
      break;
    }
    case 'perm-all': {
      const card = PERM_SECTIONS.flatMap(g=>g.cards).find(c=>c.id===el.dataset.card);
      if(!card) break;
      const ids = permIds(card), set = permSet();
      const next = !ids.every(id=>set.has(id));
      ids.forEach(id=> next ? set.add(id) : set.delete(id));
      const cardEl = el.closest('.perm-card');
      cardEl.querySelectorAll('input[data-act="perm"]').forEach(inp=>{
        if(ids.includes(inp.dataset.id) || inp.dataset.id===card.id) inp.checked = next;
      });
      break;
    }
    case 'perm-none': {
      const card = PERM_SECTIONS.flatMap(g=>g.cards).find(c=>c.id===el.dataset.card);
      if(!card) break;
      const ids = permIds(card), set = permSet();
      ids.forEach(id=>set.delete(id));
      const cardEl = el.closest('.perm-card');
      cardEl.querySelectorAll('input[data-act="perm"]').forEach(inp=>{ inp.checked = false; });
      break;
    }
    case 'perm-collapse': {
      const id = el.dataset.card;
      STATE.permCollapsed = STATE.permCollapsed || new Set();
      const shut = STATE.permCollapsed.has(id);
      if(shut) STATE.permCollapsed.delete(id); else STATE.permCollapsed.add(id);
      const cardEl = el.closest('.perm-card');
      [...cardEl.children].slice(1).forEach(ch=>{ ch.style.display = shut ? '' : 'none'; });
      el.textContent = shut ? '−' : '+';
      break;
    }
    case 'perm-reset': STATE.perms = new Set(); render(); toast('All access cleared'); break;
    case 'reveal-pw': {
      const shown = el.dataset.on==='1';
      el.dataset.on = shown ? '0' : '1';
      el.textContent = shown ? '** Click to reveal password **' : 'Mcube@2026!';
      break;
    }
    case 'staff-reset': STATE.perms = new Set(); render(); toast('Form reset'); break;
    case 'sp-save': {
      const s = spStaff(el.dataset.u);
      if(!s) break;
      const g = id => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
      const name = g('sfName');
      if(!name){ toast('Name is required'); break; }
      const unameIssue = sfaUniqIssue('username', g('sfUsername'), s);
      if(unameIssue){ toast(unameIssue); break; }
      const next = {name, username:g('sfUsername'), position:g('sfPosition'), dept:g('sfDept'),
        site:g('sfSite'), nric:g('sfNric'), gender:g('sfGender'),
        email:g('sfEmail'), contact:g('sfContact'), emergency:g('sfEmergency'), emp:g('sfEmp'),
        status:g('sfStatus'), dateJoin:g('sfJoin'),
        dateConfirm:g('sfConfirm'), contractEnd:g('sfEnd')};
      sfaLogStaffEdit(s, next);
      Object.assign(s, next);
      toast('Staff details saved');
      (async () => {
        try { await storeSave(); toast('Saved — ' + name + "'s details updated"); }
        catch (e) { toast('Could not save: ' + e.message); }
      })();
      location.hash = '#/administration/staff/'+encodeURIComponent(s.userId || s.username);
      render();
      break;
    }
    case 'sp-photo': sfaPickPhoto(el.dataset.u); break;
    case 'sp-delete': sfaAskDeleteStaff(el.dataset.u); break;
    case 'sp-delete-yes': sfaDeleteStaff(el.dataset.u); break;
    case 'sp-reset-pw': openResetPw(el.dataset.u); break;
    case 'pw-show': {
      const inp = document.getElementById('spNewPw');
      if(inp) inp.type = el.checked ? 'text' : 'password';
      break;
    }
    case 'pw-save': {
      const inp = document.getElementById('spNewPw');
      const v = inp ? inp.value : '';
      if(!v || v.length < 6){ toast('Password must be at least 6 characters'); break; }
      closeSheet(); toast('Password reset for '+el.dataset.u);
      break;
    }
    case 'staff-add': sfaAddStaff(); break;
    case 'upload': toast('File validated — 0 rows rejected, 41 to import'); break;
    case 'export': toast('Export queued — CSV will download when ready'); break;
    case 'print': toast('Print / PDF preview opened'); break;
    case 'view-report': toast('Report generated for the selected filters'); break;
    default:
      if(act.indexOf('mc-')===0) handleMcAct(el);
      else if(act.indexOf('pn-')===0) handlePnAct(el);
      else if(act.indexOf('cv-')===0) handleCvAct(el);
      else if(act.indexOf('ca-')===0) handleCaAct(el);
      else if(act.indexOf('po-')===0) handlePoAct(el);
      else if(act.indexOf('pv-')===0) handlePvAct(el);
      else if(act.indexOf('pc-')===0) handlePcAct(el);
      else if(act.indexOf('sign-')===0) handleSignAct(el);
      else if(act.indexOf('pm-')===0) handlePmAct(el);
      else if(act.indexOf('fcg-')===0) handleFcgAct(el);
      else if(act.indexOf('fc-')===0) handleFcAct(el);
      else if(act.indexOf('npm-')===0) handleNpmAct(el);
      else if(act.indexOf('edt-')===0) handleEdtAct(el);
      else if(act.indexOf('al-')===0) handleAlAct(el);
      else if(act.indexOf('ex-')===0) handleExAct(el);
      else if(act.indexOf('ier-')===0) handleIerAct(el);
      else if(act.indexOf('dtl-')===0) handleAdAct(el);
      else if(act.indexOf('maint-')===0) handleAdAct(el);
      else if(act.indexOf('schu-')===0) handleSchuAct(el);
      else if(act.indexOf('sch-')===0) handleAdAct(el);
      else if(act.indexOf('alog-')===0) handleAdAct(el);
      else if(act==='an-add') anAddAsset();
      else if(act==='ad-edit') location.hash = '#/assets/edit/' + encodeURIComponent(el.dataset.no || '');
      else if(act==='ad-copy') adCopyText(el.dataset.v || '');
      else if(act==='ad-status'){
        const no2 = el.dataset.no || '', to = el.dataset.to || 'Active';
        alSetStatus([no2], to);
        render();
        toast(no2 + ' is now ' + to + (to === 'In-Active'
          ? ' — its schedule is frozen until it is Active again' : ' — its schedule resumes'));
      }
      else if(act==='ad-loc'){ /* reserved — the location description has no action yet */ }
      else if(act==='an-update') anUpdateAsset();
      else if(act==='an-delete') openAdDelete();
      else if(act==='an-del-no') closeAdDelete();
      else if(act==='an-del-yes') anDeleteAsset(el.dataset.no || ANED.no);
      else if(act==='an-combo'){
        const f = el.dataset.field, wasOpen = ANC.open === f;
        ANC.open = wasOpen ? '' : f;
        ANC.q[f] = wasOpen ? '' : (ANV[f] || '');
        anSyncCombos();
        if(!wasOpen){ const i = document.getElementById('anInp-'+f); if(i){ i.focus(); i.select(); } }
      }
      else if(act==='an-pick'){
        const f = el.dataset.field;
        ANV[f] = el.dataset.v || '';
        ANC.q[f] = ANV[f];
        ANC.pend[f] = '';
        if(f==='loc'){ ANV.sec = ''; ANC.pend.sec = ''; ANC.q.sec = ''; }
        ANC.open = '';
        render();
      }
      else if(act==='an-create'){
        const f = el.dataset.field, v = el.dataset.v || '';
        ANV[f] = v; ANC.q[f] = v; ANC.pend[f] = v;
        if(f==='loc'){ ANV.sec = ''; ANC.pend.sec = ''; ANC.q.sec = ''; }
        ANC.open = '';
        render();
      }
      else if(act.indexOf('as-')===0) handleAsAct(el);
      else if(act==='an-pick-date'){
        const wrap = el.closest('.as-date');
        const nat = wrap ? wrap.querySelector('.as-date-native') : null;
        if(nat){
          try{
            if(typeof nat.showPicker === 'function') nat.showPicker();
            else { nat.focus(); nat.click(); }
          }catch(_){ try{ nat.focus(); }catch(__){} }
        }
      }
      else if(act==='an-upload') toast(ANV.files.length ? ANV.files.length+' file(s) ready — they attach when you press Add' : 'Choose a file first');
      break;
  }
}

/* ---------------- boot ---------------- */
document.addEventListener('dragover', e=>{ const d = e.target.closest('.pmr-drop'); if(d){ e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e=>{ const d = e.target.closest('.pmr-drop'); if(d) d.classList.remove('over'); });
document.addEventListener('drop', e=>{
  const d = e.target.closest('.pmr-drop'); if(!d) return;
  e.preventDefault(); d.classList.remove('over');
  const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if(!f) return;
  const no = d.dataset.no;
  if(no){ PMR_PICKED[no] = f.name; ATT_PM_PENDING[no] = f; const t = d.querySelector('.pmr-drop-t'); if(t) t.textContent = f.name; }
});
/* a multi-select closes as soon as the click lands outside it */
document.addEventListener('click', e=>{
  const t = e.target;
  if(!t || !t.closest) return;
  const inMulti = !!t.closest('.edt-multi');
  let dirty = false;
  if(EDT.dtToOpen && !inMulti){ EDT.dtToOpen = false; dirty = true; }
  if(EDT.dtWOpen >= 0 && !inMulti){ EDT.dtWOpen = -1; dirty = true; }
  if(dirty && document.querySelector('.edt-page')) renderKeepScroll();
  if(PO_UI.wmenu && !t.closest('.po-workers')){
    PO_UI.wmenu = false;
    if(document.querySelector('.po-wmenu')) renderKeepScroll();
  }
});
/* Saving a signature is an explicit act (see the -sig-save actions); lifting the
   pen only ends one stroke, so the signer can carry on where they stopped. */
document.addEventListener('click', e=>{
  if(FCV.pick && !e.target.closest('.fc-drop')){ FCV.pick = false; renderKeepScroll(); }
}, true);
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && CMA && ['verify','confirm'].includes(CMA.stage) && CMA.rejectOpen){CMA.rejectOpen=false;renderKeepScroll();return;}
  if(e.key==='Escape'){ closePmrModal(); closePmrDelete(); closePvModal(); closePcModal(); closeSignReminder(); closePmLb(); closeUserMenu(); closeUpModal(); }
  if(e.key==='Enter'){
    const id = (e.target && e.target.id) || '';
    if(id === 'authUser' || id === 'authPw'){ e.preventDefault(); const b = document.querySelector('[data-act="auth-login"]'); if(b) b.click(); }
    if(id === 'authOld' || id === 'authNew' || id === 'authNew2'){ e.preventDefault(); const b = document.querySelector('[data-act="auth-change"]'); if(b) b.click(); }
  }
});
document.addEventListener('input', e=>{
  const id = (e.target && e.target.id) || '';
  if(id === 'authNew' || id === 'authNew2') authRulesPaint();
  if(id === 'upNew' || id === 'upNew2') upPwRulesPaint();
  if(id === 'pmrLogQ'){ PMLV.q = e.target.value; PMLV.page = 1; pmlogPaint(); }
  if(id === 'pmrLogRange'){ PMLV.range = e.target.value; PMLV.page = 1; pmlogPaint(); }
});
document.addEventListener('change', e=>{
  const t = e.target;
  if(t && t.id === 'pmrLogSort'){ PMLV.sort = t.value; PMLV.page = 1; pmlogPaint(); return; }
  if(t && t.id === 'pmrLogSize'){ PMLV.size = Number(t.value) || 15; PMLV.page = 1; pmlogPaint(); return; }
  if(!t || t.id !== 'pfPhoto' || !t.files || !t.files[0]) return;
  const s = profStaff();
  if(!s) return;
  const fr = new FileReader();
  fr.onload = () => { s.photo = fr.result; storeSoon(); renderKeepScroll(); toast('Photo updated'); };
  fr.readAsDataURL(t.files[0]);
});
document.addEventListener('click', e=>{
  if(!e.target.closest || !e.target.closest('#userMenu') && !e.target.closest('[data-act="usermenu"]')) closeUserMenu();
});
document.addEventListener('change', e=>{
  if(e.target.dataset.fcSize!==undefined){ FCV.size = parseInt(e.target.value,10)||15; FCV.page = 1; renderKeepScroll(); return; }
  const sel = e.target.closest('[data-act="as-switch"]');
  if(sel) asTabGo(sel.value);
}, true);
['pointerdown','click'].forEach(evt=>document.addEventListener(evt, e=>{
  const tab = e.target.closest('.tabs .tab[data-sec], .tabs a.tab[href^="#/settings/assets/"]');
  if(!tab) return;
  const sec = tab.dataset.sec || (tab.getAttribute('href')||'').split('/').pop();
  if(evt === 'click') e.preventDefault();
  asTabGo(sec);
}, true));
document.addEventListener('click', e=>{
  if(PN.open && !e.target.closest('.pn-field')){ PN.open = false; pnRefresh(); }
}, true);
document.addEventListener('click', e=>{
  if(ANC.open && !e.target.closest('.an-combo')){ ANC.open = ''; anSyncCombos(); }
}, true);
document.addEventListener('keydown', e=>{
  if(!e.target.dataset || e.target.dataset.comboInp===undefined) return;
  const f = e.target.dataset.comboInp;
  if(e.key==='Escape'){ ANC.open=''; anPendHints(); anSyncCombos(); e.target.blur(); return; }
  if(e.key==='Enter'){
    e.preventDefault();
    const pop = document.getElementById('anPop-'+f);
    if(!pop) return;
    const picks = Array.from(pop.querySelectorAll('.an-opt[data-act="an-pick"]'));
    const typed = (ANC.q[f]||'').trim().toLowerCase();
    const exact = picks.find(o=>o.dataset.v && o.dataset.v.toLowerCase()===typed);
    /* Enter takes the first match, or creates the typed value when nothing matches */
    const pick = exact || picks[0] || pop.querySelector('.an-opt.as-new[data-act]');
    if(pick) pick.click();
  }
});
document.addEventListener('click', e=>{
  if(!e.target.closest('.pm-status-wrap')){
    const m = document.getElementById('pmStatusMenu');
    if(m) m.classList.remove('show');
  }
}, true);
/* copy to the clipboard, with a textarea fallback for sandboxed frames */
function adCopyText(text){
  const done = () => toast('Copied to clipboard: ' + text);
  try{
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, ()=>adCopyFallback(text));
      return;
    }
  }catch(_){}
  adCopyFallback(text);
}
function adCopyFallback(text){
  try{
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand && document.execCommand('copy');
    ta.remove();
    toast(ok ? 'Copied to clipboard: ' + text : 'Copy is blocked here — ' + text);
  }catch(_){ toast('Copy is blocked here — ' + text); }
}
document.addEventListener('click', e=>{
  const tr = e.target.closest('tr[data-href]');
  if(tr && !e.target.closest('button,a,input,select')){ location.hash = tr.dataset.href; return; }
  const el = e.target.closest('[data-act]');
  if(!el) return;
  if(el.dataset.act==='att-preview'){ e.preventDefault(); attPreview(el.dataset.id,el.dataset.name); return; }
  if(el.dataset.act==='att-close'){ e.preventDefault(); attClose(); return; }
  if(el.tagName==='A' && el.dataset.act==='closesheet') { closeSheet(); return; }
  if(el.dataset.act==='as-tab'){ asTabGo(el.dataset.sec); return; }
  if(el.tagName==='A') return;
  const isCheck = el.tagName==='INPUT' && el.type==='checkbox';
  if(isCheck){
    if(el.dataset.act==='perm' || el.dataset.act==='staff-col' || el.dataset.act==='set-check' || el.dataset.act==='set-all' || el.dataset.act==='acc-check' || el.dataset.act==='acc-all' || el.dataset.act==='cat-check' || el.dataset.act==='cat-all' || el.dataset.act==='cl-check' || el.dataset.act==='cl-all' || el.dataset.act==='mc-check' || el.dataset.act==='mc-all' || el.dataset.act==='pw-show' || el.dataset.act==='al-check' || el.dataset.act==='al-check-all'
     || el.dataset.act==='as-check' || el.dataset.act==='as-all' || el.dataset.act==='fc-sel'){
      handleAction(el);
    } else if(el.dataset.act==='staff-check-all'){
      handleAction(el);
    }
    return;
  }
  e.preventDefault();
  handleAction(el);
});
function refreshStaffBody(){
  const b = document.getElementById('staffBody');
  if(b) b.innerHTML = staffRowsHtml();
}
function refreshLogList(){
  const l = document.getElementById('logList');
  if(l) l.innerHTML = logRowsHtml();
  const c = document.getElementById('logCount');
  if(c){
    const n = sfaAlogFiltered().length;
    c.textContent = n ? 'Showing 1–'+n+' of '+n : 'No activity to show';
  }
}
document.addEventListener('change', e=>{
  /* manual generate — the date fields */
  if(e.target.dataset.fcg!==undefined){
    FCG[e.target.dataset.fcg] = e.target.value;
    fcgSyncSubmit();
    return;
  }
  /* schedule type picker */
  if(e.target.dataset.schAdd!==undefined){
    const k = e.target.value;
    e.target.value = '';
    if(k && !SCHD.items.some(x=>x.k===k)){ SCHD.items.push(schNew(k)); renderKeepScroll(); }
    return;
  }
  /* schedule panel fields */
  if(e.target.dataset.schF!==undefined){
    const it = SCHD.items.find(x=>x.k===e.target.dataset.k);
    if(!it) return;
    const f = e.target.dataset.schF, v = e.target.value;
    it[f] = v;
    if(f==='last'){                     /* next maintenance follows the duration */
      it.next = schNext(v, it.k);
      renderKeepScroll();
      return;
    }
    return;
  }
  /* the typed Day/Month/Year boxes */
  if(e.target.dataset.schTxt!==undefined){ schTypedDate(e.target, false); return; }
  /* schedule task fields */
  if(e.target.dataset.schTf!==undefined){
    const it = SCHD.items.find(x=>x.k===e.target.dataset.k);
    const i = parseInt(e.target.dataset.i,10);
    if(!it || !it.tasks[i]) return;
    const f = e.target.dataset.schTf;
    it.tasks[i][f] = f==='req' ? e.target.checked : e.target.value;
    return;
  }
  if(e.target.dataset.maintDate!==undefined){
    const k = e.target.dataset.maintDate;
    MAINT[k==='start' ? 'start' : 'end'] = e.target.value;
    MAINT.pick = true;
    renderKeepScroll();
    requestAnimationFrame(()=>{ const pop = document.getElementById('maintPop'); if(pop) pop.classList.add('show'); });
    return;
  }
  const edt = e.target.dataset.edt;
  if(edt){
    const v = e.target.value;
    if(edt==='date'){ EDT.date = v; return; }
    if(edt==='time'){ EDT.time = v; return; }
    if(edt==='gen'){ EDT.gen = v; renderKeepScroll(); return; }   /* keep the picked frequency */
    if(edt==='sched'){ EDT.sched = v; return; }
    if(edt==='hours'){ EDT.hours = v; return; }
    if(edt==='dtby'){ EDT.dtBy = v; return; }
    if(edt==='dthours'){ EDT.dtHours = v; return; }
    if(edt==='dtcmplby'){ EDT.dtCmplBy = v; return; }
    if(edt==='dtcmplat'){ EDT.dtCmplAt = v; return; }
    if(edt==='dtverby'){ EDT.dtVerBy = v; return; }
    if(edt==='dtverat'){ EDT.dtVerAt = v; return; }
    if(edt==='dtcfrby'){ EDT.dtCfrBy = v; return; }
    if(edt==='dtcfrat'){ EDT.dtCfrAt = v; return; }
    if(edt==='remarks'){ EDT.remarks = v; return; }
    if(edt==='consumable'){ EDT.consumable = v; return; }
    if(edt==='tpl'){
      EDT.tpl = v;
      EDT.tasks = edtTasksFromTpl(v);       /* a new template rebuilds the list */
      EDT.collapsed = false;
      renderKeepScroll();
      toast(v ? 'Checklist rebuilt from '+v : 'Checklist template cleared');
      return;
    }
  }
  if(e.target.dataset.edtWtStart!==undefined){
    const i = parseInt(e.target.dataset.edtWtStart,10), t = EDT.dtTimes[i];
    if(t){
      if(t.end && e.target.value && Date.parse(e.target.value) > Date.parse(t.end)){
        toast('The end cannot be before the start');
        renderKeepScroll();
        return;
      }
      t.start = e.target.value;
    }
    return;
  }
  if(e.target.dataset.edtWtEnd!==undefined){
    const i = parseInt(e.target.dataset.edtWtEnd,10), t = EDT.dtTimes[i];
    if(t){
      if(t.start && e.target.value && Date.parse(e.target.value) < Date.parse(t.start)){
        toast('The end cannot be before the start');
        renderKeepScroll();
        return;
      }
      t.end = e.target.value;
    }
    return;
  }
  if(e.target.dataset.edtTdate!==undefined){
    const i = parseInt(e.target.dataset.edtTdate,10);
    if(EDT.tasks[i]) EDT.tasks[i].date = e.target.value;
    return;
  }
  if(e.target.dataset.edtTuple!==undefined){
    const i = parseInt(e.target.dataset.edtTuple,10);
    const f = e.target.files && e.target.files[0];
    if(f && EDT.tasks[i]){ EDT.tasks[i].file = f.name; renderKeepScroll(); toast(f.name+' attached'); }
    return;
  }
  if(e.target.dataset.edtTasktype!==undefined){
    const i = parseInt(e.target.dataset.edtTasktype,10);
    if(EDT.tasks[i]){ EDT.tasks[i].type = e.target.value; EDT.tasks[i].opt = optSetName(e.target.value) || undefined; }
    return;
  }
  if(e.target.dataset.edtTaskattach!==undefined){
    const i = parseInt(e.target.dataset.edtTaskattach,10);
    if(EDT.tasks[i]) EDT.tasks[i].attach = e.target.value;
    return;
  }
  const npm = e.target.dataset.npm;
  if(npm){
    const v = e.target.value;
    if(npm==='site'){ NPM.site = v; NPM.asset = ''; renderKeepScroll(); return; }
    if(npm==='asset'){
      NPM.asset = v;
      const a = ASSETS.find(x=>x.no===v);
      if(a && !NPM.site) NPM.site = npmSiteNameForAsset(a.site);
      renderKeepScroll(); return;
    }
    if(npm==='sched'){ NPM.sched = v; renderKeepScroll(); return; }   /* the hint follows the type */
    if(npm==='tpl'){
      NPM.tpl = v;
      const t = TEMPLATES.find(x=>x.code===v);
      NPM.tasks = t ? t.tasks.filter(k=>k.t!=='subtitle' && k.t!=='break').map(k=>({
        x: k.x || '',
        type: typeLabelFor(k.t, k.opt),
        attach: k.attach || ATTACH_OPTS[0]
      })) : [];
      renderKeepScroll(); return;
    }
    if(npm==='date'){ NPM.date = v; npmSyncCreate(); return; }
    if(npm==='time'){ NPM.time = v; return; }
    if(npm==='hours'){ NPM.hours = v; return; }
  }
  if(e.target.dataset.npmTasktype!==undefined){
    const i = parseInt(e.target.dataset.npmTasktype,10);
    if(NPM.tasks[i]) NPM.tasks[i].type = e.target.value;
    return;
  }
  if(e.target.dataset.npmTaskattach!==undefined){
    const i = parseInt(e.target.dataset.npmTaskattach,10);
    if(NPM.tasks[i]) NPM.tasks[i].attach = e.target.value;
    return;
  }
  const f = e.target.dataset.filter;
  if(f){ STATE.woFilter[f] = e.target.value; refreshWoTable(); return; }
  if(e.target.dataset.logOrder){ STATE.logOrder = e.target.value; refreshLogList(); return; }
  if(e.target.dataset.alogSort!==undefined){ STATE.alogSort = e.target.value; STATE.alogPage = 1; refreshAlog(); return; }
  if(e.target.dataset.alogPer!==undefined){ STATE.alogPer = parseInt(e.target.value,10)||0; STATE.alogPage = 1; refreshAlog(); return; }
  if(e.target.dataset.setSize!==undefined){ const k=e.target.dataset.kind, v=setView(k); v.size=parseInt(e.target.value,10)||15; v.page=1; refreshSetList(k); return; }
  if(e.target.dataset.clSize!==undefined){ CLV.size = parseInt(e.target.value,10)||15; CLV.page = 1; refreshCl(); return; }
  if(e.target.dataset.tplSiteAdd!==undefined){
    const v = e.target.value;
    if(v && STATE.tplDraft && !STATE.tplDraft.sites.includes(v)){
      readTplDraft();
      if(v==='ALL') STATE.tplDraft.sites = ['ALL'];
      else {
        STATE.tplDraft.sites = STATE.tplDraft.sites.filter(x=>x!=='ALL');
        STATE.tplDraft.sites.push(v);
      }
      repaintTpl();
    }
    return;
  }
  if(e.target.dataset.mcSiteAdd!==undefined){
    const v = e.target.value;
    if(v && !(STATE.mcSites||[]).includes(v)){
      if(v==='All') STATE.mcSites = ['All'];
      else {
        STATE.mcSites = (STATE.mcSites||[]).filter(x=>x!=='All');
        STATE.mcSites.push(v);
      }
      repaintMcSites();
    }
    return;
  }
  if(e.target.id==='pmrFile'){
    const no = e.target.dataset.pmrFile, f = e.target.files && e.target.files[0];
    if(f && no){
      PMR_PICKED[no] = f.name; ATT_PM_PENDING[no] = f;
      const t = e.target.closest('.pmr-urow') && e.target.closest('.pmr-urow').querySelector('.pmr-drop-t');
      if(t) t.textContent = f.name;
    }
    return;
  }
  if(e.target.dataset.pmSize!==undefined){ PMV.size = parseInt(e.target.value,10)||16; PMV.page = 1; refreshPmReg(); return; }
  if(e.target.dataset.cmSize!==undefined){ CMV.size = parseInt(e.target.value,10)||16; CMV.page = 1; refreshCmReg(); return; }
  if(e.target.dataset.spLogSort!==undefined){ STATE.spLogSort = e.target.value; refreshSpLogs(); return; }
  if(e.target.dataset.mcSize!==undefined){
    const t = e.target.dataset.tab;
    MCU[t].size = parseInt(e.target.value,10)||15; MCU[t].page = 1; mcRefresh(); return;
  }
  if(e.target.dataset.accSize!==undefined){ ACC.size=parseInt(e.target.value,10)||15; ACC.page=1; refreshAcc(); return; }
  if(e.target.dataset.accMod!==undefined){ ACC.mod=e.target.value; ACC.page=1; refreshAcc(); return; }
  if(e.target.dataset.accSort!==undefined){ ACC.sort = e.target.value==='Position A-Z'?1:-1; ACC.page=1; refreshAcc(); return; }
});
document.addEventListener('input', e=>{
  if(e.target.dataset.fcQ!==undefined){
    FCV.q = e.target.value; FCV.page = 1;
    clearTimeout(window.__fcq);
    window.__fcq = setTimeout(fcRefreshChips, 120);
    return;
  }
  if(e.target.dataset.schTxt!==undefined){ schTypedDate(e.target, true); return; }
  if(e.target.dataset.schF!==undefined){
    const it = SCHD.items.find(x=>x.k===e.target.dataset.k);
    if(it && e.target.dataset.schF!=='last' && e.target.dataset.schF!=='next') it[e.target.dataset.schF] = e.target.value;
    return;
  }
  if(e.target.dataset.schTf!==undefined && e.target.dataset.schTf==='x'){
    const it = SCHD.items.find(x=>x.k===e.target.dataset.k);
    const i = parseInt(e.target.dataset.i,10);
    if(it && it.tasks[i]) it.tasks[i].x = e.target.value;
    return;
  }
  if(e.target.dataset.maintQ!==undefined){
    MAINT.q[e.target.dataset.maintQ] = e.target.value;
    maintSearchFocus(e.target.dataset.maintQ);
    return;
  }
  if(e.target.dataset.edtTask!==undefined){
    const i = parseInt(e.target.dataset.edtTask,10);
    if(EDT.tasks[i]) EDT.tasks[i].x = e.target.value;
    return;
  }
  if(e.target.dataset.edtTrem!==undefined){
    const i = parseInt(e.target.dataset.edtTrem,10);
    if(EDT.tasks[i]) EDT.tasks[i].remark = e.target.value;
    return;
  }
  if(e.target.dataset.edt==='remarks'){ EDT.remarks = e.target.value; return; }
  if(e.target.dataset.edt==='consumable'){ EDT.consumable = e.target.value; return; }
  if(e.target.dataset.npmTask!==undefined){
    const i = parseInt(e.target.dataset.npmTask,10);
    if(NPM.tasks[i]) NPM.tasks[i].x = e.target.value;
    return;
  }
  if(e.target.dataset.npm==='hours'){ NPM.hours = e.target.value; return; }
  if(e.target.dataset.npm==='date'){ NPM.date = e.target.value; npmSyncCreate(); return; }
  const f = e.target.dataset.filter;
  if(e.target.id==='pvReason'){
    PV.reason = e.target.value;
    const y = document.getElementById('pvYes');
    if(y){ if(PV.reason.trim()) y.removeAttribute('disabled'); else y.setAttribute('disabled',''); }
    return;
  }
  if(e.target.id==='pcReason'){
    PC.reason = e.target.value;
    const y = document.getElementById('pcYes');
    if(y){ if(PC.reason.trim()) y.removeAttribute('disabled'); else y.setAttribute('disabled',''); }
    return;
  }
  if(e.target.dataset.poTask!==undefined && e.target.tagName==='INPUT'){
    const st = PO_DATA[PO_UI.no]; if(st){ (st.tasks[e.target.dataset.poTask] = st.tasks[e.target.dataset.poTask]||{}).v = e.target.value; }
    refreshPoProg(); return;
  }
  if(e.target.dataset.poField!==undefined){
    const st = PO_DATA[PO_UI.no]; if(st) st[e.target.dataset.poField] = e.target.value;
    return;
  }
  if(e.target.dataset.pnQ!==undefined){
    PN.q = e.target.value;
    const m = document.getElementById('pnMenu'), r = pmrFind(PN.no);
    if(m && r) m.innerHTML = pnMenuRows(r);
    return;
  }
  if(e.target.dataset.poTask!==undefined && e.target.tagName!=='INPUT'){
    const st = PO_DATA[PO_UI.no]; if(st){ (st.tasks[e.target.dataset.poTask] = st.tasks[e.target.dataset.poTask]||{}).v = e.target.value; }
    refreshPoProg(); return;
  }
  if(e.target.dataset.poTdate!==undefined){
    const st = PO_DATA[PO_UI.no]; if(st){ (st.tasks[e.target.dataset.poTdate] = st.tasks[e.target.dataset.poTdate]||{}).date = e.target.value; }
    return;
  }
  if(e.target.dataset.poPic!==undefined){
    const f = e.target.files && e.target.files[0], n = e.target.dataset.poPic, no = PO_UI.no;
    if(f && no){
      const fr = new FileReader();
      fr.onload = () => { poState(no).pics[n] = fr.result; storeSoon(); renderKeepScroll(); };
      fr.readAsDataURL(f);
    }
    return;
  }
  if(e.target.dataset.poTuple!==undefined){
    const f = e.target.files && e.target.files[0], i = e.target.dataset.poTuple, st = PO_DATA[PO_UI.no];
    if(f && st){ const o = st.tasks[i] = st.tasks[i]||{}; o.file = f.name; render(); }
    return;
  }
  if(e.target.dataset.comboInp!==undefined){
    const f = e.target.dataset.comboInp, val = e.target.value;
    ANC.q[f] = val;
    ANV[f] = val;
    const list = anComboOptions(f);
    ANC.pend[f] = (val.trim() && !list.some(o=>o.toLowerCase()===val.trim().toLowerCase())) ? val : '';
    if(ANC.open !== f){ ANC.open = f; }
    anSyncCombos();
    anPendHints();
    refreshAnGate();
    return;
  }
  if(e.target.dataset.anDate!==undefined){ anTypedDate(e.target, false); return; }
  if(e.target.dataset.anNative!==undefined){
    ANV[e.target.dataset.anNative] = e.target.value;
    const wrap = e.target.closest('.as-date');
    const txt = wrap ? wrap.querySelector('.as-date-txt') : null;
    if(txt) txt.value = schDmy(e.target.value);
    return;
  }
  if(e.target.dataset.an!==undefined){
    const k = e.target.dataset.an;
    if(k==='files'){
      ANV.files = Array.from(e.target.files||[]).map(f=>f.name);
      const box = document.getElementById('anFiles');
      if(box) box.textContent = ANV.files.length ? ANV.files.join(', ') : 'No files selected';
      return;
    }
    ANV[k] = e.target.value;
    /* System Site decides the locations, the location decides the sections */
    if(k==='site'){ ANV.loc=''; ANV.sec=''; ANC.pend={loc:'',sec:'',grp:ANC.pend.grp}; ANC.q.loc=''; ANC.q.sec=''; render(); return; }
    if(k==='loc'){ ANV.sec=''; render(); return; }
    refreshAnGate(); return;
  }
  if(e.target.dataset.asSize!==undefined){ const s=e.target.dataset.sec; ASU[s].size = parseInt(e.target.value,10)||15; ASU[s].page=1; refreshAs(); return; }
  if(e.target.dataset.alSize!==undefined){ ALV.size = parseInt(e.target.value,10)||16; ALV.page = 1; refreshAl(); return; }
  if(e.target.dataset.alField!==undefined){ ALV.field = e.target.value; ALV.page = 1; ALV.q = ''; refreshAl(); return; }
  if(e.target.dataset.anDate!==undefined){ anTypedDate(e.target, true); return; }
  if(e.target.dataset.an!==undefined && e.target.tagName!=='SELECT'){
    ANV[e.target.dataset.an] = e.target.value; refreshAnGate(); return;
  }
  if(e.target.dataset.pmQ!==undefined){
    PMV.q = e.target.value; PMV.page = 1;
    clearTimeout(window.__pmq);
    window.__pmq = setTimeout(refreshPmReg, 180);
    return;
  }
  if(e.target.dataset.cmQ!==undefined){
    CMV.q = e.target.value; CMV.page = 1;
    clearTimeout(window.__cmq);
    window.__cmq = setTimeout(refreshCmReg, 180);
    return;
  }
  if(e.target.dataset.asQ!==undefined){
    const s = e.target.dataset.sec; ASU[s].q = e.target.value; ASU[s].page = 1;
    clearTimeout(window.__asq);
    window.__asq = setTimeout(refreshAs, 180);
    return;
  }
  if(e.target.dataset.alQ!==undefined){
    ALV.q = e.target.value; ALV.page = 1;
    clearTimeout(window.__alq);
    window.__alq = setTimeout(refreshAlTable, 180);
    return;
  }
  if(e.target.dataset.spLogQ!==undefined){
    STATE.spLogQ = e.target.value;
    clearTimeout(window.__spq);
    window.__spq = setTimeout(refreshSpLogs, 180);
    return;
  }
  if(e.target.dataset.alogQ!==undefined || e.target.dataset.alogRange!==undefined){
    if(e.target.dataset.alogQ!==undefined) STATE.alogQ = e.target.value;
    else STATE.alogRange = e.target.value;
    STATE.alogPage = 1;
    clearTimeout(window.__alogq);
    window.__alogq = setTimeout(refreshAlog, 160);
    return;
  }
  if(e.target.dataset.mcQ!==undefined){
    const t = e.target.dataset.tab;
    MCU[t].q = e.target.value; MCU[t].page = 1;
    clearTimeout(window.__mcq);
    window.__mcq = setTimeout(mcRefresh, 180);
    return;
  }
  if(f){
    STATE.woFilter[f] = e.target.value;
    clearTimeout(window.__fq);
    window.__fq = setTimeout(refreshWoTable, 220);
    return;
  }
  if(e.target.dataset.staffQ!==undefined){
    STATE.staffQ = e.target.value;
    clearTimeout(window.__sfq);
    window.__sfq = setTimeout(refreshStaffBody, 200);
    return;
  }
  if(e.target.dataset.setQ!==undefined){
    const k = e.target.dataset.kind, v = setView(k);
    v.q = e.target.value; v.page = 1;
    clearTimeout(window.__setq);
    window.__setq = setTimeout(()=>refreshSetList(k), 180);
    return;
  }
  if(e.target.dataset.setFind!==undefined){
    STATE.setQ = e.target.value;
    clearTimeout(window.__setfq);
    window.__setfq = setTimeout(refreshSetCards, 180);
    return;
  }
  if(e.target.dataset.clQ!==undefined){
    CLV.q = e.target.value; CLV.page = 1;
    clearTimeout(window.__clq);
    window.__clq = setTimeout(refreshCl, 180);
    return;
  }
  if(e.target.dataset.exQ!==undefined){
    exSearch(e.target.dataset.exQ, e.target.value);
    return;
  }
  if(e.target.dataset.tkQ!==undefined){
    TKV.q = e.target.value; TKV.page = 1;
    clearTimeout(window.__tkq);
    window.__tkq = setTimeout(refreshTk, 160);
    return;
  }
  if(e.target.dataset.gsQ!==undefined){
    STATE.gsQ = e.target.value;
    clearTimeout(window.__gsq);
    window.__gsq = setTimeout(refreshGsBody, 180);
    return;
  }
  if(e.target.dataset.accQ!==undefined){
    ACC.q = e.target.value; ACC.page = 1;
    clearTimeout(window.__accq);
    window.__accq = setTimeout(refreshAcc, 180);
    return;
  }
  if(e.target.dataset.logQ!==undefined){
    STATE.logQ = e.target.value;
    clearTimeout(window.__lfq);
    window.__lfq = setTimeout(refreshLogList, 200);
    return;
  }
  if(e.target.id==='globalSearch'){
    clearTimeout(window.__sq);
    const v = e.target.value;
    window.__sq = setTimeout(()=>openSearch(v), 240);
  }
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ closeSheet(); $('#sidebar').classList.remove('show'); }
});
window.addEventListener('hashchange', render);
/* every change the app makes reaches the browser storage, debounced */
['click','change','input','submit','keyup','paste','drop'].forEach(t=>document.addEventListener(t, storeSoon, true));
window.addEventListener('pagehide', storeFlush);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') storeSave(); });
setInterval(storeSave, 8000);
/* ---------------- persistence ----------------
   Everything the app lets you change is kept in this browser, so a reload, a
   closed tab or the next session carries on where you left off.

   How it works: instead of a hand-picked list of fields, the whole data model is
   snapshotted and only the containers that actually differ from the seed are
   stored ("deltas"). That makes persistence complete by construction — any
   screen that changes a value is covered — and it keeps new seed data coming
   through in later builds, because untouched containers are simply not stored.
   The payload is gzipped (a 1.6 MB PM register becomes ~200 KB) and storage is
   optional: if it is missing or full the app keeps working in memory only.
*/
const STORE_KEY  = 'mcube-cmms:state:v1';
const STORE_TAIL = 'mcube-cmms:state:tail';
const STORE_VERSION = 1;

/* ---------------- Cloudflare backend ----------------
   In the WordPress plugin everything lived in this browser: the state snapshot in
   localStorage and attachment bytes in IndexedDB. The standalone build keeps the
   payload shape exactly as it is (one gzipped delta snapshot) but stores it in R2
   through /api, and the browser copy becomes a cache: the app still paints
   instantly, and still works if the network blips.
*/
const CLOUD = (typeof window !== 'undefined' && window.MCUBE_CLOUD) || {};
const CLOUD_ON = (CLOUD.mode || 'on') !== 'off';
const CLOUD_API = (CLOUD.api || '/api').replace(/\/$/, '');
let cloudVersion = 0;          /* version of the R2 snapshot this tab has seen */
let cloudAt = 0;
let cloudUser = null;          /* the signed-in account, as the Worker described it */
let cloudTimer = null;
let cloudSaving = false;
let cloudQueued = null;        /* deltas waiting for the next push */
let cloudRetry = 0;
let cloudFileWarned = false;
let cloudStaleNoted = 0;
let cloudAuthMode = 'password';   /* 'password' | 'access' — set from /auth/me */
let cloudMinPw = 8;               /* the server tells us how long a password must be */
let cloudSigningOut = false;   /* stops the unload handlers re-caching after logout */

function cloudPath(p){ return CLOUD_API + p; }
async function cloudFetch(path, opts){
  const o = Object.assign({ credentials:'same-origin', cache:'no-store' }, opts || {});
  const res = await fetch(cloudPath(path), o);
  if(res.status === 401) cloudSessionLost();
  return res;
}
function cloudSessionLost(){
  if(!cloudUser && !AUTH.user) return;
  cloudUser = null;
  AUTH.user = ''; AUTH.temp = false; AUTH.at = ''; AUTH.ghost = null;
  try{ renderSignIn(); }catch(err){}
}
function cloudApplyUser(u){
  cloudUser = u || null;
  if(!u){ AUTH.user = ''; AUTH.temp = false; AUTH.ghost = null; return; }
  AUTH.user = u.staff || u.username;
  AUTH.temp = !!u.mustChange;
  AUTH.at = new Date().toISOString();
  /* accounts can exist without a row in the demo staff register, so carry the
     display fields with the session instead of requiring one */
  AUTH.ghost = { name:u.name || u.username, nick:'', username:AUTH.user, position:u.position || 'User',
    dept:u.dept || 'CMMS', email:'', status:'Active', role:u.role || 'member' };
  AUTH.pwd = {};                      /* passwords live on the server now */
}
async function cloudSession(){
  if(!CLOUD_ON) return true;
  try{
    const res = await cloudFetch('/auth/me');
    if(!res.ok){ cloudApplyUser(null); return false; }
    const data = await res.json();
    cloudAuthMode = (data && data.mode) || 'password';
    cloudMinPw = Number(data && data.minPassword) || 8;
    if(!data || !data.user){ cloudApplyUser(null); return false; }
    cloudApplyUser(data.user);
    return true;
  }catch(err){ return false; }
}
async function cloudHydrate(){
  if(!CLOUD_ON) return false;
  try{
    const res = await cloudFetch('/state');
    if(!res.ok) return false;
    const data = await res.json();
    cloudVersion = Number(data.version) || 0;
    cloudAt = Number(data.at) || 0;
    const d = (data.d && typeof data.d === 'object') ? data.d : {};
    delete d.AUTH;                    /* who is signed in is per-browser, never shared */
    try{
      localStorage.setItem(STORE_KEY, JSON.stringify({ v:STORE_VERSION, at:cloudAt || Date.now(), enc:'json', d }));
    }catch(err){}
    return true;
  }catch(err){ return false; }
}
function cloudDelta(payload){
  const d = (payload && payload.d && typeof payload.d === 'object') ? payload.d : {};
  const out = {};
  for(const k in d){ if(k !== 'AUTH' && typeof d[k] === 'string') out[k] = d[k]; }
  return out;
}
function cloudQueueSave(payload){
  if(!CLOUD_ON || !cloudUser || cloudSigningOut) return;
  const d = cloudDelta(payload);
  if(!Object.keys(d).length) return;
  cloudQueued = Object.assign(cloudQueued || {}, d);
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(cloudSaveNow, 900);
}
async function cloudSaveNow(){
  if(!CLOUD_ON || !cloudUser) return true;
  const d = cloudQueued;
  if(!d) return true;
  cloudQueued = null;
  if(cloudSaving){ cloudQueued = Object.assign(d, cloudQueued || {}); return true; }
  cloudSaving = true;
  let ok = false;
  try{
    const res = await cloudFetch('/state', { method:'PUT', headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ baseVersion: cloudVersion, at: Date.now(), d }) });
    if(res.ok){
      const data = await res.json().catch(()=>({}));
      cloudVersion = Number(data.version) || cloudVersion;
      cloudAt = Number(data.at) || Date.now();
      cloudRetry = 0;
      ok = true;
      if(data.stale) cloudNoteStale();
    }else if(res.status >= 500 || res.status === 429){
      cloudQueued = Object.assign(d, cloudQueued || {});
      cloudScheduleRetry();
    }
  }catch(err){
    cloudQueued = Object.assign(d, cloudQueued || {});
    cloudScheduleRetry();
  }
  cloudSaving = false;
  return ok;
}
function cloudScheduleRetry(){
  cloudRetry = Math.min(cloudRetry + 1, 5);
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(cloudSaveNow, 2000 * Math.pow(2, cloudRetry));
}
function cloudNoteStale(){
  const now = Date.now();
  if(now - cloudStaleNoted < 120000) return;
  cloudStaleNoted = now;
  try{ toast('Someone else saved into this workspace — reload to pick up their changes'); }catch(err){}
}
function cloudFileWarn(){
  if(cloudFileWarned) return;
  cloudFileWarned = true;
  try{ toast('Attachment kept in this browser only — it could not be uploaded to the server'); }catch(err){}
}
/* last chance to get a queued change out of the tab */
window.addEventListener('pagehide', ()=>{
  if(!CLOUD_ON || !cloudUser || !cloudQueued || cloudSigningOut) return;
  try{
    fetch(cloudPath('/state'), { method:'PUT', keepalive:true, credentials:'same-origin',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ baseVersion: cloudVersion, at: Date.now(), d: cloudQueued }) });
    cloudQueued = null;
  }catch(err){}
});
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState === 'hidden') cloudSaveNow(); });
/* staff administration activity (add / edit / delete) — powers Administration > Logs.
   Declared here, before storeRefs, so it is part of the synced state from boot. */
var STAFF_ACTIVITY = [];
const storeRefs = () => ({
  ACC, ACCESS_TIERS, ACC_LVL, ACC_MODULES, ACC_SETS, ADMIN_LOG, STAFF_ACTIVITY,
  ADV, ALERTS, ALV, AL_FIELDS, AL_GROUPS, AL_LEVELS,
  AL_LOCS, AL_OTHER, AL_PRE, AL_PREFIX_GROUP, AL_SECS, AL_SITE_CYCLE,
  AL_SITE_NAMES, ANC, ANV, AN_KIND, AN_REQ,
  ASSETS, ASSET_LOGS, ASSET_META, ASSET_ROWS, ASSET_ST, ASU, AS_LABEL, AS_ROWS, AS_SEQ,
  SCH_DATA, FC_ROWS, AS_TABS, AS_TAB_LABEL, ATTACH_OPTS, ATTENTION, AUDIT, AUTH, USIG, PM_LOG,
  CATEGORIES, CLV, CL_GEN, CL_IMG,
  CRUMB_HOME, CRUMB_LINK, DEFAULT_SEC, DEPARTMENTS, DOC_META, EDT,
  EMP_TYPES, FLOW, FLOW_NOTE, FREQS, GS_SEC, GS_SITES,
  GS_VARS, GS_WELCOME, LOCATIONS, MCU, MCU_TABS, MC_ACTIONS,
  MC_ACTIONSR, MC_CLIENTS, MC_COLS, MC_LABEL, MC_PARTS, MC_PART_NAMES,
  MC_PROBLEMS, MC_PROBLEMSR, MC_REFS, MC_ROWS, MC_SCOPES, MC_SCOPESR,
  MC_SIDED, MC_STATUS, MC_VEHICLES, METERS, MODULES, MON,
  NA_TABS, NPM, NPM_RESET, OPTION_SETS, OPT_TYPE_LABEL,
  OPT_TYPE_PREFIX, PC, PC_RESET, PERM_SECTIONS, PMR_PICKED,
  PMR_TIP, PMR_UPDATES, PMV, PM_ACTION_KIDS,
  PM_BOOK, PM_DAYS, PM_GRPS, PM_LOCS, PM_ORDER, PM_ROWS, CM_BOOK,
  PM_SCHEDS, PM_SECS, PM_SITES, PM_SLA_CLOSED, PM_SLA_KEY, PM_SLA_VAL,
  PM_ST, PM_ST_CYCLE, PM_ST_GROUPS, PM_TECHS, PM_USER, PN,
  PN_FLOW, PN_MAX, POSITIONS, PO_DATA, PO_TIMERS, PO_UI,
  PV, PV_RESET, RECENT_CHANGES, SCHEDULES, SECTIONS, SET_DEPARTMENTS,
  SET_KINDS, SET_LOGS, SET_MODULES, SET_OVER_CARDS, SET_POSITIONS, SET_SITES,
  SET_TABS, SET_VIEW, SF_GROUPS, SF_STORE, SF_TABS, SITES,
  SITE_CODES, SITE_LABEL, SP_SITE_NAME, ST, STAFF, STAFF_COLS,
  STATE, STRUCT_ROWS, TASKS, TASK_POOL, TASK_TYPES, TEMPLATES,
  TINT_BAD, TINT_BRAND, TINT_INFO, TINT_OK, TINT_WARN, TODAY,
  TOG_DEFAULTS, TYPE_META, VIEWS, WCRS, WIRS, WOS,
  WO_TABS, assetOf, esc, icon, initials, internalStaff,
  lastNavKey, lastRoute, mcNameRows, mcView, openWos, pendingActions,
  sigDrawn, siteLabel, siteOf, span_ok,
  ANED, ANV_DRAFT,
});
/* the containers that are re-bound rather than mutated need an assignment */
const storeAssign = { AS_SEQ: v=>{ AS_SEQ = v; }, AS_ROWS: v=>{ AS_ROWS = v; },
  TASKS: v=>{ TASKS = v; },
  lastRoute: v=>{ lastRoute = v; }, sigDrawn: v=>{ sigDrawn = v; } };

function storeEncode(v){
  if(v instanceof Set) return {__set:[...v]};
  if(Array.isArray(v)) return v.map(storeEncode);
  if(v && typeof v==='object'){ const o={}; for(const k in v) o[k]=storeEncode(v[k]); return o; }
  return v;
}
function storeDecode(v){
  if(Array.isArray(v)) return v.map(storeDecode);
  if(v && typeof v==='object'){
    if(Array.isArray(v.__set)) return new Set(v.__set.map(storeDecode));
    const o={}; for(const k in v) o[k]=storeDecode(v[k]); return o;
  }
  return v;
}
function storeRevive(target, value){
  if(target instanceof Set){ target.clear(); if(value instanceof Set) value.forEach(x=>target.add(x)); return; }
  if(Array.isArray(target)){ if(!Array.isArray(value)) return; target.length=0; value.forEach(x=>target.push(x)); return; }
  if(target && typeof target==='object' && value && typeof value==='object'){
    Object.keys(target).forEach(k=>{ if(!(k in value)) delete target[k]; });
    Object.keys(value).forEach(k=>{ target[k]=value[k]; });
  }
}
let storeBase = null;        // per-container JSON as it stood when the page opened
let storeSaved = {};         // per-container JSON as last written to storage
let storeKept = {};          // deltas already in storage, carried forward on save
const storeIsData = v => v && typeof v === 'object';
/* one serialization pass over the whole data model */
function storeSerial(){
  const refs = storeRefs(), all = {};
  for(const k in refs){
    if(!storeIsData(refs[k])) continue;
    try{ all[k] = JSON.stringify(storeEncode(refs[k])); }catch(e){}
  }
  return all;
}
function storeRebase(){
  const all = storeSerial();
  storeBase = all;      // what the page opened with
  storeSaved = all;     // what is already on disk
}
function storeSnapshot(){
  const all = storeSerial(), d = Object.assign({}, storeKept);
  for(const k in all){
    if(Object.prototype.hasOwnProperty.call(storeKept, k)){
      // already on disk: keep it as it is unless it changed since that write
      if(all[k] !== storeKept[k]) d[k] = all[k];
    }else if(all[k] !== storeBase[k]){
      d[k] = all[k];                       // changed since the page opened
    }
  }
  return {json:JSON.stringify({v:STORE_VERSION, at:Date.now(), d}), d, all};
}
function storeApply(d){
  const refs = storeRefs();
  for(const k in d){
    if(!(k in refs)) continue;
    let val;
    try{ val = storeDecode(JSON.parse(d[k])); }catch(e){ continue; }
    if(Object.prototype.hasOwnProperty.call(storeAssign, k)) storeAssign[k](val);
    else storeRevive(refs[k], val);
  }
  /* the four Work Order Template lists are seeded from the client's sheet */
  try{ tplSeedWorkOrders(); }catch(e){}
}
function storeB64(u8){
  let s=''; const CH=8192;
  for(let i=0;i<u8.length;i+=CH) s += String.fromCharCode.apply(null, u8.subarray(i,i+CH));
  return btoa(s);
}
function storeUnb64(b64){
  const s = atob(b64), u8 = new Uint8Array(s.length);
  for(let i=0;i<s.length;i++) u8[i] = s.charCodeAt(i);
  return u8;
}
let storeLast=null, storeTimer=null, storeBusy=false, storeAgain=false;
function storeWrite(payload, delta){
  /* The browser copy is the cache; the shared copy in R2 is the source of truth.
     `payload` is the localStorage form (which may be gzipped base64), while R2
     always takes the plain delta map, so only `delta` is sent.

     Nothing is written while signed out: a signed-out or anonymous browser must
     not accumulate a workspace cache, which is also what makes "log out" mean
     something on a shared machine. */
  if(cloudSigningOut) return true;
  if(CLOUD_ON && !cloudUser) return true;
  let ok = false;
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(payload)); ok = true; }catch(e){}
  try{ if(delta) cloudQueueSave({ d: delta }); }catch(e){}
  return ok || CLOUD_ON;
}
async function storeSave(){
  if(storeBusy){ storeAgain = true; return; }
  storeBusy = true;
  try{
    const snap = storeSnapshot();
    if(snap.json === storeLast){ storeBusy=false; return; }
    let payload = {v:STORE_VERSION, at:Date.now(), enc:'json', d:snap.json && JSON.parse(snap.json).d};
    if(typeof CompressionStream === 'function'){
      try{
        const buf = await new Response(
          new Blob([new TextEncoder().encode(snap.json)]).stream().pipeThrough(new CompressionStream('gzip'))
        ).arrayBuffer();
        payload = {v:STORE_VERSION, at:Date.now(), enc:'gz', d:storeB64(new Uint8Array(buf))};
      }catch(e){ /* keep the plain json */ }
    }
    if(storeWrite(payload, snap.d)){
      storeLast = snap.json; storeKept = snap.d; storeSaved = snap.all;
      try{ localStorage.removeItem(STORE_TAIL); }catch(e){}
    }
  }catch(e){ /* storage unavailable — keep working in memory */ }
  storeBusy = false;
  if(storeAgain){ storeAgain = false; storeSave(); }
}
/* last chance on unload: compression is async, so write just the containers that
   changed since the last save into a small overlay the next load folds in */
function storeFlush(){
  try{
    const all = storeSerial(), d = {};
    for(const k in all) if(all[k] !== storeSaved[k]) d[k] = all[k];
    if(!Object.keys(d).length) return;
    if(!cloudSigningOut && !(CLOUD_ON && !cloudUser)){
      try{ localStorage.setItem(STORE_TAIL, JSON.stringify({v:STORE_VERSION, at:Date.now(), d})); }catch(e){}
    }
    if(!cloudSigningOut) try{ cloudQueueSave({ d }); }catch(e){}   /* the change set still has to reach R2 */
  }catch(e){}
}
function storeSoon(){ clearTimeout(storeTimer); storeTimer = setTimeout(storeSave, 500); }
async function storeLoad(){
  if(CLOUD_ON){
    /* no session, no data: the sign-in gate takes over */
    const signedIn = await cloudSession();
    if(!signedIn) return false;
    /* pull the shared snapshot into the cache so the code below runs unchanged */
    await cloudHydrate();
  }
  let raw=null;
  try{ raw = localStorage.getItem(STORE_KEY); }catch(e){ return false; }
  if(new URLSearchParams(location.search).get('mcube_reset')){
    try{ localStorage.removeItem(STORE_KEY); localStorage.removeItem(STORE_TAIL); }catch(e){}
    return false;
  }
  let applied = false;
  if(raw) applied = await storeApplyStored(raw);
  return storeTail() || applied;
}
async function storeApplyStored(raw){
  try{
    const p = JSON.parse(raw);
    if(!p || p.v !== STORE_VERSION || !p.d) return false;
    if(p.enc === 'gz'){
      if(typeof DecompressionStream !== 'function') return false;
      const buf = await new Response(
        new Blob([storeUnb64(p.d)]).stream().pipeThrough(new DecompressionStream('gzip'))
      ).arrayBuffer();
      const inner = JSON.parse(new TextDecoder().decode(buf));
      storeKept = inner.d || {};
    }else{
      storeKept = typeof p.d === 'string' ? (JSON.parse(p.d).d || {}) : (p.d || {});
    }
    storeApply(storeKept);
    return true;
  }catch(e){ storeKept = {}; return false; }
}
/* the overlay written when a page was closed mid-save */
function storeTail(){
  try{
    const raw = localStorage.getItem(STORE_TAIL);
    if(!raw) return false;
    const p = JSON.parse(raw);
    if(p && p.v === STORE_VERSION && p.d){
      storeApply(p.d);
      Object.assign(storeKept, p.d);
    }
    localStorage.removeItem(STORE_TAIL);
    return true;
  }catch(e){ return false; }
}
/* back to the demo data: mcubeStore.reset() in the console, or &mcube_reset=1 */
window.mcubeStore = {
  reset(){
    if(CLOUD_ON && cloudUser){
      return cloudFetch('/state', { method:'DELETE' }).then(res=>{
        if(!res.ok) throw new Error(res.status === 403 ? 'Only an administrator can reset the shared workspace.' : 'The workspace could not be reset.');
        try{ localStorage.removeItem(STORE_KEY); localStorage.removeItem(STORE_TAIL); }catch(e){}
        location.reload();
      }).catch(err=>{ toast(err.message || 'Could not reset the workspace'); });
    }
    try{ localStorage.removeItem(STORE_KEY); }catch(e){}
    location.reload();
  },
  save(){ return storeSave(); },
  export(){ try{ return localStorage.getItem(STORE_KEY) || ''; }catch(e){ return ''; } },
  load(json){
    /* keep the local cache and push the same snapshot to the server */
    try{ localStorage.setItem(STORE_KEY, json); }catch(e){}
    try{
      const p = JSON.parse(json);
      if(p && p.d) cloudQueueSave({ d: p.d });
    }catch(e){}
    location.reload();
  },
  size(){ try{ return (localStorage.getItem(STORE_KEY)||'').length; }catch(e){ return -1; } },
  /* what the R2 side is doing right now */
  cloud(){
    return { enabled:CLOUD_ON, signedIn:!!cloudUser, user:cloudUser && cloudUser.username,
      version:cloudVersion, at:cloudAt, pending:cloudQueued ? Object.keys(cloudQueued) : [],
      flush:()=>cloudSaveNow(), reload:()=>cloudHydrate().then(r=>{ if(r) location.reload(); return r; }) };
  }
};

/* ---------- snapshot repair ----------
   A snapshot written by an older build can predate whole data keys (AS_ROWS.sched arrived in 1.5.6)
   and can carry stale copies of code tables. Restoring either one used to leave the page looking
   broken: the tab was drawn, the click landed, and the render threw on a key that no longer existed. */
let MC_HEALED = 0;
function storeStaticSeed(){
  const seed = { statics:{}, rows:null, mc:null };
  try{ seed.statics = { AS_TABS, AS_TAB_LABEL, MCU_TABS, MC_SIDED, MC_COLS, MC_LABEL, AN_REQ, AN_KIND,
    MODULES, AL_FIELDS, AL_GROUPS, AL_LEVELS, AL_LOCS, AL_SECS, AL_SITE_CYCLE, AL_SITE_NAMES,
    AL_PRE, AL_PREFIX_GROUP, NA_TABS, MON, FREQS, CRUMB_HOME, CRUMB_LINK, PERM_SECTIONS,
    AS_LABEL, OPT_TYPE_LABEL, OPT_TYPE_PREFIX }; }catch(err){}
  try{ seed.statics = JSON.parse(JSON.stringify(seed.statics)); }catch(err){}
  try{ seed.rows = JSON.parse(JSON.stringify(AS_ROWS)); }catch(err){}
  try{ seed.mc = JSON.parse(JSON.stringify(MC_ROWS)); }catch(err){}
  try{ seed.asTabs = AS_TABS.map(t=>t[0]); }catch(err){}
  try{ seed.mcTabs = MCU_TABS.map(t=>t[0]); }catch(err){}
  return seed;
}
function storeHeal(seed){
  if(!seed) return 0;
  const refs = storeRefs();
  /* 1. the code's own tables win — a snapshot can never shrink a tab bar or a column list */
  Object.keys(seed.statics).forEach(k=>{
    const ref = refs[k];
    if(!ref || typeof ref !== 'object') return;
    try{ storeRevive(ref, seed.statics[k]); }catch(err){}
  });
  /* 2. data keys added by a later build are seeded when the snapshot predates them */
  let fixed = 0;
  Object.keys(seed.rows || {}).forEach(k=>{ if(!AS_ROWS[k]){ AS_ROWS[k] = seed.rows[k]; fixed++; } });
  Object.keys(seed.mc || {}).forEach(k=>{ if(!MC_ROWS[k]){ MC_ROWS[k] = seed.mc[k]; fixed++; } });
  /* 3. a snapshot from before a section existed has no view/state object for it */
  (seed.asTabs || []).forEach(k=>{ if(!ASU[k] || typeof ASU[k] !== 'object'){ ASU[k] = asView(); fixed++; } });
  (seed.mcTabs || []).forEach(k=>{ if(!MCU[k] || typeof MCU[k] !== 'object'){ MCU[k] = mcView(); fixed++; } });
  MC_HEALED = fixed;
  return fixed;
}
function boot(){
  const start = () => {
    alResetStaleStamps();                // stamps from older builds go back to the demo dates
    try{ authAutoStart(); }catch(err){}   // the automated suites sign themselves in
    storeRebase();                       // baseline = state right after loading

    renderSidebar();
    if(!location.hash){ location.hash = '#/dashboard/overview'; }
    /* when the app runs inside the admin frame, the host page owns the visible URL */
    try{
      if(window.top !== window.self){
        const ph = window.parent.location.hash;
        if(ph && ph !== location.hash){ location.hash = ph; }
        window.parent.addEventListener('hashchange', ()=>{
          try{ const h = window.parent.location.hash; if(h && h !== location.hash) location.hash = h; }catch(err){}
        });
      }
    }catch(err){}
    render();
  };
  const seed = storeStaticSeed();          // captured before any snapshot is applied
  const after = () => {
    try{ storeHeal(seed); }catch(err){}
    try{ alHealRows(); }catch(err){}          /* every asset in the register is on the list */
    try{ pmBookSweep(); }catch(err){}         /* no bookmark points at a row that is not listed */
    try{ fcSweepView(fcSweep()); }catch(err){}  /* the schedule clock catches up on this visit */
    start();
  };
  Promise.resolve().then(storeLoad).catch(()=>false).then(after, after);
}
boot();

/* ---------------- clean-sheet helpers ----------------
 * The plugin shipped its dashboard, profile sheet and import log with invented
 * figures typed into the templates. These read the workspace instead, and say so
 * plainly when there is nothing yet. */
function todayShort(){
  try { return new Date().toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short', year:'numeric' }); }
  catch (e) { return ''; }
}
function ppmDonut(){
  const all = WOS.filter(w => w.type === 'PM');
  const done = all.filter(w => ['verify','confirm','ack'].includes(w.status)).length;
  const pct = all.length ? Math.round(done / all.length * 100) : 0;
  const note = all.length
    ? 'PM work orders completed.<br><b style="color:var(--ink)">' + done + ' of ' + all.length + '</b> PM jobs.'
    : 'No PM work orders yet.<br><b style="color:var(--ink)">Compliance</b> appears once work is completed.';
  return donut(pct, note, span_ok());
}
function overdueNote(){
  const late = SCHEDULES.filter(s => daysFrom(s.next) < 0).sort((a, b) => daysFrom(a.next) - daysFrom(b.next));
  if (!late.length) return '<span class="muted">nothing overdue</span>';
  const w = late[0];
  return '<span class="muted">' + esc(w.asset || '') + ' · ' + Math.abs(daysFrom(w.next)) + ' days</span>';
}
function todayFeed(){
  const rows = (typeof AUDIT !== 'undefined' && Array.isArray(AUDIT)) ? AUDIT.slice(0, 4) : [];
  if (!rows.length) return '<div class="muted" style="font-size:12px;padding:2px 0">Nothing logged yet — activity appears here as your team works.</div>';
  return rows.map(r => '<div class="tl-item"><b>' + esc(r.at || '') + (r.obj ? ' · ' + esc(r.obj) : '') + '</b><span>' + esc(r.det || r.act || '') + '</span></div>').join('');
}
function importsRows(){
  const rows = (typeof RECENT_CHANGES !== 'undefined' && Array.isArray(RECENT_CHANGES)) ? [] : [];
  if (!rows.length) return '<tr><td colspan="7" class="muted" style="padding:14px 12px">No imports yet. Files you upload appear here.</td></tr>';
  return '';
}

/* ---------------- Add New Staff, actually ----------------
 * The plugin's "Add" button only popped a toast ("User created — invite email
 * queued") and navigated away; nothing was written. This reads the form, appends a
 * real STAFF record and saves it to the workspace. */
function sfaStaffField(label){
  const want = String(label).toLowerCase();
  const rows = [...document.querySelectorAll('#view .frow')];
  for (const r of rows) {
    const lab = r.querySelector('label');
    if (!lab) continue;
    const first = (lab.innerText || '').split('\n')[0].replace(/\*/g, '').trim().toLowerCase();
    if (first === want) return r.querySelector('input, select, textarea');
  }
  return null;
}
function sfaStaffValue(label){
  const el = sfaStaffField(label);
  if (!el) return '';
  const v = String(el.value == null ? '' : el.value).trim();
  return v === '--' ? '' : v;
}
function sfaTierFor(position){
  const p = String(position || '').toLowerCase();
  if (p === 'client') return 'Client';
  if (p.indexOf('technician') >= 0 || p.indexOf('intern') >= 0) return 'Technician';
  return 'Executive';
}
function sfaAddStaff(){
  const name = sfaStaffValue('Name');
  const username = sfaStaffValue('Username') || String(name).toLowerCase().replace(/[^a-z0-9]+/g, '.');
  const email = sfaStaffValue('Email');
  const missing = [];
  if (!name) missing.push('Name');
  if (!username) missing.push('Username');
  if (!email) missing.push('Email');
  if (missing.length) { toast('Please fill: ' + missing.join(', ')); return; }
  const dupUser = sfaUniqIssue('username', username, null);
  if (dupUser) { toast(dupUser); return; }
  const dupId = sfaUniqIssue('userid', sfaStaffValue('User ID'), null);
  if (dupId) { toast(dupId); return; }
  const site = sfaStaffValue('Site') || (typeof SITE_CODES !== 'undefined' && SITE_CODES[0]) || 'HQ';
  /* User System Site is a multi-select now: every ticked site goes into access[] */
  const ticked = [...document.querySelectorAll('#view input[data-sfa-site]')]
    .filter(n => n.type === 'hidden' || n.checked).map(n => n.value || n.dataset.sfaSite)
    .filter(Boolean);
  const position = sfaStaffValue('Position') === 'None' ? '' : sfaStaffValue('Position');
  const row = {
    name: name,
    nick: sfaStaffValue('Nickname') || name.split(' ')[0],
    username: username,
    nric: sfaStaffValue('NRIC'),
    userId: sfaStaffValue('User ID'),
    site: site,
    dept: sfaStaffValue('Department'),
    position: position,
    email: email,
    contact: sfaStaffValue('Contact'),
    emergency: sfaStaffValue('Emergency Contact'),
    gender: sfaStaffValue('Gender'),
    emp: sfaStaffValue('Employment') || 'Permanent',
    status: sfaStaffValue('Status') || 'Active',
    tier: sfaTierFor(position),
    access: ticked.length ? ticked : [site],
    dateJoin: sfaStaffValue('Date Join') || new Date().toISOString().slice(0, 10),
  };
  STAFF.push(row);
  sfaActivity('add', name, username, sfaActivityLines(row));
  if (Array.isArray(PM_TECHS) && PM_TECHS.indexOf(name) < 0) PM_TECHS.push(name);
  toast('Staff added — ' + name);
  (async () => {
    try {
      await storeSave();
      toast('Saved — ' + name + ' is on the register');
    } catch (e) {
      toast('Could not save ' + name + ': ' + e.message);
    }
  })();
  location.hash = '#/administration/staff';
}

/* ---------------- NRIC live format ----------------
 * Typing shows xxxxxx-xx-xxxx. The earlier version re-formatted on every
 * keystroke, so backspacing a hyphen put it straight back and the field felt
 * stuck. This version works on the digits only and lets deletions through:
 * deleting a separator takes the digit in front of it, and the caret is kept
 * where you were typing rather than jumping to the end. */
function nricFormat(digits) {
  let out = digits.slice(0, 6);
  if (digits.length > 6) out += '-' + digits.slice(6, 8);
  if (digits.length > 8) out += '-' + digits.slice(8, 12);
  return out;
}

function nricCaretFor(str, digitIndex) {
  if (digitIndex <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= '0' && str[i] <= '9') {
      seen++;
      if (seen === digitIndex) return i + 1;
    }
  }
  return str.length;
}

document.addEventListener('input', function (ev) {
  const el = ev.target;
  if (!el || el.tagName !== 'INPUT' || !el.closest) return;
  const row = el.closest('#view .frow');
  if (!row) return;
  const lab = row.querySelector('label');
  if (!lab) return;
  const name = (lab.innerText || '').split('\n')[0].replace(/\*/g, '').trim().toLowerCase();
  if (name !== 'nric') return;

  const deleting = String(ev.inputType || '').indexOf('delete') === 0;
  const caret = el.selectionStart == null ? el.value.length : el.selectionStart;
  let digitsBefore = el.value.slice(0, caret).replace(/\D/g, '').length;

  let digits = el.value.replace(/\D/g, '').slice(0, 12);
  const prev = el.dataset.nricDigits || '';

  /* only a hyphen was removed — take the digit in front of it so Backspace
   * always removes something you can see */
  if (deleting && digits === prev && digits.length) {
    digits = digits.slice(0, -1);
    if (digitsBefore > digits.length) digitsBefore = digits.length;
  }

  const next = nricFormat(digits);
  el.dataset.nricDigits = digits;
  if (next === el.value) return;

  el.value = next;
  const pos = nricCaretFor(next, digitsBefore);
  try { el.setSelectionRange(pos, pos); } catch (e) {}
});

/* ---------------- User System Site: dropdown that takes several sites ----------------
 * A plain select cannot hold more than one value without a modifier key, and the
 * plugin's "two entries" workaround meant the same person had to be added twice.
 * This renders a select-shaped button; the open panel lists every site and each
 * click toggles it. Selected sites are kept in sfaSitePick and mirrored into
 * hidden inputs so sfaAddStaff() reads them exactly as before. */
var sfaSitePick = [];
var sfaSitePickHash = null;

function sfaSiteLabelOf(code) {
  try { return siteLabel(code); } catch (e) { return code; }
}

function sfaSiteSummary() {
  return sfaSitePick.length ? sfaSitePick.join(', ') : 'Select User System Site';
}

/* repaint the control in place after a click, without re-rendering the page */
function sfaSiteRender() {
  const box = document.querySelector('#view .sfa-msel');
  if (!box) return;
  const txt = box.querySelector('.sfa-msel-txt');
  if (txt) {
    txt.textContent = sfaSiteSummary();
    txt.classList.toggle('ph', !sfaSitePick.length);
  }
  [...box.querySelectorAll('.sfa-msel-opt')].forEach(n => {
    n.classList.toggle('on', sfaSitePick.indexOf(n.dataset.site) >= 0);
  });
  const holder = box.querySelector('.sfa-msel-holder');
  if (holder) holder.innerHTML = sfaSitePick.map(c => `<input type="hidden" data-sfa-site value="${esc(c)}">`).join('');
}

/* The page re-renders on unrelated clicks, which throws away the DOM — so the
 * picks live in sfaSitePick and every fresh render is painted from it. Leaving
 * the form is what clears it. */
function sfaSiteSelectHtml() {
  const h = location.hash || '';
  if (h !== sfaSitePickHash) { sfaSitePickHash = h; sfaSitePick = []; }
  const list = (typeof SITES !== 'undefined' ? SITES : []).map(x => {
    const on = sfaSitePick.indexOf(x.code) >= 0 ? ' on' : '';
    return `<div class="sfa-msel-opt${on}" data-site="${esc(x.code)}"><span class="dot"></span>${esc(sfaSiteLabelOf(x.code))}</div>`;
  }).join('');
  const hidden = sfaSitePick.map(c => `<input type="hidden" data-sfa-site value="${esc(c)}">`).join('');
  return `<div class="sfa-msel">
      <button type="button" class="inp sfa-msel-btn" data-sfa-msel-btn>
        <span class="sfa-msel-txt${sfaSitePick.length ? '' : ' ph'}">${esc(sfaSiteSummary())}</span>
        ${icon('down', 'i')}
      </button>
      <div class="sfa-msel-pop">${list}</div>
      <div class="sfa-msel-holder">${hidden}</div>
    </div>`;
}

document.addEventListener('click', function (ev) {
  const t = ev.target;
  if (!t || !t.closest) return;

  /* close the dialog */
  if (t.closest('[data-sfa-close]')) { sfaCloseModal(); return; }
  if (t.classList && t.classList.contains('sfa-modal-bg')) { sfaCloseModal(); return; }

  /* dropdown itself */
  if (t.closest('[data-sfa-msel-btn]')) {
    const box = t.closest('.sfa-msel');
    if (box) box.classList.toggle('open');
    return;
  }
  const opt = t.closest('.sfa-msel-opt');
  if (opt && opt.dataset.site) {
    const i = sfaSitePick.indexOf(opt.dataset.site);
    if (i >= 0) sfaSitePick.splice(i, 1); else sfaSitePick.push(opt.dataset.site);
    sfaSiteRender();
    return;
  }
  document.querySelectorAll('#view .sfa-msel.open').forEach(n => n.classList.remove('open'));
});

document.addEventListener('keydown', function (ev) {
  if (ev.key === 'Escape') { sfaCloseModal(); document.querySelectorAll('#view .sfa-msel.open').forEach(n => n.classList.remove('open')); }
});

/* ---------------- centred dialog ---------------- */
function sfaOpenModal(title, body, foot) {
  sfaCloseModal();
  const bg = document.createElement('div');
  bg.className = 'sfa-modal-bg';
  bg.innerHTML = `<div class="sfa-modal" role="dialog" aria-modal="true">
      <div class="sfa-modal-h"><h3>${esc(title)}</h3></div>
      <div class="sfa-modal-b">${body}</div>
      <div class="sfa-modal-f">${foot}</div>
    </div>`;
  document.body.appendChild(bg);
  return bg;
}

function sfaCloseModal() {
  document.querySelectorAll('.sfa-modal-bg').forEach(n => n.remove());
}

function sfaAskDeleteStaff(id){
  const s = spStaff(id);
  if (!s) { toast('That staff record no longer exists'); return; }
  const assigned = (typeof WOS !== 'undefined' ? WOS : []).filter(w => w.assign === s.name).length;
  sfaOpenModal('Delete staff record', `
    <p class="muted" style="font-size:12.5px;margin-bottom:6px">This removes <b style="color:var(--ink)">${esc(s.name)}</b> (${esc(s.username)}) from Staff Records.</p>
    ${assigned ? `<div class="note note-warn" style="margin-bottom:10px">${assigned} work order${assigned === 1 ? ' has' : 's have'} them as the assignee. Those keep the name — reassign them first if you need to.</div>` : ''}
    <p class="muted" style="font-size:12.5px;margin:0">The record is removed from the register, not archived. You can add the person again later.</p>`,
    `<button class="btn" data-sfa-close>Cancel</button>
     <button class="btn" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="sp-delete-yes" data-u="${esc(s.userId || s.username)}">Delete</button>`);
}

function sfaDeleteStaff(id){
  const s = spStaff(id);
  if (!s) { toast('That staff record no longer exists'); return; }
  const idx = STAFF.indexOf(s);
  if (idx < 0) { toast('Already removed'); return; }
  const name = s.name;
  sfaActivity('delete', name, s.username, sfaActivityLines(s));
  STAFF.splice(idx, 1);
  if (Array.isArray(PM_TECHS)) {
    const t = PM_TECHS.indexOf(name);
    if (t >= 0) PM_TECHS.splice(t, 1);
  }
  sfaCloseModal();
  try { closeSheet(); } catch (e) {}
  toast('Removed ' + name);
  (async () => {
    try { await storeSave(); toast('Saved — ' + name + ' removed'); }
    catch (e) { toast('Could not save the removal: ' + e.message); }
  })();
  location.hash = '#/administration/staff';
  render();
}

/* ---------------- staff photo, and unique Username / User ID ----------------
 * The plugin's upload button only toasted, and nothing stopped two people
 * sharing a username or a User ID. Both are handled here: the photo is decoded,
 * squared and shrunk in the browser before it is stored on the staff row, and
 * the uniqueness verdict is painted under the field when you leave it. */

function sfaAvatar(s) {
  if (s && s.photo) return `<div class="sp-av"><img src="${esc(s.photo)}" alt=""></div>`;
  return `<div class="sp-av">${esc(initials((s && s.name) || ''))}</div>`;
}

/* Returns '' when the value is free (or empty), otherwise the reason to show. */
function sfaUniqIssue(kind, raw, exclude) {
  const v = String(raw == null ? '' : raw).trim().toLowerCase();
  if (!v) return '';
  const list = (typeof STAFF !== 'undefined' ? STAFF : []);
  const hit = list.find(x => {
    if (exclude && x === exclude) return false;
    const other = kind === 'username' ? x.username : x.userId;
    return String(other == null ? '' : other).trim().toLowerCase() === v;
  });
  if (!hit) return '';
  const who = hit.name || 'another staff member';
  const ref = kind === 'username' ? (hit.username || '') : (hit.userId || '');
  return (kind === 'username' ? 'Username already used by ' : 'User ID already used by ')
    + who + (ref ? ' (' + ref + ')' : '');
}

/* the row being edited, so its own values are not counted as duplicates */
function sfaEditingStaff() {
  const m = String(location.hash || '').match(/^#\/administration\/staff\/([^\/]+)\/edit/);
  if (!m) return null;
  try { return spStaff(decodeURIComponent(m[1])); } catch (e) { return null; }
}

function sfaUniqKindOf(input) {
  const row = input && input.closest ? input.closest('#view .frow') : null;
  if (!row) return '';
  const lab = row.querySelector('label');
  if (!lab) return '';
  const key = (lab.innerText || '').split('\n')[0].replace(/\*/g, '').trim().toLowerCase();
  if (key === 'username') return 'username';
  if (key === 'user id') return 'userid';
  return '';
}

function sfaPaintUniq(input) {
  const kind = sfaUniqKindOf(input);
  if (!kind) return;
  const box = input.parentElement;
  if (!box) return;
  let msg = box.querySelector('.sfa-uniq');
  if (!msg) { msg = document.createElement('div'); msg.className = 'sfa-uniq'; box.appendChild(msg); }

  input.classList.remove('sfa-inp-ok', 'sfa-inp-bad');
  msg.className = 'sfa-uniq';
  msg.textContent = '';
  if (!String(input.value || '').trim()) return;

  const issue = sfaUniqIssue(kind, input.value, sfaEditingStaff());
  if (issue) {
    input.classList.add('sfa-inp-bad');
    msg.classList.add('bad');
    msg.textContent = issue;
  } else {
    input.classList.add('sfa-inp-ok');
    msg.classList.add('ok');
    msg.textContent = (kind === 'username' ? 'Username' : 'User ID') + ' is available';
  }
}

/* check when the field is left, clear the verdict while it is being changed */
document.addEventListener('focusout', function (ev) {
  const el = ev.target;
  if (!el || el.tagName !== 'INPUT') return;
  sfaPaintUniq(el);
});

document.addEventListener('input', function (ev) {
  const el = ev.target;
  if (!el || el.tagName !== 'INPUT') return;
  if (!sfaUniqKindOf(el)) return;
  el.classList.remove('sfa-inp-ok', 'sfa-inp-bad');
  const msg = el.parentElement && el.parentElement.querySelector('.sfa-uniq');
  if (msg) { msg.className = 'sfa-uniq'; msg.textContent = ''; }
});

/* ---------------- profile photo ---------------- */
function sfaPickPhoto(key) {
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/*';
  picker.style.display = 'none';
  document.body.appendChild(picker);

  picker.addEventListener('change', function () {
    const file = picker.files && picker.files[0];
    picker.remove();
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast('Please choose an image file'); return; }
    if (file.size > 12 * 1024 * 1024) { toast('That image is too large — pick one under 12 MB'); return; }

    const reader = new FileReader();
    reader.onerror = function () { toast('Could not read that image'); };
    reader.onload = function () {
      const img = new Image();
      img.onerror = function () { toast('Could not read that image'); };
      img.onload = function () {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale, h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);

        let data;
        try { data = canvas.toDataURL('image/jpeg', 0.82); }
        catch (e) { toast('Could not use that image'); return; }

        const rec = spStaff(key);
        if (!rec) { toast('That staff record no longer exists'); return; }
        const hadPhoto = !!rec.photo;
        rec.photo = data;
        if (typeof sfaLogStaffEdit === 'function') {
          if (!Array.isArray(rec.logs)) rec.logs = [];
          rec.logs.unshift({ at: new Date().toISOString(), by: sfaCurrentUser(),
            changes: [{ label: 'Profile photo', from: hadPhoto ? 'Previous photo' : 'None', to: 'New photo' }] });
          if (rec.logs.length > 200) rec.logs.length = 200;
        }
        if (typeof sfaActivity === 'function') {
          sfaActivity('edit', rec.name, rec.username,
            ['Profile photo changed from "' + (hadPhoto ? 'Previous photo' : 'None') + '" to "New photo"']);
        }
        toast('Photo updated');
        (async () => {
          try { await storeSave(); toast('Saved — profile picture updated'); }
          catch (e) { toast('Could not save the picture: ' + e.message); }
        })();
        render();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  picker.click();
}

/* ---------------- Staff Detail Logs: record what Edit Staff actually changed ----------------
 * One entry per save, holding every field that moved, so a save that changed
 * Status and Contact shows both lines with their before/after values. */
var sfaLogFrom = '';
var sfaLogTo = '';

var SFA_LOGGED_FIELDS = [
  ['name', 'Name'], ['username', 'Username'], ['position', 'Position'], ['dept', 'Department'],
  ['site', 'Site'], ['nric', 'NRIC'], ['gender', 'Gender'], ['email', 'Email'],
  ['contact', 'Contact'], ['emergency', 'Emergency Contact'], ['emp', 'Employment'],
  ['status', 'Status'], ['dateJoin', 'Date Join'], ['dateConfirm', 'Date Confirm'],
  ['contractEnd', 'Contract End'],
];

function sfaLogValue(key, value) {
  const raw = value == null ? '' : value;
  if (key === 'site') {
    let label = raw;
    try { label = siteLabel(raw) || raw; } catch (e) {}
    return String(label || '').trim();
  }
  if (key === 'dateJoin' || key === 'dateConfirm' || key === 'contractEnd') {
    if (!raw) return '';
    try { return fmtDate(raw) || String(raw); } catch (e) { return String(raw); }
  }
  return String(raw).trim();
}

function sfaCurrentUser() {
  try {
    if (typeof AUTH !== 'undefined' && AUTH) {
      if (AUTH.ghost && AUTH.ghost.name) return String(AUTH.ghost.name);
      if (AUTH.user) return String(AUTH.user);
    }
  } catch (e) {}
  return 'System';
}

/* returns true when something was logged */
function sfaLogStaffEdit(staff, next) {
  if (!staff || !next) return false;
  const changes = [];
  SFA_LOGGED_FIELDS.forEach(pair => {
    const key = pair[0], label = pair[1];
    const before = sfaLogValue(key, staff[key]);
    const after = sfaLogValue(key, next[key]);
    if (before !== after) changes.push({ label: label, from: before, to: after });
  });
  if (!changes.length) return false;
  if (!Array.isArray(staff.logs)) staff.logs = [];
  staff.logs.unshift({ at: new Date().toISOString(), by: sfaCurrentUser(), changes: changes });
  if (staff.logs.length > 200) staff.logs.length = 200;
  sfaActivity('edit', staff.name, staff.username, changes.map(c =>
    c.label + ' changed from "' + (c.from || '—') + '" to "' + (c.to || '—') + '"'));
  return true;
}

/* ---------------- the Date Range field ----------------
 * Round 49: this page used to carry its own calendar popover. It is now the shared range
 * picker (49a-range-picker.js.txt), so the two log pages and the five other range fields in
 * the app are one component. The variables below are still the storage — the picker is bound
 * to them — so the filters, counts and empty states in 21a / 22b read exactly what they did.
 */
var sfaAlogFrom = '', sfaAlogTo = '';

function sfaRangeFmt(iso){
  if (!iso) return '';
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  const d = Number(parts[2]), m = Number(parts[1]) - 1, y = Number(parts[0]);
  return sfaRangePad(d) + ' ' + sfaRangeMonths()[m] + ' ' + y;
}
function sfaRangePad(n) { return (n < 10 ? '0' : '') + n; }
function sfaRangeMonths() { return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; }
function sfaRangeText(scope) {
  return rgpText('log-' + (scope === 'admin' ? 'admin' : 'staff'));
}
function sfaRangeHtml(scope) {
  return rgpHtml('log-' + (scope === 'admin' ? 'admin' : 'staff'), { ph: 'Leave blank to show all dates' });
}

/* ---------------- staff activity for Administration > Logs ----------------
 * One entry per add / edit / delete, kept in STAFF_ACTIVITY so it survives the
 * staff row being deleted. */
function sfaActivity(kind, staffName, staffKey, lines) {
  if (typeof STAFF_ACTIVITY === 'undefined' || !Array.isArray(STAFF_ACTIVITY)) STAFF_ACTIVITY = [];
  const base = kind === 'add' ? 'Added a new staff member'
    : kind === 'delete' ? 'Removed a staff member'
    : 'Edit his/her information on user`s page';
  STAFF_ACTIVITY.unshift({
    at: new Date().toISOString(),
    by: sfaCurrentUser(),
    kind: kind,
    staff: staffName || '',
    key: staffKey || '',
    act: base + (staffName ? ' — ' + staffName : ''),
    lines: (Array.isArray(lines) ? lines : []).slice(0, 40),
  });
  if (STAFF_ACTIVITY.length > 500) STAFF_ACTIVITY.length = 500;
}

function sfaActivityLines(staff) {
  return [
    'Username: ' + (staff.username || '—'),
    'User ID: ' + (staff.userId || '—'),
    'Position: ' + (staff.position || '—'),
    'Department: ' + (staff.dept || '—'),
    'Site: ' + (sfaLogValue('site', staff.site) || '—'),
    'Access: ' + ((staff.access || []).length ? staff.access.join(', ') : '—'),
  ];
}
/* ============================================================
   Assets > List: Export → All Assets (Excel)

   The Export entry now opens a filter sheet (same shape as the asset Filter
   sheet) with three dropdowns and a status pair:

     System Sites   single select, searchable, from Settings > System Sites
     Asset Location multi select,  searchable, from Settings > Assets (Location
                    & Section), filtered by the chosen site; picking one fills
                    the site when the site is still blank
     Asset Section  same, from the sections of those location rows
     Status         Active / Inactive, nothing picked by default

   Export filters the asset list by whatever is filled in and writes a real
   .xlsx (one sheet, every asset detail in its own column), then closes. All
   blank = every asset. No filter = no file, and a toast says so.

   The workbook is built here — a stored (uncompressed) zip around the six
   SpreadsheetML parts — so the app stays dependency free and the CSP can keep
   script-src 'self'. ============================================================ */
var EXV = { site:'', locs:[], secs:[], st:'', open:'', q:{ site:'', loc:'', sec:'' } };

function exReset(){ EXV = { site:'', locs:[], secs:[], st:'', open:'', q:{ site:'', loc:'', sec:'' } }; }

/* ---------------- where the values come from ---------------- */
/* Settings > System Sites holds names ("HQ", "Sunway", "Johnson Control"…),
   the asset rows hold codes ("HQ", "SUNWAY", "JC"…): AL_SITE_NAMES is the one
   place that knows both, so the mapping goes through it. */
function exSiteCodeFor(name){
  var n = String(name || '').trim();
  if(!n) return '';
  var low = n.toLowerCase(), codes = Object.keys(AL_SITE_NAMES || {}), i;
  for(i = 0; i < codes.length; i++)
    if(codes[i] && codes[i].toLowerCase() === low) return codes[i];
  for(i = 0; i < codes.length; i++)
    if(codes[i] && String(AL_SITE_NAMES[codes[i]] || '').toLowerCase() === low) return codes[i];
  var keys = Object.keys(SITE_LABEL || {});
  for(i = 0; i < keys.length; i++)
    if(String(SITE_LABEL[keys[i]] || '').toLowerCase().indexOf(low) >= 0) return keys[i];
  return n.toUpperCase().replace(/[^A-Z0-9]+/g, '');
}
function exSiteOptions(){
  var out = [], seen = {}, list = (typeof GS_SITES !== 'undefined' && GS_SITES) ? GS_SITES : [];
  (Array.isArray(list) ? list : []).forEach(function(s){
    var n = s ? String(s.n || s.name || '') : '';
    if(!n || seen[n.toLowerCase()]) return;
    seen[n.toLowerCase()] = 1;
    out.push({ n:n, code:exSiteCodeFor(n) });
  });
  return out;
}
function exSiteOption(){
  if(!EXV.site) return null;
  var hit = exSiteOptions().filter(function(o){ return o.n === EXV.site; })[0];
  return hit || { n:EXV.site, code:exSiteCodeFor(EXV.site) };
}
function exSiteMatches(rowSite, opt){
  if(!opt) return true;
  var rs = String(rowSite || '').trim();
  if(!rs) return false;
  var rl = rs.toLowerCase();
  if(opt.code && rl === String(opt.code).toLowerCase()) return true;
  if(rl === String(opt.n).toLowerCase()) return true;
  return String(alSiteName(rs) || '').toLowerCase() === String(opt.n).toLowerCase();
}
/* Settings > Assets keeps one row per location with its site and its sections;
   anything already typed on an asset that is not in Settings is added too, so a
   filter can never miss a value that is actually in the list. */
function exLocRows(){
  var out = [], seen = {};
  function push(n, site){
    n = String(n || '').trim();
    if(!n) return;
    var key = n.toLowerCase() + '|' + String(site || '').toLowerCase();
    if(seen[key]) return;
    seen[key] = 1;
    out.push({ n:n, site:String(site || '') });
  }
  var rows = (typeof AS_ROWS !== 'undefined' && AS_ROWS && Array.isArray(AS_ROWS.location)) ? AS_ROWS.location : [];
  rows.forEach(function(r){ if(r && r.n) push(r.n, r.site); });
  ((typeof ASSET_ROWS !== 'undefined' && ASSET_ROWS) ? ASSET_ROWS : []).forEach(function(r){ if(r && r.loc) push(r.loc, r.site); });
  return out;
}
function exSecRows(){
  var out = [], seen = {};
  function push(n, site){
    n = String(n || '').trim();
    if(!n) return;
    var key = n.toLowerCase() + '|' + String(site || '').toLowerCase();
    if(seen[key]) return;
    seen[key] = 1;
    out.push({ n:n, site:String(site || '') });
  }
  var rows = (typeof AS_ROWS !== 'undefined' && AS_ROWS && Array.isArray(AS_ROWS.location)) ? AS_ROWS.location : [];
  rows.forEach(function(r){ if(r && Array.isArray(r.secs)) r.secs.forEach(function(s){ push(s, r.site); }); });
  ((typeof ASSET_ROWS !== 'undefined' && ASSET_ROWS) ? ASSET_ROWS : []).forEach(function(r){ if(r && r.sec) push(r.sec, r.site); });
  return out;
}
function exRowsForSite(rows){
  var opt = exSiteOption();
  if(!opt) return rows;
  return rows.filter(function(r){ return exSiteMatches(r.site, opt); });
}
function exNames(rows){
  var out = [], seen = {};
  rows.forEach(function(r){
    var k = r.n.toLowerCase();
    if(seen[k]) return;
    seen[k] = 1;
    out.push(r.n);
  });
  out.sort(function(a, b){ return a.localeCompare(b); });
  return out;
}
function exChoices(k){
  if(k === 'site') return exSiteOptions().map(function(o){ return o.n; });
  var rows = k === 'loc' ? exLocRows() : exSecRows();
  return exNames(exRowsForSite(rows));
}

/* ---------------- the sheet ---------------- */
function exSelOf(k){
  return k === 'site' ? (EXV.site ? [EXV.site] : [])
    : k === 'loc' ? EXV.locs.slice() : EXV.secs.slice();
}
function exListHtml(k){
  var q = String(EXV.q[k] || '').toLowerCase();
  var chosen = exSelOf(k);
  var list = exChoices(k).filter(function(n){ return !q || n.toLowerCase().indexOf(q) >= 0; });
  if(!list.length)
    return '<div class="ex-empty">' + (q ? 'No match for “' + esc(EXV.q[k]) + '”' : 'Nothing to pick here.') + '</div>';
  return list.map(function(n){
    var on = chosen.indexOf(n) >= 0;
    return '<button type="button" class="ex-opt' + (on ? ' on' : '') + '" data-act="ex-pick"'
      + ' data-k="' + k + '" data-v="' + esc(n) + '">'
      + '<span class="ex-tick">' + icon('check', 'i') + '</span><span>' + esc(n) + '</span></button>';
  }).join('');
}
function exFieldHtml(k){
  var multi = k !== 'site';
  var chosen = exSelOf(k);
  var open = EXV.open === k;
  var ph = k === 'site' ? 'Select Site' : k === 'loc' ? 'Select Location' : 'Select Section';
  var head;
  if(!chosen.length){
    head = '<span class="ex-ph">' + ph + '</span>';
  } else if(multi){
    head = '<span class="ex-chips">' + chosen.map(function(v){
      return '<span class="ex-chip">' + esc(v) + '<button type="button" class="ex-x" data-act="ex-unpick"'
        + ' data-k="' + k + '" data-v="' + esc(v) + '" aria-label="Remove ' + esc(v) + '">×</button></span>';
    }).join('') + '</span>';
  } else {
    head = '<span>' + esc(chosen[0]) + '</span>';
  }
  return '<div class="ex-ms' + (open ? ' open' : '') + '" data-exf="' + k + '">'
    + '<div class="ex-box" data-act="ex-open" data-k="' + k + '" role="button" tabindex="0"'
    + ' aria-haspopup="listbox" aria-expanded="' + (open ? 'true' : 'false') + '">'
    + head + '<span class="ex-caret">' + icon('chev', 'i') + '</span></div>'
    + '<div class="ex-pop"><div class="ex-pop-in">'
    + '<input class="inp-mini ex-q" data-ex-q="' + k + '" value="' + esc(EXV.q[k] || '') + '"'
    + ' placeholder="Search ' + (k === 'site' ? 'system sites' : k === 'loc' ? 'locations' : 'sections') + '…">'
    + '<div class="ex-list' + (multi ? ' ex-multi' : '') + '">' + exListHtml(k) + '</div>'
    + (chosen.length ? '<div class="ex-foot"><button type="button" class="ex-clear" data-act="ex-clear" data-k="' + k + '">Clear</button></div>' : '')
    + '</div></div></div>';
}
function exStatusHtml(){
  function pill(v, label){
    return '<button type="button" class="ex-pill' + (EXV.st === v ? ' on' : '') + '"'
      + ' data-act="ex-st" data-v="' + v + '">' + label + '</button>';
  }
  return '<div class="ex-pills" data-exf="st">' + pill('ACTIVE', 'Active') + pill('INACTIVE', 'Inactive') + '</div>';
}
function exFormHtml(){
  return '<div class="form-grid">'
    + '<div class="full"><label class="gs-lab">System Sites :</label>' + exFieldHtml('site') + '</div>'
    + '<div class="full"><label class="gs-lab">Asset Location :</label>' + exFieldHtml('loc') + '</div>'
    + '<div class="full"><label class="gs-lab">Asset Section :</label>' + exFieldHtml('sec') + '</div>'
    + '<div class="full"><label class="gs-lab">Status :</label>' + exStatusHtml() + '</div>'
    + '</div>'
    + '<div class="hint muted" style="font-size:11.5px;margin-top:14px">** Leave blank to export every asset</div>'
    + '<div class="ex-actions" style="margin-top:16px"><button type="button" class="btn btn-primary"'
    + ' style="width:100%;justify-content:center;background:#12a396;border-color:#0e8d82" data-act="ex-go">Export</button></div>';
}
/* the dialog sits in the middle of the screen rather than sliding in from the side */
function exModalHtml(){
  return '<div class="ex-modal" id="exModal">'
    + '<div class="ex-veil" data-act="ex-close"></div>'
    + '<div class="ex-dialog" role="dialog" aria-modal="true" aria-labelledby="exTitle">'
    + '<div class="ex-head"><h3 id="exTitle">Export</h3>'
    + '<button type="button" class="ex-close" data-act="ex-close" aria-label="Close">' + icon('x', 'i') + '</button></div>'
    + '<div class="ex-body">' + exFormHtml() + '</div>'
    + '</div></div>';
}
function exOpen(){
  exReset();
  exClose();
  document.body.insertAdjacentHTML('beforeend', exModalHtml());
}
function exClose(){
  var m = document.getElementById('exModal');
  if(m && m.parentNode) m.parentNode.removeChild(m);
  EXV.open = '';
}

/* ---------------- repainting (only what changed) ---------------- */
function exRepaint(k){
  var f = document.querySelector('[data-exf="' + k + '"]');
  if(!f) return;
  f.outerHTML = (k === 'st') ? exStatusHtml() : exFieldHtml(k);
  if(EXV.open === k) exFit(k);
}
/* The list now floats over the fields and the button (see .ex-pop in the stylesheet), so
   there is nothing to squeeze: any cap left over from an earlier paint is cleared. */
function exFit(k){
  var f = document.querySelector('[data-exf="' + k + '"]');
  if(!f) return;
  var inner = f.querySelector('.ex-pop-in');
  if(inner) inner.style.maxHeight = '';
}
/* the Settings > Assets location row a section belongs to. Settings keeps one row per
   location with its sections; an asset row is the fallback for a section that was typed
   straight onto an asset, so every section in the list can name its location. */
function exLocForSec(sec, opt){
  var want = String(sec || '').trim();
  if(!want) return null;
  var rows = (typeof AS_ROWS !== 'undefined' && AS_ROWS && Array.isArray(AS_ROWS.location)) ? AS_ROWS.location : [];
  var hits = rows.filter(function(r){ return r && r.n && Array.isArray(r.secs) && r.secs.indexOf(want) >= 0; });
  var pick = null;
  if(hits.length){
    pick = (opt ? hits.filter(function(r){ return exSiteMatches(r.site, opt); })[0] : null) || hits[0];
    return { n: pick.n, site: pick.site };
  }
  var a = ((typeof ASSET_ROWS !== 'undefined' && ASSET_ROWS) ? ASSET_ROWS : [])
            .filter(function(r){ return r && r.sec === want && r.loc; })[0];
  return a ? { n: a.loc, site: a.site } : null;
}
function exRepaintAll(){ ['site', 'loc', 'sec'].forEach(exRepaint); }
function exSearch(k, v){
  EXV.q[k] = v;
  var f = document.querySelector('[data-exf="' + k + '"]');
  var list = f ? f.querySelector('.ex-list') : null;
  if(list) list.innerHTML = exListHtml(k);
}

/* ---------------- picking ---------------- */
function exPick(k, v){
  if(k === 'site'){
    if(EXV.site === v){
      EXV.site = '';
    } else {
      EXV.site = v;
      EXV.locs = [];       /* a new site invalidates the location / section picks */
      EXV.secs = [];
    }
    EXV.open = '';
    exRepaintAll();
    return;
  }
  var arr = k === 'loc' ? EXV.locs : EXV.secs;
  var i = arr.indexOf(v);
  if(i >= 0){ arr.splice(i, 1); exRepaintAll(); return; }
  arr.push(v);
  /* a section knows its location: it fills the Asset Location box while that is still
     blank (so Section alone is enough to export one room), and it names the site */
  var sect = (k === 'sec') ? exLocForSec(v, EXV.site ? { n:EXV.site, code:exSiteCodeFor(EXV.site) } : null) : null;
  if(sect && sect.n && !EXV.locs.length) EXV.locs = [sect.n];
  /* picking a location / section fills the site when it is still blank */
  if(!EXV.site){
    var hit = sect && sect.site ? sect
      : (exLocRows().filter(function(r){ return r.n === v && r.site; })[0] || null);
    if(hit){
      var opt = exSiteOptions().filter(function(o){ return exSiteMatches(hit.site, o); })[0];
      EXV.site = opt ? opt.n : alSiteName(hit.site);
    }
  }
  exRepaintAll();
}
function exUnpick(k, v){
  var arr = k === 'loc' ? EXV.locs : EXV.secs;
  var i = arr.indexOf(v);
  if(i >= 0) arr.splice(i, 1);
  exRepaintAll();
}
function exClear(k){
  if(k === 'site') EXV.site = '';
  else if(k === 'loc') EXV.locs = [];
  else EXV.secs = [];
  exRepaintAll();
}
function exSetStatus(v){
  EXV.st = (EXV.st === v) ? '' : v;
  exRepaint('st');
}
function handleExAct(el){
  var act = el.dataset.act, k = el.dataset.k, v = el.dataset.v;
  switch(act){
    case 'ex-open': {
      var prev = EXV.open;
      EXV.open = (prev === k) ? '' : k;
      if(prev && prev !== k) exRepaint(prev);
      exRepaint(k);
      if(EXV.open === k){
        var inp = document.querySelector('[data-exf="' + k + '"] .ex-q');
        if(inp){ try{ inp.focus(); }catch(e){} }
      }
      break;
    }
    case 'ex-pick': exPick(k, v); break;
    case 'ex-unpick': exUnpick(k, v); break;
    case 'ex-clear': exClear(k); break;
    case 'ex-st': exSetStatus(v); break;
    case 'ex-go': exRun(); break;
    case 'ex-close': exClose(); break;
    default: break;
  }
}
/* a click anywhere else closes the open dropdown */
document.addEventListener('click', function(e){
  if(!EXV.open) return;
  var t = e.target;
  if(t && t.closest && t.closest('.ex-ms')) return;
  EXV.open = '';
  exRepaintAll();
}, true);
document.addEventListener('keydown', function(e){
  if(e.key !== 'Escape' && e.keyCode !== 27) return;
  if(EXV.open){ EXV.open = ''; exRepaintAll(); return; }
  if(document.getElementById('exModal')) exClose();
});

/* ---------------- what the filter picks ---------------- */
function exPickRows(){
  var opt = exSiteOption();
  var locs = EXV.locs.map(function(s){ return String(s).toLowerCase(); });
  var secs = EXV.secs.map(function(s){ return String(s).toLowerCase(); });
  var rows = (typeof ASSET_ROWS !== 'undefined' && ASSET_ROWS) ? ASSET_ROWS : [];
  return rows.filter(function(r){
    if(!r) return false;
    if(opt && !exSiteMatches(r.site, opt)) return false;
    if(locs.length && locs.indexOf(String(r.loc || '').toLowerCase()) < 0) return false;
    if(secs.length && secs.indexOf(String(r.sec || '').toLowerCase()) < 0) return false;
    if(EXV.st && String(r.st || '') !== EXV.st) return false;
    return true;
  });
}

/* ---------------- the workbook ---------------- */
function exRecord(no){
  try { return (typeof assetOf === 'function' && assetOf(no)) || {}; } catch(e){ return {}; }
}
function exMeta(no){
  return (typeof ASSET_META !== 'undefined' && ASSET_META[no]) || {};
}
function exVal(r, key){
  var meta = exMeta(r.no), rec = exRecord(r.no);
  if(key === 'siteName') return r.site ? alSiteName(r.site) : 'N/A';
  if(key === 'status') return r.st === 'ACTIVE' ? 'Active' : 'In-Active';
  if(key === 'atype') return meta.atype || rec.type || '';
  if(key === 'make') return rec.make || meta.mfr || '';
  if(key === 'model') return meta.model || rec.model || '';
  if(key === 'serial') return meta.serial || rec.serial || '';
  if(key === 'pm' || key === 'cm') return Number(r[key] || 0);
  if(Object.prototype.hasOwnProperty.call(r, key)) return r[key] == null ? '' : r[key];
  return meta[key] == null ? '' : meta[key];
}
var EX_BASE_COLS = [
  ['no', 'Asset No'], ['name', 'Asset Name'], ['siteName', 'System Site'],
  ['loc', 'Asset Location'], ['sec', 'Asset Section'], ['grp', 'Asset Group'],
  ['atype', 'Asset Type'], ['make', 'Make'], ['model', 'Model Number'],
  ['serial', 'Serial Number'], ['status', 'Status'], ['badge', 'Badge'],
  ['upd', 'Last Updated'], ['pm', 'PM Count'], ['cm', 'CM Count']
];
var EX_META_KEYS = ['acq', 'exp', 'expd', 'altNo', 'altName', 'supplier', 'supplierSince',
  'scan', 'mfr', 'brand', 'origin', 'possession', 'critical', 'remarks'];
function exColumns(rows){
  var cols = EX_BASE_COLS.slice();
  EX_META_KEYS.forEach(function(k){
    var used = rows.some(function(r){ var v = exVal(r, k); return v !== '' && v !== null && v !== undefined; });
    if(used) cols.push([k, (typeof AN_META_LABEL !== 'undefined' && AN_META_LABEL[k]) || k]);
  });
  return cols;
}
function exColName(i){
  var s = '';
  i = i + 1;
  while(i > 0){ var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
  return s;
}
function exXml(v){
  return String(v)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function exCell(ref, v, style){
  var s = style ? ' s="' + style + '"' : '';
  if(v === '' || v === null || v === undefined) return '<c r="' + ref + '"' + s + '/>';
  if(typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + s + '><v>' + v + '</v></c>';
  return '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + exXml(v) + '</t></is></c>';
}
function exSheetXml(cols, rows){
  var out = [];
  var last = exColName(cols.length - 1) + (rows.length + 1);
  out.push('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>');
  out.push('<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">');
  out.push('<dimension ref="A1:' + last + '"/>');
  out.push('<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>');
  out.push('<sheetFormatPr defaultRowHeight="15"/><cols>');
  cols.forEach(function(c, i){
    var w = String(c[1]).length;
    rows.forEach(function(r){ var v = exVal(r, c[0]); var len = String(v == null ? '' : v).length; if(len > w) w = len; });
    w = Math.max(10, Math.min(46, w + 3));
    out.push('<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>');
  });
  out.push('</cols><sheetData>');
  out.push('<row r="1">' + cols.map(function(c, i){ return exCell(exColName(i) + '1', c[1], 1); }).join('') + '</row>');
  rows.forEach(function(r, ri){
    var n = ri + 2;
    out.push('<row r="' + n + '">' + cols.map(function(c, i){ return exCell(exColName(i) + n, exVal(r, c[0])); }).join('') + '</row>');
  });
  out.push('</sheetData>');
  out.push('<autoFilter ref="A1:' + last + '"/>');
  out.push('</worksheet>');
  return out.join('');
}
var EX_CRC = (function(){
  var t = [], c, n, k;
  for(n = 0; n < 256; n++){
    c = n;
    for(k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function exCrc32(u8){
  var c = 0xFFFFFFFF;
  for(var i = 0; i < u8.length; i++) c = EX_CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function exUtf8(s){ return new TextEncoder().encode(s); }
/* a zip with every entry stored (method 0): no compressor, no dependency */
function exZip(files){
  function u16(n){ return [n & 255, (n >>> 8) & 255]; }
  function u32(n){ return [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]; }
  var parts = [], dir = [], offset = 0, i;
  for(i = 0; i < files.length; i++){
    var f = files[i], name = exUtf8(f.name), data = f.data, crc = exCrc32(data);
    var head = [].concat([0x50, 0x4b, 0x03, 0x04], u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0));
    parts.push(new Uint8Array(head), name, data);
    dir.push({ name:name, crc:crc, size:data.length, offset:offset });
    offset += head.length + name.length + data.length;
  }
  var central = [], cdSize = 0;
  for(i = 0; i < dir.length; i++){
    var d = dir[i];
    var rec = [].concat([0x50, 0x4b, 0x01, 0x02], u16(20), u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(d.crc), u32(d.size), u32(d.size), u16(d.name.length), u16(0), u16(0), u16(0), u16(0),
      u32(0), u32(d.offset));
    central.push(new Uint8Array(rec), d.name);
    cdSize += rec.length + d.name.length;
  }
  var end = [].concat([0x50, 0x4b, 0x05, 0x06], u16(0), u16(0), u16(dir.length), u16(dir.length),
    u32(cdSize), u32(offset), u16(0));
  return new Blob(parts.concat(central, [new Uint8Array(end)]),
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function exWorkbook(rows){
  var cols = exColumns(rows);
  var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    + '<Default Extension="xml" ContentType="application/xml"/>'
    + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
    + '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
    + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
    + '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'
    + '</Types>';
  var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
    + '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>'
    + '</Relationships>';
  /* the file says who wrote it, so Import knows a downloaded export keeps its first
     asset in row 2 (a hand-made sheet keeps its example row there instead) */
  var app = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"'
    + ' xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">'
    + '<Application>M-Cube CMMS</Application></Properties>';
  var wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
    + ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
    + '<sheets><sheet name="Assets" sheetId="1" r:id="rId1"/></sheets></workbook>';
  var wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'
    + '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
    + '</Relationships>';
  var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    + '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>'
    + '<font><b/><sz val="11"/><name val="Calibri"/></font></fonts>'
    + '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
    + '<fill><patternFill patternType="solid"><fgColor rgb="FFE8F3F2"/><bgColor indexed="64"/></patternFill></fill></fills>'
    + '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
    + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
    + '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
    + '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs>'
    + '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  return exZip([
    { name:'[Content_Types].xml', data:exUtf8(ct) },
    { name:'_rels/.rels', data:exUtf8(rels) },
    { name:'docProps/app.xml', data:exUtf8(app) },
    { name:'xl/workbook.xml', data:exUtf8(wb) },
    { name:'xl/_rels/workbook.xml.rels', data:exUtf8(wbRels) },
    { name:'xl/styles.xml', data:exUtf8(styles) },
    { name:'xl/worksheets/sheet1.xml', data:exUtf8(exSheetXml(cols, rows)) }
  ]);
}
function exDownload(name, blob){
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ try{ URL.revokeObjectURL(url); a.remove(); }catch(e){} }, 5000);
}
function exRun(){
  var rows = exPickRows();
  if(!rows.length){ toast('No asset matches these filters — nothing was exported'); return; }
  var d = new Date();
  var stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  var blob;
  try { blob = exWorkbook(rows); } catch(e){ toast('The spreadsheet could not be built'); return; }
  exDownload('MCube-Assets-' + stamp + '.xlsx', blob);
  exClose();
  toast('Exported ' + rows.length + ' asset(s) to Excel');
}
/* ============================================================
   Assets > List: Import → Add Asset In Bulk

   Picks an Excel sheet (.xlsx/.xlsm), reads the first worksheet, and adds one
   asset per row, using the same shape the New Asset page writes. Headers are
   matched by name, so a file exported from this app imports straight back:

     Asset No · Asset Name · System Site · Asset Location · Asset Section ·
     Asset Group · Asset Type · Make · Model Number · Serial Number ·
     Acquired Date · Expiration / Renewal Date · … (any New Asset field)

   A row is only added when all six required values are there — Asset No, Asset
   Name, Section, Location, Group and Site. Rows missing any of them are
   skipped, as are rows whose Asset No already exists (in the list or earlier
   in the same file). When the whole file is done the page is redrawn so the
   new assets are at the top of the list.

   The spreadsheet is read here: a zip reader plus the worksheet XML, with the
   browser's own DecompressionStream for deflate — still no dependency, still
   script-src 'self'. ============================================================ */

/* ---------------- the file picker ---------------- */
function ieBulkPick(){
  var inp = document.getElementById('ieBulkFile');
  if(!inp){
    inp = document.createElement('input');
    inp.type = 'file';
    inp.id = 'ieBulkFile';
    inp.accept = '.xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12';
    inp.style.display = 'none';
    inp.addEventListener('change', function(){
      var f = inp.files && inp.files[0];
      inp.value = '';
      if(f) ieBulkRun(f);
    });
    document.body.appendChild(inp);
  }
  inp.click();
}

/* ---------------- reading the sheet ---------------- */
async function xrUnzip(buffer){
  var u8 = new Uint8Array(buffer), dv = new DataView(buffer), end = -1, i;
  for(i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--){
    if(dv.getUint32(i, true) === 0x06054b50){ end = i; break; }
  }
  if(end < 0) throw new Error('not a zip');
  var count = dv.getUint16(end + 10, true), p = dv.getUint32(end + 16, true), out = {};
  for(i = 0; i < count; i++){
    if(dv.getUint32(p, true) !== 0x02014b50) break;
    var method = dv.getUint16(p + 10, true);
    var csize  = dv.getUint32(p + 20, true);
    var nlen   = dv.getUint16(p + 28, true);
    var elen   = dv.getUint16(p + 30, true);
    var clen   = dv.getUint16(p + 32, true);
    var lho    = dv.getUint32(p + 42, true);
    var name   = new TextDecoder('utf-8').decode(u8.subarray(p + 46, p + 46 + nlen));
    var lnlen  = dv.getUint16(lho + 26, true), lelen = dv.getUint16(lho + 28, true);
    var start  = lho + 30 + lnlen + lelen;
    out[name] = { method:method, data:u8.subarray(start, start + csize) };
    p += 46 + nlen + elen + clen;
  }
  return out;
}
async function xrBytes(entry){
  if(!entry) return null;
  if(entry.method === 0) return entry.data;
  if(typeof DecompressionStream === 'function'){
    try {
      var stream = new Blob([entry.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    } catch(e){ /* fall through */ }
  }
  throw new Error('deflate unavailable');
}
async function xrXml(parts, name){
  var entry = parts[name];
  if(!entry) return null;
  var u8 = await xrBytes(entry);
  if(!u8) return null;
  return new DOMParser().parseFromString(new TextDecoder('utf-8').decode(u8), 'application/xml');
}
async function xrFirstSheet(parts){
  var wb = await xrXml(parts, 'xl/workbook.xml');
  var path = 'xl/worksheets/sheet1.xml';
  if(wb){
    var sheet = wb.getElementsByTagName('sheet')[0];
    var rels = await xrXml(parts, 'xl/_rels/workbook.xml.rels');
    if(sheet && rels){
      var rid = sheet.getAttribute('r:id') || sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
      var all = rels.getElementsByTagName('Relationship'), i;
      for(i = 0; i < all.length; i++){
        if(all[i].getAttribute('Id') === rid){
          var t = all[i].getAttribute('Target') || '';
          path = t.charAt(0) === '/' ? t.slice(1) : 'xl/' + t.replace(/^\.\//, '');
          break;
        }
      }
    }
  }
  return parts[path] ? path : 'xl/worksheets/sheet1.xml';
}
function xrText(el){
  var out = '', ts = el.getElementsByTagName('t'), i;
  for(i = 0; i < ts.length; i++) out += ts[i].textContent || '';
  return out;
}
async function xrShared(parts){
  var doc = await xrXml(parts, 'xl/sharedStrings.xml'), out = [];
  if(!doc) return out;
  var si = doc.getElementsByTagName('si'), i;
  for(i = 0; i < si.length; i++) out.push(xrText(si[i]));
  return out;
}
function xrColIndex(ref){
  var s = String(ref || '').replace(/[^A-Z]/gi, '').toUpperCase(), n = 0, i;
  for(i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64);
  return n - 1;
}
function xrCellText(c, shared){
  var t = c.getAttribute('t') || '';
  if(t === 'inlineStr'){
    var is = c.getElementsByTagName('is')[0];
    return is ? xrText(is) : '';
  }
  var v = c.getElementsByTagName('v')[0];
  var raw = v ? (v.textContent || '') : '';
  if(t === 's') return shared[Number(raw)] || '';
  if(t === 'b') return raw === '1' ? 'TRUE' : 'FALSE';
  return raw;
}
async function xrTable(buffer){
  var parts = await xrUnzip(buffer);
  var shared = await xrShared(parts);
  var path = await xrFirstSheet(parts);
  var doc = await xrXml(parts, path);
  if(!doc) throw new Error('no worksheet');
  var rows = doc.getElementsByTagName('row'), out = [], r, cells, row, i, j;
  for(i = 0; i < rows.length; i++){
    cells = rows[i].getElementsByTagName('c');
    row = [];
    for(j = 0; j < cells.length; j++){
      var idx = xrColIndex(cells[j].getAttribute('r'));
      if(idx < 0 || idx > 200) continue;
      while(row.length < idx) row.push('');
      row[idx] = String(xrCellText(cells[j], shared) || '').trim();
    }
    out.push(row);
  }
  return out;
}

/* ---------------- header → New Asset field ---------------- */
function ieNorm(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
function ieFieldMap(){
  var map = {};
  /* the client's sheet carries a plain running number in column A, so the exact
     labels score 2 and the loose ones 1 — "Asset No" always wins over "No" */
  var add = function(key, labels, w){
    labels.forEach(function(l){ var n = ieNorm(l); if(n) map[n] = { k:key, w:w || 2 }; });
  };
  add('no',      ['Asset No', 'Asset Number', 'Asset No.', 'Asset Number.']);
  add('no',      ['No', 'No.', 'S/No', 'S.No', 'SNo', 'Bil'], 1);
  add('name',    ['Asset Name', 'Asset Description']);
  add('name',    ['Name'], 1);
  add('site',    ['System Site', 'System Sites', 'Site Name']);
  add('site',    ['Site', 'Sites'], 1);
  add('loc',     ['Asset Location']);
  add('loc',     ['Location'], 1);
  add('sec',     ['Asset Section']);
  add('sec',     ['Section'], 1);
  add('grp',     ['Asset Group']);
  add('grp',     ['Group'], 1);
  AN_META_KEYS.forEach(function(k){
    var label = (typeof AN_META_LABEL !== 'undefined' && AN_META_LABEL[k]) || k;
    add(k, [label, k]);
  });
  add('mfr', ['Make', 'Manufacturer', 'Manufacture']);
  add('model', ['Model', 'Model Number']);
  add('serial', ['Serial', 'Serial Number']);
  add('atype', ['Type', 'Asset Type']);
  return map;
}
var IE_REQ = [['no', 'Asset No'], ['name', 'Asset Name'], ['sec', 'Asset Section'],
  ['loc', 'Asset Location'], ['grp', 'Asset Group'], ['site', 'System Site']];
var IE_DATES = { acq:1, exp:1, expd:1, supplierSince:1 };

/* an Excel date arrives as a serial number; a typed one as DD/MM/YYYY */
function ieDate(v){
  var s = String(v == null ? '' : v).trim();
  if(!s) return '';
  var m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if(m) return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  if(/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  var n = Number(s);
  if(isFinite(n) && n > 20000 && n < 90000){
    var d = new Date(Math.round((n - 25569) * 86400000));
    return d.toISOString().slice(0, 10);
  }
  return s;
}
function ieSiteCode(v){
  var s = String(v || '').trim();
  if(!s) return '';
  var code = '';
  try { code = anSiteCode(s) || ''; } catch(e){}
  if(!code) code = exSiteCodeFor(s);
  return code || s.toUpperCase();
}

/* ---------------- writing the assets ---------------- */
function ieCommitSettings(site, loc, sec, grp){
  if(typeof AS_ROWS === 'undefined' || !AS_ROWS) return;
  if(grp && !AS_ROWS.group.some(function(r){ return r.n.toLowerCase() === grp.toLowerCase(); }))
    AS_ROWS.group.push({ id:'as' + (++AS_SEQ), n:grp, r:'' });
  if(loc){
    var row = AS_ROWS.location.filter(function(r){
      return r.site === site && String(r.n).toLowerCase() === loc.toLowerCase();
    })[0];
    if(!row){
      row = { id:'as' + (++AS_SEQ), n:loc, site:site, secs:[], r:'' };
      AS_ROWS.location.push(row);
    }
    if(sec && !(row.secs || []).some(function(x){ return String(x).toLowerCase() === sec.toLowerCase(); }))
      row.secs.push(sec);
  }
}
function ieAddAsset(v){
  var meta = {};
  AN_META_KEYS.forEach(function(k){ meta[k] = String(v[k] == null ? '' : v[k]).trim(); });
  var rec = {
    no:v.no, name:v.name, site:v.site, loc:v.loc, sec:v.sec, group:v.grp,
    type: meta.atype || 'Contractual', status:'Active',
    make: meta.mfr || '—', model: meta.model || '—', serial: meta.serial || '—',
    fn:'—', fc:'', tpl:'', acq: meta.acq || alToday()
  };
  anMetaSave(rec.no, meta);
  /* Settings > Assets stores the site the way the New Asset page writes it — the
     name, not the list row's code — so an import never adds a second row for a
     location that is already there under "Johnson Control" instead of "JC" */
  ieCommitSettings(alSiteName(rec.site), rec.loc, rec.sec, rec.group);
  ASSETS.unshift(rec);
  ASSET_ROWS.unshift({
    no:rec.no, name:rec.name, sec:rec.sec, loc:rec.loc, site:rec.site, grp:rec.group,
    upd:alToday(), updAt:alNow().at, st:'ACTIVE', badge:'', pm:0, cm:0, real:true
  });
  ASSET_LOGS[rec.no] = [];
  alogAdd(rec.no, 'Add the new Asset Name: ' + rec.name + '. Asset No: ' + rec.no);
}

/* ---------------- reading the sheet (shared by both Import entries) ---------------- */
/* returns { err } or { rows, skipped, firstSkip, dupes } — every row that came back
   carries the six mandatory values, no straight quote, and a number and a name
   that no earlier row in the same sheet already used. */
async function ieParseFile(file){
  var name = String(file.name || '');
  if(!/\.(xlsx|xlsm)$/i.test(name)){
    return { err: /\.xls$/i.test(name)
      ? 'That is the old .xls format — open it in Excel and save as .xlsx'
      : 'Pick an Excel sheet (.xlsx)' };
  }
  var table, parts = null, own = false;
  try {
    var buf = await file.arrayBuffer();
    parts = await xrUnzip(buf);
    table = await xrTable(buf);
  } catch(e){
    return { err: 'That file could not be read — save it as .xlsx (Excel 2007 or later)' };
  }
  if(!table.length) return { err: 'That sheet is empty' };

  /* the header row is the first row that names an Asset No or Asset Name */
  var fieldOf = ieFieldMap(), header = null, head = {}, h, j;
  /* the data starts in column B — column A is the client's running number — so the
     header is looked for from the second column first. A sheet that keeps its Asset
     No in column A (a file exported from this app) falls back to the first column. */
  var iePickHead = function(startCol, needNo){
    for(h = 0; h < Math.min(table.length, 12); h++){
      var probe = {}, score = {};
      for(j = startCol; j < table[h].length; j++){
        var m = fieldOf[ieNorm(table[h][j])];
        if(!m) continue;
        if(score[m.k] !== undefined && score[m.k] >= m.w) continue;
        probe[m.k] = j; score[m.k] = m.w;
      }
      if(probe.no !== undefined || (!needNo && probe.name !== undefined))
        return { h:h, probe:probe };
    }
    return null;
  };
  var hit = iePickHead(1, true) || iePickHead(0, false);
  if(hit){ header = hit.h; head = hit.probe; }
  if(!header && header !== 0) return { err: 'No Asset No / Asset Name column found in that sheet' };

  /* a sheet made by hand keeps an example row in row 2 — only row 1 labels the
     columns — so the assets start on row 3. A file this app exported says so in
     docProps/app.xml and keeps its first asset in row 2, so that it round-trips. */
  if(parts && parts['docProps/app.xml']){
    try {
      var au = await xrBytes(parts['docProps/app.xml']);
      if(au && /M-Cube CMMS/.test(new TextDecoder('utf-8').decode(au))) own = true;
    } catch(e){}
  }
  var top = own ? header + 1 : Math.max(header + 1, 2);

  var rows = [], skipped = 0, dupes = 0, firstSkip = '', seenNo = {}, seenName = {};
  for(var r = top; r < table.length; r++){
    var row = table[r], v = {};
    if(!row || !row.some(function(c){ return String(c || '').trim(); })) continue;
    for(var k in head){ if(head[k] === undefined) continue; v[k] = String(row[head[k]] == null ? '' : row[head[k]]).trim(); }
    IE_DATES && Object.keys(IE_DATES).forEach(function(dk){ if(v[dk] !== undefined) v[dk] = ieDate(v[dk]); });
    v.site = ieSiteCode(v.site);

    var missing = null;
    IE_REQ.forEach(function(req){
      if(!missing && !String(v[req[0]] || '').trim()) missing = req[1];
    });
    if(missing){ skipped++; if(!firstSkip) firstSkip = 'row ' + (r + 1) + ' — ' + missing + ' is blank'; continue; }

    /* a straight quote is refused here too (it breaks the address bar); brackets are
       read exactly as the sheet has them — AN-AHU-01 (LEFT), CHWP[2], PUMP {A} */
    var badNo = anBadChar(v.no), badName = anBadChar(v.name);
    if(badNo || badName){
      skipped++;
      if(!firstSkip) firstSkip = 'row ' + (r + 1) + ' — ' + (badNo ? 'Asset No' : 'Asset Name')
        + ' has a quote (' + (badNo || badName) + ')';
      continue;
    }

    var kn = anKey(v.no), nm = v.name ? anKey(v.name) : '';
    if(seenNo[kn] || (nm && seenName[nm])){ dupes++; continue; }
    seenNo[kn] = 1;
    if(nm) seenName[nm] = 1;
    v.__row = r + 1;
    rows.push(v);
  }
  return { rows:rows, skipped:skipped, dupes:dupes, firstSkip:firstSkip };
}

/* ---------------- Import → Add Asset In Bulk ---------------- */
async function ieBulkRun(file){
  var p = await ieParseFile(file);
  if(p.err){ toast(p.err); return; }

  /* the register, keyed by number and by name — a row that matches either is ignored */
  var have = {}, haveName = {};
  ASSETS.forEach(function(a){
    have[anKey(a.no)] = 1;
    if(a.name) haveName[anKey(a.name)] = 1;
  });
  if(typeof ASSET_ROWS !== 'undefined')
    ASSET_ROWS.forEach(function(x){
      if(x && x.real){ have[anKey(x.no)] = 1; if(x.name) haveName[anKey(x.name)] = 1; }
    });

  var added = 0, dupes = p.dupes;
  p.rows.forEach(function(v){
    if(have[anKey(v.no)] || (v.name && haveName[anKey(v.name)])){ dupes++; return; }
    ieAddAsset(v);
    have[anKey(v.no)] = 1;
    if(v.name) haveName[anKey(v.name)] = 1;
    added++;
  });

  ieAfterWrite();
  var msg = added + ' asset(s) added';
  if(dupes) msg += ' · ' + dupes + ' already existed';
  if(p.skipped) msg += ' · ' + p.skipped + ' row(s) skipped';
  if(!added && !dupes && !p.skipped) msg = 'No row in that sheet could be read';
  toast(msg + (p.firstSkip ? ' (' + p.firstSkip + ')' : ''));
}

/* one save, then a redraw so the list shows what just happened */
function ieAfterWrite(){
  try { if(typeof storeSave === 'function') storeSave(); } catch(e){}
  try {
    if(typeof ALV !== 'undefined'){ ALV.page = 1; }
    if(typeof renderKeepScroll === 'function') renderKeepScroll(); else render();
  } catch(e){}
}

/* ---------------- Import → Replace Asset List ---------------- */
/* an asset that is already in the list (same Asset No) takes the values from the sheet;
   an asset that is not in the sheet any more is taken off the list. Work orders, PM
   schedules and logs keep their own copy of the number, so nothing else is rewritten. */
function ieUpdateAsset(cur, v){
  var next = {}, seen = {}, prev = (typeof ASSET_META !== 'undefined' && ASSET_META[cur.no]) || {};
  AN_META_KEYS.forEach(function(k){
    if(v[k] !== undefined){ seen[k] = 1; next[k] = String(v[k] == null ? '' : v[k]).trim(); }
    else next[k] = prev[k] || '';
  });
  anMetaSave(cur.no, next);
  cur.name = v.name;
  cur.site = v.site; cur.loc = v.loc; cur.sec = v.sec; cur.group = v.grp;
  if(next.atype) cur.type = next.atype;
  cur.make   = next.mfr    || cur.make   || '—';
  cur.model  = next.model  || cur.model  || '—';
  cur.serial = next.serial || cur.serial || '—';
  if(next.acq) cur.acq = next.acq;
  if(typeof ASSET_ROWS !== 'undefined'){
    ASSET_ROWS.forEach(function(r){
      if(anKey(r.no) !== anKey(cur.no)) return;
      r.name = cur.name; r.sec = cur.sec; r.loc = cur.loc; r.site = cur.site; r.grp = cur.group;
      r.upd = alToday(); r.updAt = alNow().at;
    });
  }
  ieCommitSettings(alSiteName(cur.site), cur.loc, cur.sec, cur.group);
  alogAdd(cur.no, 'Asset replaced from the imported list: ' + cur.name);
}
function ieRemoveAsset(no){
  var key = anKey(no), i, j;
  for(i = ASSETS.length - 1; i >= 0; i--) if(anKey(ASSETS[i].no) === key) ASSETS.splice(i, 1);
  if(typeof ASSET_ROWS !== 'undefined')
    for(j = ASSET_ROWS.length - 1; j >= 0; j--) if(anKey(ASSET_ROWS[j].no) === key) ASSET_ROWS.splice(j, 1);
  try { if(typeof ASSET_META !== 'undefined') delete ASSET_META[no]; } catch(e){}
  try { if(typeof ASSET_LOGS !== 'undefined') delete ASSET_LOGS[no]; } catch(e){}
}
async function ieReplaceRun(file){
  var p = await ieParseFile(file);
  if(p.err){ toast(p.err); return; }
  if(!p.rows.length){
    toast('No usable asset row in that sheet — the list was left alone' + (p.firstSkip ? ' (' + p.firstSkip + ')' : ''));
    return;
  }

  var incoming = {}, updated = 0, added = 0;
  p.rows.forEach(function(v){
    var key = anKey(v.no);
    incoming[key] = 1;
    var cur = ASSETS.filter(function(a){ return anKey(a.no) === key; })[0];
    if(cur){ ieUpdateAsset(cur, v); updated++; }
    else { ieAddAsset(v); added++; }
  });

  var removed = 0;
  ASSETS.slice().forEach(function(a){
    if(!incoming[anKey(a.no)]){ ieRemoveAsset(a.no); removed++; }
  });

  ieAfterWrite();
  var msg = 'Asset list replaced — ' + updated + ' updated · ' + added + ' added · ' + removed + ' removed';
  if(p.skipped) msg += ' · ' + p.skipped + ' row(s) skipped';
  toast(msg + (p.firstSkip ? ' (' + p.firstSkip + ')' : ''));
}
/* ============================================================
   Assets > List: Import → Replace Asset List

   Picking the entry opens the same kind of file picker as Add Asset In Bulk. Once a
   file is chosen the sheet is NOT read yet: a confirmation dialog in the middle of the
   screen asks first, because replacing the list can pull the asset out from under work
   orders, PM schedules and logs that name it.

   After confirming, the sheet is read exactly like the bulk import (row 3, column B,
   the six mandatory values, no straight quote). Then:

     · an Asset No that is already in the list  → that asset takes the sheet's values
     · an Asset No that is not in the list       → a new asset is created
     · an asset the sheet does not mention       → it is removed from the list

   Nothing else is rewritten: work orders keep their own copy of the asset number.
   ============================================================ */

/* ---------------- the file picker ---------------- */
function ieReplacePick(){
  var inp = document.getElementById('ieReplaceFile');
  if(!inp){
    inp = document.createElement('input');
    inp.type = 'file';
    inp.id = 'ieReplaceFile';
    inp.accept = '.xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12';
    inp.style.display = 'none';
    inp.addEventListener('change', function(){
      var f = inp.files && inp.files[0];
      inp.value = '';
      if(!f) return;
      IER.file = f;
      ieReplaceAsk();
    });
    document.body.appendChild(inp);
  }
  inp.click();
}

/* ---------------- the confirmation, in the middle of the screen ---------------- */
var IER = { file:null };
function ieReplaceAsk(){
  ieReplaceClose();
  var name = IER.file ? String(IER.file.name || '') : '';
  var html = '<div class="ex-modal" id="ierModal">'
    + '<div class="ex-veil" data-act="ier-cancel"></div>'
    + '<div class="ex-dialog ier-dialog" role="dialog" aria-modal="true" aria-labelledby="ierTitle">'
    + '<div class="ex-head"><h3 id="ierTitle">Replace the asset list?</h3>'
    + '<button type="button" class="ex-close" data-act="ier-cancel" aria-label="Close">' + icon('x', 'i') + '</button></div>'
    + '<div class="ex-body">'
    + '<div class="ier-file">' + icon('file', 'i') + '<span>' + esc(name) + '</span></div>'
    + '<p class="ier-warn">The list is rebuilt from this sheet. Assets whose <b>Asset No</b> is already in the list are '
    + 'updated from it, new numbers are added, and <b>every asset the sheet does not mention is removed</b>.</p>'
    + '<p class="ier-note">Work orders, PM schedules and logs that name a removed asset keep their numbers, but the '
    + 'asset behind them will no longer exist. This cannot be undone.</p>'
    + '<div class="ier-actions">'
    + '<button type="button" class="btn" data-act="ier-cancel">Cancel</button>'
    + '<button type="button" class="btn btn-bad" data-act="ier-go">Yes, replace the list</button>'
    + '</div></div></div></div>';
  document.body.insertAdjacentHTML('beforeend', html);
}
function ieReplaceClose(){
  var m = document.getElementById('ierModal');
  if(m && m.parentNode) m.parentNode.removeChild(m);
}
function ieReplaceGo(){
  var f = IER.file;
  ieReplaceClose();
  if(!f){ toast('Pick an Excel sheet (.xlsx)'); return; }
  toast('Reading ' + f.name + ' …');
  ieReplaceRun(f);
}
function handleIerAct(el){
  switch(el.dataset.act){
    case 'ier-cancel': ieReplaceClose(); break;
    case 'ier-go': ieReplaceGo(); break;
    default: break;
  }
}
document.addEventListener('keydown', function(e){
  if(e.key !== 'Escape' && e.keyCode !== 27) return;
  if(document.getElementById('ierModal')) ieReplaceClose();
});
/* ================= Filter — one centred dialog for the three lists ================= */
/* Assets > List, Preventive > List and Corrective > List all open the same dialog:
   title "Filter", button "Apply Filter", drawn with the Export sheet's widgets — a
   searchable single select for the site, multi selects whose chips sit inside the box
   for the location, the section and the asset, plus the fields that list already needs
   (Filter by + Schedule Type + Planned Date range on Preventive, Event Date on
   Corrective). Nothing is filtered until Apply Filter is pressed; Cancel, the backdrop
   and Escape leave the list exactly as it was.

   The Asset list is special in one way: its Status pills (All / Active / Inactive above
   the list) and this dialog's Status row are the SAME value — choosing Active here
   selects the Active pill behind the dialog, and pressing that pill fills this row. */

const FL_NA = 'N/A (no site)';
const FLV = { target:'', open:'', q:{} };
const FL = { site:'', locs:[], secs:[], assets:[], sched:'', by:'', from:'', to:'', st:'' };

/* the Filter button on Assets > List carries the dot while the dialog holds anything */
function alFilterOn(){
  if(!ALV) return false;
  if(ALV.site) return true;
  if(ALV.flt && ((ALV.flt.locs && ALV.flt.locs.length) || (ALV.flt.secs && ALV.flt.secs.length))) return true;
  return ALV.tab === 'active' || ALV.tab === 'inactive';
}

function flReset(target){
  FLV.target = target; FLV.open = ''; FLV.q = {};
  FL.site = ''; FL.locs = []; FL.secs = []; FL.assets = [];
  FL.sched = ''; FL.by = ''; FL.from = ''; FL.to = ''; FL.st = '';
}
function flArr(v){ return (v === undefined || v === null || v === '') ? [] : (Array.isArray(v) ? v.slice() : [v]); }
function flTxt(v){ return Array.isArray(v) ? v.join(', ') : (v === undefined || v === null ? '' : String(v)); }
function flHit(val, want){
  if(want === undefined || want === null || want === '') return true;
  if(Array.isArray(want)) return !want.length || want.indexOf(val) >= 0;
  return val === want;
}
/* Schedule Types are the ones maintained in Settings; PM_SCHEDS is only a fallback for a
   workspace that has not loaded its Settings yet */
function flScheds(){
  if(typeof AS_ROWS !== 'undefined' && AS_ROWS && AS_ROWS.sched && AS_ROWS.sched.length)
    return AS_ROWS.sched.map(function(r){ return r.n; });
  return (typeof PM_SCHEDS !== 'undefined' ? PM_SCHEDS.slice() : []);
}
function flFields(){
  if(FLV.target === 'assets') return ['site','loc','sec','st'];
  if(FLV.target === 'pm')     return ['site','loc','sec','asset','date','sched'];
  return ['site','loc','sec','asset','date'];
}
function flLabel(k){
  return {site:'System Sites', loc:'Asset Location', sec:'Asset Section', asset:'Asset',
          sched:'Schedule Type', by:'Filter by'}[k] || k;
}
function flMulti(k){ return k === 'loc' || k === 'sec' || k === 'asset'; }
function flSel(k){
  return k === 'site'  ? (FL.site ? [FL.site] : [])
    : k === 'loc'      ? FL.locs.slice()
    : k === 'sec'      ? FL.secs.slice()
    : k === 'asset'    ? FL.assets.slice()
    : k === 'sched'    ? (FL.sched ? [FL.sched] : [])
    : k === 'by'       ? (FL.by ? [FL.by] : [])
    : [];
}
function flSetSel(k, arr){
  if(k === 'site')       FL.site = arr[0] || '';
  else if(k === 'loc')   FL.locs = arr.slice();
  else if(k === 'sec')   FL.secs = arr.slice();
  else if(k === 'asset') FL.assets = arr.slice();
  else if(k === 'sched') FL.sched = arr[0] || '';
  else if(k === 'by')    FL.by = arr[0] || '';
}
/* one record per row of the list this dialog is filtering */
function flRecs(){
  if(FLV.target === 'assets')
    return ASSET_ROWS.map(function(r){ return {site:r.site, loc:r.loc, sec:r.sec, asset:r.name}; });
  if(FLV.target === 'pm')
    return PM_ROWS.map(function(r){ return {site:r.site, loc:r.loc, sec:r.sec, asset:r.asset}; });
  return cmAll().map(function(w){
    var a = assetOf(w.asset);
    return {site:w.site, loc:a.loc, sec:a.sec, asset:w.asset};
  });
}
function flSiteOpt(){ return FL.site && FL.site !== FL_NA ? { n:FL.site, code:exSiteCodeFor(FL.site) } : null; }
function flSiteMatch(rowSite, want){
  if(!want) return true;
  if(want === FL_NA) return !String(rowSite || '').trim();
  return exSiteMatches(rowSite, { n:want, code:exSiteCodeFor(want) });
}
function flChoices(k){
  var recs = flRecs();
  if(k === 'by') return ['Planned Date','Schedule Type'];
  if(k === 'sched') return flScheds();
  if(k === 'site'){
    var out = [], seen = {}, none = false;
    recs.forEach(function(r){
      if(!String(r.site || '').trim()){ none = true; return; }
      var n = alSiteName(r.site) || String(r.site || '');
      if(!n || seen[n.toLowerCase()]) return;
      seen[n.toLowerCase()] = 1; out.push(n);
    });
    out.sort(function(a, b){ return a.localeCompare(b); });
    if(none) out.push(FL_NA);
    return out;
  }
  var opt = flSiteOpt();
  var rows = recs.filter(function(r){ return !opt || flSiteMatch(r.site, FL.site); });
  var vals = [], seenV = {};
  rows.forEach(function(r){
    var v = String(r[k] || '').trim();
    if(!v || seenV[v.toLowerCase()]) return;
    seenV[v.toLowerCase()] = 1; vals.push(v);
  });
  vals.sort(function(a, b){ return a.localeCompare(b); });
  return vals;
}
function flListHtml(k){
  var q = String(FLV.q[k] || '').toLowerCase();
  var chosen = flSel(k);
  var list = flChoices(k).filter(function(n){ return !q || n.toLowerCase().indexOf(q) >= 0; });
  if(!list.length)
    return '<div class="ex-empty">' + (q ? 'No match for “' + esc(FLV.q[k]) + '”' : 'Nothing to pick here.') + '</div>';
  return list.map(function(n){
    var on = chosen.indexOf(n) >= 0;
    return '<button type="button" class="ex-opt' + (on ? ' on' : '') + '" data-act="fl-pick"'
      + ' data-k="' + k + '" data-v="' + esc(n) + '">'
      + '<span class="ex-tick">' + icon('check', 'i') + '</span><span>' + esc(n) + '</span></button>';
  }).join('');
}
function flPlaceholder(k){
  if(k === 'site')  return 'Select Site';
  if(k === 'loc')   return 'Select Location';
  if(k === 'sec')   return 'Select Section';
  if(k === 'asset') return 'Select Asset';
  if(k === 'sched') return 'Any schedule type';
  return 'Any';
}
function flFieldHtml(k){
  var multi = flMulti(k), chosen = flSel(k), open = FLV.open === k, head;
  if(!chosen.length){
    head = '<span class="ex-ph">' + flPlaceholder(k) + '</span>';
  } else if(multi){
    head = '<span class="ex-chips">' + chosen.map(function(v){
      return '<span class="ex-chip">' + esc(v) + '<button type="button" class="ex-x" data-act="fl-unpick"'
        + ' data-k="' + k + '" data-v="' + esc(v) + '" aria-label="Remove ' + esc(v) + '">×</button></span>';
    }).join('') + '</span>';
  } else {
    head = '<span>' + esc(chosen[0]) + '</span>';
  }
  return '<div class="ex-ms fl-ms' + (open ? ' open' : '') + '" data-flf="' + k + '">'
    + '<div class="ex-box" data-act="fl-open" data-k="' + k + '" role="button" tabindex="0"'
    + ' aria-haspopup="listbox" aria-expanded="' + (open ? 'true' : 'false') + '">'
    + head + '<span class="ex-caret">' + icon('chev', 'i') + '</span></div>'
    + '<div class="ex-pop"><div class="ex-pop-in">'
    + '<input class="inp-mini ex-q" data-fl-q="' + k + '" value="' + esc(FLV.q[k] || '') + '"'
    + ' placeholder="Search ' + (k === 'asset' ? 'assets' : k === 'sched' ? 'schedule types'
        : k === 'by' ? 'options' : k === 'site' ? 'system sites' : k === 'loc' ? 'locations' : 'sections') + '…">'
    + '<div class="ex-list' + (multi ? ' ex-multi' : '') + '">' + flListHtml(k) + '</div>'
    + (chosen.length ? '<div class="ex-foot"><button type="button" class="ex-clear" data-act="fl-clear" data-k="' + k + '">Clear</button></div>' : '')
    + '</div></div></div>';
}
function flStatusHtml(){
  function pill(v, label){
    return '<button type="button" class="ex-pill' + (FL.st === v ? ' on' : '') + '"'
      + ' data-act="fl-st" data-v="' + v + '">' + label + '</button>';
  }
  return '<div class="ex-pills" data-flf="st">' + pill('ACTIVE', 'Active') + pill('INACTIVE', 'Inactive') + '</div>';
}
function flDateHtml(){
  var label = FLV.target === 'pm' ? 'Planned Date Range' : 'Event Date Range';
  var key = FLV.target === 'pm' ? 'fl-pm' : 'fl-cm';
  return '<div data-flf="date"><label class="gs-lab">' + label + ' :</label>'
    + rgpHtml(key, { ph:'Leave blank to show all dates' }) + '</div>';
}
function flModalHtml(){
  var body = flFields().map(function(k){
    if(k === 'st')   return '<div class="full"><label class="gs-lab">Status :</label>' + flStatusHtml() + '</div>';
    if(k === 'date') return '<div class="full">' + flDateHtml() + '</div>';
    return '<div class="full"><label class="gs-lab">' + flLabel(k) + ' :</label>' + flFieldHtml(k) + '</div>';
  }).join('');
  return '<div class="ex-modal" id="flModal">'
    + '<div class="ex-veil" data-act="fl-close"></div>'
    + '<div class="ex-dialog" role="dialog" aria-modal="true" aria-labelledby="flTitle">'
    + '<div class="ex-head"><h3 id="flTitle">Filter</h3>'
    + '<button type="button" class="ex-close" data-act="fl-close" aria-label="Close">' + icon('x', 'i') + '</button></div>'
    + '<div class="ex-body"><div class="form-grid">' + body + '</div>'
    + '<div class="hint muted" style="font-size:11.5px;margin-top:14px">** Leave blank to view every row</div>'
    + '<div class="ex-actions" style="margin-top:16px"><button type="button" class="btn btn-primary"'
    + ' style="width:100%;justify-content:center;background:#12a396;border-color:#0e8d82"'
    + ' data-act="fl-go">Apply Filter</button></div>'
    + '</div></div></div>';
}
/* the dialog opens on the filter the list is already using */
function flOpen(target){
  flReset(target);
  if(target === 'assets'){
    FL.site = !ALV.site ? '' : (ALV.site === AL_OTHER ? FL_NA : (alSiteName(ALV.site) || ALV.site));
    if(ALV.flt){ FL.locs = flArr(ALV.flt.locs); FL.secs = flArr(ALV.flt.secs); }
    FL.st = ALV.tab === 'active' ? 'ACTIVE' : ALV.tab === 'inactive' ? 'INACTIVE' : '';
  } else {
    var a = (target === 'pm' ? PMV.adv : CMV.adv) || {};
    FL.site = a.site ? (alSiteName(a.site) || a.site) : '';
    FL.locs = flArr(a.loc); FL.secs = flArr(a.sec);
    FL.assets = flArr(a.asset);
    FL.sched = a.sched || '';
    FL.from = a.from || ''; FL.to = a.to || '';
  }
  flClose();
  document.body.insertAdjacentHTML('beforeend', flModalHtml());
}
function flClose(){
  var m = document.getElementById('flModal');
  if(m && m.parentNode) m.parentNode.removeChild(m);
  FLV.open = '';
}
function flRepaint(k){
  var f = document.querySelector('[data-flf="' + k + '"]');
  if(!f) return;
  f.outerHTML = (k === 'st') ? flStatusHtml() : (k === 'date') ? flDateHtml() : flFieldHtml(k);
  if(FLV.open === k) flFit(k);
}
function flRepaintAll(){ ['site','loc','sec','asset','sched','st'].forEach(flRepaint); }
/* same as Export: the list floats over the fields and the button, so nothing is squeezed */
function flFit(k){
  var f = document.querySelector('[data-flf="' + k + '"]');
  if(!f) return;
  var inner = f.querySelector('.ex-pop-in');
  if(inner) inner.style.maxHeight = '';
}
function flPick(k, v){
  var chosen = flSel(k);
  var single = !flMulti(k);
  if(single){
    var was = chosen[0] === v;
    flSetSel(k, was ? [] : [v]);
    if(k === 'site' && !was){ FL.locs = []; FL.secs = []; FL.assets = []; }   /* a new site invalidates the picks */
    FLV.open = '';
  } else {
    var i = chosen.indexOf(v);
    if(i >= 0) chosen.splice(i, 1); else chosen.push(v);
    flSetSel(k, chosen);
    /* a section knows its location: it fills Asset Location while that is still blank */
    var sect = (k === 'sec') ? exLocForSec(v, FL.site ? { n:FL.site, code:exSiteCodeFor(FL.site) } : null) : null;
    if(sect && sect.n && !FL.locs.length) FL.locs = [sect.n];
    /* picking a location or a section without a site fills the site in */
    if(k !== 'site' && !FL.site){
      var rec = (sect && sect.site) ? sect
        : flRecs().filter(function(r){ return k === 'loc' ? r.loc === v : k === 'sec' ? r.sec === v : r.asset === v; })[0];
      if(rec && rec.site) FL.site = alSiteName(rec.site) || rec.site;
    }
  }
  flRepaintAll();
}
function flAny(){
  return !!(FL.site || FL.locs.length || FL.secs.length || FL.assets.length ||
            FL.sched || FL.from || FL.to || (FL.st && FLV.target === 'assets'));
}
function flApply(){
  var t = FLV.target;
  if(t === 'assets'){
    ALV.site = FL.site === FL_NA ? AL_OTHER : (FL.site ? exSiteCodeFor(FL.site) : '');
    ALV.flt = { locs: FL.locs.slice(), secs: FL.secs.slice() };
    ALV.tab = FL.st === 'ACTIVE' ? 'active' : FL.st === 'INACTIVE' ? 'inactive' : 'all';
    ALV.page = 1; ALV.sel.clear();
    flClose(); refreshAl();
  } else if(t === 'pm'){
    var adv = { site: FL.site ? exSiteCodeFor(FL.site) : '', loc: FL.locs.slice(), sec: FL.secs.slice(),
                asset: FL.assets.slice(), sched: FL.sched, from: FL.from, to: FL.to };
    PMV.adv = (adv.site || adv.loc.length || adv.sec.length || adv.asset.length || adv.sched || adv.from || adv.to) ? adv : null;
    PMV.page = 1;
    flClose(); refreshPmPage();
  } else {
    var cadv = { site: FL.site ? exSiteCodeFor(FL.site) : '', loc: FL.locs.slice(), sec: FL.secs.slice(),
                 asset: FL.assets.slice(), from: FL.from, to: FL.to };
    CMV.adv = (cadv.site || cadv.loc.length || cadv.sec.length || cadv.asset.length || cadv.from || cadv.to) ? cadv : null;
    CMV.page = 1;
    flClose(); refreshCmPage();
  }
  toast(flAny() ? 'Filter applied' : 'No filter values — showing everything');
}
function flSearch(k, v){
  FLV.q[k] = v;
  var f = document.querySelector('[data-flf="' + k + '"]');
  var list = f ? f.querySelector('.ex-list') : null;
  if(list) list.innerHTML = flListHtml(k);
}
function handleFlAct(el){
  var act = el.dataset.act, k = el.dataset.k, v = el.dataset.v;
  if(act === 'fl-open'){
    var prev = FLV.open;
    FLV.open = (prev === k) ? '' : k;
    if(prev && prev !== k) flRepaint(prev);
    flRepaint(k);
    if(FLV.open === k){
      var inp = document.querySelector('[data-flf="' + k + '"] .ex-q');
      if(inp){ try{ inp.focus(); }catch(e){} }
    }
  } else if(act === 'fl-pick'){ flPick(k, v); }
  else if(act === 'fl-unpick'){ flSetSel(k, flSel(k).filter(function(x){ return x !== v; })); flRepaintAll(); }
  else if(act === 'fl-clear'){ flSetSel(k, []); if(k === 'site'){ FL.locs = []; FL.secs = []; FL.assets = []; } flRepaintAll(); }
  else if(act === 'fl-st'){ FL.st = (FL.st === v) ? '' : v; flRepaint('st'); }
  else if(act === 'fl-go'){ flApply(); }
  else if(act === 'fl-close'){ flClose(); }
}
/* the dialog owns its acts, so the page handlers never see them */
document.addEventListener('click', function(e){
  var el = e.target && e.target.closest ? e.target.closest('[data-act^="fl-"]') : null;
  if(!el) return;
  e.preventDefault(); e.stopPropagation();
  handleFlAct(el);
}, true);
document.addEventListener('input', function(e){
  var t = e.target;
  if(!t || !t.dataset) return;
  if(t.dataset.flQ !== undefined) flSearch(t.dataset.flQ, t.value);
  else if(t.dataset.flFrom !== undefined) FL.from = t.value;
  else if(t.dataset.flTo !== undefined) FL.to = t.value;
}, true);
document.addEventListener('keydown', function(e){
  if(e.key !== 'Escape' && e.keyCode !== 27) return;
  if(!document.getElementById('flModal')) return;
  if(typeof RGPV !== 'undefined' && RGPV.open) return;   /* the open calendar eats Escape */
  if(FLV.open){ FLV.open = ''; flRepaintAll(); return; }
  flClose();
});
/* a click anywhere else closes the open list */
document.addEventListener('click', function(e){
  if(!FLV.open) return;
  var t = e.target;
  if(t && t.closest && t.closest('.fl-ms')) return;
  FLV.open = ''; flRepaintAll();
}, true);
/* ================= Assets > List — the "Filtered Values" strip ================= */
/* Preventive and Corrective already show what is filtering the list as removable chips
   under their toolbar. The Asset list now does the same, drawn with the same markup and
   styles, so the four lists read alike:

     Filtered Values   [ System Sites : Sunway × ] [ Asset Location : Level 12 × ]
                       [ Asset Section : East Wing × ] [ Status : Active × ]

   One chip per field — the × clears that field and nothing else, then the list is redrawn
   without it. The site chip is the same value the List menu sets, and the status chip is
   the same value as the All / Active / Inactive pills, so both stay in step. */

function alChips(){
  if(typeof ALV === 'undefined' || !ALV) return '';
  var out = [];
  if(ALV.site) out.push(['site', 'System Sites',
    ALV.site === AL_OTHER ? FL_NA : (alSiteName(ALV.site) || ALV.site)]);
  var flt = ALV.flt || {};
  if(flt.locs && flt.locs.length) out.push(['loc', 'Asset Location', flt.locs.join(', ')]);
  if(flt.secs && flt.secs.length) out.push(['sec', 'Asset Section', flt.secs.join(', ')]);
  /* the Unscheduled page has no status to choose, so it shows no Status chip */
  if(!AL_UNSCHED && (ALV.tab === 'active' || ALV.tab === 'inactive'))
    out.push(['status', 'Status', ALV.tab === 'active' ? 'Active' : 'Inactive']);
  if(!out.length) return '';
  return '<div class="pm-fv"><span class="pm-fv-t">Filtered Values</span>'
    + '<div class="pm-chips">' + out.map(function(c){
        return '<button class="pm-chip" data-act="al-chip" data-k="' + c[0] + '">'
          + c[1] + ' : ' + esc(c[2]) + ' <span class="x">×</span></button>';
      }).join('') + '</div></div>';
}

/* the × on a chip clears just that field */
document.addEventListener('click', function(ev){
  var el = ev.target && ev.target.closest ? ev.target.closest('[data-act="al-chip"]') : null;
  if(!el) return;
  ev.preventDefault(); ev.stopPropagation();
  var k = el.getAttribute('data-k');
  if(k === 'site') ALV.site = '';
  else if(k === 'status') ALV.tab = 'all';
  else if(k === 'loc' || k === 'sec'){
    ALV.flt = ALV.flt || { locs: [], secs: [] };
    if(k === 'loc') ALV.flt.locs = []; else ALV.flt.secs = [];
    if(!(ALV.flt.locs || []).length && !(ALV.flt.secs || []).length) ALV.flt = null;
  }
  ALV.page = 1;
  if(ALV.sel && ALV.sel.clear) ALV.sel.clear();
  refreshAl();
  toast('Filter removed');
}, true);
/* ================= Assets > List — the numbers on the All / Active / Inactive pills ===== */
/* Preventive and Corrective show how many rows sit behind each tab. The Asset list now
   does too, counted on the register *after* the site, location, section and search filters
   and *before* the tab itself — otherwise every pill would only ever count itself.

   alRows() reads ALV.tab, so the tab is parked on "all" for the one synchronous read and
   put straight back; nothing else runs in between. */

function alPillCount(tab){
  if(typeof ALV === 'undefined' || !ALV) return 0;
  var keep = ALV.tab;
  ALV.tab = 'all';
  var base = alRows();
  ALV.tab = keep;
  if(tab === 'active')   return base.filter(function(r){ return r.st === 'ACTIVE'; }).length;
  if(tab === 'inactive') return base.filter(function(r){ return r.st === 'INACTIVE'; }).length;
  return base.length;
}
/* ================= the range picker — one calendar field, reusable anywhere =========
 *
 * A native <input type="date"> cannot hold a range, so every "from - to" field in the app
 * is drawn with this widget: a box that reads "02 Dec 2026 - 04 Dec 2026", a calendar
 * popover that takes the start day and then the end day, and a small x that clears it.
 * An empty box means "no range".
 *
 * It is deliberately generic — nothing in it knows about logs, filters or assets. To put a
 * range field on any page:
 *
 *     rgpHtml('orders')                          a field, empty, with the default hint
 *     rgpHtml('orders', {ph:'Any dates', title:'Order dates'})
 *
 *     rgpBind('orders', {                        (optional) keep the value where you like
 *       get: function(){ return {from: ORDER.from, to: ORDER.to}; },
 *       set: function(from, to){ ORDER.from = from; ORDER.to = to; }
 *     });
 *     rgpOnChange('orders', function(from, to){ refreshOrders(); });
 *
 * Without rgpBind the value lives in the picker's own store, so a field works with no state
 * at all; rgpValue('orders') / rgpSet('orders', from, to) / rgpClear('orders') read and
 * write it either way. Several fields may sit on one page — every lookup is scoped by the
 * data-rgp key, not by "the first field on the screen" — and a field inside a dialog works
 * too (the popover floats above the dialog at z-index 320).
 *
 * The change callback runs when the range becomes complete (both dates) or is cleared, not
 * on the first click, so a page that re-renders itself does not eat the open calendar
 * half-way through the pick.
 *
 * Round 49 moved the Staff Logs pages onto this same component (they were its only user),
 * so there is one calendar implementation in the app.
 */

var RGPV = { month: {}, value: {}, bind: {}, cb: {}, open: '' };

function rgpMonths(){ return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; }
function rgpPad(n){ return (n < 10 ? '0' : '') + n; }
function rgpISO(d){ return d.getFullYear() + '-' + rgpPad(d.getMonth() + 1) + '-' + rgpPad(d.getDate()); }
function rgpFmt(iso){
  if(!iso) return '';
  var p = String(iso).split('-');
  if(p.length !== 3) return String(iso);
  var m = Number(p[1]) - 1;
  return p[2] + ' ' + (rgpMonths()[m] || p[1]) + ' ' + p[0];
}
function rgpFmtRange(v){
  v = v || {};
  if(!v.from && !v.to) return '';
  if(v.from && v.to) return rgpFmt(v.from) + ' - ' + rgpFmt(v.to);
  if(v.from) return rgpFmt(v.from) + ' - …';
  return '… - ' + rgpFmt(v.to);
}

function rgpBind(key, spec){ if(spec) RGPV.bind[key] = spec; return RGPV.bind[key]; }
function rgpOnChange(key, fn){ RGPV.cb[key] = fn; }

function rgpValue(key){
  var b = RGPV.bind[key];
  var v = (b && typeof b.get === 'function') ? (b.get() || {}) : (RGPV.value[key] || {});
  return { from: v.from || '', to: v.to || '' };
}
function rgpStore(key, from, to){
  var b = RGPV.bind[key];
  if(b && typeof b.set === 'function') b.set(from, to);
  else RGPV.value[key] = { from: from, to: to };
}
function rgpText(key){ return rgpFmtRange(rgpValue(key)); }

/* every element carrying this key, wherever it lives (page, card, dialog) */
function rgpBoxes(key){
  return Array.prototype.slice.call(document.querySelectorAll('[data-rgp="' + key + '"]'));
}
function rgpBox(key){
  var all = rgpBoxes(key);
  for(var i = 0; i < all.length; i++){
    if(all[i].classList.contains('open')) return all[i];
  }
  return all[0] || null;
}

function rgpHtml(key, opts){
  opts = opts || {};
  var txt = rgpText(key);
  var ph = opts.ph || 'Leave blank to show all dates';
  return '<div class="rgp' + (opts.cls ? ' ' + opts.cls : '') + '" data-rgp="' + esc(key) + '"'
    + (opts.title ? ' title="' + esc(opts.title) + '"' : '') + '>'
    + '<button type="button" class="inp rgp-btn" data-rgp-btn aria-haspopup="dialog" aria-expanded="false">'
    + icon('cal', 'i')
    + '<span class="rgp-txt' + (txt ? '' : ' ph') + '">' + esc(txt || ph) + '</span>'
    + '<span class="rgp-x' + (txt ? '' : ' hide') + '" data-rgp-clear title="Clear dates">' + icon('x', 'i') + '</span>'
    + '</button>'
    + '<div class="rgp-pop" role="dialog" aria-label="Date range"><div class="rgp-body"></div></div>'
    + '</div>';
}

/* the calendar itself */
function rgpBody(key){
  var v = rgpValue(key);
  if(!RGPV.month[key]){
    var base = v.from ? new Date(Number(v.from.slice(0, 4)), Number(v.from.slice(5, 7)) - 1, 1) : new Date();
    RGPV.month[key] = new Date(base.getFullYear(), base.getMonth(), 1);
  }
  var mk = RGPV.month[key];
  var year = mk.getFullYear(), month = mk.getMonth();
  var lead = (new Date(year, month, 1).getDay() + 6) % 7;   /* Monday first */
  var total = new Date(year, month + 1, 0).getDate();
  var todayISO = rgpISO(new Date());

  var cells = [];
  for(var i = 0; i < lead; i++) cells.push('<span class="rgp-day empty"></span>');
  for(var d = 1; d <= total; d++){
    var iso = rgpISO(new Date(year, month, d));
    var cls = ['rgp-day'];
    if(iso === v.from || iso === v.to) cls.push('edge');
    else if(v.from && v.to && iso > v.from && iso < v.to) cls.push('in');
    if(iso === todayISO) cls.push('today');
    cells.push('<span class="' + cls.join(' ') + '" data-rgp-day="' + iso + '">' + d + '</span>');
  }

  var head = '<div class="rgp-h">'
    + '<button type="button" class="rgp-nav" data-rgp-nav="-1">' + icon('chev-l', 'i') + '</button>'
    + '<b>' + rgpMonths()[month] + ' ' + year + '</b>'
    + '<button type="button" class="rgp-nav" data-rgp-nav="1">' + icon('chev', 'i') + '</button>'
    + '</div>';
  var week = ['Mo','Tu','We','Th','Fr','Sa','Su'].map(function(x){
    return '<span class="rgp-wd">' + x + '</span>';
  }).join('');
  var hint = v.from ? (v.to ? 'Range selected' : 'Now pick the end date') : 'Pick the start date';
  var foot = '<div class="rgp-f">'
    + '<span class="muted" style="font-size:11px">' + esc(hint) + '</span>'
    + '<button type="button" class="btn btn-sm" data-rgp-clear>Clear</button>'
    + '</div>';

  return head + '<div class="rgp-grid">' + week + cells.join('') + '</div>' + foot;
}

function rgpPaint(key){
  var box = rgpBox(key);
  if(!box) return;
  var body = box.querySelector('.rgp-body');
  if(body) body.innerHTML = rgpBody(key);
}

/* the field itself: text, phantom placeholder, the x */
function rgpRefresh(key){
  rgpBoxes(key).forEach(function(box){
    var txt = rgpText(key);
    var label = box.querySelector('.rgp-txt');
    if(label){
      label.textContent = txt || label.dataset.rgpPh || 'Leave blank to show all dates';
      label.classList.toggle('ph', !txt);
    }
    var clear = box.querySelector('.rgp-x');
    if(clear) clear.classList.toggle('hide', !txt);
    if(box.classList.contains('open')){
      var body = box.querySelector('.rgp-body');
      if(body) body.innerHTML = rgpBody(key);
    }
  });
}

function rgpSet(key, from, to, quiet){
  rgpStore(key, from || '', to || '');
  rgpRefresh(key);
  if(quiet !== true) rgpFire(key);
  return rgpValue(key);
}
function rgpClear(key){ return rgpSet(key, '', ''); }

/* one callback per completed range (or a clear) — never half way through a pick */
function rgpFire(key){
  var v = rgpValue(key);
  if(v.from && !v.to) return;
  var fn = RGPV.cb[key];
  if(typeof fn === 'function'){ try{ fn(v.from, v.to); }catch(e){} }
}

function rgpCloseAll(){
  rgpBoxes('').forEach(function(){});
  Array.prototype.slice.call(document.querySelectorAll('.rgp.open')).forEach(function(box){
    box.classList.remove('open');
    var btn = box.querySelector('[data-rgp-btn]');
    if(btn) btn.setAttribute('aria-expanded', 'false');
  });
  RGPV.open = '';
}

function rgpToggle(key){
  var box = rgpBoxes(key)[0];
  if(!box) return;
  var open = !box.classList.contains('open');
  rgpCloseAll();
  if(!open) return;
  var v = rgpValue(key);
  RGPV.month[key] = v.from
    ? new Date(Number(v.from.slice(0, 4)), Number(v.from.slice(5, 7)) - 1, 1)
    : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  box.classList.add('open');
  var btn = box.querySelector('[data-rgp-btn]');
  if(btn) btn.setAttribute('aria-expanded', 'true');
  RGPV.open = key;
  rgpPaint(key);
}

function rgpPick(key, iso){
  var v = rgpValue(key);
  if(!v.from || v.to) rgpSet(key, iso, '', true);          /* new range starts here */
  else if(iso < v.from) rgpSet(key, iso, v.from, true);
  else rgpSet(key, v.from, iso, true);                     /* the end lands here */
  var now = rgpValue(key);
  if(now.from && now.to){
    rgpCloseAll();
    rgpFire(key);
  }
}

/* one delegated listener for every field on every page */
document.addEventListener('click', function(ev){
  var t = ev.target;
  if(!t || !t.closest) return;

  var field = t.closest('[data-rgp]');
  if(field){
    var key = field.dataset.rgp;
    if(t.closest('[data-rgp-clear]')){
      ev.preventDefault(); rgpClear(key); return;
    }
    if(t.closest('[data-rgp-btn]')){
      ev.preventDefault(); rgpToggle(key); return;
    }
    var nav = t.closest('[data-rgp-nav]');
    if(nav){
      ev.preventDefault();
      var delta = Number(nav.dataset.rgpNav) || 0;
      var base = RGPV.month[key] || new Date();
      RGPV.month[key] = new Date(base.getFullYear(), base.getMonth() + delta, 1);
      rgpPaint(key);
      return;
    }
    var day = t.closest('[data-rgp-day]');
    if(day && day.dataset.rgpDay){ ev.preventDefault(); rgpPick(key, day.dataset.rgpDay); return; }
    return;
  }
  /* a click anywhere outside closes the open calendar */
  rgpCloseAll();
}, false);

document.addEventListener('keydown', function(ev){
  if(ev.key !== 'Escape' && ev.keyCode !== 27) return;
  if(!RGPV.open) return;
  rgpCloseAll();
  ev.stopPropagation();
}, true);

/* ---------------- where each field keeps its value ---------------- */
/* the two log pages keep theirs in the variables 21z has always used, so their filters,
   empty states and counts carry on reading the same values */
rgpBind('log-staff', {
  get: function(){ return { from: sfaLogFrom, to: sfaLogTo }; },
  set: function(from, to){ sfaLogFrom = from; sfaLogTo = to; }
});
rgpOnChange('log-staff', function(){ try{ if(typeof refreshSpLogs === 'function') refreshSpLogs(); }catch(e){} });

rgpBind('log-admin', {
  get: function(){ return { from: sfaAlogFrom, to: sfaAlogTo }; },
  set: function(from, to){ sfaAlogFrom = from; sfaAlogTo = to; }
});
rgpOnChange('log-admin', function(){ try{ if(typeof refreshLogList === 'function') refreshLogList(); }catch(e){} });

/* the Filter dialog's Planned / Event Date Range rows */
rgpBind('fl-pm', {
  get: function(){ return { from: FL.from, to: FL.to }; },
  set: function(from, to){ FL.from = from; FL.to = to; }
});
rgpBind('fl-cm', {
  get: function(){ return { from: FL.from, to: FL.to }; },
  set: function(from, to){ FL.from = from; FL.to = to; }
});

/* Assets > <asset> > Maintenance */
rgpBind('maint', {
  get: function(){ return { from: MAINT.start || MAINT.from, to: MAINT.end || MAINT.to }; },
  set: function(from, to){ MAINT.start = from; MAINT.end = to; MAINT.from = from; MAINT.to = to; }
});
rgpOnChange('maint', function(from, to){
  try{ renderKeepScroll(); }catch(e){}
  try{ toast(from ? 'Showing ' + rgpFmt(from) + ' - ' + rgpFmt(to) : 'Date range cleared'); }catch(e){}
});

/* Preventive > Forecast > Generate, "Date Range" mode */
rgpBind('fcg', {
  get: function(){ return { from: FCG.start, to: FCG.end }; },
  set: function(from, to){ FCG.start = from; FCG.end = to; }
});
rgpOnChange('fcg', function(){ try{ fcgSyncSubmit(); }catch(e){} });
/* ============================================================================
   One list dress for the whole site.

   The Preventive register (Preventive > List) is the reference look: an emerald
   header band, tight rows, and a footer that reads
       Showing 1 to 15 of 27 entries            [Previous] [1] [2] [Next]
   with the numbers in teal.

   Every other list in the app is a plain <table class="tbl"> inside a .card, and
   most of them had no footer at all, or an icon-only pager of their own. Rather
   than restyle twenty render functions one by one, this module dresses whatever
   list the current page produced:

     1. pagers the page already owns (Forecast, Settings, Asset maintenance) are
        left to the page, only their button labels and classes are normalised so
        they take the register's metrics;
     2. a table with no pager of its own is paginated here — 15 rows a page, the
        same footer line and the same Previous / 1 / 2 / Next control.

   It runs after every render (and after any part of the view re-renders), is
   idempotent — a second pass over an already dressed list writes nothing — and
   leaves a table alone when it is marked .lst-skip or already carries .pm-foot /
   .al-foot (Preventive, Corrective and Assets page themselves).

   Reuse it on any future page for free: a new <table class="tbl"> inside a .card
   is dressed as soon as it is rendered. To opt out, add class "lst-skip".

     lstDress()            dress the current view now (runs by itself)
     lstPageSize(15)       the site default page size
     lstKeyOf(table)       the page-state key a given table uses
     LSTV.page[key]        which page a list is on
   ========================================================================== */

const LSTV = { size: 15, page: {}, busy: 0, obs: null, t: 0 };

/* a stable key per list: the route, the card's own title and the column headers.
   Re-rendering the page keeps the same key, so the reader stays on the page they
   were on; changing the route gives a fresh key, so a new page starts on 1. */
function lstKeyOf(t){
  const card = t.closest('.card');
  const title = card && card.querySelector('.card-h h3') ? card.querySelector('.card-h h3').textContent : '';
  const ths = [].map.call(t.querySelectorAll('thead th'), function(n){ return n.textContent.trim(); }).join(',');
  const s = (location.hash || '') + '|' + title + '|' + ths;
  let h = 5381;
  for(let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return 'l' + h.toString(36);
}

/* the data rows of a table — the "No data available in table" row is not one */
function lstRows(t){
  const body = t.tBodies[0];
  if(!body) return [];
  return [].filter.call(body.rows, function(r){
    return !(r.cells.length === 1 && r.cells[0].colSpan > 1);
  });
}

/* which element owns this table: the .tbl-wrap it sits in, else its parent */
function lstWrap(t){ return t.closest('.tbl-wrap') || t.parentElement; }

/* does the page already page this table itself?  (Forecast, Settings, Staff
   records and Asset maintenance each render their own footer and their own pager.)
   Returns that footer, or null when the list has none and must be paged here. */
function lstOwnPager(t){
  const wrap = lstWrap(t);
  if(!wrap || !wrap.parentElement) return null;
  /* the box that owns the table: walk out to the card (or to the view itself), so a
     footer written next to the card is still found, and a row of sibling panels is
     not mistaken for the owner */
  let panel = wrap.parentElement;
  while(panel && panel.id !== 'view' && !panel.classList.contains('card')) panel = panel.parentElement;
  if(!panel) panel = wrap.parentElement;
  if(panel.querySelectorAll('table').length > 1) return null;   /* two lists share a box: neither owns it */

  /* anything this module dropped here on an earlier pass is not the page's */
  const notMine = function(n){ return n && !n.closest('.lst-foot'); };

  /* .lst-foot is our own footer — never mistake it for the page's */
  const known = panel.querySelector('.pm-foot:not(.lst-foot), .al-foot, .fc-foot, .set-foot, .maint-foot');
  if(known) return known;
  const pg = [].filter.call(panel.querySelectorAll('.pg'), notMine)[0];
  if(pg) return pg;
  /* a footer the page wrote by hand: a block under the table that carries buttons */
  let sib = wrap.nextElementSibling;
  while(sib){
    if(sib.classList && sib.classList.contains('lst-foot')) break;
    if(sib.tagName === 'DIV' && sib.querySelector('button')) return sib;
    sib = sib.nextElementSibling;
  }
  return null;
}

/* a footer the page draws itself takes the register's line and the register's
   pager — one look, whatever markup the page happened to use */
function lstDressOwnFoot(f){
  if(!f || f.dataset.lstFootDone === '1') return;
  f.dataset.lstFootDone = '1';
  const known = f.classList.contains('pm-foot') || f.classList.contains('al-foot') ||
                f.classList.contains('fc-foot') || f.classList.contains('set-foot');
  if(!known && !f.classList.contains('pg')){
    /* a hand-written footer carries its own colours and padding inline: drop them
       so the site rule reaches it (a bare .pg is just the pager, not a footer) */
    f.classList.add('lst-foot');
    f.removeAttribute('style');
  }
  [].forEach.call(f.querySelectorAll('.pg'), lstFixPager);
  if(f.querySelector('.pg')) return;
  /* the pager sits in a bare <div> of .btn pills: give it the register's classes */
  [].forEach.call(f.querySelectorAll('div'), function(row){
    if(!row.querySelector('button') || row.querySelector('div')) return;
    const btns = [].filter.call(row.querySelectorAll('button'), function(){ return true; });
    if(!btns.length) return;
    row.classList.add('pg');
    row.classList.add('pm-pg');
    row.removeAttribute('style');
    btns.forEach(function(b){
      const label = (b.textContent || '').trim();
      const active = b.classList.contains('btn-primary') || b.classList.contains('on');
      b.classList.remove('btn', 'btn-sm', 'btn-primary', 'btn-ghost');
      b.removeAttribute('style');
      b.classList.add(/^\d+$/.test(label) ? 'pg-n' : 'pg-nav');
      if(active) b.classList.add('on');
      if(label === '‹') b.textContent = 'Previous';
      else if(label === '›') b.textContent = 'Next';
    });
  });
}

/* the register's pager: Previous / 1 2 … n / Next, numbers in teal */
function lstPager(key, page, pages){
  const out = [];
  const num = function(n){
    return '<button class="pg-n' + (n === page ? ' on' : '') + '" data-act="lst-page" data-k="' + key +
      '" data-p="' + n + '">' + n + '</button>';
  };
  out.push('<button class="pg-nav" data-act="lst-page" data-k="' + key + '" data-p="' + (page - 1) + '"' +
    (page <= 1 ? ' disabled' : '') + '>Previous</button>');
  if(pages <= 7){ for(let i = 1; i <= pages; i++) out.push(num(i)); }
  else { [1,2,3,4,5].forEach(function(i){ out.push(num(i)); }); out.push('<span class="pg-gap">…</span>'); out.push(num(pages)); }
  out.push('<button class="pg-nav" data-act="lst-page" data-k="' + key + '" data-p="' + (page + 1) + '"' +
    (page >= pages ? ' disabled' : '') + '>Next</button>');
  return out.join('');
}

/* an icon-only pager (‹ 1 ›) becomes the register's pager (Previous 1 Next) */
function lstFixPager(pg){
  if(!pg || pg.dataset.lstFix === '1') return;
  pg.dataset.lstFix = '1';
  if(!pg.classList.contains('pm-pg')) pg.classList.add('pm-pg');
  [].forEach.call(pg.querySelectorAll('button'), function(b){
    const label = (b.textContent || '').trim();
    if(label === '‹' || label === '<'){ b.textContent = 'Previous'; b.classList.add('pg-nav'); }
    else if(label === '›' || label === '>'){ b.textContent = 'Next'; b.classList.add('pg-nav'); }
    else if(/^\d+$/.test(label)){ b.classList.add('pg-n'); }
    else if(label === '…'){ b.classList.add('pg-gap'); }
  });
}

/* the footer line + pager under a table that has none of its own */
/* the card that holds a list is marked, so the rules that divide a card (the line under
   its title, under its toolbar, over its footer) can be held to the register's 16px
   instead of running into the panel's own border */
function lstCard(t){
  const card = t.closest('.card');
  if(!card) return null;
  if(!card.classList.contains('lst-card')) card.classList.add('lst-card');
  /* the register IS the card's padding on Preventive / Corrective / Assets: nothing to add */
  const pad = parseFloat(getComputedStyle(card).paddingLeft) || 0;
  return { card: card, padded: pad >= 16 };
}

function lstDressTable(t){
  if(t.classList.contains('lst-skip')) return;

  /* the 16px inset is set here as well as in the stylesheet: a page that renders a table
     without a .tbl-wrap (or with its own margins) cannot end up flush against the border */
  const owner = lstCard(t);
  const wrap0 = lstWrap(t);
  if(owner && !owner.padded && wrap0 && wrap0 !== t){
    if(wrap0.style.marginLeft !== '16px') wrap0.style.marginLeft = '16px';
    if(wrap0.style.marginRight !== '16px') wrap0.style.marginRight = '16px';
    /* a card that opens straight onto the register needs the inset above it too,
       otherwise the band sits on the panel's top border */
    const first = owner.card.firstElementChild;
    if((first === wrap0 || first === t) && wrap0.style.marginTop !== '16px') wrap0.style.marginTop = '16px';
  }

  const rows = lstRows(t);
  const total = rows.length;
  const key = lstKeyOf(t);
  const pages = Math.max(1, Math.ceil(total / LSTV.size));
  let page = LSTV.page[key] || 1;
  if(page > pages) page = pages;
  if(page < 1) page = 1;
  LSTV.page[key] = page;

  const from = (page - 1) * LSTV.size;
  const to = Math.min(from + LSTV.size, total);
  for(let i = 0; i < rows.length; i++){
    const want = (i >= from && i < to) ? '' : 'none';
    if(rows[i].style.display !== want) rows[i].style.display = want;
  }

  const wrap = lstWrap(t);
  const host = wrap.parentElement || wrap;
  let foot = wrap.nextElementSibling;
  if(!foot || !foot.classList.contains('lst-foot')){
    foot = document.createElement('div');
    foot.className = 'pm-foot lst-foot';
    host.insertBefore(foot, wrap.nextSibling);
  }

  const line = 'Showing ' + (total ? from + 1 : 0) + ' to ' + to + ' of ' +
    total.toLocaleString('en-US') + ' entries';
  const html = '<div><div>' + line + '</div></div><div class="pg pm-pg">' +
    lstPager(key, page, pages) + '</div>';
  if(foot.dataset.sig !== html){
    foot.innerHTML = html;
    foot.dataset.sig = html;
  }
}

/* the whole pass: normalise the pagers the pages own, then page the rest */
function lstDress(){
  if(LSTV.busy) return;
  const view = document.getElementById('view');
  if(!view) return;
  LSTV.busy = 1;
  if(LSTV.obs) LSTV.obs.disconnect();
  try{
    [].forEach.call(view.querySelectorAll('.pg'), lstFixPager);
    [].forEach.call(view.querySelectorAll('table.tbl'), function(t){
      lstCard(t);                       /* every list card, paged here or by the page */
      const own = lstOwnPager(t);
      if(own) lstDressOwnFoot(own);
      else lstDressTable(t);
    });
  }finally{
    if(LSTV.obs) LSTV.obs.observe(view, { childList: true, subtree: true });
    LSTV.busy = 0;
  }
}

function lstPageSize(n){
  LSTV.size = Math.max(1, parseInt(n, 10) || 15);
  lstDress();
}

/* the pager is ours — click it before the app's own action router sees it */
document.addEventListener('click', function(e){
  const b = e.target.closest ? e.target.closest('[data-act="lst-page"]') : null;
  if(!b) return;
  e.preventDefault();
  e.stopPropagation();
  LSTV.page[b.dataset.k] = parseInt(b.dataset.p, 10) || 1;
  lstDress();
}, true);

/* a page that re-renders part of itself (a filter, a tab, a search box) gets its
   list dressed again; the pass above is idempotent, so this settles after one go */
(function lstWatch(){
  const view = document.getElementById('view');
  if(!view) return;
  if(!LSTV.obs) LSTV.obs = new MutationObserver(function(){
    if(LSTV.busy) return;
    clearTimeout(LSTV.t);
    LSTV.t = setTimeout(lstDress, 0);
  });
  LSTV.obs.observe(view, { childList: true, subtree: true });
})();
/* ============================================================
   Assets > List: Import / Export menu

   The toolbar button was rendered disabled by the plugin. It is a dropdown
   with two Import entries (replace the whole list / add to it) and one Export
   entry (all assets, Excel). Picking an entry closes the menu and does nothing
   else yet — the file handling comes later.

   The menu is state-driven (IEV.open) and only its own wrapper is repainted, so
   opening it never disturbs the list, the search box or a selection. Clicks
   outside and Escape close it. ============================================================ */
function ieMenuHtml(){
  var it = function(k, label, ic){
    return '<button class="ie-item" role="menuitem" data-act="al-ie-pick" data-k="' + k + '">'
      + icon(ic, 'i') + '<span>' + esc(label) + '</span></button>';
  };
  return '<div class="ie-menu' + (IEV.open ? ' show' : '') + '" id="ieMenu" role="menu">'
    + '<div class="ie-sect">Import</div>'
    + it('replace', 'Replace Asset List', 'upload')
    + it('add', 'Add Asset In Bulk', 'upload')
    + '<div class="ie-rule"></div>'
    + '<div class="ie-sect">Export</div>'
    + it('excel', 'All Assets (Excel)', 'dl')
    + '</div>';
}
function ieWrapHtml(){
  return '<div class="ie-wrap" id="ieWrap">'
    + '<button class="btn btn-sm" data-act="al-ie" aria-haspopup="true" aria-expanded="'
    + (IEV.open ? 'true' : 'false') + '">'
    + icon('dl', 'i') + 'Import / Export ' + icon('chev', 'i') + '</button>'
    + ieMenuHtml()
    + '</div>';
}
function repaintIe(){
  var w = document.getElementById('ieWrap');
  if(w) w.outerHTML = ieWrapHtml();
}
/* outside click / Escape close the menu (capture, so it runs before the action
   dispatcher — a click on the button itself is left to that dispatcher to toggle) */
document.addEventListener('click', function(e){
  if(!IEV.open) return;
  var t = e.target;
  if(t && t.closest && t.closest('#ieWrap')) return;
  IEV.open = false;
  repaintIe();
}, true);
document.addEventListener('keydown', function(e){
  if(!IEV.open) return;
  if(e.key === 'Escape' || e.keyCode === 27){ IEV.open = false; repaintIe(); }
});
/* ============================================================
   Work Order Template master data — one re-seed per data version

   General Settings > Work Order Templates reads four lists: Checklist,
   Task, Task Types and Multiple Options. All four now come from
   assets/tpl-data.js, generated from the client's CHECKLIST_All.xlsx
   (tools/gen-tpl-data.py).

   A workspace that still holds the plugin's demo lists — or an older
   extract — is re-filled once per data version. The fill happens as soon
   as the shared workspace arrives (storeApply), and again on the first
   paint for a browser that has no cloud copy, so the lists start clean
   either way. Nothing is left pointing at a checklist or a category that
   no longer exists: work orders, PM schedules and assets keep their own
   data, they just drop a dead checklist code.

   To re-seed from a fresh sheet: re-run tools/gen-tpl-data.py (it writes a
   new version stamp), rebuild, ship. ============================================================ */
var TPL_SEED_VERSION = (typeof MCUBE_TPL !== 'undefined' && MCUBE_TPL && MCUBE_TPL.version) || '';

function tplFillList(target, data){
  if(!Array.isArray(target) || !Array.isArray(data)) return false;
  target.length = 0;
  for(var i = 0; i < data.length; i++) target.push(data[i]);
  return true;
}

function tplSeedWorkOrders(){
  if(!TPL_SEED_VERSION) return false;
  if(typeof STATE === 'undefined' || !STATE) return false;
  /* a clean-sheet reset empties the lists but keeps this flag, so an empty set
     of lists re-seeds too (a single deleted row never does) */
  var emptied = !TEMPLATES.length && !TASKS.length && !TASK_TYPES.length;
  if(STATE.tplSeed === TPL_SEED_VERSION && !emptied) return false;

  /* the version stamp goes in first: if a fill throws, the next load retries */
  STATE.tplSeed = '';

  tplFillList(TASK_TYPES,  MCUBE_TPL.TASK_TYPES);
  tplFillList(OPTION_SETS, MCUBE_TPL.OPTION_SETS);
  tplFillList(TASKS,       MCUBE_TPL.TASKS);
  tplFillList(TEMPLATES,   MCUBE_TPL.TEMPLATES);

  /* the plugin's generated task names and the Category list are gone */
  if(typeof TASK_POOL !== 'undefined' && Array.isArray(TASK_POOL)) TASK_POOL.length = 0;
  if(typeof CATEGORY_ROWS !== 'undefined' && Array.isArray(CATEGORY_ROWS)) CATEGORY_ROWS.length = 0;
  if(typeof CAT_NAMES !== 'undefined' && Array.isArray(CAT_NAMES)) CAT_NAMES.length = 0;

  /* drop references to a checklist code that is not in the list any more */
  var codes = {}, i;
  for(i = 0; i < TEMPLATES.length; i++) codes[TEMPLATES[i].code] = 1;
  var lists = [
    typeof WOS !== 'undefined' ? WOS : null,
    typeof PM_ROWS !== 'undefined' ? PM_ROWS : null,
    typeof ASSETS !== 'undefined' ? ASSETS : null
  ];
  lists.forEach(function(list){
    if(!Array.isArray(list)) return;
    list.forEach(function(row){
      if(!row) return;
      if(row.tpl && !codes[row.tpl]) row.tpl = '';
      if('cat' in row) row.cat = '';
    });
  });

  STATE.tplSeed = TPL_SEED_VERSION;
  try{ if(typeof refreshWo === 'function') refreshWo(); }catch(e){}
  /* persist the cleaned lists so the next browser opens the same data */
  setTimeout(function(){ try{ storeSave(); }catch(e){} }, 80);
  return true;
}

/* ============================================================
   Round 53 — the settings list is the one source of Schedule Types,
   a one-time type, and the Unscheduled page behind the No Schedule count.
   ============================================================ */

/* the Schedule Type values on New PM are the ones Settings → Assets → Schedule Type holds
   (the same list the Asset Schedule tab reads) — there is no second, hard-coded list */
function npmSchedNames(){
  return (typeof schTypeList === 'function' ? schTypeList() : []).map(t=>t.l).filter(Boolean);
}
/* the line under the Schedule Type field: a one-time type says what it will do */
function npmSchedHint(){
  if(!NPM.sched) return '';
  return schIsOnce(NPM.sched)
    ? 'This type is one time only — it generates a single work order and no repeating schedule'
    : '';
}
/* an asset is scheduled when either source holds a schedule for it: the asset's own
   Schedule tab, or the schedules the Forecast / Schedule list reads */
function alHasSched(no){
  /* a one-time type is not a schedule — it generates one work order and stops, so an
     asset whose only job is one time still counts as having no schedule */
  const live = (typeof SCH_DATA !== 'undefined' ? (SCH_DATA[no] || []) : [])
    .filter(x=>!schIsOnce(x.k));
  if(live.length) return true;
  return (typeof SCHEDULES !== 'undefined' ? SCHEDULES : [])
    .some(s=>s.asset === no && !schIsOnce(s.freq));
}
/* a one-time schedule is finished once its work order is raised: the forecast row and the
   asset's schedule item both go, so nothing further is generated for that type */
function fcRetire(asset, type){
  const left = (SCH_DATA[asset] || []).filter(x=>x.k !== type);
  if(left.length) SCH_DATA[asset] = left; else delete SCH_DATA[asset];
  const i = FC_ROWS.findIndex(r=>r.id === asset + '::' + type);
  if(i >= 0) FC_ROWS.splice(i, 1);
  return true;
}

/* ---------- Assets → Unscheduled ----------
   The Assets list on the rows that carry no schedule at all: the same card, the same
   toolbar, the same table and the same footer — a drill-down of the Active tab, not a
   second list with its own rules. The pills, Generate QR Code and the Import / Export
   menu are the parts that would not mean anything here, so they are not drawn. */
var AL_UNSCHED = false;
function unscheduledPage(){
  AL_UNSCHED = true;
  ALV.tab = 'active'; ALV.page = 1; ALV.sel.clear();
  return pageHead({crumb:['Assets','Unscheduled'], title:'Unscheduled',
    sub:'Active assets that have no maintenance schedule',
    body: alPageBody()});
}

/* ============================================================
   Round 54 — Assets > Unscheduled > Add Schedules.
   One schedule form for many assets: the same type picker, the same panels and the
   same draft as Assets > <asset> > Schedule > Edit, saved onto every asset selected
   on the Unscheduled page — with or without generating their PMs.
   ============================================================ */

/* the assets ticked on the Unscheduled page are the ones this page works on */
function alUnschedSelected(){ return [...ALV.sel].filter(Boolean); }

/* the draft belongs to the page, not to an asset: it survives a re-render, and it is
   thrown away when the selection changes */
function schEnterBulk(key){
  if(SCHD.no === key) return;
  SCHD.no = key;
  SCHD.items = [];
}

/* write the draft onto one asset: the same type replaces, a new type is added, so a
   schedule that is already on the asset is never doubled */
function schMergeAsset(no, items){
  const cur = (SCH_DATA[no] || []).slice();
  const lines = [];
  items.forEach(it=>{
    const copy = Object.assign({}, it, {tasks:(it.tasks||[]).map(k=>Object.assign({}, k))});
    const i = cur.findIndex(x=>x.k === copy.k);
    if(i >= 0) cur[i] = copy;
    else { cur.push(copy); lines.push('Added the Maintenance schedule: ' + copy.k); }
  });
  SCH_DATA[no] = cur;
  alogAdd(no, 'Updated the asset maintenance schedule', lines.join('; ') || 'No schedule changed');
  alTouch(no);
  return (typeof fcSyncAsset === 'function') ? fcSyncAsset(no) : {added:0, updated:0, removed:0};
}

/* Save Schedules / Save & Generate PM */
function schuCommit(gen){
  const nos = alUnschedSelected();
  if(!nos.length){ toast('Select at least one asset on the Unscheduled page first'); return; }
  if(!SCHD.items.length){ toast('Pick at least one schedule type to add first'); return; }
  const bad = SCHD.items.find(it=>!it.last);
  if(bad){ toast('Set the last maintenance date for the ' + bad.k + ' schedule'); return; }
  let done = 0, pms = 0, skipped = 0;
  nos.forEach(no=>{
    schMergeAsset(no, SCHD.items);
    done++;
    if(gen) SCHD.items.forEach(it=>{
      const res = schGenPmMake(no, it.k);
      if(res.ok) pms++; else skipped++;
    });
  });
  try{ storeSoon(); }catch(err){}
  const kinds = SCHD.items.map(it=>it.k).join(', ');
  renderKeepScroll();
  toast((gen ? done + ' asset(s) scheduled · ' + pms + ' PM(s) generated'
             : done + ' asset(s) scheduled')
        + ' — ' + kinds + (gen && skipped ? ' · ' + skipped + ' skipped' : ''));
}
function handleSchuAct(el){
  switch(el.dataset.act){
    case 'schu-save': schuCommit(false); break;
    case 'schu-savegen': schuCommit(true); break;
    default: break;
  }
}

/* ---------- the page ---------- */
function unscheduledAddPage(){
  AL_UNSCHED = true;
  const nos = alUnschedSelected();
  schEnterBulk('bulk:' + nos.join('|'));
  const items = SCHD.items;
  const ready = nos.length > 0;
  const save = `<button class="btn btn-primary btn-sm" data-act="schu-save"${ready?'':' disabled'}
      title="Write these schedules onto every asset selected">${icon('check','i')}Save Schedules</button>`;
  const saveGen = `<button class="btn btn-sm schu-gen" data-act="schu-savegen"${ready?'':' disabled'}
      title="Write these schedules and raise the PMs they are owed">${icon('cal','i')}Save &amp; Generate PM</button>`;
  const chips = ready
    ? nos.map(no=>{
        const a = (typeof assetOf === 'function') ? assetOf(no) : null;
        const nm = (a && a.name && a.name !== no) ? a.name : '';
        return `<span class="as-chip">${esc(no)}${nm?` <span style="opacity:.72;font-weight:600">— ${esc(nm)}</span>`:''}</span>`;
      }).join('')
    : '';
  const picker = `<select class="inp" data-sch-add style="height:34px">
      <option value="">Select schedule types to add or edit</option>
      ${schTypeList().map(t=>`<option value="${esc(t.l)}" ${items.some(it=>it.k===t.l)?'disabled':''}>${esc(t.l)} — ${esc(t.s)}${items.some(it=>it.k===t.l)?' (added)':''}</option>`).join('')}
    </select>`;
  return `<div class="page">
    <div class="crumb" style="gap:2px">${crumbHtml([['Home', CRUMB_HOME], ['Assets','#/assets/list'],
      ['Unscheduled','#/assets/unscheduled'], ['Add Schedules', null]])}</div>
    <div class="page-head"><div><h1>Add Schedules</h1>
      <p>Add maintenance schedules to the assets you selected on the Unscheduled page.</p></div>
      <div class="head-actions"></div></div>
    <div class="card">
      <div class="card-h"><h3>${icon('box','i')}Assets Selected</h3>
        <div class="right"><span class="muted" style="font-size:11.5px">${nos.length} asset${nos.length===1?'':'s'} selected</span></div></div>
      ${ready ? `<div class="card-b"><div class="as-chips" style="margin-bottom:0">${chips}</div></div>`
              : `<div class="card-b"><div class="empty">No asset is selected.
                   <br><br><a class="btn btn-sm btn-primary" href="#/assets/unscheduled">${icon('arrow','i')}Back to Unscheduled</a>
                 </div></div>`}
    </div>
    ${ready
      ? `<div class="card as-card">
           <label class="as-lab">Add schedule type</label>
           ${items.length ? `<div class="as-chips">${items.map(it=>`<span class="as-chip">${esc(schLabel(it))}
                <button data-act="sch-rmtype" data-k="${esc(it.k)}" title="Remove ${esc(it.k)}">&times;</button></span>`).join('')}</div>` : ''}
           ${picker}
           <div class="as-hint">Select schedule types above to configure each type — the same schedules are written to every asset selected.</div>
           ${items.length ? `<div class="as-pgrid">${items.map(schPanel).join('')}</div>` : ''}
         </div>
         <div class="as-savebar">${save}${saveGen}</div>`
      : ''}
  </div>`;
}
