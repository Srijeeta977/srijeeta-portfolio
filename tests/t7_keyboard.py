import sys; sys.path.insert(0, sys.argv[1])
from t_common import *
URL="http://127.0.0.1:4173/"
def settle(pg):
    pg.wait_for_timeout(60); last=-1; n=0
    while n<3:
        y=pg.evaluate("scrollY"); n = n+1 if y==last else 0; last=y; pg.wait_for_timeout(100)

with sync_playwright() as p:
    b = launch(p)
    for scheme in ["dark","light"]:
        pg = newpage(b, URL, scheme=scheme)
        pg.keyboard.press("Tab")
        first = pg.evaluate("document.activeElement.textContent.trim()")
        ok(f"[{scheme}] first Tab stop is the skip link", first == "Skip to content", first)
        seen=[]; bad=[]; reached_footer=False
        for i in range(140):
            pg.keyboard.press("Tab"); settle(pg)
            info = pg.evaluate("""(()=>{const e=document.activeElement; if(!e||e===document.body) return null; const r=e.getBoundingClientRect(); const cs=getComputedStyle(e);
              const vis = r.width>0&&r.height>0; const ring = (cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||cs.boxShadow!=='none';
              return {tag:e.tagName, label:(e.getAttribute('aria-label')||e.textContent||e.id||'').trim().slice(0,30), vis, ring, foot: !!e.closest('footer'), inView: r.bottom>0&&r.top<innerHeight}})()""")
            if info is None: continue
            seen.append(info["label"])
            if not info["vis"] or not info["ring"] or not info["inView"]: bad.append(info)
            if info["foot"]: reached_footer=True
            if reached_footer and i>20 and info["label"].startswith("Back to top"): break
        ok(f"[{scheme}] keyboard reaches the footer ({len(seen)} stops), no trap", reached_footer)
        ok(f"[{scheme}] every focused element is visible, in view and has a focus ring", not bad, bad[:3])
        pg.context.close()
    # case study overlay: focus management
    pg = newpage(b, URL)
    pg.locator("#projects a, #projects button", has_text="View case study").first.focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200)
    ok("Enter opens case study dialog", pg.locator("[role=dialog]").count()==1)
    inside = pg.evaluate("!!document.activeElement.closest('[role=dialog]')"); ok("focus moved inside the dialog", inside)
    for _ in range(25): pg.keyboard.press("Tab")
    ok("Tab stays trapped inside the dialog", pg.evaluate("!!document.activeElement.closest('[role=dialog]')"))
    pg.keyboard.press("Escape"); pg.wait_for_timeout(900)
    ok("Escape closes and focus returns to the page content", pg.locator("[role=dialog]").count()==0 and pg.evaluate("document.activeElement!==document.body"), pg.evaluate("document.activeElement.textContent.trim().slice(0,30)"))
    b.close()
summary()
