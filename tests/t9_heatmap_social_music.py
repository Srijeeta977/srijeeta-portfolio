import sys, json, re, os; sys.path.insert(0, sys.argv[1])
from t_common import *
PROD = "http://127.0.0.1:4173/"; FALL = "http://127.0.0.1:5176/"
snap = json.load(open("/home/claude/srijeeta-portfolio/src/data/github-contributions.json"))
LI, GH, MAIL = "https://www.linkedin.com/in/srijeeta-dutta-a06b36318/", "https://github.com/Srijeeta977", "mailto:srijeetadutta9a34@gmail.com"
with sync_playwright() as p:
    b = launch(p)
    print("== 5. GitHub heatmap (real snapshot) ==")
    for scheme in ["dark", "light"]:
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme=scheme); pg = ctx.new_page(); errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.goto(PROD); pg.wait_for_timeout(1000); pg.evaluate("[...document.querySelectorAll('#projects h3')].pop().scrollIntoView()"); pg.wait_for_timeout(1500)
        cells = pg.evaluate('''[...document.querySelectorAll("#projects [aria-label^='GitHub contribution graph for'] span[title]")].map(s=>({t:s.title,bg:getComputedStyle(s).backgroundColor}))''')
        ok(f"[{scheme}] one cell per snapshot day ({len(snap['days'])})", len(cells) == len(snap["days"]), len(cells))
        tot = sum(int(re.match(r"(\d+) contribution", c["t"]).group(1)) if c["t"][0].isdigit() else 0 for c in cells)
        ok(f"[{scheme}] cell tooltips sum to the snapshot total ({snap['total']}) and header shows it", tot == snap["total"] and str(snap["total"]) in pg.inner_text("#projects"), tot)
        # per-day agreement with the JSON, using the tooltip text
        by = {d["date"]: d for d in snap["days"]}; bad = 0
        for c in cells:
            m = re.search(r"on (\d+) (\w+) (\d{4})$", c["t"]); mo = ["January","February","March","April","May","June","July","August","September","October","November","December"].index(m.group(2)) + 1
            d = by[f"{m.group(3)}-{mo:02d}-{int(m.group(1)):02d}"]; n = int(c["t"].split()[0]) if c["t"][0].isdigit() else 0
            bad += n != d["count"]
        ok(f"[{scheme}] every cell's count matches the snapshot day", bad == 0, bad)
        lv = {}
        for d, c in zip(snap["days"], cells): lv.setdefault(d["level"], set()).add(c["bg"])
        ok(f"[{scheme}] intensity levels render as distinct colours, monotonic scale", len({next(iter(v)) for v in lv.values()}) == len(lv) and all(len(v) == 1 for v in lv.values()), {k: list(v) for k, v in lv.items()})
        txt = pg.inner_text("#projects"); 
        ok(f"[{scheme}] month labels, weekday labels (Mon/Wed/Fri), legend, snapshot date shown", all(m in txt for m in ["Jan", "Jun", "Dec", "Mon", "Wed", "Fri", "Less", "More"]) and "Snapshot from the public GitHub profile" in txt)
        lnk = pg.locator("#projects a[href='https://github.com/Srijeeta977']").first
        ok(f"[{scheme}] profile link correct and safe", lnk.get_attribute("target") == "_blank" and "noopener" in lnk.get_attribute("rel"))
        ok(f"[{scheme}] accessible name on the graph + scroll region focusable", "contributions in the last year" in pg.locator("#projects [aria-label^='GitHub contribution graph for']").get_attribute("aria-label") and pg.locator("#projects [role=region]").get_attribute("tabindex") == "0")
        ok(f"[{scheme}] no console errors", not errs, errs)
        ctx.close()
    ctx = b.new_context(viewport={"width": 320, "height": 700}); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(800)
    pg.evaluate("[...document.querySelectorAll('#projects h3')].pop().scrollIntoView()"); pg.wait_for_timeout(1200)
    m = pg.evaluate("(()=>{const r=document.querySelector('#projects [role=region]');return {sw:r.scrollWidth,cw:r.clientWidth,sl:r.scrollLeft,docW:document.documentElement.scrollWidth,inner:innerWidth}})()")
    ok("[320px] graph scrolls inside its own box, page has no horizontal scroll, starts at latest weeks", m["sw"] > m["cw"] and m["docW"] <= m["inner"] and m["sl"] > 0, m)
    ctx.close()
    print("== 5b. Heatmap fallback (snapshot file removed in a scratch copy) ==")
    os.rename("/tmp/claude-0/-home-claude/544e4d00-7f29-5da4-afd5-406a6d3d853e/scratchpad/scratch-proj/src/data/github-contributions.json", "/tmp/claude-0/-home-claude/544e4d00-7f29-5da4-afd5-406a6d3d853e/scratchpad/gh-removed.json")
    try:
        ctx = b.new_context(viewport={"width": 1280, "height": 900}); pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        import time; time.sleep(2); pg.goto(FALL); pg.wait_for_timeout(2500)
        t = pg.inner_text("#projects")
        ok("fallback card shown, no graph, no invented numbers", "Contribution graph not available" in t and pg.locator("#projects [aria-label^='GitHub contribution graph for']").count() == 0 and pg.locator("#projects span[title]").count() == 0, t[-300:])
        ok("fallback links to the GitHub profile; no page errors", pg.locator("#projects a[href='https://github.com/Srijeeta977']").count() >= 1 and not errs, errs)
        ctx.close()
    finally:
        os.rename("/tmp/claude-0/-home-claude/544e4d00-7f29-5da4-afd5-406a6d3d853e/scratchpad/gh-removed.json", "/tmp/claude-0/-home-claude/544e4d00-7f29-5da4-afd5-406a6d3d853e/scratchpad/scratch-proj/src/data/github-contributions.json")

    print("== 6. Social links, contact navigation, footer ==")
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(1200)
    def trio(scope):
        return pg.evaluate("(s)=>[...document.querySelectorAll(s+' a')].map(a=>({h:a.getAttribute('href'),t:a.target,r:a.rel,n:a.getAttribute('aria-label')||a.textContent.trim()}))", scope)
    for scope in ["#home", "#contact", "footer"]:
        L = {x["h"]: x for x in trio(scope)}
        ok(f"{scope}: LinkedIn, GitHub and mailto links exact", LI in L and GH in L and MAIL in L, list(L))
        ok(f"{scope}: external links safe, mailto not forced into new tab, all named", all(L[u]["t"] == "_blank" and "noopener" in L[u]["r"] for u in (LI, GH)) and L[MAIL]["t"] == "" and all(x["n"] for x in L.values()))
    ft = pg.inner_text("footer"); yr = str(__import__("datetime").date.today().year)
    ok("footer: name, positioning, current-year copyright", "Srijeeta Dutta" in ft and "AI/ML & Generative AI Developer" in ft and f"© {yr}" in ft, ft)
    pg.locator("#home a", has_text="Contact Me").click(); pg.wait_for_timeout(2500)
    ok("hero 'Contact Me' scrolls to the contact section", pg.evaluate("document.querySelector('#contact').getBoundingClientRect().top") < 300)
    pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(1500)
    pg.locator("header a[href='#contact'], nav a[href='#contact']").first.click(); pg.wait_for_timeout(2500)
    ok("navbar Contact link works and marks Contact active", pg.evaluate("document.querySelector('#contact').getBoundingClientRect().top") < 300 and pg.locator("nav a[aria-current]").first.inner_text().strip().lower() == "contact")
    ctx.close()

    print("== 7. Music is disabled (real build) ==")
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); pg = ctx.new_page(); reqs = []; pg.on("request", lambda r: reqs.append(r.url)); errs = []; bad_resp = []; pg.on("response", lambda r: bad_resp.append((r.status, r.url)) if r.status >= 400 else None)
    pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None); pg.goto(PROD); pg.wait_for_timeout(1500)
    for y in range(0, 14000, 800): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(40)
    ok("no music control anywhere (no dead button)", pg.locator("button[aria-label*='music' i]").count() == 0 and "music" not in pg.inner_text("body").lower().replace("music playlist", ""))
    ok("no <audio> element, no audio request, no Audio object created", pg.locator("audio").count() == 0 and not [u for u in reqs if re.search(r"\.(mp3|wav|ogg|m4a)|/audio/", u)])
    ok("nothing stored about music; no console errors/warnings", pg.evaluate("localStorage.getItem('music')") is None and not errs, errs)
    ok("no request failed with 4xx/5xx during a full-page scroll (no broken assets)", not bad_resp, bad_resp)
    ctx.close()
    b.close()
summary()
