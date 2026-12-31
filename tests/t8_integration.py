import sys, hashlib, re, json, urllib.request; sys.path.insert(0, sys.argv[1])
from t_common import *
P = "/home/claude/srijeeta-portfolio"
PROD = "http://127.0.0.1:4173/"
SRC_CV = "/mnt/user-data/attachments/544e4d00-7f29-5da4-afd5-406a6d3d853e/b2ca2654-Srijeeta_Dutta_CV__Copy_.pdf"
SRC_PHOTO = "/mnt/user-data/attachments/544e4d00-7f29-5da4-afd5-406a6d3d853e/49cb9e93-image.jpg"
sha = lambda b: hashlib.sha256(b).hexdigest()
PROJECTS = {  # title -> (github, demo)
 "Digital Twin": (None, "https://ai-climate-digital-twin.onrender.com/"),
 "AdmitAI": ("https://github.com/Srijeeta977/AdmitAI-College-Admission-Agent", None),
 "CareerGPT": ("https://github.com/Srijeeta977/CareerGPT-AI-Mentor", "https://careergpt-ai-mentor-mnwvyxf99bhfsm3hp93jrm.streamlit.app/"),
 "EcoPilot AI": ("https://github.com/Srijeeta977/EcoPilot-AI", "https://ecopilotai-gamma.vercel.app/"),
 "Smart Stadium Assistant": ("https://github.com/Srijeeta977/Smart-Stadium-Assistant", "https://srijeeta977.github.io/Smart-Stadium-Assistant/"),
 "Hand Gesture-Based Air Canvas": ("https://github.com/Srijeeta977/Air-Canvas-Hand-Gesture", None),
 "Emotion Detection Playlist Generator": ("https://github.com/Srijeeta977/emotion-detection-playlist-ai", None),
}
CERTS = [
 ("Programming in Java", "IIT Kharagpur", "Elite + Gold · 96%", "https://beta.nptel.ac.in/verify/NOC-KKPZ-PZHB-2G7EW"),
 ("The Joy of Computing Using Python", "IIT Madras", "Elite + Gold · 90%", "https://nptel.ac.in/noc/E_Certificate/NPTEL26CS84S45870339304944550"),
 ("AI in Industrial and Management Engineering", "IIT Kanpur", "Elite + Silver · 75%", "https://nptel.ac.in/noc/E_Certificate/NPTEL25GE44S116080187410894789"),
 ("Developing Soft Skills and Personality", "IIT Madras", "Elite + Silver · 75%", "https://nptel.ac.in/noc/E_Certificate/NPTEL24HS176S65230318904330219"),
]
LI, GH, MAIL = "https://www.linkedin.com/in/srijeeta-dutta-a06b36318/", "https://github.com/Srijeeta977", "mailto:srijeetadutta9a34@gmail.com"
with sync_playwright() as p:
    b = launch(p)
    print("== 1. CV ==")
    cv = urllib.request.urlopen(PROD + "documents/Srijeeta_Dutta_CV.pdf"); data = cv.read()
    ok("CV served 200 as application/pdf", cv.status == 200 and "pdf" in cv.headers["content-type"], cv.headers["content-type"])
    ok("served CV is byte-identical to the file you attached (not modified)", sha(data) == sha(open(SRC_CV, "rb").read()) and data[:4] == b"%PDF")
    import subprocess
    txt = subprocess.run(["pdftotext", SRC_CV, "-"], capture_output=True, text=True).stdout
    ok("CV text contains CGPA 8.84 and not the old 9.32", "8.84" in txt and "9.32" not in txt)
    for tag, w, h in [("desktop", 1280, 900), ("tablet", 768, 1024), ("mobile", 390, 844)]:
        ctx = b.new_context(viewport={"width": w, "height": h}, accept_downloads=True); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(1200)
        a = pg.locator("#home a[href='/documents/Srijeeta_Dutta_CV.pdf']")
        ok(f"[{tag}] Download CV button present, has download attr, text not 'coming soon'", a.count() == 1 and a.get_attribute("download") is not None and "coming soon" not in pg.inner_text("#home").lower())
        with pg.expect_download() as dl: a.click()
        d = dl.value; path = d.path()
        ok(f"[{tag}] click downloads '{d.suggested_filename}' identical to the CV", d.suggested_filename.lower().endswith(".pdf") and sha(open(path, "rb").read()) == sha(open(SRC_CV, "rb").read()), d.suggested_filename)
        ctx.close()

    print("== 2. Photograph ==")
    for scheme in ["dark", "light"]:
        for tag, w, h in [("desktop", 1280, 900), ("mobile", 390, 844)]:
            ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=scheme); pg = ctx.new_page(); errs = []
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None); pg.goto(PROD); pg.wait_for_timeout(1200)
            pg.evaluate("document.querySelector('#about').scrollIntoView()"); pg.wait_for_timeout(1500)
            info = lambda sel: pg.evaluate("(sel)=>[...document.querySelectorAll(sel)].map(i=>({src:new URL(i.src).pathname,nw:i.naturalWidth,nh:i.naturalHeight,alt:i.alt,load:i.getAttribute('loading'),fit:getComputedStyle(i).objectFit,w:i.getBoundingClientRect().width,h:i.getBoundingClientRect().height,wa:i.getAttribute('width'),ha:i.getAttribute('height'),prio:i.getAttribute('fetchpriority')}))", sel)
            hero = info("#home img"); about = info("#about figure img")
            ok(f"[{scheme}/{tag}] NEW photo in Hero (hero-srijeeta.webp, 705x648, loaded)", len(hero) == 1 and hero[0]["src"] == "/images/hero-srijeeta.webp" and hero[0]["nw"] == 705 and hero[0]["nh"] == 648, hero)
            ok(f"[{scheme}/{tag}] EXISTING photo in About (srijeeta-dutta.jpg, 455x528, loaded)", len(about) == 1 and about[0]["src"] == "/images/srijeeta-dutta.jpg" and about[0]["nw"] == 455 and about[0]["nh"] == 528, about)
            ok(f"[{scheme}/{tag}] the two photos are different files (old not in Hero, new not in About)", hero and about and hero[0]["src"] != about[0]["src"])
            ok(f"[{scheme}/{tag}] hero photo rendered at its natural aspect (not stretched)", abs(hero[0]["w"]/hero[0]["h"] - 705/648) < 0.01, [hero[0]["w"], hero[0]["h"]])
            ok(f"[{scheme}/{tag}] about photo: alt text, width/height set, object-fit cover", len(about[0]["alt"]) > 40 and about[0]["wa"] == "455" and about[0]["fit"] == "cover")
            ok(f"[{scheme}/{tag}] hero photo eager+high priority, about lazy; alts descriptive", hero[0]["load"] != "lazy" and hero[0]["prio"] == "high" and about[0]["load"] == "lazy" and len(hero[0]["alt"]) > 40)
            ok(f"[{scheme}/{tag}] hero photo sits on the right side on desktop", tag != "desktop" or hero[0] and pg.evaluate("document.querySelector('#home img').getBoundingClientRect().left > innerWidth/2 - 40"))
            ok(f"[{scheme}/{tag}] about photo sits on the left side on desktop", tag != "desktop" or pg.evaluate("document.querySelector('#about figure img').getBoundingClientRect().right < innerWidth/2 + 40"))
            ok(f"[{scheme}/{tag}] no placeholder text left", "placeholder" not in pg.inner_text("body").lower().replace("illustrative placeholder", ""))
            ok(f"[{scheme}/{tag}] no console errors", not errs, errs)
            if scheme == "dark" and tag == "desktop":
                ok("About photo is byte-identical to your earlier upload (face untouched)", sha(urllib.request.urlopen(PROD + "images/srijeeta-dutta.jpg").read()) == sha(open(SRC_PHOTO, "rb").read()))
                from PIL import Image, ImageChops; import io
                srcim = Image.open("/mnt/user-data/attachments/544e4d00-7f29-5da4-afd5-406a6d3d853e/46028821-image.png").convert("RGBA")
                served = Image.open(io.BytesIO(urllib.request.urlopen(PROD + "images/hero-srijeeta.webp").read())).convert("RGBA")
                diff = ImageChops.difference(srcim, served); mean = sum(sum(px) for px in diff.resize((70, 64)).getdata()) / (70*64*4)
                ok("hero photo = your new photo (same size, pixel difference only from lossless-grade WebP compression)", srcim.size == served.size and mean < 3, [srcim.size, served.size, round(mean, 2)])
            ctx.close()

    print("== 3. Projects ==")
    pg = newpage(b, PROD); pg.wait_for_timeout(800)
    cards = pg.evaluate("""[...document.querySelectorAll('#projects h3.display')].filter(h=>!/More projects|GitHub activity/.test(h.textContent)).map(h=>{const c=h.closest('.rounded-3xl');return {t:h.textContent.trim(),status:[...c.querySelectorAll('span')].map(s=>s.textContent.trim()).filter(x=>x==='Completed'||x==='Ongoing'||x==='In progress'||x==='Demo available'),links:[...c.querySelectorAll('a[href^=http]')].map(a=>({h:a.href,txt:a.textContent.trim(),tg:a.target,rel:a.rel}))}})""")
    ok("exactly seven projects present (4 main + 3 more)", len(cards) == 7 and {c["t"] for c in cards} == set(PROJECTS), [c["t"] for c in cards])
    ok("every project shows exactly one 'Completed' badge", all(c["status"] == ["Completed"] for c in cards), [(c["t"], c["status"]) for c in cards if c["status"] != ["Completed"]])
    for c in cards:
        g, d = PROJECTS[c["t"]]; gh = [l for l in c["links"] if l["txt"] == "GitHub"]; dm = [l for l in c["links"] if "Demo" in l["txt"]]
        ok(f"{c['t']}: GitHub {'= exact URL' if g else 'absent'}", (len(gh) == 1 and gh[0]["h"] == g) if g else len(gh) == 0, gh)
        ok(f"{c['t']}: demo {'= exact URL' if d else 'absent (no demo button)'}", (len(dm) == 1 and dm[0]["h"] == d) if d else len(dm) == 0, dm)
        ok(f"{c['t']}: links open in new tab safely", all(l["tg"] == "_blank" and "noopener" in l["rel"] for l in c["links"]))
    ok("removed projects not shown", not any(c["t"] in ("Emotional Grammar Corrector","College Helpdesk Chatbot") for c in cards))
    ok("no other external links in the projects cards (nothing invented)", sum(len(c["links"]) for c in cards) == sum((1 if g else 0) + (1 if d else 0) for g, d in PROJECTS.values()))
    pg.goto(PROD + "#/projects/admitai"); pg.wait_for_timeout(1500)
    dlg = pg.locator("[role=dialog]"); ok("AdmitAI case study: GitHub only, no demo, not described as live", dlg.locator("a[href^=http]").count() == 1 and "AdmitAI-College-Admission-Agent" in dlg.locator("a[href^=http]").first.get_attribute("href") and not re.search(r"live demo|deployed|live deployment", dlg.inner_text(), re.I))
    pg.keyboard.press("Escape")
    pg.goto(PROD + "#/projects/ecopilot-ai"); pg.wait_for_timeout(1500); ok("EcoPilot case study shows GitHub + Live Demo", pg.locator("[role=dialog] a[href^=http]").count() == 2)
    pg.context.close()

    print("== 4. Certificates inside Achievements ==")
    CERTS2 = CERTS + [("Artificial Intelligence Fundamentals", "IBM SkillsBuild", "", "https://www.credly.com/badges/89681a0f-5e96-4b2e-87b4-bd14e7714e7d/public_url"),
                      ("Getting Started with Cybersecurity", "IBM SkillsBuild", "", "https://www.credly.com/badges/45940902-2f16-422b-8fcf-d4f9e343cf14/public_url")]
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); pg = ctx.new_page(); pg.goto(PROD); pg.wait_for_timeout(800)
    pg.evaluate("document.querySelector('#achievements').scrollIntoView()"); pg.wait_for_timeout(1200)
    cc = pg.evaluate("""[...document.querySelectorAll('#achievements li[data-kind=certificate]')].map(li=>({t:li.querySelector('h3').textContent.trim(),eyebrow:li.querySelector('.eyebrow').textContent.trim(),txt:li.innerText,a:[...li.querySelectorAll('a')].map(a=>({h:a.href,tg:a.target,rel:a.rel,al:a.getAttribute('aria-label')}))}))""")
    ok("six certificate cards in the given order", [c["t"] for c in cc] == [x[0] for x in CERTS2], [c["t"] for c in cc])
    for c, (t, inst, res, url) in zip(cc, CERTS2):
        ok(f"{t}: {inst} {res}".strip(), (inst.upper() in c["eyebrow"].upper() or inst.upper() in c["eyebrow"].upper().replace("NPTEL · ", "")) and (res in c["txt"] if res else True) and ("NPTEL" in c["eyebrow"] if res else "IBM SkillsBuild" in c["eyebrow"]), c["eyebrow"])
        ok(f"{t}: verification link exact + safe", len(c["a"]) == 1 and c["a"][0]["h"] == url and c["a"][0]["tg"] == "_blank" and "noopener" in c["a"][0]["rel"] and t in c["a"][0]["al"], c["a"])
    hits = []; ctx.route(re.compile(r".*(nptel\.ac\.in|credly\.com).*"), lambda r: (hits.append(r.request.url), r.fulfill(status=200, body="ok", headers={"content-type": "text/html"}))[1])
    for t, inst, res, url in CERTS2:
        with ctx.expect_page() as np_: pg.locator(f"#achievements a[href='{url}']").click()
        newp = np_.value; newp.wait_for_load_state(); ok(f"click opens {url.split('/')[-2 if url.endswith('public_url') else -1][:24]}… in a new tab", newp.url == url, newp.url); newp.close()
    ok("IBM cards show no invented score/date", all(("%" not in c["txt"] and not re.search(r"20\d\d", c["txt"])) for c in cc[4:]))
    ctx.close()
    b.close()
summary()
