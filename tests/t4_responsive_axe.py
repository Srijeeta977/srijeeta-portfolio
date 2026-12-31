import sys, json
sys.path.insert(0, sys.argv[1])
from t_common import *
S = sys.argv[1]
URL = "http://127.0.0.1:5174/"
AXE = S + "/axe/node_modules/axe-core/axe.min.js"
def reveal_all(pg):
    h = pg.evaluate("document.documentElement.scrollHeight")
    for y in range(0, h, 450):
        pg.evaluate(f"window.scrollTo({{top:{y},behavior:'instant'}})"); pg.wait_for_timeout(110)
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(900)
def expand_certs(pg):
    # Certificates are merged into Achievements and always visible: nothing to expand any more.
    assert pg.locator("#achievements").count() == 1 and pg.locator("#certifications").count() == 0
    pg.evaluate("document.getElementById('achievements').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(300)
def contact_errors(pg):
    pg.evaluate("document.getElementById('contact').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(300)
    pg.locator("#contact button[type=submit]").click(); pg.wait_for_timeout(500)
with sync_playwright() as p:
    b = launch(p)
    print("== RESPONSIVE: no horizontal overflow, nav fits, tap targets ==")
    for w in (320, 360, 390, 768, 1024, 1280):
        for scheme in ("dark", "light"):
            pg = newpage(b, URL, w, 900, scheme); reveal_all(pg); expand_certs(pg)
            over = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            wide = pg.evaluate("[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&!e.closest('[aria-hidden=true]')&&getComputedStyle(e).position!=='absolute'}).slice(0,3).map(e=>e.tagName+'.'+String(e.className).slice(0,40))")
            ok(f"{w}px {scheme}: no horizontal scroll", over <= 0 and not wide, {"overflow": over, "wide": wide} if (over > 0 or wide) else "")
            if w <= 390 and scheme == "dark":
                fit = pg.evaluate("[...document.querySelectorAll('nav[aria-label=Primary] button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.left),Math.round(r.right),Math.round(r.width),Math.round(r.height)]})")
                ok(f"{w}px: navbar buttons (music/theme/menu) inside viewport and >=40px", all(l >= 0 and r <= w and ww >= 40 and hh >= 40 for l, r, ww, hh in fit), fit)
            pg.context.close()

    print("== VISUAL STATES (screenshots) ==")
    for w, scheme in [(1280, "dark"), (1280, "light"), (390, "dark"), (390, "light")]:
        pg = newpage(b, URL, w, 900, scheme); reveal_all(pg)
        pg.locator("#projects [role=group]").screenshot(path=f"{S}/t4-{w}-{scheme}-filters.png")
        pg.locator("#projects [role=group] button", has_text="NLP").click(); pg.wait_for_timeout(500)
        expand_certs(pg)
        pg.locator("#achievements").screenshot(path=f"{S}/t4-{w}-{scheme}-achievements.png")
        contact_errors(pg); pg.wait_for_timeout(500)
        pg.locator("#contact").screenshot(path=f"{S}/t4-{w}-{scheme}-contact-errors.png")
        ok(f"{w}px {scheme}: filter chips wrap inside the viewport", pg.evaluate("[...document.querySelectorAll('#projects [role=group] button')].every(b=>b.getBoundingClientRect().right<=innerWidth)"))
        pg.context.close()
    ok("(screenshots written)", True)

    print("== AXE-CORE AUTOMATED ACCESSIBILITY AUDIT ==")
    for scheme in ("dark", "light"):
        for w in (1280, 390):
            pg = newpage(b, URL, w, 900, scheme); reveal_all(pg); expand_certs(pg); contact_errors(pg)
            pg.add_script_tag(path=AXE)
            r = pg.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']}}).then(r=>({v:r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,help:v.help,ex:v.nodes.slice(0,2).map(n=>n.target.join(' '))})),inc:r.incomplete.map(i=>i.id),pass:r.passes.length}))")
            ok(f"axe {scheme} {w}px: 0 violations ({r['pass']} rules passed)", len(r['v']) == 0, json.dumps(r['v']) if r['v'] else f"incomplete(manual review): {sorted(set(r['inc']))}")
            pg.context.close()
    b.close()
real = [e for e in ERRORS if "Failed to load resource" not in e]
print(f"\n{sum(RESULTS)}/{len(RESULTS)} checks passed; console errors: {real}")
