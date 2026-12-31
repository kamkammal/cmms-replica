# M-CUBE CMMS — standalone Cloudflare site

The WordPress plugin `mcube-cmms` 1.51.0 turned into a standalone site that runs on
**Cloudflare Workers** with **R2** as its storage. No WordPress, no PHP, no browser-only
data: everyone who signs in works on the same shared workspace, and the workspace lives
in an R2 bucket.

```
                    ┌──────────────────────────────────────────────┐
   browser  ──────► │  Worker (src/index.js)                       │
                    │                                              │
   /            ───► │  static assets  → public/index.html          │
   /assets/*    ───► │                   public/assets/app.js|css   │
                    │                                              │
   /api/auth/*  ───► │  auth.js   PBKDF2 + signed session cookie    │──┐
   /api/state   ───► │  state.js  delta merge, ETag-guarded writes  │──┤   R2 bucket
   /api/files/* ───► │  files.js  attachment bytes, ranged reads    │──┘  (STATE_BUCKET)
                    └──────────────────────────────────────────────┘
```

## What actually changed

The plugin was **not** a WordPress app with PHP storage — it was a 848 KB single-file
browser app (`admin/js/mcube.js`) that WordPress merely hosted, and the PHP only did
plumbing (admin menu, full-screen iframe, `[mcube_cmms]` shortcode). So the port is
narrow and deliberate:

| In the plugin | On this site |
| --- | --- |
| WordPress admin menu / iframe / shortcode | one static document (`public/index.html`) |
| Data in `localStorage` (`mcube-cmms:state:v1`, gzipped deltas) | same payload, stored as `workspaces/default/state.json.gz` in R2; the browser copy is only a cache |
| Attachment bytes in the browser's IndexedDB | R2 (`workspaces/default/files/<id>`), with IndexedDB kept as a local cache so previews stay instant |
| "Login" in the browser: hard-coded temp password, hash in the data blob | server-side accounts in R2, PBKDF2-SHA256, HttpOnly signed session cookie, forced password change, session invalidation on password change |
| `&mcube_reset=1` clears this browser | `DELETE /api/state` (admin only) clears the shared workspace |
| `mcubeStore.export()/load()` in the console | still there, and now pushes to / pulls from the server |

The app itself is untouched apart from the seams listed above — **184 surgical patches**,
all in `tools/patches/`, applied by `tools/build-app.mjs`, which fails loudly if a future
plugin release moves one of those seams.

## Quick start (local)

```bash
npm install          # only needed for `wrangler` (dev server has no dependencies)
npm run dev          # http://localhost:8787  — runs the real Worker against a disk R2
```

`npm run dev` imports `src/index.js` and hands it a fake `env`: an R2 stand-in in
`.devdata/r2/`, the files in `public/`, and a generated `SESSION_SECRET`. Same router,
same auth, same merge code that deploys — nothing is re-implemented for development.

## Updating an install that already exists

`mcube-cmms-update-NN.zip` is an **overlay** (no `package.json`, no `node_modules`) — unpack it
on top of the folder you already deploy from and redeploy; only the files that round changed are
replaced:

```powershell
$z = Get-ChildItem "$env:USERPROFILE\Downloads\mcube-cmms-update-43*.zip" | Sort-Object LastWriteTime | Select-Object -Last 1; tar -xf $z.FullName -C . ; git add -A ; git commit -m "export popup: one fixed field height, floating value list, three rows, section fills location" ; git push
```

Run it from the project folder. Swap the tail for `; npm run deploy` if you deploy by hand
instead of from git.

What the overlay carries, so the size stays honest (round 50: 26 files, 438 KB):

| In the update zip | Why |
| --- | --- |
| `public/assets/*`, `public/index.html` | the bundle the Worker serves — this is the round |
| `src/*`, `wrangler.jsonc`, `package.json` | the Worker itself |
| `tools/build-app.mjs`, `tools/standalone.css`, `tools/tpl-data.js`, `tools/seed.mjs`, `tools/ship.mjs` | the build stays reproducible on your machine |
| `tools/patches/NN*` — **this round's patches only** | the review trail for that round; earlier rounds' patches are already in your tree |
| `README.md`, `DEPLOY*.md`, `CLEAN-SHEET.md`, `tests/e2e.py` | the docs and the end-to-end test |

Earlier rounds' patch files are deliberately **not** re-sent (they are ~88 KB of the zip and
never change); nothing at runtime reads them, and `node tools/build-app.mjs` still rebuilds
`public/assets/app.js` byte-for-byte from the overlay plus the patches already in the tree.
Build both zips with:

```powershell
node tools/ship.mjs 54 --full                                   # update-54.zip + full.zip
node tools/ship.mjs 54 --patch-rounds 54                        # a delivery of this round only
```

**One delivery, one number.** Every zip that goes out carries a round number of its own, even
when it only repairs what the round before it did — a rebuild never reuses a name you may
already have in Downloads (which is how a browser ends up saving `…-50 (2).zip` and nobody can
tell which build is which). The build tag in `src/index.js` moves with it
(`/assets/app.css?v=unsched-add-1`, `/api/health` → `"build":"unsched-add-1"`), so the payload
can always be identified without trusting the file name.

