# Deploying the CMMS — the free-plan path

You already created the R2 bucket, and you don't want to pay. This guide is written for
exactly that: **Cloudflare Workers Free + R2 free tier**, no credit card needed beyond what
R2 itself asks for.

The site has been tuned for the free plan, so nothing needs buying. Read the two notes
below, then do steps 1–6.

---

## What "free" means here

| Limit on the free plan | What it means for this site |
| --- | --- |
| **10 ms of computing per request** | This is the one that matters. Signing in with a password costs computing time. The default is now **10 000 hash rounds ≈ 2.3 ms** (measured), which fits with room to spare. Passwords are therefore required to be **12+ characters** — a longer password buys back the strength a cheaper hash gives up. |
| **100 000 requests per day** | A small team uses a few hundred a day. You would need ~40 people clicking non-stop to approach it. |
| **R2 free tier** (~10 GB storage, ~1 M writes + 10 M reads a month) | Your whole workspace is one compressed object of a few hundred KB, plus attachments. Months of headroom. |

If you ever move to Workers Paid ($5/month), you don't change any code — you raise one
number: `"PBKDF2_ITERATIONS": "150000"` in `wrangler.jsonc`, and 8-character passwords are
accepted again automatically.

## Two ways to sign in — pick one

**Path A — CMMS accounts (default).** Usernames and passwords stored in your R2 bucket.
Nothing else to set up. Works on `*.workers.dev`. This is what steps 1–6 below assume.

