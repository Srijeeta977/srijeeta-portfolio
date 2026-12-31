import sys, re, json, urllib.request; sys.path.insert(0, sys.argv[1])
from t_common import *
PROD = "http://127.0.0.1:4173/"; CSP = "http://127.0.0.1:5175/"
CSPV = []
with sync_playwright() as p:
    b = launch(p)
    print("== A. Static files / headers (CSP server mirrors vercel.json) ==")
    for path, ctype in [("robots.txt","text/plain"),("favicon.svg","svg"),("favicon-48.png","png"),("apple-touch-icon.png","png"),("og-image.png","png"),("theme-init.js","javascript")]:
        r = urllib.request.urlopen(PROD + path); ok(f"/{path} 200 and {ctype}", r.status == 200 and ctype in r.headers["content-type"], r.headers["content-type"])
    ok("robots.txt allows crawling", "Allow: /" in urllib.request.urlopen(PROD+"robots.txt").read().decode() and "Disallow: /" not in urllib.request.urlopen(PROD+"robots.txt").read().decode())
    h = urllib.request.urlopen(CSP).headers
    for k in ["Content-Security-Policy","X-Content-Type-Options","Referrer-Policy","Permissions-Policy","X-Frame-Options"]: ok(f"header {k} present", k in h)
    csp = h["Content-Security-Policy"]
    ok("CSP: no unsafe-eval / no script unsafe-inline", "unsafe-eval" not in csp and "script-src 'self';" in csp)
    ok("assets immutable cache", "immutable" in urllib.request.urlopen(CSP[:-1] + re.search(r'/assets/[^"]+\.js', urllib.request.urlopen(CSP).read().decode()).group(0)).headers["Cache-Control"])
    import urllib.error
    try: urllib.request.urlopen(CSP + "audio/ambient-placeholder.mp3"); ok("missing file is a real 404", False)
    except urllib.error.HTTPError as e: ok("missing file is a real 404", e.code == 404)

    print("== B. Meta tags (no site URL: nothing guessed) ==")
    pg = newpage(b, PROD)
    m = pg.evaluate("""(()=>{const g=s=>document.querySelector(s)?.getAttribute('content')??null;return {title:document.title,desc:g('meta[name=description]'),robots:g('meta[name=robots]'),
      ogt:g('meta[property="og:title"]'),ogs:g('meta[property="og:site_name"]'),card:g('meta[name="twitter:card"]'),canon:!!document.querySelector('link[rel=canonical]'),ogimg:g('meta[property="og:image"]'),ld:!!document.querySelector('script[type="application/ld+json"]'),
      lang:document.documentElement.lang, h1:document.querySelectorAll('h1').length, icons:[...document.querySelectorAll('link[rel*=icon]')].map(l=>l.getAttribute('href')), tc:[...document.querySelectorAll('meta[name=theme-color]')].length}})()""")
    ok("title", m["title"] == "Srijeeta Dutta | AI/ML & Generative AI Developer", m["title"])
    ok("description 50-170 chars", 50 <= len(m["desc"]) <= 170, len(m["desc"]))
    ok("robots index,follow; og:title; og:site_name; twitter card", m["robots"] == "index, follow" and m["ogt"] and m["ogs"] == "Srijeeta Dutta" and m["card"] == "summary_large_image")
    ok("no canonical / og:image / JSON-LD without a known site URL (nothing guessed)", not m["canon"] and m["ogimg"] is None and not m["ld"])
    ok("html lang=en, exactly one h1", m["lang"] == "en" and m["h1"] == 1, m)
    ok("icons declared (svg, png, apple)", len(m["icons"]) == 3, m["icons"])
    ok("two theme-color metas", m["tc"] == 2)
    pg.context.close()
    for f in ["/tmp/claude-0/-home-claude/544e4d00-7f29-5da4-afd5-406a6d3d853e/scratchpad/dist-url/index.html"]:
        html = open(f).read()
        ok("with VITE_SITE_URL: canonical/og:url/og:image/twitter:image/JSON-LD all point at that origin", all(x in html for x in ['rel="canonical" href="https://example.test/"','og:url" content="https://example.test/"','og:image" content="https://example.test/og-image.png"','twitter:image" content="https://example.test/og-image.png"']) and '"@type":"Person"' in html)
        ld = json.loads(re.search(r'ld\+json">(.*?)</script>', html, re.S).group(1)); ok("JSON-LD valid, no jobTitle/employer claim", "jobTitle" not in ld and "worksFor" not in ld and ld["name"] == "Srijeeta Dutta")

    print("== C. Theme persistence + first-visit OS preference ==")
    for scheme in ["dark", "light"]:
        pg = newpage(b, PROD, scheme=scheme)
        ok(f"first visit follows OS ({scheme})", pg.get_attribute("html", "data-theme") == scheme)
        pg.context.close()
    ctx = b.new_context(color_scheme="dark", viewport={"width": 1280, "height": 900}); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(800)
    pg.locator("button[aria-label^='Switch to']").first.click(); pg.wait_for_timeout(700)
    ok("toggle -> light", pg.get_attribute("html", "data-theme") == "light")
    pg.reload(); pg.wait_for_timeout(800); ok("persists after reload (overrides OS dark)", pg.get_attribute("html", "data-theme") == "light")
    ok("saved to localStorage", pg.evaluate("localStorage.getItem('theme')") == "light")
    pg.evaluate("localStorage.setItem('theme','garbage')"); pg.reload(); pg.wait_for_timeout(600)
    ok("invalid saved value ignored -> OS preference", pg.get_attribute("html", "data-theme") == "dark")
    pg.evaluate("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    ctx.close()
    ctx = b.new_context(color_scheme="light"); ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(PROD); pg.wait_for_timeout(800)
    ok("storage blocked: page still renders with OS theme, no crash", pg.get_attribute("html", "data-theme") == "light" and pg.locator("h1").count() == 1 and not errs, errs)
    pg.locator("button[aria-label^='Switch to']").first.click(); pg.wait_for_timeout(500); ok("storage blocked: toggle still works", pg.get_attribute("html", "data-theme") == "dark")
    ctx.close()

    print("== D. Footer, links, anchors ==")
    pg = newpage(b, PROD)
    ok("one footer with name, current year, positioning", pg.evaluate("(()=>{const f=document.querySelector('footer');return !!f && f.innerText.includes('Srijeeta Dutta') && f.innerText.includes(String(new Date().getFullYear())) && f.innerText.includes('Generative AI Developer')})()"))
    hrefs = pg.evaluate("[...document.querySelectorAll('a[href]')].map(a=>({h:a.getAttribute('href'),t:a.target,r:a.rel}))")
    ids = set(pg.evaluate("[...document.querySelectorAll('[id]')].map(e=>e.id)"))
    bad = [a["h"] for a in hrefs if a["h"].startswith("#") and not a["h"].startswith("#/") and a["h"] != "#" and a["h"][1:] not in ids]
    ok("every in-page #anchor has a target", not bad, bad)
    ext = [a for a in hrefs if a["h"].startswith("http")]
    ok("every external link opens safely (_blank + noopener)", all(a["t"] == "_blank" and "noopener" in a["r"] for a in ext), [a["h"] for a in ext if not ("noopener" in a["r"])])
    ALLOWED = {"www.linkedin.com", "github.com", "beta.nptel.ac.in", "nptel.ac.in", "www.credly.com", "ai-climate-digital-twin.onrender.com", "careergpt-ai-mentor-mnwvyxf99bhfsm3hp93jrm.streamlit.app", "ecopilotai-gamma.vercel.app", "srijeeta977.github.io"}
    ok("external hosts are only the ones you supplied (no invented URLs)", {re.sub(r'https://([^/]+)/?.*', r'\1', a["h"]) for a in ext} <= ALLOWED, {a["h"] for a in ext})
    ok("no empty/placeholder hrefs (# alone, javascript:, example.com)", not [a["h"] for a in hrefs if a["h"] in ("", "#") or a["h"].startswith("javascript") or "example.com" in a["h"]])
    ok("CV button is a real download link to the supplied CV", pg.locator("a[download][href='/documents/Srijeeta_Dutta_CV.pdf']").count() == 1)
    pg.locator("footer a[href='#home']").click(); pg.wait_for_function('scrollY<5', timeout=6000); ok("Back to top works", pg.evaluate("scrollY") < 5)
    pg.evaluate("(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,80))}})()"); pg.wait_for_timeout(1500)
    imgs = pg.evaluate("[...document.images].map(i=>({s:i.src,ok:i.complete&&i.naturalWidth>0}))"); ok("no broken <img>", all(i["ok"] for i in imgs), imgs)
    pg.goto(PROD + "#/projects/does-not-exist"); pg.wait_for_timeout(1200)
    ok("unknown project hash: no crash, no overlay", pg.locator("[role=dialog]").count() == 0 and pg.locator("h1").count() == 1)
    pg.goto(PROD + "#/projects/admitai"); pg.wait_for_timeout(1500); ok("valid project hash opens the case study", pg.locator("[role=dialog]").count() == 1)
    pg.keyboard.press("Escape"); pg.wait_for_timeout(800); ok("Escape closes it", pg.locator("[role=dialog]").count() == 0)

    print("== E. Error boundary ==")
    pg = newpage(b, PROD)
    pg.evaluate("""()=>{const r=document.getElementById('root'); window.__t=1}""")
    # force a render error: patch Array.prototype.map once the page is interacted with is brittle; instead load with a throwing init script on a React API
    ctx = b.new_context(); ctx.add_init_script("""
      const _g = Element.prototype.setAttribute;
    """)
    ctx.close()
    pg.context.close()
    ctx = b.new_context(viewport={"width":1280,"height":900}); pg = ctx.new_page(); errs=[]
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
    # Break rendering deterministically: block the lazy chunk? Not rendered at startup. Throw inside a component via a poisoned Date (Footer calls new Date()).
    ctx.add_init_script("window.Date = class extends Date { getFullYear(){ throw new Error('boom'); } }")
    pg.goto(PROD); pg.wait_for_timeout(1200)
    ok("render error -> friendly fallback (role=alert) instead of blank page", pg.locator("[role=alert]").count() == 1 and "Something went wrong" in pg.inner_text("body"))
    ok("fallback offers mailto + reload", pg.locator("[role=alert] a[href^='mailto:srijeetadutta9a34@gmail.com']").count() == 1 and pg.locator("[role=alert] button").count() == 1)
    ok("error was logged for debugging", any("failed to render" in e for e in errs))
    ctx.close()

    print("== F. No-JS fallback ==")
    ctx = b.new_context(java_script_enabled=False); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(500)
    t = pg.inner_text("body"); ok("noscript shows name, positioning, email, LinkedIn, GitHub", all(x in t for x in ["Srijeeta Dutta","Generative AI Developer","srijeetadutta9a34@gmail.com","LinkedIn","GitHub"]))
    ctx.close()

    print("== G. CSP-enforced full page (no violations) ==")
    ctx = b.new_context(viewport={"width":1280,"height":900}); pg = ctx.new_page(); errs=[]
    pg.on("console", lambda m: errs.append(m.text + " @ " + str(m.location.get("url"))) if m.type in ("error","warning") else None); pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.add_init_script("document.addEventListener('securitypolicyviolation',e=>{(window.__v=window.__v||[]).push(e.violatedDirective+' '+e.blockedURI)})")
    ctx.route("**/formspree.io/**", lambda r: r.fulfill(status=200, headers={"content-type":"application/json","access-control-allow-origin":"*"}, body='{"ok":true}') if r.request.method!="OPTIONS" else r.fulfill(status=204, headers={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"}))
    ctx.route('**/audio/ambient-placeholder.mp3', lambda r: r.fulfill(status=200, headers={'content-type':'audio/mpeg'}, body=''))
    pg.goto(CSP); pg.wait_for_timeout(1500)
    for y in range(0, 12000, 600): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(60)
    pg.locator("button[aria-label^='Switch to']").first.click(); pg.wait_for_timeout(500)
    pg.locator("#projects button", has_text="NLP").first.click(); pg.wait_for_timeout(500)
    pg.goto(CSP + "#/projects/admitai"); pg.wait_for_timeout(1000); pg.keyboard.press("Escape")
    pg.evaluate("document.getElementById('contact').scrollIntoView()"); pg.wait_for_timeout(800)
    pg.fill("#contact-name","Test"); pg.fill("#contact-email","t@example.org"); pg.fill("#contact-subject","CSP check"); pg.fill("#contact-message","This is an automated CSP check message, nothing is really sent.")
    pg.click("#contact button[type=submit]"); pg.wait_for_timeout(1500)
    ok("form submit passes CSP connect-src (mocked response shows success)", pg.locator("#contact [role=status]").count() == 1)
    v = pg.evaluate("window.__v||[]"); ok("0 CSP violations across load, scroll, theme, filter, case study, form", v == [] and errs == [], {"violations": v, "console": errs})
    ctx.close()
    b.close()
summary()
