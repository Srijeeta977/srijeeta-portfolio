import sys, re; sys.path.insert(0, sys.argv[1])
from t_common import *
S = sys.argv[1]; URL = "http://127.0.0.1:4173/"
def px_count(pg):
    return pg.evaluate("""()=>{const c=document.querySelector('canvas[data-cursor-streak]');const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height).data;let n=0,b=0,r=0;for(let i=0;i<d.length;i+=4){if(d[i+3]>20){n++;b+=d[i+2];r+=d[i]}}return {n,blue:n?b/n:0,red:n?r/n:0}}""")
def sweep(pg, steps=22):
    pg.mouse.move(300, 300)
    for i in range(steps): pg.mouse.move(300+i*18, 300+ (i*i)*0.6, steps=1); pg.wait_for_timeout(8)
with sync_playwright() as p:
    b = launch(p)
    print("== CURSOR STREAK ==")
    for scheme in ("dark", "light"):
        ctx = b.new_context(viewport={"width":1280,"height":800}, color_scheme=scheme); pg = ctx.new_page(); errs=[]
        pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None); pg.goto(URL); pg.wait_for_timeout(1200)
        ok(f"[{scheme}] streak canvas exists, aria-hidden, pointer-events none, fixed full-viewport",
           pg.evaluate("(()=>{const c=document.querySelector('canvas[data-cursor-streak]');const s=getComputedStyle(c);return c.getAttribute('aria-hidden')==='true'&&s.pointerEvents==='none'&&s.position==='fixed'&&c.getBoundingClientRect().width===innerWidth})()"))
        ok(f"[{scheme}] nothing drawn before the pointer moves", px_count(pg)["n"] == 0)
        sweep(pg)
        m = px_count(pg)
        ok(f"[{scheme}] streak visible while moving ({m['n']} px), blue-dominant", m["n"] > 200 and m["blue"] > m["red"] + 40, m)
        # thin streak: bounding area small vs viewport -> not a big glow
        bbox = pg.evaluate("""()=>{const c=document.querySelector('canvas[data-cursor-streak]');const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height);let mx=0;for(let i=3;i<d.data.length;i+=4)if(d.data[i]>20)mx++;return mx/(c.width*c.height)}""")
        ok(f"[{scheme}] thin line, not a spotlight (covers {bbox*100:.2f}% of viewport)", 0 < bbox < 0.01, bbox)
        pg.screenshot(path=f"{S}/t10-streak-{scheme}.png", clip={"x":250,"y":250,"width":520,"height":420})
        pg.wait_for_timeout(900)
        ok(f"[{scheme}] fully faded after the pointer stops", px_count(pg)["n"] == 0, px_count(pg))
        # clicks / links / selection still work through canvas
        sweep(pg); pg.mouse.move(640, 500)
        top = pg.evaluate("document.elementFromPoint(640,500).tagName")
        ok(f"[{scheme}] canvas never intercepts pointer (element under cursor is page content)", top != "CANVAS", top)
        ok(f"[{scheme}] system cursor not hidden", pg.evaluate("getComputedStyle(document.body).cursor")  in ("auto","default") and pg.evaluate("!document.querySelector('style')||![...document.querySelectorAll('style')].some(s=>/cursor\\s*:\\s*none/.test(s.textContent))"))
        ok(f"[{scheme}] no console errors", not errs, errs); ctx.close()
    # theme switch mid-session picks new colour
    ctx = b.new_context(viewport={"width":1280,"height":800}, color_scheme="dark"); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(800)
    pg.locator("button[aria-label^='Switch to']").first.click(); pg.wait_for_timeout(700)
    ok("theme toggle -> light and streak variable follows", pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--streak').trim()") == "#2a5bff")
    ctx.close()
    # reduced motion: nothing drawn, decorative animation off
    ctx = b.new_context(viewport={"width":1280,"height":800}, reduced_motion="reduce"); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(1000)
    sweep(pg); ok("reduced-motion: no streak drawn", px_count(pg)["n"] == 0)
    ok("reduced-motion: floating/orb animations effectively off", pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.float-y-slow')).animationDuration) < 0.01"))
    ok("reduced-motion: all content present and visible", pg.evaluate("['home','about','projects','achievements','academics','extracurricular','skills','contact'].every(id=>document.getElementById(id))") and pg.locator("#home h1").is_visible())
    ctx.close()
    # touch-only device: no streak
    ctx = b.new_context(viewport={"width":390,"height":800}, has_touch=True, is_mobile=True); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(1000)
    pg.touchscreen.tap(200, 300); pg.wait_for_timeout(200)
    ok("touch device: streak never drawn", px_count(pg)["n"] == 0)
    ctx.close()

    print("== HERO / ABOUT ==")
    ctx = b.new_context(viewport={"width":1280,"height":900}); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(1500)
    ok("stats strip removed (no 'Tech Maker Award' / 'SIH 2025' / 'Top 10%' strip right after Hero)", pg.evaluate("(()=>{const h=document.getElementById('home');const n=h.nextElementSibling;return n&&n.id==='about'})()"))
    ok("Hero text/buttons/social kept", pg.locator("#home h1").inner_text().strip()!="" and pg.locator("#home a[href*='linkedin']").count()==1 and pg.locator("#home a[href*='github.com/Srijeeta977']").count()==1 and pg.locator("#home a[download], #home a[href$='.pdf']").count()>=1)
    cards = pg.evaluate("[...document.querySelectorAll('#about dl > div')].map(d=>({v:d.querySelector('dd').textContent.trim(),l:d.querySelector('dt').textContent.trim()}))")
    ok("About: exactly four cards, exact text and order", cards == [{"v":"2028","l":"Expected Graduation"},{"v":"8.84","l":"CGPA"},{"v":"Tech Maker Award","l":"Institute of Engineering and Management, Kolkata"},{"v":"Top 10%","l":"Academic recognition, 2024–25 and 2025–26"}], cards)
    ok("About: no leftover '60+' DSA stat card", "60+" not in pg.locator("#about").inner_text())
    ok("Achievements & other mentions still present (not removed with strip)", "Tech Maker Award" in pg.locator("#achievements").inner_text() and "Top 10% Toppers" in pg.locator("#achievements").inner_text())
    ctx.close()
    for w in (1280, 768, 390):
        ctx = b.new_context(viewport={"width":w,"height":900}); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(800)
        pg.evaluate("document.getElementById('about').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1500)
        r = pg.evaluate("(()=>{const c=[...document.querySelectorAll('#about dl > div')].map(e=>e.getBoundingClientRect());return {cols:new Set(c.map(x=>Math.round(x.left))).size,maxw:Math.max(...c.map(x=>x.width)),inside:c.every(x=>x.right<=innerWidth)}})()")
        ok(f"[{w}px] four About cards fit inside the viewport (cols={r['cols']}, widest {r['maxw']:.0f}px)", r["inside"] and r["maxw"] < 520, r)
        ctx.close()

    print("== NEW SECTIONS ==")
    ctx = b.new_context(viewport={"width":1280,"height":900}); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(800)
    acad = pg.locator("#academics").inner_text()
    for needle in ["Institute of Engineering and Management, Kolkata","B.Tech","Cyber Security","2024","8.84","Holy Child Institute","83%","94%","2022"]:
        ok(f"Academics contains: {needle}", needle.lower() in acad.lower())
    ok("Skills no longer contains Education content", "Holy Child" not in pg.locator("#skills").inner_text() and "B.Tech" not in pg.locator("#skills").inner_text())
    ext = pg.evaluate("[...document.querySelectorAll('#extracurricular li')].map(l=>l.innerText.trim().replace(/\\n+/g,' | '))")
    ok("Extracurricular: heading 'Extracurricular Activities'", "extracurricular activities" in pg.locator("#extracurricular h2").inner_text().lower().replace("\n"," "))
    ok("Extracurricular: 7 activities in the supplied order", [e.split(" | ")[0] for e in ext] == ["Singing","Public Speaking","Voice Acting","Content Writing","Badminton","Communication","Leadership & Team Management"], ext)
    ok("Extracurricular: badminton and leadership notes exact", "Third position, Intra-University Championship." in ext[4] and "Led my team to the SIH 2025 pre-final stage." in ext[6], ext)
    ok("Academics directly followed by Extracurricular", pg.evaluate("document.getElementById('academics').nextElementSibling.id")=="extracurricular")

    print("== PROJECT SCREENSHOTS ==")
    shots = pg.evaluate("[...document.querySelectorAll('#projects img')].map(i=>new URL(i.src).pathname.split('/').pop())")
    ok("all 7 real screenshots used on the cards", sorted(set(shots)) == sorted(["shot-digital-twin.webp","shot-admitai.webp","shot-careergpt.webp","shot-ecopilot.webp","shot-smart-stadium.webp","shot-air-canvas.webp","shot-emotion-playlist.webp"]), shots)
    pairs = {"Digital Twin":"shot-digital-twin","AdmitAI":"shot-admitai","CareerGPT":"shot-careergpt","EcoPilot AI":"shot-ecopilot"}
    for t, f in pairs.items():
        src = pg.evaluate("(t)=>{const h=[...document.querySelectorAll('#projects h3.display')].find(x=>x.textContent.trim()===t);return h.closest('.rounded-3xl').querySelector('img').src}", t)
        ok(f"{t}: its own screenshot ({f})", f in src, src)
    ok("no 'illustrative placeholder' covers remain", pg.locator("#projects [aria-label*='placeholder' i]").count()==0 and pg.evaluate("[...document.querySelectorAll('#projects img')].every(i=>i.alt.length>30)"))
    ctx.close()

    print("== NAV USABLE ON MOBILE / TABLET / NO GOLD ==")
    for w in (390, 768, 1024, 1280, 1440):
        ctx = b.new_context(viewport={"width":w,"height":800}); pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(800)
        r = pg.evaluate("(()=>{const n=document.querySelector('header nav, nav[aria-label=Primary]').getBoundingClientRect();return {l:n.left,r:n.right,sw:document.documentElement.scrollWidth,w:innerWidth}})()")
        ok(f"[{w}px] navbar inside viewport, no overflow", r["l"]>=0 and r["r"]<=r["w"]+1 and r["sw"]<=r["w"], r)
        if w >= 1280:
            links = pg.evaluate("[...document.querySelectorAll('nav[aria-label=Primary] ul a')].map(a=>{const x=a.getBoundingClientRect();return [Math.round(x.left),Math.round(x.right),x.height>0]})")
            ok(f"[{w}px] nine nav links visible inline, none clipped", len(links)==9 and all(l>=0 and rr<=w and v for l,rr,v in links) and all(links[i][1]<=links[i+1][0]+2 for i in range(8)), links)
        else:
            pg.locator("nav[aria-label=Primary] button[aria-expanded]").click(); pg.wait_for_timeout(500)
            vis = pg.evaluate("[...document.querySelectorAll('nav[aria-label=Primary] ~ div a, header a')].filter(a=>a.offsetParent&&a.getBoundingClientRect().right<=innerWidth&&['Home','About','Experience','Projects','Achievements','Academics','Extracurricular','Skills','Contact'].includes(a.textContent.trim())).length")
            ok(f"[{w}px] mobile menu lists all nine items inside viewport", vis>=9, vis)
        ctx.close()
    gold = re.compile(r"#?(d4b483|14110f|f7f0e4|f3ebdd|c9a66b|b08d57|8c6a43)|champagne|bronze\s*gold", re.I)
    import glob, os
    bad = []
    for f in glob.glob("/home/claude/srijeeta-portfolio/src/**/*.*", recursive=True) + ["/home/claude/srijeeta-portfolio/index.html","/home/claude/srijeeta-portfolio/public/favicon.svg"]:
        if f.endswith(".json") or not os.path.isfile(f): continue
        t = open(f, errors="ignore").read()
        if gold.search(t): bad.append(f)
    ok("no gold/charcoal colour values left in source", not bad, bad)
    from PIL import Image
    for f in ("og-image.png","apple-touch-icon.png","favicon-48.png"):
        im = Image.open(f"/home/claude/srijeeta-portfolio/public/{f}").convert("RGB").resize((24,24)); px = list(im.getdata())
        warm = sum(1 for r,g,bb in px if r > bb + 25)
        ok(f"{f}: no warm/gold pixels", warm == 0, warm)
    b.close()
summary()
