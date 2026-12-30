"""End-to-end browser suite for the standalone CMMS build.

Run against a dev server (default) or a deployment:

    pip install playwright && playwright install chromium
    python3 tests/e2e.py
    CMMS_URL=https://cmms.example.com python3 tests/e2e.py


Signs in through the real UI, makes a change, proves it reached R2, clears the
browser cache and proves the app rebuilds itself from R2, then exercises account
creation, a member sign-in and sign-out.
"""
import json
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

import os
BASE = os.environ.get("CMMS_URL", "http://localhost:8787").rstrip("/")
OK = []
BAD = []


def check(name, cond, extra=""):
    (OK if cond else BAD).append(name)
    print(("  PASS  " if cond else "  FAIL  ") + name + (f"   {extra}" if extra else ""))


def session_cookie(ctx):
    for c in ctx.cookies():
        if c["name"] == "mcube_session":
            return "mcube_session=" + c["value"]
    return None


def api_me(cookie):
    """Who the server thinks this session is — the source of truth for the header."""
    req = urllib.request.Request(BASE + "/api/auth/me")
    if cookie:
        req.add_header("Cookie", cookie)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)["user"]


def api_state(cookie):
    req = urllib.request.Request(BASE + "/api/state")
    req.add_header("Cookie", cookie)
    with urllib.request.urlopen(req) as r:
        return json.load(r)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1500, "height": 950})
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append("console: " + m.text)
                if m.type == "error" and "401" not in m.text else None)

        # ---------- 1. the sign-in gate ----------
        page.goto(BASE, wait_until="networkidle")
        time.sleep(0.6)
        check("sign-in screen appears for an anonymous visitor", page.is_visible("#authHost"))
        check("app shell is hidden until signed in",
              page.eval_on_selector("body", "b => b.classList.contains('auth-mode')"))
        page.screenshot(path="/tmp/shot-1-signin.png")

        # ---------- 2. an anonymous visitor cannot read the API ----------
        status = page.evaluate("fetch('/api/state').then(r => r.status)")
        check("API refuses an anonymous request", status == 401, f"status={status}")

        # ---------- 3. sign in ----------
        page.fill("#authUser", "admin")
        page.fill("#authPw", "M-Cube@2026")
        page.click('[data-act="auth-login"]')
        page.wait_for_load_state("networkidle")
        time.sleep(1.4)
        check("dashboard renders after sign-in", page.is_visible("#shell"))
        check("sign-in overlay is gone", page.eval_on_selector("#authHost", "n => n.hidden"))
        body_text = page.inner_text("body")
        # don't hard-code a persona: the header must show whoever signed in. An account
        # may be linked to a row in the staff register (that is what the header prints,
        # because the same name signs work orders), so either name is the right answer.
        # don't hard-code a persona: the header must print the person the app says is
        # signed in (an account can be linked to a row in the staff register, and that
        # staff name is what the header shows — it is the name that signs work orders)
        persona = page.evaluate("() => (typeof authStaff === 'function' && (authStaff()||{}).name) || AUTH.user || ''")
        check("header shows the signed-in user", bool(persona) and persona in body_text, persona)
        check("sidebar is populated", "Preventive" in body_text and "Assets" in body_text)
        page.screenshot(path="/tmp/shot-2-dashboard.png")

        cookie = session_cookie(ctx)
        before = api_state(cookie)

        # ---------- 4. make a change through the UI ----------
        page.click('[data-act="nav-toggle"]')
        time.sleep(2.8)  # debounce + push
        after = api_state(cookie)
        check("the change reached R2", after["version"] > before["version"],
              f"version {before['version']} → {after['version']}")
        check("R2 holds the changed container", "STATE" in after["d"])
        check("sign-in state is never written to the workspace", "AUTH" not in after["d"])

        # ---------- 5. the browser cache is only a cache ----------
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="networkidle")
        time.sleep(1.6)
        check("app re-hydrates from R2 with an empty localStorage", page.is_visible("#shell"))
        check("session cookie keeps the user signed in",
              page.eval_on_selector("#authHost", "n => n.hidden"))

        # ---------- 6. deep link ----------
        page.goto(BASE + "/#/assets/list", wait_until="networkidle")
        time.sleep(1.4)
        check("deep link #/assets/list opens the asset list", "Asset List" in page.inner_text("body"))
        page.screenshot(path="/tmp/shot-3-assets.png")

        # ---------- 7. create a member account through the admin API ----------
        # a unique username keeps the suite re-runnable against the same workspace
        member = "e2e.%d" % (int(time.time()) % 1000000)
        page.evaluate("m => { window.__member = m; }", member)
        created = page.evaluate("""async () => {
            const r = await fetch('/api/admin/users', { method:'POST', headers:{'Content-Type':'application/json'},
              body: JSON.stringify({ username: window.__member, name:'Suresh Kumar', staff:'suresh.k',
                position:'Senior Technician', dept:'Operation', password:'Welcome@2026!', role:'member' }) });
            return { status:r.status, body: await r.json() };
        }""")
        check("admin creates a staff account", created["status"] == 201, str(created["body"])[:80])
        if created["status"] != 201:
            print("  (cannot continue without the member account)")
            sys.exit(1)

        # ---------- 8. temporary password gate ----------
        ctx2 = browser.new_context(viewport={"width": 1280, "height": 900})
        page2 = ctx2.new_page()
        page2.goto(BASE, wait_until="networkidle")
        page2.fill("#authUser", member)
        page2.fill("#authPw", "Welcome@2026!")
        page2.click('[data-act="auth-login"]')
        page2.wait_for_load_state("networkidle")
        time.sleep(1.4)
        gate = page2.inner_text("#authHost")
        check("a temporary password forces the change-password screen",
              "Change your password" in gate)
        page2.screenshot(path="/tmp/shot-4-temp-password.png")

        # ---------- 9. choose a real password ----------
        page2.fill("#authOld", "Welcome@2026!")
        page2.fill("#authNew", "Sunway#2026!")
        page2.fill("#authNew2", "Sunway#2026!")
        page2.click('[data-act="auth-change"]')
        page2.wait_for_load_state("networkidle")
        time.sleep(1.6)
        check("the app opens after the password change", page2.is_visible("#shell"))
        member = api_me(session_cookie(ctx2))
        check("header shows the member's own identity", member["name"] in page2.inner_text("body"), member["name"])
        page2.screenshot(path="/tmp/shot-5-member.png")

        # ---------- 10. two people, two browsers, one workspace ----------
        member_sidebar = page2.inner_text("#sidebar")
        page.goto(BASE + "/#/dashboard/overview", wait_until="networkidle")
        time.sleep(1.0)
        page.click('[data-act="toggle-mod"][data-mod="wir"]')
        time.sleep(3.0)
        admin_sidebar = page.inner_text("#sidebar")
        check("a change made by one user alters their own workspace", admin_sidebar != member_sidebar)
        page2.reload(wait_until="networkidle")
        time.sleep(2.2)
        check("the other browser sees the same workspace",
              page2.inner_text("#sidebar").strip() == admin_sidebar.strip())
        check("the client can report its sync state", page2.evaluate("mcubeStore.cloud().signedIn") is True)

        # ---------- 11. sign out ----------
        page2.click('[data-act="usermenu"]')
        time.sleep(0.4)
        page2.click('[data-act="logout"]')
        time.sleep(2.2)
        check("sign-out returns to the sign-in screen", page2.is_visible("#authHost"))
        cache = page2.evaluate("localStorage.getItem('mcube-cmms:state:v1')")
        check("sign-out drops the cached workspace", cache in (None, "null"), f"cache={str(cache)[:40]}")
        check("no uncaught page errors", not errors, "; ".join(errors[:3]))

        browser.close()

    print(f"\n{len(OK)} passed, {len(BAD)} failed")
    if BAD:
        print("failed: " + ", ".join(BAD))
        sys.exit(1)


main()
