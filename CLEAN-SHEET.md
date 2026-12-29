# Starting from a clean sheet

The app ships with a demo company inside it: 9 staff, 27 work orders, 15 assets, PM
schedules, WIR/WCR documents, alerts and audit logs. `tools/seed.mjs` empties all of that
so your team starts with their own work — while leaving everything under **Settings** alone
(your sites, departments, positions, access tiers, statuses, flows).

## What it does

**Emptied — the business records:**

| Area | Containers |
| --- | --- |
| People | `STAFF`, `PM_TECHS` |
| Work orders | `WOS`, `PM_ROWS`, `PM_ORDER`, `PM_BOOK`, `CM_BOOK` |
| Assets | `ASSETS`, `ASSET_ROWS`, `ASSET_META`, `ASSET_LOGS`, `SCHEDULES` |
| Documents | `WCRS`, `WIRS`, `MC_REFS` |
| Logs & feeds | `ALERTS`, `ATTENTION`, `AUDIT`, `ADMIN_LOG`, `RECENT_CHANGES`, `SET_LOGS`, `PM_LOG` |

**Kept — everything on the Settings screens:** system sites, locations, departments,
positions, access tiers and module rights, statuses and flows, checklist templates, problem
categories, clients, spare-part lists, columns and labels.

**Also fixed in the app itself** (these were typed into the templates rather than read from
your data, so no amount of clearing would remove them):

| Before | Now |
| --- | --- |
| Dashboard: "PPM compliance 94% · 47 of 50 PPM jobs" | computed from your PM work orders; says "No PM work orders yet" when there are none |
| Dashboard: "PPM overdue · PHKL-AHU-005 · 8 days" | names your actual most-overdue asset, or "nothing overdue" |
| Dashboard: a 4-item "Today" feed about CM-2026-0193 and a fire pump | your real `AUDIT` entries, or "Nothing logged yet" |
| Dashboard date: fixed "Tue, 8 Dec 2026" | today's date |
| My profile: "Tan Wei Ming · Executive · Operation · HQ-004 · 34 WOs confirmed · 96% PPM" | your signed-in account and its staff record; "Assigned to me" counts are real |
| Documents: "Prepared by — Tan Wei Ming" | whoever is signed in |
| Assets → Report: 4 invented import files | "No imports yet" |

## Running it

Look first — this writes nothing:

```
node tools/seed.mjs --url https://mcube-cmms.akmal-faiz.workers.dev --admin admin --admin-password "YOUR-PASSWORD" --dry-run
```

Apply it:

```
node tools/seed.mjs --url https://mcube-cmms.akmal-faiz.workers.dev --admin admin --admin-password "YOUR-PASSWORD" --yes
```

That leaves an **empty** staff register. To put your own people in at the same time, give it
a file:

```
node tools/seed.mjs --url https://mcube-cmms.akmal-faiz.workers.dev --admin admin --admin-password "YOUR-PASSWORD" --yes --staff my-team.csv
```

Or keep just yourself on the register:

```
node tools/seed.mjs --url … --admin admin --admin-password "…" --yes --add-me
```

## The staff file

A CSV with a header row (a JSON array of objects works too):

```csv
name,username,position,dept,site,email,contact,tier
Akmal Faiz,akmal.faiz,Operation Manager,Operation,HQ,akmal.faiz@m-cube.my,012-000 0001,Executive
Suresh Kumar,suresh.k,Technician,Operation,SUNWAY,suresh.k@m-cube.my,012-000 0002,Technician
```

- `username` should match the account's staff username (`tools/users.mjs … add --staff`), so
  the header and "reported by" show the right person.
- `site` takes a site code (HQ, SUNWAY, KLCC…) — the app shows its full name.
- `tier` should be one of the access tiers under Settings → Access (`Executive`,
  `Technician`, …). Leave it out and the row inherits a valid default.
- Anything you omit is filled with a safe default, so a two-column file also works.

## Safety nets

Every run writes a full dump of the workspace **before** changing anything:

```
backup written: …\seed-backup-2026-12-29.json
```

Put it back with:

```
node tools/seed.mjs --restore seed-backup-2026-12-29.json --url … --admin admin --admin-password "…"
```

`seed-backup-*.json` is in `.gitignore` — those files hold all your data, so keep them out
of Git.

## Optional: also drop the demo master data

These live on Settings screens, so they were kept. If you want them gone as well — 293 demo
clients in a dropdown is a lot of noise — add the flag:

```
node tools/seed.mjs --url … --yes --clear-settings-lists
```

That also empties clients (`MC_CLIENTS`), checklist templates (`TEMPLATES`), problem
categories (`CATEGORY_ROWS`, `CAT_NAMES`) and the task pool (`TASKS`, `TASK_POOL`). Sites,
departments, positions, tiers, statuses and flows are still untouched — those are structure,
not records.

## After seeding

1. Sign in — the dashboard reads zeroes and says so, rather than showing someone else's numbers.
2. **Administration → Staff Records** should list your people (or nobody, and "Add New Staff" is yours to use).
3. **Settings → Administration → Position / Departments / Sites** still has the full lists.
4. Add your first asset (**Assets → New Asset**), then a work order.
