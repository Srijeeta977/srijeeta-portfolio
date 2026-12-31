from playwright.sync_api import sync_playwright
RESULTS = []
ERRORS = []
def ok(name, cond, extra=""):
    RESULTS.append(bool(cond))
    print(("PASS " if cond else "FAIL ") + name + (f"  [{extra}]" if extra != "" else ""))
def launch(p):
    return p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
def newpage(b, url, w=1280, h=900, scheme="dark", reduced="no-preference", ctx_kwargs=None):
    ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=scheme, reduced_motion=reduced, **(ctx_kwargs or {}))
    pg = ctx.new_page()
    pg.on("console", lambda m: ERRORS.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: ERRORS.append("pageerror: " + str(e)))
    pg.goto(url); pg.wait_for_timeout(1200)
    return pg
def summary():
    print(f"\n{sum(RESULTS)}/{len(RESULTS)} checks passed; console errors: {ERRORS}")
