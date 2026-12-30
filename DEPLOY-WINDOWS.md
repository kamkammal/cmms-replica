# Deploying on Windows — one step at a time

**Your setup:** Windows · free `*.workers.dev` address · CMMS usernames and passwords ·
the R2 bucket you already created · free plan, nothing to buy.

**How to use this page:** do one part at a time, top to bottom. Every part ends with a
✔ **You should see** line. If your screen doesn't match, stop there and read the
[If something goes wrong](#if-something-goes-wrong) table — or send me the command and the
output and I'll sort it out. Don't skip ahead; each part depends on the one before.

**Time:** about 20 minutes, including waiting for files to upload.

---

## Before you start — the 30-second check

You need three things. Tick them off:

- [ ] A **Cloudflare account** you can log into (the same one where you made the R2 bucket)
- [ ] **Node.js** installed — we check this in Part 1
- [ ] The **`mcube-cmms-cloudflare` folder** on this computer

You do **not** need: a credit card, a domain name, or a paid Cloudflare plan.

One decision to make now: pick your **admin password** — at least **12 characters**, with
upper and lower case and a number. Example shape: `M-Cube-Cmms-2026`. Write it in a
password manager before you start. (Why 12? The free plan means cheaper password hashing,
so the password itself has to carry more of the load — that's the whole trade.)

---

## Part 1 — Open PowerShell and check Node.js

1. Click **Start**, type `powershell`, press **Enter**. A blue window opens.
2. Type this and press Enter:

```powershell
node -v
```

✔ **You should see** something like `v20.11.1` or `v22.x` — any **v20 or higher**.

**If you see `node : The term 'node' is not recognized`** → Node isn't installed:

- Go to **nodejs.org**, click the big **LTS** button (Windows Installer, `.msi`), run it,
  click Next through the defaults, finish.
- **Close that PowerShell window and open a new one** (this matters — the old window
  doesn't know about the new program), then run `node -v` again.

---

## Part 2 — Put the project in a simple place and install its pieces

Windows works best with short, plain folder paths — no spaces, and not inside a OneDrive
folder (OneDrive fights with the thousands of small files `npm install` creates).

1. Copy the `mcube-cmms-cloudflare` folder to **`C:\CMMS`**, so it becomes
   `C:\CMMS\mcube-cmms-cloudflare`.
2. In PowerShell, go there and look around:

```powershell
cd C:\CMMS\mcube-cmms-cloudflare
dir
```

✔ **You should see** these names: `DEPLOY.md`, `README.md`, `dev`, `package.json`,
`public`, `src`, `tests`, `tools`, `vendor`, `wrangler.jsonc`.

**If you see `Cannot find path`** → the folder isn't where you think. Run
`cd C:\`, then `dir`, and find it.

3. Now install what the project needs (this downloads the Cloudflare tools):

```powershell
npm install
```

✔ **You should see** a progress bar, then something like `added 38 packages in 25s`, and
possibly a yellow `1 moderate severity vulnerability` note — **ignore the yellow note**,
it comes from a dependency's own dependency and doesn't affect us.

**If you see this instead:**

```
npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

…that's Windows protecting you from scripts. Fix it once, permanently, for your own user
account:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Type `Y`, press Enter, then run `npm install` again.

---

## Part 3 — Log in to Cloudflare

```powershell
npx wrangler login
```

1. A browser window opens. Log in to Cloudflare, click **Allow**.
2. Come back to PowerShell.

✔ **You should see** `Successfully logged in.`

**If no browser opens** → the terminal printed a long URL. Copy it into your browser by
hand; the login still completes.

**If you have more than one Cloudflare account** (work + personal), check which one you're
on:

```powershell
npx wrangler whoami
```

✔ **You should see** your email and the account name that **owns your R2 bucket**. If it's
the wrong one: `npx wrangler logout` then `npx wrangler login` and pick the other account.

---

## Part 4 — Tell the project your bucket's name

You already made the bucket. Now find its exact name:

```powershell
npx wrangler r2 bucket list
```

✔ **You should see** a line with your bucket, e.g. `name: mcube-something`. **Write it
down character for character** — capitals and dashes count.

**If the list is empty**, you're on the wrong account (see `npx wrangler whoami` in Part 3)
— or the bucket lives in a different Cloudflare account. Either way you can make one now,
free, and skip the editing below:

```powershell
npx wrangler r2 bucket create mcube-cmms
```

Now open the settings file and change one word:

```powershell
notepad wrangler.jsonc
```

Find this block (press `Ctrl+F` and search for `bucket_name`):

```jsonc
  "r2_buckets": [
    {
      "binding": "STATE_BUCKET",
      "bucket_name": "mcube-cmms"
    }
  ],
```

Replace **`mcube-cmms`** with **your** bucket's name, keeping the quotes and the comma:

```jsonc
  "r2_buckets": [
    {
      "binding": "STATE_BUCKET",
      "bucket_name": "your-bucket-name-here"
    }
  ],
```

Save with `Ctrl+S` and close Notepad (it might ask "Save changes?" — say **Save**).

> Change **only** that one value. Every other line in the file is already correct for the
> free plan; the `//` lines are notes and can stay as they are.

✔ **You should see** — nothing in the terminal; this part is silent. Your proof comes in
Part 7, where the site reports `"storage":"r2"` if this is right.

---

## Part 5 — Set the two secrets

Secrets are like passwords for the server. They are **not** written into any file — that's
why they're set with separate commands. Both are set once.

### 5a. The session secret (signs everyone's sign-in cookie)

1. Generate a random one:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

✔ **You should see** a line of random characters such as
`R36dbUgdwCIv0ed2wZ3qNf1ELg6n0bs9BF+12zIcdRA=` — **copy it** (select it, then `Ctrl+C`) and
paste it into your password manager.

2. Store it in Cloudflare:

```powershell
npx wrangler secret put SESSION_SECRET
```

It waits for a value. **Paste** (`Ctrl+V`, or right-click) and press Enter.

✔ **You should see** `Successfully installed secret SESSION_SECRET`

### 5b. The first administrator password

```powershell
npx wrangler secret put ADMIN_PASSWORD
```

Type the 12+ character password you chose earlier and press Enter.
(Some versions don't show what you type — that's normal. If Enter does nothing, keep typing.)

✔ **You should see** `Successfully installed secret ADMIN_PASSWORD`

**If you see `A value is required`** → nothing was pasted. Run the command again.

> This password is only a **bootstrap key**. On your first sign-in the app insists you
> choose a different password, which is then stored (hashed) in R2. The secret exists just
> so the very first session can be created.

---

## Part 6 — Deploy

```powershell
npm run deploy
```

Uploads the app and the API. Takes 20–60 seconds.

✔ **You should see**, at the end, something like:

```
Uploaded mcube-cmms (1.42 sec)
Deployed mcube-cmms triggers
  https://mcube-cmms.your-name.workers.dev
```

**Copy that URL** — it's your site. (Cloudflare picks the two words; yours will differ.)

Notes on what you'll see while it runs:

- `Your Worker has access to the following bindings: … env.STATE_BUCKET (your-bucket-name)`
  — good, that's Part 4 confirmed.
- A warning like `▲ [WARNING] The package "X" is built for Node.js` can be ignored.
- Only a red **error** matters. Most likely one: `No such bucket` → the name in Part 4 is
  wrong; fix it and run `npm run deploy` again.

> Installing a **newer round** of the app later? Don't redo Parts 1–6 — see
> [Updating an existing install](#updating-an-existing-install) below.

---

## Part 7 — Prove it works (three checks, in order)

**Check 1 — the page loads.** Open your URL in the browser.

✔ **You should see** the blue **M-CUBE** sign-in screen with two boxes.

**Check 2 — the database is connected.** In the address bar, add `/api/health` to your URL:

```
https://mcube-cmms.your-name.workers.dev/api/health
```

✔ **You should see** something like:

```json
{"ok":true,"service":"mcube-cmms","storage":"r2","time":"2026-12-29T01:41:36.541Z"}
```

The important part is **`"storage":"r2"`**. If it says `"missing"`, the bucket name in
Part 4 is wrong — go back, fix, re-run `npm run deploy`.

**Check 3 — you can sign in.** Back on the site:

1. Username: `admin`
2. Password: the one you set in Part 5b
3. Click **Sign in**.

✔ **You should see** a **change-password** screen (not the Dashboard). Enter the same
password as the current one, then choose a new one — **12+ characters**, mixed case, one
number — and confirm it.

✔ Then **the Dashboard appears** with the M-CUBE left menu.

That's a working deployment. The last part is adding your colleagues.

---

## Part 8 — Add your team

Each person gets their own username and a temporary password they change on first sign-in.
Run this in PowerShell, **as one line** (it's long on purpose — copy the whole block):

```powershell
node tools/users.mjs --url https://mcube-cmms.your-name.workers.dev --admin admin --admin-password "YOUR-NEW-ADMIN-PASSWORD" add --username suresh.k --name "Suresh Kumar" --staff suresh.k --password "Welcome@2026!"
```

Replace three things first:

| Placeholder | Put here |
| --- | --- |
| `https://mcube-cmms.your-name.workers.dev` | your URL from Part 6 |
| `YOUR-NEW-ADMIN-PASSWORD` | the password you chose in Check 3 (not the Part 5b one) |
| `suresh.k` / `"Suresh Kumar"` | their sign-in name and full name |

About `--staff`: that's their row in the app's own **Administration → Staff** list, so the
header shows the right person. `suresh.k` matches the demo data that ships with the app;
for a real colleague use the username from that screen.

✔ **You should see** exactly this:

```
created suresh.k (member) — must change password at first sign-in
```

"Must change password" is the point — send them the temporary password, they choose their
own on first sign-in. (`list` prints the table view of everyone.)

Send the person: the URL, their username, and the temporary password.

Useful follow-ups (same `--url … --admin … --admin-password …` prefix as above):

```powershell
node tools/users.mjs --url … --admin admin --admin-password "…" list
node tools/users.mjs --url … --admin admin --admin-password "…" update --username suresh.k --staff suresh.k --name "Suresh Kumar"
node tools/users.mjs --url … --admin admin --admin-password "…" reset --username suresh.k --password "Another@2026!"
node tools/users.mjs --url … --admin admin --admin-password "…" disable --username suresh.k
node tools/users.mjs --url … --admin admin --admin-password "…" enable  --username suresh.k
```

`update` fixes who an account *is* — name, staff row, position, department, role — without
changing the password. That is how you correct the "Tan Wei Ming" header described in
Step 7: `update --username admin --name "Akmal Faiz" --staff akmal.faiz`. Changing `--role`
signs that person out so the new rights take effect.

Two roles: **admin** can reset the shared workspace and manage accounts; **member** can do
all the day-to-day work. Everyone shares **one** set of work orders — that's by design, so
two people don't end up with separate CMMS databases.

---

## Part 9 — Optional, whenever you like

**Run the automated test against the live site.** Signs in, writes a probe, uploads and
downloads a file, cleans up:

```powershell
node tools/smoke.mjs --url https://mcube-cmms.your-name.workers.dev --username admin --password "YOUR-NEW-ADMIN-PASSWORD"
```

✔ **`16 passed, 0 failed`**

**Back up your whole dataset** (one file — everything lives in it):

```powershell
npx wrangler r2 object get YOUR-BUCKET-NAME/workspaces/default/state.json.gz --file backup-2026-12-29.json.gz
```

Restore by putting the same file back. (Windows has no `date` command like Linux, so
type the date yourself — that's why it's spelled out here.)

**The offline demo page is gone.** The build no longer emits `public/demo.html`, so there is
nothing to hide — `npm run deploy` is enough.

**Your own address later:** Cloudflare dashboard → **Workers & Pages** → `mcube-cmms` →
**Settings** → **Domains & Routes** → **Add** → **Custom domain**. Free. Your old
`workers.dev` URL keeps working.

**Working locally first** (nothing cloud-side changes): `npm run dev`, open
`http://localhost:8787`, sign in `admin` / `M-Cube@2026`. Handy for trying things before
deploying.

---

## Updating an existing install

Every round of the app comes as one of two zips. They are **not** interchangeable — pick by
whether `C:\CMMS\mcube-cmms-cloudflare` already exists on this computer:

| zip | size | what it is | use it when |
| --- | --- | --- | --- |
| `mcube-cmms-update-NN.zip` | ~250 files | **an overlay** — only `src\`, `tools\`, `public\`, `wrangler.jsonc`, `README.md`, the deploy docs | the folder is **already there** (every normal update) |
| `mcube-cmms-full.zip` | ~290 files | the **whole project** — adds `package.json`, `vendor\`, `dev\`, `tests\` | a **new** machine, or you deleted the folder |

An update zip has **no `package.json` and no `node_modules`**, so unpacking it into an empty
folder and deploying from there is wrong. Put it **on top of** the folder you already have.

### Paste it as one line

PowerShell's console asks *"…do you want to run the remaining lines?"* whenever you paste a
block of several lines. Each command below is therefore a **single line** — paste it, press
Enter once, and it just runs. Change only the zip name (`-43` → `-44` …) when a newer round
arrives.

**The normal update — one line, run it from the project folder** (`cd C:\CMMS\mcube-cmms-cloudflare`
first if you're not already there). It finds the newest update zip in Downloads, unpacks it over
the folder, and commits + pushes — the same shape as every previous round:

```powershell
$z = Get-ChildItem "$env:USERPROFILE\Downloads\mcube-cmms-update-43*.zip" | Sort-Object LastWriteTime | Select-Object -Last 1; tar -xf $z.FullName -C . ; git add -A ; git commit -m "export popup: one fixed field height, floating value list, three rows, section fills location" ; git push
```

What each part does: `$z = …` picks the newest matching zip (so `-43` can stay in the pattern
even if you download it twice); `tar -xf … -C .` unpacks it into the folder you're standing in —
Windows' built-in `tar` handles `.zip`; `git add -A`, `git commit`, `git push` record the round
and trigger the deploy.

Only the **pattern** (`-43`) and the **commit message** change from round to round. Nothing else.

✔ **You should see** `git push` report the branch updated, then Cloudflare start a deployment
(its dashboard shows the commit). If you deploy by hand instead of from git, swap the tail for
`; npm run deploy` — you don't need both.

**Undo an unpack you didn't want:** `git checkout -- .` puts the tracked files back as they were
before the extract; no backup copy needed.

**Brand-new machine instead — one line each:**

```powershell
Expand-Archive "$HOME\Downloads\mcube-cmms-full.zip" -DestinationPath C:\CMMS\mcube-cmms-cloudflare -Force
```

```powershell
cd C:\CMMS\mcube-cmms-cloudflare; npm install; npx wrangler login; npm run deploy
```

(The first line makes the folder; the second installs the tools, logs you in and deploys. Only
this path needs `npm install` and `wrangler login`.)

### Prove the update landed

Open `https://YOUR-URL.workers.dev/api/health` in the browser (or run
`(Invoke-WebRequest https://YOUR-URL.workers.dev/api/health -UseBasicParsing).Content`). The
`"build"` value names the round, e.g. `"build":"export-popup-1"` for round 43. If it still shows
the old name, the deploy hasn't finished or the browser cache won — press **Ctrl+F5**, and check
that you unpacked into the project folder and not into a new folder beside it.

### What an update actually changes

Small on purpose: round 43 changed **7 files** — `public/assets/app.js`, `public/assets/app.css`,
`tools/standalone.css`, `tools/patches/29z-assets-export.js.txt`,
`tools/patches/42z-filter-dialog.js.txt`, `src/index.js`, `README.md`. Everything else in the
zip is byte-identical to the previous round, which is why `-Force` over the top is safe.

---

## If something goes wrong

| Message you see | What it means | What to do |
| --- | --- | --- |
| `'node' is not recognized` | Node.js missing, or this window was open before you installed it | install from nodejs.org, then open a **new** PowerShell window |
| `npm.ps1 cannot be loaded because running scripts is disabled` | Windows script policy | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, answer `Y`, retry |
| `Cannot find path 'C:\...'` | wrong folder | `cd C:\`, `dir`, find the project folder, `cd` into it |
| `You are not authenticated` / `wrangler login` loops | not logged in, or two accounts | `npx wrangler logout`, then `npx wrangler login`; check `npx wrangler whoami` |
| `No such bucket` during deploy | bucket name in `wrangler.jsonc` is wrong | `npx wrangler r2 bucket list`, copy the name exactly, re-deploy |
| `/api/health` says `"storage":"missing"` | the bucket isn't attached to the Worker | same as above, then `npm run deploy` |
| Deploy says `Error 1102` or mentions CPU limits | hashing cost was raised | check `"PBKDF2_ITERATIONS": "10000"` in `wrangler.jsonc` |
| Sign-in: `Use at least 12 characters` | free-plan password policy | pick a longer password |
| Sign-in: `That username and password do not match an account` | typo, or no such account | `node tools/users.mjs … list` to see who exists |
| `Too many failed attempts` | 10 wrong passwords in a minute from your network | wait one minute |
| `Cannot reach the CMMS server` | page loaded but the API didn't answer | is the deploy finished? does `/api/health` respond? |
| Someone else's change hasn't appeared | saves are debounced ~1 second, or you were stale | wait a second, or reload; the app tells you when a save was stale |

**Golden rule:** after changing anything in `src\` or `tools\`, run `npm run deploy` again —
the cloud doesn't watch your files. `wrangler.jsonc` edits need a redeploy too.

---

## The whole thing as a checklist

Print this, tick as you go.

- [ ] **1.** PowerShell → `node -v` shows v20+
- [ ] **2.** Project at `C:\CMMS\mcube-cmms-cloudflare` → `npm install` finishes
- [ ] **3.** `npx wrangler login` → *Successfully logged in* → `npx wrangler whoami` right account
- [ ] **4.** `npx wrangler r2 bucket list` → name copied into `wrangler.jsonc`
- [ ] **5a.** `SESSION_SECRET` set (random value also saved in your password manager)
- [ ] **5b.** `ADMIN_PASSWORD` set (12+ characters)
- [ ] **6.** `npm run deploy` → URL copied
- [ ] **7.** Site loads · `/api/health` says `"storage":"r2"` · signed in and password changed
- [ ] **8.** First colleague added, temporary password sent
- [ ] **9.** `node tools/smoke.mjs …` → 16 passed · backup file made

---

Once you're through Part 7 you have a live, working CMMS — everything after that is
polish. If any step doesn't match what you see, paste the command and the exact output to
me and I'll pinpoint it. The full reference (architecture, storage layout, security notes)
is in `README.md`; `DEPLOY.md` has the non-Windows version and the Cloudflare Access
alternative.