`mcube-cmms-full.zip` is the whole project — every patch since round 1, `dev/`, `tools/`,
`tests/` — for a new machine or to restore a lost patch folder (`npm install` + `npx wrangler
login` needed). Step-by-step, including why the commands are one line each, is in
[DEPLOY-WINDOWS.md](DEPLOY-WINDOWS.md#updating-an-existing-install).

Sign in with `admin` / `M-Cube@2026` (dev seeds it without the forced password change).
`npm run dev:reset` wipes the local bucket and starts clean.

## Deploy

New to Cloudflare? Follow **`DEPLOY.md`** instead — it is the same thing in plain words,
with the checks to run at each step.

```bash
# 1. a bucket (skip if you already made one — just put its name in wrangler.jsonc)
npx wrangler r2 bucket create mcube-cmms

# 2. secrets — SESSION_SECRET is required, the app refuses sessions without it
openssl rand -base64 32 | npx wrangler secret put SESSION_SECRET
npx wrangler secret put ADMIN_PASSWORD            # the first administrator's password

# 3. ship
npm run deploy                                     # → https://mcube-cmms.<subdomain>.workers.dev
```

Then the first sign-in is `admin` + the `ADMIN_PASSWORD` you set, and the app
**forces a password change** before it opens (`ADMIN_MUST_CHANGE`, default on).
Rename or re-point the workspace with `WORKSPACE_ID` in `wrangler.jsonc`.

`wrangler.jsonc` uses `"run_worker_first": ["/", "/api/*"]`, which needs **wrangler ≥ 4.20**
(it keeps `/assets/*` on the free asset path while still running the Worker for the shell —
that is what puts the CSP on the HTML). On an older wrangler use `"run_worker_first": true`.

Optional custom domain: **Workers → your Worker → Settings → Domains & Routes → Add
custom domain** (`cmms.yourcompany.com`). No DNS or certificate work beyond that.

Verify the deployment end to end, from anywhere:

```bash
node tools/smoke.mjs --url https://cmms.yourcompany.com --username admin --password '...'
```

### Configuration (`wrangler.jsonc` → `vars` / secrets)

| Name | Kind | Default | Purpose |
| --- | --- | --- | --- |
| `STATE_BUCKET` | R2 binding | `mcube-cmms` | everything the site stores |
| `SESSION_SECRET` | secret | — | **required**; signs session cookies |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | var / secret | `admin` / — | seeds the first administrator |
| `ADMIN_STAFF` | var | `weiming.tan` | which STAFF row the admin appears as |
| `ADMIN_MUST_CHANGE` | var | `1` | force a password change on first sign-in |
| `WORKSPACE_ID` | var | `default` | R2 prefix, for more than one workspace |
| `PBKDF2_ITERATIONS` | var | `10000` | password hashing cost — see the CPU budget below |
| `AUTH_MODE` | var | `password` | `password` (accounts in R2) or `access` (Cloudflare Access) |
| `ADMIN_EMAILS` | var | — | Access mode: emails that get admin powers |
| `STAFF_MAP` | var | — | Access mode: `email=staff.username` pairs, so names map to the register |

## Accounts

With `AUTH_MODE=password` (the default), accounts are rows in `auth/users.json` in R2,
managed over the admin API. The CLI is a
thin client for it, so it works against local dev and production alike:

```bash
node tools/users.mjs list
node tools/users.mjs add --username suresh.k --name "Suresh Kumar" --staff suresh.k --password 'Welcome@2026!'
node tools/users.mjs update --username suresh.k --staff suresh.k --name "Suresh Kumar"
node tools/users.mjs reset --username suresh.k --password 'Another@2026!'
node tools/users.mjs disable --username suresh.k

# production
node tools/users.mjs --url https://cmms.yourcompany.com --admin admin --admin-password '...' list
```

Passwords (temporary ones included) must satisfy the policy: 12+ characters with mixed case
and a digit while `PBKDF2_ITERATIONS` is below 50 000, 8+ above it.

`--staff` maps an account to the username in the app's own **Administration → Staff**
register, so the header, profile and "reported by" fields show that person. An account
with no matching staff row still works: the Worker returns the display name with the
session and the app uses it directly.

`update` repairs an existing account's identity — `--name`, `--staff`, `--position`,
`--dept`, `--role` — without touching the password, so a mis-mapped account is fixed
without issuing a new one. Changing `--role` bumps the account's session epoch: any open
browser is asked to sign in again, because admin rights must not linger in a stale tab.

Two roles: `admin` (can reset the shared workspace, manage accounts) and `member`.
Both read and write the same workspace — that is what "one shared workspace" means here.

With `AUTH_MODE=access` there are no accounts to manage: Cloudflare Access decides who gets
in (email one-time code, Google, Microsoft, …) and `tools/users.mjs` is not used. The API
refuses the password routes outright, and sign-out redirects to `/cdn-cgi/access/logout`.

## What actually saves, and what was only a demo

The plugin is a high-fidelity UI: some flows write to the workspace, others were built as
clickable mockups. Verified by reading each handler and by testing in a browser:

| Flow | Writes to R2? |
| --- | --- |
| Register an asset (Assets → New Asset → **Add**) | ✅ yes — the button stays disabled until required fields are filled |
| New CM / work order (Corrective → New CM) | ✅ yes |
| New PM (Preventive → New PM) | ✅ yes |
| Work order execution: assign, checklist, complete, verify, confirm | ✅ yes |
| **Add New Staff** (Administration → Add New Staff → Add) | ✅ fixed in this build — it used to show "User created" and save nothing |
| Checklist template save, document status changes | ✅ yes |
| WIR / WCR authoring: **Save draft**, **Publish**, **Add line item** | ❌ toast only |
| Preventive **schedule** edit (Forecast / Schedule → Save) | ❌ toast only |
| SCM work request, Import / Export, Print / PDF, report generation | ❌ toast only (the Staff screen's Import/Export button is disabled) |

The `tools/seed.mjs` route is the reliable way to bulk-load staff; `Add New Staff` now works
for one-offs.

## Starting from a clean sheet

The app ships with a small seeded company inside it (9 staff, 27 work orders, 15 assets,
documents, logs) — the last of the demo scaffolding; `tools/seed.mjs` empties it whenever you
want a blank workspace. `tools/seed.mjs` empties those business lists while leaving everything on the
Settings screens intact, and optionally loads your own staff from a CSV or JSON file:

```bash
node tools/seed.mjs --url https://cmms.example.com --admin admin --admin-password '…' --dry-run
node tools/seed.mjs --url … --yes --staff my-team.csv
node tools/seed.mjs --restore seed-backup-2026-12-29.json --url …   # undo
```

Every run dumps the workspace to `seed-backup-<date>.json` first. The same change set also
removes the figures that were typed into the templates rather than read from the data — a
fake 94% PPM compliance donut, a hard-coded "Today" feed, a demo persona on the profile
sheet, "Prepared by — Tan Wei Ming" on documents. Full detail: `CLEAN-SHEET.md`.

## How storage works

The plugin already stored the app as a map of *changed containers* — `ASSETS`, `PM_ROWS`,
`WOS`, … each a JSON string, holding only what differs from the shipped demo data. That
shape is a natural fit for object storage, so it was kept exactly and only the storage
underneath changed:

```
workspaces/default/state.json.gz      { version, at, updatedBy, d:{container:json}, meta:{} }
workspaces/default/files/<id>         attachment bytes (content-type preserved)
auth/users.json                       accounts (PBKDF2 hashes, roles, epochs)
```

A write is a **merge, not a replacement**: the client sends the containers it changed
plus the version it last saw; the Worker merges them into the stored snapshot under a
conditional put (`onlyIf.etagMatches`), retries on a racing writer, and reports back
whether the caller was stale.

* Two people editing **different screens** at once: both changes survive.
* Two people editing the **same container** at once: last write wins for that container,
  and the client shows a "reload to pick up their changes" notice.
* Sending a container as `null` deletes it (and its `meta` entry) — the only way to drop a
  stale screen without writing an empty one in its place. A delete of something that isn't
  there changes nothing and does not bump the version.
* The version counter, `updatedBy` and per-container `meta` give you an audit trail in R2.

Sync is debounced (900 ms), retried with backoff, and flushed on tab hide/unload with
`keepalive` so a change made a second before closing the laptop is not lost. If the
network drops the app keeps working against its local cache and pushes when it returns.

`AUTH` (who is signed in) is stripped on the way out and never applied from the server:
a session belongs to a browser, not to a workspace. Nothing is cached locally while
signed out, so "log out" on a shared machine really does leave nothing behind.

## Security notes

* Passwords: PBKDF2-SHA256, per-user random salt, constant-time compare, cost configurable
  per user. Nothing password-shaped is stored in the browser or in the workspace snapshot.
* Sessions: HMAC-SHA256 signed cookie, `HttpOnly`, `SameSite=Lax`, `Secure` on https,
  12-hour expiry, and a per-user `epoch` that is bumped on password change / disable so
  old cookies die immediately (verified in the test suite).
* Sign-in throttling: 10 failures per IP per minute, successes do not count. Per-isolate
  and best effort by design — for a real deployment put **Cloudflare Rate Limiting** (or
  WAF) rules in front of `/api/auth/login`, and consider **Cloudflare Access** on top so
  the whole site is behind your identity provider.
* The HTML response carries a strict CSP (`script-src 'self'`, `connect-src 'self'`,
  `object-src 'none'`), which is why the app's configuration lives in
  `public/assets/config.js` instead of an inline script.
* **The CPU budget decides the hashing cost.** Measured: 150 000 PBKDF2 iterations ≈ 33 ms
  of CPU; 10 000 ≈ 2.3 ms. Workers Free allows 10 ms per request, so the default is
  **10 000** — which is why the password policy automatically demands **12+ characters**
  below 50 000 iterations. On Workers Paid, set `PBKDF2_ITERATIONS=150000` and the minimum
  length drops back to 8; nothing else changes.
* **`AUTH_MODE=access`** hands sign-in to Cloudflare Access (Zero Trust, free for 50 users,
  needs a domain on the account). The Worker then trusts the verified
  `Cf-Access-Authenticated-User-Email` header, stores no passwords and burns no hashing CPU.
  Roles come from `ADMIN_EMAILS`; `STAFF_MAP` ties an email to a staff-register row.
  Keep `AUTH_MODE=password` if Access is ever removed — otherwise nothing gates the site.
* The build no longer produces `public/demo.html` — one app, one entrance, the Worker
  backend only.

## Operations

```bash
# back up the workspace (the whole shared dataset is one object)
npx wrangler r2 object get mcube-cmms/workspaces/default/state.json.gz --file backup-$(date +%F).json.gz

# restore
npx wrangler r2 object put mcube-cmms/workspaces/default/state.json.gz --file backup-2026-12-29.json.gz

# list attachments (prefix listing; the admin API also exposes GET /api/admin/files)
npx wrangler r2 object list mcube-cmms --prefix workspaces/default/files/
```

Cost profile for a small team is dominated by request count, not storage: a busy day of
editing is a few thousand R2 Class A writes and a few reads per page load, i.e. cents.

Housekeeping worth knowing: deleting a work order deletes its attachments through the API,
but attachments orphaned by a crash stay in the bucket — `GET /api/admin/files` lists them
for a periodic sweep. Uploads go straight through the Worker, so a single attachment is
capped by the Worker request limit (100 MB on Free/Pro).

## Testing

```bash
npm run check                       # syntax gate (app.js as a classic script + Worker modules)
node tools/smoke.mjs                # API smoke test: auth, session, state, attachments, ranges
python3 tests/e2e.py                # browser suite (needs: pip install playwright && playwright install chromium)
```

`tests/e2e.py` drives a real Chromium against a running dev server: the sign-in gate,
an anonymous API call being refused, a UI change landing in R2, the app re-hydrating with
`localStorage` wiped, a deep link, account creation, the forced password change, and
the workspace being shared between two browsers. 23 checks, re-runnable against the same
workspace (it creates a uniquely named staff account each run).

## Upgrading when M-CUBE ships a new plugin version

```bash
cp -r /path/to/mcube-cmms-1.52.0 vendor/
node tools/build-app.mjs --plugin vendor/mcube-cmms-1.52.0
npm run check
```

The build applies every patch by exact anchor and **aborts** if a seam has moved, naming
the patch that failed — so a new plugin release cannot silently produce a half-ported app.
Then read the new `readme.txt` changelog and check whether anything moved between the app
and its storage (`STORE_KEY`, `attPut`, `authSignIn`).

## Repository layout

```
src/index.js        Worker entry: routing, security headers, asset serving
src/auth.js         accounts, PBKDF2, session cookies, admin user API
src/state.js        the R2 workspace snapshot: merge, ETag retries, reset
src/files.js        attachment storage with ranged reads
src/util.js         json/gzip/cookie/base64 helpers

public/index.html   the app shell (generated from the plugin's templates/app.php)
public/assets/      app.js (patched bundle), tpl-data.js (sheet master data),
                    app.css, config.js, favicon.svg

dev/server.mjs      local dev server: real Worker + disk-backed R2 stand-in
tools/build-app.mjs the port: 78 asserted patches, vendor → public
tools/gen-tpl-data.py  CHECKLIST_All.xlsx → tools/tpl-data.js (the checklist master data)
tools/patches/      the patches themselves (small, reviewable, diffable)
tools/users.mjs     account CLI
tools/smoke.mjs     post-deploy API smoke test
tests/e2e.py        browser end-to-end suite
vendor/             the original plugin, untouched, as the build input
```

## Work Order Templates (checklists, tasks, types, option sets)

`General Settings → Work Order Templates` holds four lists and they all come from the
client's `CHECKLIST_All.xlsx` (sheet `Checklist`), not from the plugin's demo data:

| list | rows | where it comes from |
| --- | --- | --- |
| Checklist | 128 templates · 3,095 task rows | one template per template name in column B; column C is the system-site list |
| Task | 1,196 | every task name in column D, de-duplicated by name (the app keys tasks by name) |
| Task Types | 6 | Description · Number Only · Sub-Title · Meters · Break Page · Multiple Options; **Used in** counts checklist rows, so the six add up to 3,095 |
| Multiple Option | 18 sets | every `Multiple | <NAME>` value in column E, options left empty |

The Category tab and its list are gone, together with every reference to it.

The data lives in `tools/tpl-data.js` (generated by `tools/gen-tpl-data.py`), is loaded
before `app.js` as `window.MCUBE_TPL`, and is copied to `public/assets/tpl-data.js` by the
build. A workspace that still holds the old demo lists is re-filled once per data version
(`tplSeed` in `STATE`): drop `tools/source/CHECKLIST_All.xlsx` next to the generator, run
`python tools/gen-tpl-data.py` (it writes a new version stamp), rebuild, ship — the live
workspace picks the new lists up on the next load and drops any checklist or category
reference that no longer exists.

Column E is translated on the way in: `Multiple | GAB` becomes the app's
`Multiple Options -- GAB`, `Number Only` / `Sub-Title` / `Break Page` / `Description` /
`Meters | <param>` map to their task types, and the attachment option on every row is
`Non Required` (column H is empty in the sheet, the codes in column I are unused).

## Assets > List: the Import / Export menu

The toolbar button is a dropdown with two Import entries (`Replace Asset List`,
`Add Asset In Bulk`) and one Export entry (`All Assets (Excel)`); each opens its own flow
(see below).

It is state-driven (`IEV.open`) and repaints only its own wrapper, so opening it never
disturbs the list, a search or a selection; clicks outside and Escape close it.
Patches: `28a-ie-button`, `28b-ie-state`, `28c-ie-cases`, `28z-assets-io.js.txt`.

## Assets > List: Export → All Assets (Excel)

The Export entry opens a centred dialog titled **Export** (the same fields the asset
Filter dialog has, plus a status pair; multi-select picks show as chips inside their own
field):

| field | kind | values |
| --- | --- | --- |
| System Sites | single select, searchable | Settings > System Sites (`GS_SITES`) |
| Asset Location | multi select, searchable | Settings > Assets > Location & Section, filtered by the site |
| Asset Section | multi select, searchable | the sections of those location rows |
| Status | Active / Inactive pills | nothing picked by default |

- Choosing a site re-filters Location/Section and clears whatever they held.
- Choosing a Location or Section fills the site when it is still blank.
- Export filters the asset list by whatever is filled in (all blank = every asset),
  writes a real `.xlsx`, then closes the dialog (Escape or the backdrop close it too).

The workbook is built in the browser — a stored zip around the six SpreadsheetML parts
(`tools/patches/29z-assets-export.js.txt`) — so there is no dependency and the CSP stays
`script-src 'self'`. One sheet, `Assets`, frozen header row, autofilter, every asset
detail in its own column (core columns always, the optional detail columns when any
exported row has them). ### Import → Add Asset In Bulk

Picks an `.xlsx` / `.xlsm` (the picker takes nothing else; a `.csv` or the old `.xls`
gets a toast saying why), reads the **first worksheet**, and adds one asset per row the
same way the New Asset page does.

- **Reading starts in row 3, column B.** Client sheets label their columns in row 1,
  keep an example in row 2 (`No.`, 1, `AHU-XX-000`, …) and start the real assets on
  row 3; column A holds that running number only. So column A is ignored and row 2 is
  never imported. A sheet that genuinely keeps Asset No in column A — a file exported
  from this app — is picked up by the fallback.
- **A file this app exported keeps its first asset in row 2** and imports back whole:
  the export stamps `<Application>M-Cube CMMS</Application>` into `docProps/app.xml`,
  and Import reads data from row 2 for those files only. Anything else starts on row 3.
- **Headers are matched by name**, so a file exported from this app imports straight
  back: `Asset No`, `Asset Name`, `System Site`, `Asset Location`, `Asset Section`,
  `Asset Group`, `Asset Type`, `Make`, `Model Number`, `Serial Number`,
  `Acquired Date`, `Expiration / Renewal Date`, … (any New Asset field). Looser headers
  such as `Name` / `Site` / `Section` / `Location` / `Group` work too, and a title row
  above the header row is skipped. Where two columns could claim the same field, the
  exact label wins (`Asset No` beats `No`).
- **Required on every row:** Asset No, Asset Name, Section, Location, Group, Site. A row
  missing any of them is skipped; a row whose Asset No already exists (in the list or
  earlier in the same file) is skipped as well.
- Site values may be names (`Sunway`, `Johnson Control`) or codes (`SUNWAY`, `JC`).
  Dates may be Excel dates or `DD/MM/YYYY`.
- New groups / locations / sections are added to Settings → Assets (the site is stored
  there as its name, exactly as the New Asset page writes it).
- One save at the end, then the page is redrawn so the new assets sit at the top of the
  list, and a toast reports `N added · M already existed · K rows skipped`.

The sheet is read in the browser: a zip reader plus the worksheet XML, with the
browser's `DecompressionStream` for deflate — no dependency, CSP still `script-src 'self'`.
Import is idempotent: running the same file twice adds nothing the second time.

An open picker list is cut to the room between its field and the **Export** button (it
scrolls inside); with a long list of locations from Settings it used to reach down over the
button, so the click landed on a location and the export never ran.

## Filter — one centred dialog for the three lists

The **Filter** button on **Assets > List**, **Preventive > List** and **Corrective > List**
opens the same dialog: title **Filter**, button **Apply Filter**, the Export sheet's widgets
(a searchable single select for the site, multi selects whose chips sit inside the box for
the location, section and asset). Nothing is filtered until **Apply Filter**; Cancel, the
backdrop and Escape leave the list exactly as it was. The button carries the small dot while
a filter is on, and the dialog reopens on the filter the list is already using.

| list | fields |
| --- | --- |
| Assets | System Sites · Asset Location · Asset Section · Status (Active / Inactive) |
| Preventive | System Sites · Asset Location · Asset Section · Asset · Planned Date Range · Schedule Type |
| Corrective | System Sites · Asset Location · Asset Section · Asset · Event Date Range |

- Choosing a site re-filters Location/Section/Asset to that site and clears whatever they
  held; choosing a Location or Section first fills the site in, exactly like Export.
- Location, Section and Asset take several values at once and match any of them.
- **Asset means the asset number** — the value the list's own *Asset* column shows
  (Preventive: `FCU-TE-L6-PW2-09`; Corrective: the number the work order is raised on). It no
  longer means the asset group, and it is no longer matched against the asset's name.
- **Schedule Type** is the list maintained in **Settings → Schedule Types**, in that order —
  add a type there and it appears in the popup without a rebuild.
- Preventive has no **Filter by** row: the schedule type and the date range are the filter.
- **Assets only:** the Status row and the **All / Active / Inactive** pills above the list are
  the *same* value. Choosing Active in the dialog selects the Active pill when it applies, and
  pressing a pill fills the Status row the next time the dialog opens.
- Preventive and Corrective keep their workflow statuses on their own status button above the
  list, so the dialog has no Status row there.
- The chosen values show above the list as the removable `Filtered Values` chips, on **all
  four** lists — Assets gets them too: `System Sites : Sunway ×`, `Asset Location : Level 12 ×`,
  `Asset Section : East Wing ×`, `Status : Active ×`. One chip per field and its `×` clears just
  that field; the site chip is the same value the **List** menu sets and the status chip is the
  same value as the **All / Active / Inactive** pills, so all three stay in step.
  (`Filter dialog: …` patch pairs `42a`–`42n`, `44b`–`44d`; dialog in
  `42z-filter-dialog.js.txt`, Assets chips in `44a-al-chips.js.txt`.)

### How the fields look and behave (Export and Filter)

Both dialogs share these rules, so a field never changes size and an open list is never
squeezed into the space left under it:

- Every field's box keeps **one fixed height** (40 px). Chips sit on a single line inside the
  box; when there are more than fit, the chip line scrolls sideways instead of the box growing.
- An opened list **floats above everything else** in the dialog (`z-index: 300`). It may cover
  the field below it, the Export / Apply button, or run past the bottom of the dialog — none of
  it is cut off. Clicking the dialog title, another field, or pressing Escape closes it.
- A list with three or more values always shows **at least three rows**; a shorter list (a
  search with one or two hits) shows just those rows and no empty space.
- Choosing an **Asset Section** fills **Asset Location** with that section's location (and, as
  before, fills the site). If Location already holds values the pick leaves it alone.

## One list dress for the whole site

From this build the **Preventive > List register is the site's default list**. Every list in
the app — registers, reports, overviews, pending queues, the asset summary, the three
maintenance panels and every Settings table — wears the same dress:

* an emerald header band, white 9.5px capitals, sort arrows in white;
* the register's row rhythm (6px / 7px cell padding, one hairline between rows);
* a footer on a plain hairline, `Showing 1 to 15 of 27 entries`, with
  **Previous · 1 · 2 · Next** and the current page in teal.

Rows that need more height keep it: an avatar, a two-line cell or an action button makes its
row taller instead of being squashed, so the Overview lists stay readable while the band,
the type and the footer match the register exactly.

The register sits **16px inside its panel** on both sides — the emerald band, the rows and
the footer line all start and stop on that line, so nothing is welded to the panel's border.
A rounded `.card` has no padding, so the inset is applied for every list (and set inline by
`50a-list-dress.js` as well as in the stylesheet, which is why a list rendered without a
`.tbl-wrap` cannot slip out to the edge). Inside a card that holds a list the card's own
dividers — under the title, under the toolbar, over the footer — are dropped, because the
band and the footer already divide the register; a line that ran edge to edge was the thing
that made the border look like part of the table.

A card that carries a title bar puts its own space above the band; a card that opens straight
onto the register (the WIR and WCR report cards, the Asset report) gets the same 16px above and
below, so the emerald bar floats inside the panel on all four sides instead of sitting on its
top border.

`public/index.html` references its assets with the build tag (`/assets/app.css?v=unsched-1`),
so a deploy can never pair a fresh page with the previous stylesheet from the cache.

| Where | Lists |
| --- | --- |
| Registers | Preventive, Corrective, Assets (they were the reference) |
| Forecast / Schedule | the Schedule list |
| Reports | PPM, Corrective, SCM / Project, WIR, WCR, Asset report |
| Overviews | Preventive, Corrective, Assets, SCM / Project, WIR, WCR, Admin access, Dashboard > Work orders, Dashboard > Documents |
| Assets | Asset summary, and the Preventive / Corrective / SCM panels under Asset > Maintenance |
| Pending | SCM / Project, WIR, WCR |
| Settings | Assets Setting (Group, Location & Section, Schedule Type, Asset Type), MCUBE Setting, Work orders |
| Administration | Staff Records |

**Lists without a pager of their own now really page** — 15 rows a page, counted from the
rows on screen, so a report of 27 work orders shows the first 15 and offers page 2 instead of
one endless strip. The lists that already paged themselves (Forecast, Settings, Asset
maintenance, Staff Records) keep their own pager and their own counts — only its labels and
metrics are pulled onto the register's line (an icon-only `‹ 1 ›` becomes `Previous 1 Next`),
and a footer written by hand is restyled rather than duplicated.

Nothing is wired page by page. `50a-list-dress.js` dresses whatever the current view
produced, and re-dresses it whenever the page re-renders part of itself (a filter, a tab, a
search box), so a **new `<table class="tbl">` inside a `.card` is dressed the moment it is
rendered** — no extra code. A list that must keep its own look only needs the class
`lst-skip`.

```js
lstDress()          // dress the current view now (it also runs by itself)
lstPageSize(15)     // the site default page size
lstKeyOf(table)     // the page-state key a list uses
LSTV.page[key]      // which page a list is on
```

Screenshots: `docs-list-report.png`, `docs-list-overview.png`, `docs-list-paged.png`
(page 2 of the Dashboard work-order list) and `docs-list-settings.png`.

## Schedule Type: a type that is one time only (update 53)

Settings → Assets → Schedule Type keeps the nine types of the checklist, and each one now
says how it is used. The Add / Edit panel has a **Schedule use** field:

* **Repeatable** — the ordinary type. It repeats every *n* day / week / month / year and
  generates a work order each cycle.
* **One time only** — a type that never repeats. Its *Repeats every* fields go dead, the
  list shows `One time only` in the FREQUENCY column, and the asset's Schedule tab shows a
  single **One-time date** instead of a last / next pair.

A schedule built from a one-time type produces **one** work order and then retires: the
forecast row and the asset's schedule item both go, so the asset goes back to having no
schedule for that type. This holds in both places a schedule is generated from — the
schedule clock on the Forecast page and **Manual Generate** — and the clock line says
`1 one-time schedule(s) retired` when it happens.

| Where | What a one-time type does |
| --- | --- |
| Settings → Assets → Schedule Type | `One time only` in FREQUENCY; the panel explains it |
| Asset → Schedule | no last/next pair, a single one-time date |
| Preventive → Forecast / Schedule | row carried as `once`, cycle `…/1`, never rolled |
| Preventive → Manual Generate | raises the single PM, then removes the schedule |
| The schedule clock | catches up once, raises the PM, retires the row |

## Preventive → New PM: the Schedule Type is the one from Settings (update 53)

The **Generate Type** field is gone. A work order is described by its **Schedule Type**, and
that picker offers exactly the values maintained in Settings → Assets → Schedule Type — the
same list the Asset Schedule tab reads. There is no second, hard-coded list in the app any
more (`NPM_SCHED` was removed). Picking a type that is marked one time only prints the note
under the field: *this type is one time only — it generates a single work order and no
repeating schedule*.

## Assets → List: No Schedule and the Unscheduled page (update 53, reworked in 54)

**No Schedule ⟨count⟩** is a button in the toolbar row of Assets → List:

* It counts the Active assets, with the List menu, the Filter dialog and the Search box
  applied, that carry no maintenance schedule (neither on the asset's own Schedule tab nor
  on the Forecast / Schedule list). A one-time type does not count as a schedule — it has
  already retired, or it raises one work order and is done.
* Pressing it opens **Home › Assets › Unscheduled**: the same card, the same toolbar, the
  same table and the same footer and pagination as the Assets list, on the rows that have
  no schedule. The All / Active / Inactive pills, **Generate QR Code** and the Import /
  Export menu are not drawn there — they would mean nothing on a list that is already one
  filter deep. The Filter button, the List menu and the search row are kept, and
  **Add Schedules** (below) sits beside Filter.

The count and the list are one implementation: `alFilterRows()` holds the filters,
`alUnschedBase()` holds the "active with no schedule" rule, and the page reuses
`alPageBody()` / `alTableHtml()` rather than repeating them.

## Assets → List: one toolbar row (update 54)

Everything you do to the register, and everything the register tells you about it, is now
in the single row under the pills. Nothing hides under the table any more.

```
All 15   Active 14   Inactive 1    |  List ›   …   No Schedule 4   Bulk Inactive   Generate QR Code   Import / Export ›   Filter
```

| Button | All | Active | Inactive | Unscheduled |
| --- | --- | --- | --- | --- |
| **No Schedule ⟨n⟩** | – | yes | – | – |
| **Bulk Inactive** / **Bulk Active** | – | Bulk Inactive | Bulk Active | – |
| **Generate QR Code** | yes | yes | yes | – |
| **Import / Export ›** | yes | yes | yes | – |
| **Filter** (always last) | yes | yes | yes | yes |

* The old bar that appeared under the register on the Active tab is gone, and with it the
  `Select one or more assets to change their status` hint. The buttons are always there,
  always the same width, and their `title` says what they will do — or why they are waiting
  for a tick.
* **Filter** is the last thing in the row on every tab, and it keeps its amber dot when a
  filter is applied.
* On the Inactive tab the bulk button flips the other way — **Bulk Active** — and it acts
  on exactly the rows that are ticked.

`alNoSchedHtml()`, `alAddSchedHtml()` and `alBulkHtml()` build the three buttons;
`alBulkTarget()` decides which way the bulk button points, and `alSyncBulk()` refreshes the
count, the label and the title as you tick rows.

Screenshot: `docs-assets-toolbar.png` (the row), `docs-assets-unscheduled.png` (the
Unscheduled list with Add Schedules), `docs-assets-unscheduled-add.png` (its toolbar).

## Add Schedules: schedule several assets at once (update 54)

Tick one or more rows on **Home › Assets › Unscheduled** and press **Add Schedules**. The
page that opens is `#/assets/unscheduled/add`:

* **Home › Assets › Unscheduled › Add Schedules.** No desk bar, no All / Active / Inactive
  pills and no exit button — the way out is **Cancel**, or the breadcrumb.
* **Assets Selected** — a card that lists the assets you brought with you as chips
  (`KLCC-LIFT-002 — Lift Car B`) and says `2 asset(s) selected`. It is a list to read, not
  a form; the assets were chosen on the previous page.
* **Add schedule type** — the same picker the asset's Edit page uses, over the same settings
  list. Every type you add opens the panel you already know: status chip, Remove, Last
  maintenance, Next maintenance (filled from the type's duration), time, Planned Hours,
  Assign to, Checklist template, Checklist tasks.
* **Save Schedules** writes every panel you configured onto **every** asset you selected,
  merges them with the schedules those assets already had, then returns you to the
  Unscheduled list — where those assets are no longer. The toast counts what happened:
  `4 asset(s) scheduled · Monthly`.
* **Save & Generate PM** does the same and then raises a preventive work order per asset
  from the schedule you just wrote, and says so:
  `2 asset(s) scheduled · 2 PM(s) generated — Weekly`.

The page does not own the schedule editor: it mounts the same `sch` panels the Edit page
does, and `schuCommit(gen)` is the only new code that touches the data
(`schMergeAsset(no, items)` per asset). If you leave the page and come back, the draft is
kept until you save or cancel.

## Date ranges — one calendar field, used everywhere

Every from/to field in the app is the **same component** (`49a-range-picker.js.txt`, mounted
by `rgpHtml()`): the box shows `10 Dec 2026 - 14 Dec 2026`, clicking it opens a Monday-first
calendar, the first click sets the start, the second sets the end, and the small `×` (or
**Clear**) empties it. An empty box means "no range". Escape closes the calendar before it
closes anything else around it, and the popover floats at `z-index: 320`, above the Filter
dialog's fields, so it works inside that dialog too.

| Page | Field | Key |
| --- | --- | --- |
| Administration → Logs | Date Range | `log-admin` |
| Administration → Staff Records → *person* → Logs | Date Range | `log-staff` |
| Preventive → List → Filter | Planned Date Range | `fl-pm` |
| Corrective → List → Filter | Event Date Range | `fl-cm` |
| Preventive → Report | Date range | `report:#/preventive/report` |
| SCM / Project → Report | Date range | `report:#/scm/report` |
| WIR → Report | Date range | `report:#/wir/report` |
| WCR → Report | Date range | `report:#/wcr/report` |
| Assets → *asset* → Maintenance | Start / End date | `maint` |
| Preventive → Forecast → Generate (**Date Range** mode) | Start / End date | `fcg` |

The report pages used to show two typed-in demo dates (`2026-11-01` → `2026-12-08`); they now
start empty, like the log pages.

**Reusing it on another page** — the widget knows nothing about logs, filters or assets:

```js
// in any view's HTML
${fld('Date range', rgpHtml('orders', { ph: 'Any dates' }))}

// where the value should live (optional — without this it keeps its own copy)
rgpBind('orders', {
  get: function(){ return { from: ORDER.from, to: ORDER.to }; },
  set: function(from, to){ ORDER.from = from; ORDER.to = to; }
});
rgpOnChange('orders', function(from, to){ refreshOrders(); });

rgpValue('orders')            // { from:'2026-12-10', to:'2026-12-14' }
rgpSet('orders', a, b)        // write, repaint, fire the callback
rgpClear('orders')            // empty it
rgpText('orders')             // "10 Dec 2026 - 14 Dec 2026"
rgpRefresh('orders')          // repaint the box from the binding
```

A key may appear any number of times (the markup is looked up by `data-rgp`, never "the first
field on the screen"), several ranges can live on one page, and each key remembers its own
value. The change callback fires when a range becomes **complete** or is **cleared** — not on
the first click — so a page that re-renders itself cannot eat the open calendar half-way
through the pick.

### Assets > List is dressed like the other two registers

- **All / Active / Inactive** sit in one segmented tab group (`pm-pills`), the open tab filled
  teal with its count in the same round badge Preventive and Corrective use. The counts are the
  register *after* the site, location, section and search filters and *before* the tab itself, so
  All is always Active + Inactive and the numbers follow whatever the Filter dialog is doing.
- **List** (the site menu) is the light-blue menu button, like the **Status** button on the other
  two lists, and turns teal while a site is chosen.
- All three lists use **one pill size** — the Assets tab group is the reference, so Preventive's
  Relevant / Today / All / bookmark tabs and the **Status** buttons follow it (12 px, 6 × 11
  padding) instead of sitting a half-pixel larger.
- The register keeps **16 px side margins** inside the card, the same inset Preventive and
  Corrective get from `.pm-card`, so the emerald band and the footer line up with those two lists
  rather than touching the card's edge.
- The register **ends the same way** as the other two: a plain `Showing … of … entries` line with
  a hairline above it (no grey band, no rounded box hanging under the table), the same pagination
  buttons, and the same 14 px of air before the card closes
  (`48a-al-foot` / `48b-al-pager` patch pairs).
- The table wears the same dress as the other two: emerald header band with white uppercase
  column names, identical cell padding / font size, and a **45 px row height** so the borders sit
  at the same rhythm down the list. The `Under PM` / `Faulty` badge moved onto the Asset No. line,
  which is what had been making those rows two lines taller. Column names and the Last Update
  sort are unchanged. (`45a-al-bar`, `45b-al-table` patch pairs, `45c-al-pills.js.txt`).

### Import → Replace Asset List

Same file picker, same reading rules (row 3, column B, the six mandatory values, no straight
quote) — but the list is **rebuilt from the sheet** instead of added to, and nothing happens
until the client says so:

1. Choosing a file opens a confirmation in the middle of the screen: the file name, what a
   replace does, and the warning that work orders, PM schedules and logs mentioning a
   removed asset keep their numbers but lose the asset behind them. **Cancel** (or Escape,
   or the dimmed backdrop) leaves everything untouched; nothing is read before confirming.
2. On **Yes, replace the list** the sheet is read, then:
   - an Asset No **already in the list** → that asset takes the sheet's values (name, site,
     location, section, group, type, make, model, serial, acquired date and the rest of the
     New Asset meta; a field the sheet does not carry is left as it is), its list row and
     Settings entries are updated, and its history gets an entry;
   - an Asset No **not in the list** → a new asset is created, exactly like the bulk import;
   - an asset the sheet **does not mention** → removed from the list (with its meta and log).
3. Work orders, PM schedules and logs are never rewritten — they keep their own copy of the
   asset number. One save at the end, the list is redrawn, and the toast reads
   `Asset list replaced — N updated · M added · K removed` (+ skipped rows).
4. A file with no usable row changes nothing at all.

### Assets that vanished from the list (fixed)

The plugin ships a demo register of 12,587 invented rows and, at the end of boot, called
`alTrimRowsOnce()` — "the demo list keeps a single asset per system site" — which cut the
list down to five rows. On a real workspace that was data loss in the UI: past 40 rows every
reload dropped the client's assets out of the list while they stayed in the register. The
list looked empty, and adding the asset again was refused with `already exists`, because the
register still had it.

What the build does now:

- **The trim is deleted** — `alTrimRowsOnce()` and its `alKeepOnePerSite()` helper are gone
  (patches `33b` / `33e`), as is the Preventive trim `pmTrimRowsOnce()` (`34a` / `34b`).
  Nothing shapes a register any more.
- **The invented rows are gone too** (patches `34c`–`34f`): `ASSET_ROWS` is built from the
  register alone (15 seeded assets instead of 12,587 generated rows), `AL_TOTAL` no longer
  exists, and the Preventive register keeps its 16 seeded rows instead of generating 6,556.
- **`public/demo.html` is no longer built** — one app, one entrance, the Worker backend only.
- **`alHealRows()` runs on every boot** (patches `33c` / `33d`) and puts a row back for every
  asset in the register that is missing from the list (keeping the register's order, status
  and acquired date). A workspace that was already damaged repairs itself on the next page
  load — no delete-and-re-add, no data entered twice.

The invariant to trust: **every asset in the register has a row in the list**, so the list,
the export and the duplicate check always talk about the same assets.

### One asset, one number, one name

Both fields are unique in the register. **Brackets are allowed** — `(` `)` `[` `]` `{` `}`
are kept exactly as typed, because real numbers and names carry them (`AN-AHU-01 (LEFT)`,
`CHWP[2]`, `PUMP {A}`) in the sheet, in the list, in the search, in the address bar and in
the export. A **straight quote** (`"` `'`) is still refused: it is the one character that
breaks the address bar segment an asset number travels in.

- **New Asset → Add** checks before anything is written: a duplicate Asset No, a duplicate
  Asset Name or a straight quote **marks the field it belongs to** (red field, the reason
  underneath — `Already used by SUNWAY-AHU-999`, `Remove the quote: "`) and the page stays
  put with the note at the bottom. Nothing is added.
- **Edit Asset → Update** runs the same check, ignoring the asset itself, so re-saving an
  asset under its own number and name still works.
- **Import → Add Asset In Bulk** never argues with the file: a row whose Asset No **or**
  Asset Name already exists (in the list, or earlier in the same file) is ignored and
  counted as `already existed`; a row carrying a straight quote is skipped and the toast
  names the row and the character. Brackets are read exactly as the sheet has them. Only
  the clean rows are written.

Names and numbers already in the register are untouched — an old row with quotes can still
be opened and deleted (see below).

### An asset number with `"` `(`, a space or a `/` used to be un-deletable

The Asset No travels in the address bar (`#/asset/<number>`), and the router handed the
**still percent-encoded** segment to the pages: `"SU-A-01" (Must be unique)` opened as
`%22SU-A-01%22%20(Must%20be%20unique)`, Edit encoded it a second time, and Delete then
looked for a number that does not exist — so the confirm dialog appeared, the toast said
deleted, and the row stayed. Now every asset route (`detail`, `edit`, `logs`, `schedule`,
`maintenance`) and the Detail crumb decode the segment exactly once, and Delete matches
the register loosely (trimmed, case-insensitive) and saves, so the row really goes.
Every asset link (dashboard search results, work-order and PM lines, the due-soon and
overview rows) also writes the number percent-encoded, so a number with a bracket, a space
or a slash opens the right asset. Plain numbers such as `SUNWAY-AHU-999` behave exactly as
before.

### Brackets in an Asset No or Asset Name (update 41)

An earlier pass refused `(` `)` `[` `]` `{` `}` outright, because one imported header row
named `"SU-A-01" (Must be unique)` had made an asset that could not be opened or deleted.
That was the **quote** and the double-encoding talking, not the brackets: the reader,
the register, the list, the search, the edit form, the address bar and the export all carry
brackets unchanged now. Only a straight quote is refused, and only in the two fields that
travel in a URL segment (Asset No, Asset Name).

## Notes on the original plugin

Found while porting; none of it changes behaviour, all of it is worth knowing:

* The bundle declares `function refreshWo()` **twice** (lines 11275 and 11691). Legal in a
  classic `<script>` — the second wins — but it means the file cannot be parsed as an ES
  module, which is why the build validates it with `new Function(...)` rather than
  `node --check`.
* "Login" was theatre: `AUTH_TEMP_PW = 'Temp@2026'` was hard-coded, and "the hash" was
  `btoa('mcube|' + password)`. Fine for a clickable mockup, not for a site on the internet.
* Data was per browser profile, so two people never saw each other's work orders — the one
  thing a CMMS cannot afford. R2 plus accounts fixes that; per-record concurrency is still
  whole-container last-write-wins, which is the honest limit of using object storage here.
* The app's own sidebar still prints its internal build (`M-CUBE CMMS - v1.40.0`); that
  string belongs to the bundle, not to this port.

### If you later need more than object storage

R2 is excellent for the snapshot and the files, and awkward for anything record-level:
no transactions, no queries, no per-record locking, and every save rewrites the containers
that changed. When you outgrow it — per-asset concurrency, dashboards over SQL, server-side
search — the seam is already isolated in `src/state.js`: keep the same API shape and move
`d` into **D1** (one row per container, or normalised tables) while attachments stay in R2.
The client would not need to change.