**Path B — Cloudflare Access.** Cloudflare signs people in (email one-time code, Google,
Microsoft…). The CMMS then has no passwords at all: no hashing cost, and stronger than
anything a small app should hand-roll. It is **free for up to 50 users**, but Access needs
the site on a **domain you own** (a `*.workers.dev` address can't be protected by Access).
If you have a domain on Cloudflare and want this, do steps 1–4, then jump to
[Path B](#path-b--cloudflare-access) at the end.

---

## Step 1 — Get the folder onto your computer and install the tools

Download the `mcube-cmms-cloudflare` folder, keep it complete, then in a terminal:

```bash
cd mcube-cmms-cloudflare
npm install
```

✅ **Check:** `npx wrangler --version` prints **4.20 or higher**.
(Older versions don't support a routing setting this project uses.)

---

## Step 2 — Log in to Cloudflare

```bash
npx wrangler login
```

A browser opens; click **Allow**.

✅ **Check:** the terminal says `Successfully logged in`.

---

## Step 3 — Point the project at the bucket you already made

Find its exact name:

```bash
npx wrangler r2 bucket list
```

Open `wrangler.jsonc` in any text editor and put that name in the `bucket_name` line:

```jsonc
"r2_buckets": [
  {
    "binding": "STATE_BUCKET",
    "bucket_name": "the-name-you-see-in-the-list"
  }
],
```

Nothing else in that file needs changing — the free-plan settings are already in place.

✅ **Check:** the name matches exactly, including capitals and dashes. Bucket names are
lowercase-only.

> No bucket yet, or you'd rather start clean? `npx wrangler r2 bucket create mcube-cmms`
> and leave the file as it is.

---

## Step 4 — Set the two secrets

**4a. The session secret** — a random string that signs sign-in cookies.

Mac/Linux:

```bash
openssl rand -base64 32 | npx wrangler secret put SESSION_SECRET
```

Windows, or no `openssl`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Then copy the output and run `npx wrangler secret put SESSION_SECRET`, pasting it when asked.

**4b. The first administrator's password** — at least 12 characters, mixed case, one number:

```bash
npx wrangler secret put ADMIN_PASSWORD
```

✅ **Check:** each command prints `Successfully installed secret`.

---

## Step 5 — Deploy

```bash
npm run deploy
```

It prints the address at the end, for example
`https://mcube-cmms.your-name.workers.dev`.

✅ **Check:** open it — you get the blue M-CUBE sign-in screen. Also open
`https://…workers.dev/api/health`; it should say `"storage":"r2"`. If it says
`"storage":"missing"`, the bucket name in step 3 is wrong.

---

## Step 6 — First sign-in, then add your team

1. Sign in as **`admin`** with the password from step 4b.
2. The app insists you choose a new password (12+ characters). That's on purpose: the
   Cloudflare secret was only a one-time key. You land on the Dashboard.
3. Add a colleague:

```bash
node tools/users.mjs --url https://mcube-cmms.your-name.workers.dev \
  --admin admin --admin-password 'YOUR-ADMIN-PASSWORD' \
  add --username suresh.k --name "Suresh Kumar" --staff suresh.k --password 'Welcome@2026!'
```

- `--username` — what they type to sign in.
- `--staff` — their row in **Administration → Staff**, so the header and "reported by"
  fields show the right person.
- `--password` — a temporary password (**12+ characters**) you send them; their first
  sign-in forces a change.

See who exists, or switch someone off:

```bash
node tools/users.mjs --url … --admin admin --admin-password '…' list
node tools/users.mjs --url … --admin admin --admin-password '…' update --username suresh.k --staff suresh.k --name "Suresh Kumar"
node tools/users.mjs --url … --admin admin --admin-password '…' disable --username suresh.k
```

Everyone shares **one workspace** — one set of work orders. `member` accounts cannot reset
the workspace or manage accounts; only `admin` can.

---

## Step 7 — Prove it works

```bash
node tools/smoke.mjs --url https://mcube-cmms.your-name.workers.dev \
  --username admin --password 'YOUR-ADMIN-PASSWORD'
```

You want **`16 passed, 0 failed`**. It signs in, writes a probe value, uploads and downloads
a test file, then removes everything it created — safe to run any time, including on the
live site.

---

## Optional: your own address

Dashboard → **Workers & Pages** → your `mcube-cmms` Worker → **Settings** →
**Domains & Routes** → **Add** → **Custom domain**. Free, plus a certificate Cloudflare
issues for you. Remember to use the new address in the commands above afterwards.

---

## Optional: backups (one command)

Your entire dataset is one object:

```bash
npx wrangler r2 object get <your-bucket>/workspaces/default/state.json.gz --file backup-$(date +%F).json.gz
```

Restore by putting the same file back. (Attachments are separate objects under
`workspaces/default/files/`.)

---

## Path B — Cloudflare Access

Best if you have a domain on Cloudflare and would rather not manage passwords. Free for up
to 50 users.

1. Add the custom domain to the Worker first (Optional section above), e.g.
   `cmms.yourcompany.com`. Wait until it loads.
2. Cloudflare dashboard → **Zero Trust** → complete the one-time setup (choose the free
   plan) → **Access** → **Applications** → **Add an application** → **Self-hosted**.
   - Application name: `M-CUBE CMMS`
   - Domain: `cmms.yourcompany.com`
   - Add a policy: **Allow**, and under *Include* choose **Emails** and list who may enter
     (or “Emails ending in `@yourcompany.com`”).
   - Save. Now visiting the site asks Cloudflare to identify you first.
3. Tell the Worker to trust Cloudflare's identity instead of its own accounts. In
   `wrangler.jsonc` set:

```jsonc
"AUTH_MODE": "access",
"ADMIN_EMAILS": "you@yourcompany.com",   // who may reset the workspace / see admin tools
"STAFF_MAP": "you@yourcompany.com=weiming.tan,suresh@yourcompany.com=suresh.k",
```

`STAFF_MAP` connects an email to a row in the app's Staff register so names and photos show
correctly. Anyone not listed still gets in (Cloudflare already said yes) and simply appears
under their own name.

4. Deploy the change:

```bash
npm run deploy
```

5. Open the site. Cloudflare asks for your email, sends a code, and the CMMS opens straight
   on the Dashboard — no CMMS password, no sign-in card. Signing out sends you to
   Cloudflare's logout.

Notes for this mode:
- `node tools/users.mjs` no longer applies — add or remove people in the Access policy.
- `node tools/smoke.mjs` can only check the public half (it prints a note and skips
  password tests), because scripts can't complete an Access login.
- Keep `AUTH_MODE` as `password` if you ever remove Access, otherwise the site is open.

---

## You are done when…

- [ ] `https://…` shows the sign-in screen, and `/api/health` says `"storage":"r2"`
- [ ] you signed in as `admin` and set your own 12+ character password
- [ ] `node tools/users.mjs … list` shows your team
- [ ] `node tools/smoke.mjs …` prints `16 passed, 0 failed` (Path A)
- [ ] two different browsers see the same work orders
- [ ] a backup command has produced a file

---

## If something goes wrong

| What you see | What it means | Fix |
| --- | --- | --- |
| `No such bucket` on deploy | name in step 3 doesn't match | `npx wrangler r2 bucket list`, fix the spelling |
| `/api/health` says `"storage":"missing"` | the R2 binding isn't attached | same as above, then `npm run deploy` |
| sign-in fails with `Error 1102` or a CPU error | something raised the hashing cost | check `PBKDF2_ITERATIONS` is `10000` in `wrangler.jsonc` |
| `Use at least 12 characters` | free-plan password policy | pick a longer password (or raise iterations on a paid plan) |
| `Cannot reach the CMMS server` | page loaded, API didn't answer | confirm the deploy finished; check `/api/health` |
| `Too many failed attempts` | 10 wrong passwords in a minute from your network | wait a minute |
| `that username and password do not match` | wrong password, or the account doesn't exist | `node tools/users.mjs … list`, then `reset` |
| A change made by someone else doesn't appear | their save is still in flight (900 ms debounce) or you were stale | reload; the app says so when it detects a stale save |
| App looks empty right after first sign-in | you are the first user; demo data is the starting point | make a change — it saves from the first edit |

---

## Two things not to forget

1. **Keep `SESSION_SECRET`.** Losing it signs everyone out (nothing else is lost). Changing
   it does the same. Replacing `ADMIN_PASSWORD` later does **not** change your real
   password — that lives in R2 now.
2. **There is no demo page any more.** The build used to emit a server-less `public/demo.html`
   with the old `Temp@2026` login; it is gone, so there is nothing extra to hide or delete.

Working locally before deploying: `npm run dev` (http://localhost:8787, `admin` /
`M-Cube@2026`), or `npm run dev:watch` to reload on edits. Add `--reset` to wipe local data.

The longer reference — architecture, storage layout, security notes, porting a future
plugin release — is in `README.md`.
