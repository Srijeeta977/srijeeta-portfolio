import sys, json
sys.path.insert(0, sys.argv[1])
from t_common import *
S = sys.argv[1]; URL = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:4173/"; TAG = sys.argv[3] if len(sys.argv) > 3 else "v"
def reveal_all(pg):
    h = pg.evaluate("document.documentElement.scrollHeight")
    for y in range(0, h, 450):
        pg.evaluate(f"window.scrollTo({{top:{y},behavior:'instant'}})"); pg.wait_for_timeout(100)
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(900)
SECTIONS = ["home","about","experience","projects","achievements","skills","education","certifications","beyond","contact"]
with sync_playwright() as p:
    b = launch(p)
    pg = newpage(b, URL, 1280, 900, "dark"); reveal_all(pg)
    audit = pg.evaluate("""() => {
      const uniq = (arr) => [...new Set(arr)].sort();
      const secs = [...document.querySelectorAll('main > section')].map(s => ({id:s.id, pt:getComputedStyle(s).paddingTop, pb:getComputedStyle(s).paddingBottom}));
      const h2 = [...document.querySelectorAll('main h2')].map(e => ({t:e.textContent.slice(0,28), fs:getComputedStyle(e).fontSize, ff:getComputedStyle(e).fontFamily.split(',')[0], lh:getComputedStyle(e).lineHeight}));
      const eyebrows = uniq([...document.querySelectorAll('.eyebrow')].map(e => getComputedStyle(e).fontSize+' / '+getComputedStyle(e).letterSpacing));
      const cards = [...document.querySelectorAll('main [class*="rounded-"]')].filter(e => getComputedStyle(e).borderTopWidth !== '0px' && e.getBoundingClientRect().width > 150);
      const radii = {}; cards.forEach(e => { const r = getComputedStyle(e).borderTopLeftRadius; radii[r] = (radii[r]||0)+1; });
      const trans = {}; [...document.querySelectorAll('main a, main button')].forEach(e => { const d = getComputedStyle(e).transitionDuration; trans[d] = (trans[d]||0)+1; });
      const h3 = uniq([...document.querySelectorAll('main h3.display')].map(e => getComputedStyle(e).fontSize));
      const fonts = uniq([...document.querySelectorAll('main *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g,'')));
      return {secs, h2, eyebrows, radii, trans, h3, fonts};
    }""")
    print("SECTION PADDING:", [(s['id'], s['pt'], s['pb']) for s in audit['secs']])
    print("H2:", [(x['t'], x['fs'], x['ff']) for x in audit['h2']])
    print("EYEBROW styles:", audit['eyebrows'])
    print("CARD radii (count):", audit['radii'])
    print("TRANSITION durations on links/buttons (count):", audit['trans'])
    print("H3 display sizes:", audit['h3'])
    print("font families in use:", audit['fonts'])
    for scheme in ("dark", "light"):
        pg = newpage(b, URL, 1280, 900, scheme); reveal_all(pg)
        for sid in SECTIONS:
            pg.locator(f"#{sid}").screenshot(path=f"{S}/{TAG}-{scheme}-{sid}.png")
        pg.screenshot(path=f"{S}/{TAG}-{scheme}-top.png")
        pg.context.close()
        pg = newpage(b, URL, 390, 844, scheme); reveal_all(pg)
        for sid in ["home","about","achievements","skills","education","beyond","contact"]:
            pg.locator(f"#{sid}").screenshot(path=f"{S}/{TAG}-m-{scheme}-{sid}.png")
        pg.context.close()
    b.close()
print("errors:", ERRORS)
