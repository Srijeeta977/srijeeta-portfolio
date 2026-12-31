import sys; sys.path.insert(0, sys.argv[1])
from t_common import *
URL = "http://127.0.0.1:5173/"
def active(pg):
    return pg.evaluate("document.querySelector('nav[aria-label=Primary] ul a[aria-current=\"true\"]')?.textContent.trim()")
def goto_section(pg, sid, f=0.38):
    pg.evaluate("([id,f])=>{const el=document.getElementById(id);window.scrollTo({top:el.getBoundingClientRect().top+scrollY-innerHeight*f,behavior:'instant'})}", [sid, f])
    pg.wait_for_timeout(500)
with sync_playwright() as p:
    b = launch(p)
    pg = newpage(b, URL)

    print("== 1. NAV ACTIVE SECTION ==")
    labels = [t.strip() for t in pg.evaluate("[...document.querySelectorAll('nav[aria-label=Primary] ul a')].map(a=>a.textContent)")]
    ok("nav items exactly as specified, in order", labels == ["Home","About","Experience","Projects","Achievements","Academics","Extracurricular","Skills","Contact"], labels)
    ok("no Certifications / Education / Beyond nav item", not any(x in labels for x in ["Certifications","Education","Beyond the Code"]))
    hrefs = pg.evaluate("[...document.querySelectorAll('nav[aria-label=Primary] ul a')].map(a=>a.getAttribute('href'))")
    ids_ok = all(h.startswith('#') and pg.evaluate("(id)=>!!document.getElementById(id)", h[1:]) for h in hrefs)
    ok("every nav href targets an existing section id", ids_ok, hrefs)
    order = pg.evaluate("[...document.querySelectorAll('main > section, main section[id]')].map(s=>s.id)")
    ok("page flow matches nav order (Academics then Extracurricular after Achievements)", order == ["home","about","experience","projects","achievements","academics","extracurricular","skills","contact"], order)
    ok("old sections removed from page", pg.evaluate("['certifications','education','beyond','highlights'].every(i=>!document.getElementById(i))"))
    ok("top of page -> Home", active(pg) == "Home", active(pg))
    expected = {"about":"About","experience":"Experience","projects":"Projects","achievements":"Achievements","academics":"Academics",
                "extracurricular":"Extracurricular","skills":"Skills","contact":"Contact"}
    for sid, label in expected.items():
        goto_section(pg, sid)
        ok(f"scrolled to #{sid} -> {label}", active(pg) == label, active(pg))
    pg.evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})"); pg.wait_for_timeout(500)
    ok("bottom of page -> Contact", active(pg) == "Contact", active(pg))
    goto_section(pg, "extracurricular"); goto_section(pg, "academics")
    ok("scrolling back up -> Academics", active(pg) == "Academics", active(pg))
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(500)
    ok("back to top -> Home", active(pg) == "Home", active(pg))
    for label in ["About","Experience","Projects","Achievements","Academics","Extracurricular","Skills","Contact","Home"]:
        pg.locator("nav[aria-label=Primary] ul a", has_text=label).first.click(); pg.wait_for_timeout(1600)
        ok(f"click nav '{label}' -> highlighted", active(pg) == label, active(pg))
        if label != "Home":
            sid = label.lower()
            top = pg.evaluate("(id)=>Math.round(document.getElementById(id).getBoundingClientRect().top)", sid)
            hd = pg.evaluate("(id)=>{const h=document.getElementById(id).querySelector('h2');return Math.round(h.getBoundingClientRect().top)}", sid)
            ok(f"'{label}' heading not hidden behind sticky nav", hd > 90, {"sectionTop":top,"headingTop":hd})
    ok("only one nav item has aria-current", pg.evaluate("document.querySelectorAll('nav[aria-label=Primary] ul a[aria-current]').length") == 1)

    print("== 2. PROJECT FILTERS ==")
    goto_section(pg, "projects", 0.1)
    def chips(): return pg.evaluate("[...document.querySelectorAll('#projects [role=group] button')].map(b=>({t:b.childNodes[0].textContent.trim(),p:b.getAttribute('aria-pressed'),n:b.querySelector('span[aria-hidden]').textContent}))")
    c = chips()
    ok("chips: All + 5 categories", [x['t'] for x in c] == ["All","GenAI","Machine Learning","NLP","Computer Vision","Web"], [x['t'] for x in c])
    ok("chip counts match data", [x['n'] for x in c] == ["7","2","1","2","2","2"], [x['n'] for x in c])
    ok("All pressed by default", c[0]['p'] == "true" and all(x['p']=="false" for x in c[1:]))
    def shown():
        return pg.evaluate("[...document.querySelectorAll('#projects h3.display')].map(h=>h.textContent.trim()).filter(t=>!t.startsWith('More')&&!t.startsWith('Matching')&&!t.startsWith('GitHub'))")
    def counts():
        f = pg.get_by_role("button", name="View case study").count(); a = pg.locator("#projects").get_by_role("button", name="Details").count()
        return f, a
    ok("All: 4 featured + 3 additional", counts() == (4, 3), counts())
    ok("All: exact project order", shown() == ["Digital Twin","AdmitAI","CareerGPT","EcoPilot AI","Smart Stadium Assistant","Hand Gesture-Based Air Canvas","Emotion Detection Playlist Generator"], shown())
    ok("removed projects absent", pg.locator("#projects").get_by_text("Emotional Grammar Corrector").count()==0 and pg.locator("#projects").get_by_text("College Helpdesk Chatbot").count()==0)
    cases = {"GenAI":(2,0,["AdmitAI","CareerGPT"]), "Machine Learning":(1,0,["Digital Twin"]), "NLP":(2,0,["AdmitAI","CareerGPT"]),
             "Computer Vision":(0,2,None), "Web":(1,1,None)}
    for cat,(f,a,names) in cases.items():
        pg.locator("#projects [role=group] button", has_text=cat).click(); pg.wait_for_timeout(500)
        ok(f"filter {cat}: {f} featured / {a} additional", counts() == (f,a), counts())
        ok(f"filter {cat}: chip aria-pressed", pg.locator("#projects [role=group] button", has_text=cat).get_attribute("aria-pressed") == "true")
        if names: ok(f"filter {cat}: shows {names}", shown()[:len(names)] == names, shown())
        live = pg.locator("#projects [role=status]").inner_text()
        ok(f"filter {cat}: live region announces", f"Showing {f+a}" in live and cat in live, live)
    pg.locator("#projects [role=group] button", has_text="NLP").click(); pg.wait_for_timeout(500)
    nums = pg.evaluate("[...document.querySelectorAll('#projects span.display')].map(s=>s.textContent.trim())")
    ok("NLP: featured numbers stay the project's own (02, 03)", nums[:2] == ["02","03"], nums)
    pg.locator("#projects [role=group] button", has_text="Computer Vision").click(); pg.wait_for_timeout(500)
    pg.locator("#projects").get_by_role("button", name="Details for Emotion Detection Playlist Generator").click(); pg.wait_for_timeout(700)
    ok("overlay opens from filtered view", pg.locator("[role=dialog]").count() == 1 and pg.locator("#project-title").inner_text() == "Emotion Detection Playlist Generator")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(700)
    ok("after closing overlay, filter still active", pg.locator("#projects [role=group] button", has_text="Computer Vision").get_attribute("aria-pressed") == "true" and counts() == (0,2), counts())
    pg.locator("#projects [role=group] button", has_text="Web").focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(400)
    ok("filter works with keyboard (Enter)", counts() == (1,1), counts())
    pg.locator("#projects [role=group] button", has_text="All").focus(); pg.keyboard.press("Space"); pg.wait_for_timeout(400)
    ok("filter works with keyboard (Space) -> All", counts() == (4,3), counts())

    print("== 3. ACHIEVEMENTS (certificates merged in) ==")
    goto_section(pg, "achievements", 0.1)
    items = pg.evaluate("[...document.querySelectorAll('#achievements ol > li')].map(li=>({k:li.dataset.kind,t:li.querySelector('h3').textContent.trim()}))")
    exp = ["Programming in Java","The Joy of Computing Using Python","AI in Industrial and Management Engineering","Developing Soft Skills and Personality",
           "Artificial Intelligence Fundamentals","Getting Started with Cybersecurity","Tech Maker Award","Top 10% Toppers","Smart India Hackathon 2025","DSA Problems Solved","Intra-University Badminton Championship"]
    ok("exactly 11 items in the exact order (4 NPTEL, 2 IBM, 5 achievements)", [i['t'] for i in items] == exp, [i['t'] for i in items])
    ok("first six are certificates, last five achievements", [i['k'] for i in items] == ["certificate"]*6+["achievement"]*5)
    links = pg.evaluate("[...document.querySelectorAll('#achievements a[href]')].map(a=>a.href)")
    exp_links = ["https://beta.nptel.ac.in/verify/NOC-KKPZ-PZHB-2G7EW","https://nptel.ac.in/noc/E_Certificate/NPTEL26CS84S45870339304944550",
                 "https://nptel.ac.in/noc/E_Certificate/NPTEL25GE44S116080187410894789","https://nptel.ac.in/noc/E_Certificate/NPTEL24HS176S65230318904330219",
                 "https://www.credly.com/badges/89681a0f-5e96-4b2e-87b4-bd14e7714e7d/public_url","https://www.credly.com/badges/45940902-2f16-422b-8fcf-d4f9e343cf14/public_url"]
    ok("six verification links, exact URLs, in order", links == exp_links, links)
    ok("links open in new tab safely", pg.evaluate("[...document.querySelectorAll('#achievements a[href]')].every(a=>a.target==='_blank'&&/noopener/.test(a.rel))"))
    txt = pg.locator("#achievements").inner_text()
    for needle in ["NPTEL · IIT Kharagpur","Elite + Gold · 96%","NPTEL · IIT Madras","Elite + Gold · 90%","NPTEL · IIT Kanpur","Elite + Silver · 75%","Issued by IBM SkillsBuild",
                   "Awarded by the Institute of Engineering and Management, Kolkata, for excellence in technical fields.","Academic recognition for the sessions 2024–2025 and 2025–2026.",
                   "Led a team that reached the pre-final stage, ranking among the Top 50 college teams.","Across LeetCode, HackerRank and GeeksforGeeks.","Secured third position.","Top 50","60+","3rd"]:
        ok(f"achievements text: {needle[:50]}", needle.lower() in txt.lower())
    ok("no old certificates (Learnix, LinkedIn Learning, TCS iON, Wadhwani, Ignite)", not any(x in txt for x in ["Learnix","LinkedIn Learning","TCS iON","Wadhwani","Ignite"]))
    ok("no IBM score or date invented", "IBM" in txt and pg.locator("#achievements li", has_text="Fundamentals").inner_text().count("%")==0)
    ok("no collapsible/hidden certificate area", pg.locator("#achievements button[aria-controls]").count()==0 and pg.locator("#certifications").count()==0)
    ok("no horizontal scroll (desktop)", not pg.evaluate("document.documentElement.scrollWidth > innerWidth"))
    b.close()
summary()
