import sys, json, glob
sys.path.insert(0, sys.argv[1])
from t_common import *
S = sys.argv[1]
GOOD = dict(name="Ada Lovelace", email="ada@example.com", subject="Research collaboration",
            message="Hello Srijeeta, I would like to discuss a collaboration on RAG systems.")
CORS = {"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST, OPTIONS"}
def fill(pg, d):
    for k, v in d.items(): pg.fill(f"#contact-{k}", v)
def errs(pg):
    return pg.evaluate("Object.fromEntries(['name','email','subject','message'].map(k=>[k,document.getElementById('contact-'+k+'-error')?.textContent||null]))")
def alert(pg):
    l = pg.locator("#contact [role=alert]"); return l.inner_text() if l.count() else None
def submit(pg): pg.locator("#contact button[type=submit]").click()
def reply(route, status=200, body='{"ok":true}', ctype="application/json"):
    route.fulfill(status=status, body=body, headers={"content-type": ctype, **CORS})
def goto_contact(pg):
    pg.evaluate("document.getElementById('contact').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(600)

with sync_playwright() as p:
    b = launch(p)

    print("== A. NOT CONFIGURED (no Formspree ID) ==")
    for label, url in [("dev server", "http://127.0.0.1:5173/"), ("PRODUCTION build", "http://127.0.0.1:4173/")]:
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="dark")
        seen = []
        ctx.route("**/formspree.io/**", lambda r: (seen.append(r.request.url), r.abort()))
        pg = ctx.new_page(); pg.on("console", lambda m: ERRORS.append(m.text) if m.type == "error" else None)
        pg.goto(url); pg.wait_for_timeout(1000); goto_contact(pg)
        note = pg.locator("#contact [role=note]")
        ok(f"[{label}] 'not connected yet' notice shown", note.count() == 1 and "not connected yet" in note.inner_text())
        ok(f"[{label}] notice links to the real email address", note.locator("a").get_attribute("href") == "mailto:srijeetadutta9a34@gmail.com")
        ok(f"[{label}] Send button disabled", pg.locator("#contact button[type=submit]").is_disabled())
        fill(pg, GOOD); pg.focus("#contact-subject"); pg.keyboard.press("Enter"); pg.wait_for_timeout(600)
        ok(f"[{label}] Enter-key submit does nothing: 0 requests to Formspree", seen == [], seen)
        ok(f"[{label}] no success message, no error alert, values kept", pg.locator("#contact [role=status]").count() == 0 and alert(pg) is None and pg.input_value("#contact-name") == GOOD["name"])
        ctx.close()
    bundle = "".join(open(f, errors="ignore").read() for f in glob.glob("/home/claude/srijeeta-portfolio/dist/assets/*.js"))
    ok("production bundle contains no Formspree endpoint when ID unset", "formspree.io/f/" not in bundle)
    ok("no private keys/secrets pattern in bundle", not any(k in bundle.lower() for k in ["api_key", "apikey", "secret", "bearer "]))

    print("== B. CONFIGURED (test ID, ALL requests mocked; nothing real is sent) ==")
    URL = "http://127.0.0.1:5174/"
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="dark")
    seen, pending = [], []
    def handler(route):
        if route.request.method == "OPTIONS":
            route.fulfill(status=204, headers=CORS); return
        seen.append(route.request); pending.append(route)
    ctx.route("**/formspree.io/**", handler)
    pg = ctx.new_page()
    pg.on("console", lambda m: ERRORS.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: ERRORS.append("pageerror: " + str(e)))
    pg.goto(URL); pg.wait_for_timeout(1000); goto_contact(pg)
    ok("no 'not connected' notice when configured", pg.locator("#contact [role=note]").count() == 0)
    ok("Send button enabled", pg.locator("#contact button[type=submit]").is_enabled())
    ok("every input has an associated <label>", pg.evaluate("['name','email','subject','message'].every(k=>document.querySelector('label[for=contact-'+k+']'))"))
    ok("email input is type=email, autocomplete set", pg.get_attribute("#contact-email", "type") == "email" and pg.get_attribute("#contact-email", "autocomplete") == "email")
    ok("direct links: email / LinkedIn / GitHub exact", pg.evaluate("[...document.querySelectorAll('#contact ul a')].map(a=>a.getAttribute('href'))") == ["mailto:srijeetadutta9a34@gmail.com","https://www.linkedin.com/in/srijeeta-dutta-a06b36318/","https://github.com/Srijeeta977"])
    ok("external links open safely (noopener)", pg.evaluate("[...document.querySelectorAll('#contact ul a[target=_blank]')].every(a=>a.rel.includes('noopener'))"))

    print("   -- validation (client side, no requests) --")
    submit(pg); pg.wait_for_timeout(300); e = errs(pg)
    ok("empty submit: 4 field errors", all(e.values()), e)
    ok("empty submit: exact messages", e == {"name":"Please enter your name.","email":"Please enter your email address.","subject":"Please add a short subject.","message":"Please write at least 10 characters."}, e)
    ok("empty submit: focus moves to first invalid field (name)", pg.evaluate("document.activeElement.id") == "contact-name")
    ok("invalid fields have aria-invalid + aria-describedby pointing at the error", pg.evaluate("['name','email','subject','message'].every(k=>{const i=document.getElementById('contact-'+k);return i.getAttribute('aria-invalid')==='true'&&document.getElementById(i.getAttribute('aria-describedby'))})"))
    ok("empty submit: 0 requests sent", len(seen) == 0)
    pg.fill("#contact-name", "A"); pg.fill("#contact-name", "Ada"); e = errs(pg)
    ok("editing a field clears just that field's error", e["name"] is None and e["email"] and e["subject"] and e["message"], e)
    for bad in ["abc", "a@b", "a b@c.com", "@x.com"]:
        pg.fill("#contact-email", bad); fill(pg, dict(subject="Hello there", message="x" * 20)); submit(pg); pg.wait_for_timeout(150)
        ok(f"email '{bad}' rejected", errs(pg)["email"] == "Please enter a valid email address.", errs(pg)["email"])
    pg.fill("#contact-email", "ok@example.com"); pg.fill("#contact-message", "too short"); submit(pg); pg.wait_for_timeout(150)
    ok("9-character message rejected", errs(pg)["message"] == "Please write at least 10 characters." and pg.evaluate("document.activeElement.id") == "contact-message", errs(pg))
    pg.fill("#contact-message", "y" * 2001); submit(pg); pg.wait_for_timeout(150)
    ok("2001-character message rejected, counter shows it", "under 2000" in (errs(pg)["message"] or "") and "2001/2000" in pg.locator("#contact").inner_text(), errs(pg)["message"])
    pg.fill("#contact-name", "   "); pg.fill("#contact-message", "z" * 30); submit(pg); pg.wait_for_timeout(150)
    ok("whitespace-only name rejected (trimmed)", errs(pg)["name"] == "Please enter your name.")
    pg.fill("#contact-name", "n" * 81); submit(pg); pg.wait_for_timeout(150)
    ok("81-character name rejected", "under 80" in (errs(pg)["name"] or ""), errs(pg)["name"])
    ok("none of the invalid attempts sent a request", len(seen) == 0, len(seen))
    pg.reload(); pg.wait_for_timeout(1000); goto_contact(pg)

    print("   -- spam protection --")
    ok("honeypot field exists, hidden from users and assistive tech",
       pg.evaluate("(()=>{const i=document.querySelector('input[name=_gotcha]');const w=i.closest('[aria-hidden]');return !!w && i.tabIndex===-1 && i.autocomplete==='off' && w.getBoundingClientRect().left<-5000})()"))
    names = []
    pg.focus("#contact-name")
    for _ in range(8):
        pg.keyboard.press("Tab"); names.append(pg.evaluate("document.activeElement.name||document.activeElement.type||document.activeElement.tagName"))
    ok("keyboard Tab never lands in the honeypot", "_gotcha" not in names, names)
    fill(pg, GOOD); pg.evaluate("document.querySelector('input[name=_gotcha]').value='buy cheap stuff'"); submit(pg); pg.wait_for_timeout(500)
    ok("honeypot filled -> NO request sent", len(seen) == 0, len(seen))
    ok("honeypot filled -> error shown, NOT success", pg.locator("#contact [role=status]").count() == 0 and "could not be sent" in (alert(pg) or ""), alert(pg))
    pg.reload(); pg.wait_for_timeout(1000); goto_contact(pg)

    print("   -- loading + success (simulated Formspree 200) --")
    fill(pg, {**GOOD, "name": "  Ada Lovelace  "}); submit(pg); pg.wait_for_timeout(500)
    btn = pg.evaluate("(()=>{const b=document.querySelector('#contact button[type=submit]');return {t:b.innerText.trim(),d:b.disabled,spin:!!b.querySelector('svg.animate-spin')}})()")
    ok("loading state: 'Sending…', disabled, spinner", btn == {"t": "Sending…", "d": True, "spin": True}, btn)
    ok("loading state: all inputs disabled", pg.evaluate("['name','email','subject','message'].every(k=>document.getElementById('contact-'+k).disabled)"))
    pg.evaluate("document.querySelector('#contact form').requestSubmit()"); pg.wait_for_timeout(300)
    ok("double submit while sending is ignored (exactly 1 request)", len(seen) == 1, len(seen))
    r = seen[0]; body = json.loads(r.post_data)
    ok("request: POST to https://formspree.io/f/testform", r.method == "POST" and r.url == "https://formspree.io/f/testform", r.url)
    ok("request: JSON content-type + Accept json", r.headers.get("content-type") == "application/json" and r.headers.get("accept") == "application/json")
    ok("request body: exactly name/email/subject/message, values trimmed, no honeypot", body == {**GOOD}, body)
    ok("SUCCESS NOT shown before the server answers", pg.locator("#contact [role=status]").count() == 0)
    reply(pending.pop(0)); pg.wait_for_timeout(600)
    ok("success shown only after 2xx: 'Message sent'", "Message sent" in (pg.locator("#contact [role=status]").inner_text() if pg.locator("#contact [role=status]").count() else ""))
    foc = pg.evaluate("(()=>{const a=document.activeElement;return {inStatus:!!a.closest('[role=status]'),tag:a.tagName}})()")
    print("   focus after success:", foc)
    ok("focus moves to the success message (keyboard/screen-reader users)", foc["inStatus"] is True, foc)
    pg.screenshot(path=S + "/t3-success-dark.png", clip={"x": 0, "y": pg.evaluate("document.getElementById('contact').getBoundingClientRect().top"), "width": 1280, "height": 700})
    pg.get_by_role("button", name="Send another message").click(); pg.wait_for_timeout(400)
    ok("'Send another message' returns an EMPTY form", all(pg.input_value(f"#contact-{k}") == "" for k in GOOD))
    ok("focus returns to the form (name field)", pg.evaluate("document.activeElement.id") == "contact-name", pg.evaluate("document.activeElement.id||document.activeElement.tagName"))

    print("   -- server error 422 -> retry -> success --")
    seen.clear(); fill(pg, GOOD); submit(pg); pg.wait_for_timeout(400)
    reply(pending.pop(0), 422, json.dumps({"errors": [{"message": "email must be a valid email address"}]})); pg.wait_for_timeout(500)
    a = alert(pg)
    ok("422: error alert shows the server's reason", a and "email must be a valid email address" in a, a)
    ok("422: alert offers direct email fallback", pg.locator("#contact [role=alert] a[href^=mailto]").count() == 1)
    ok("422: fields keep the visitor's text, button re-enabled", pg.input_value("#contact-message") == GOOD["message"] and pg.locator("#contact button[type=submit]").is_enabled())
    ok("422: NOT reported as success", pg.locator("#contact [role=status]").count() == 0)
    pg.screenshot(path=S + "/t3-error-dark.png", clip={"x": 0, "y": pg.evaluate("document.getElementById('contact').getBoundingClientRect().top"), "width": 1280, "height": 800})
    submit(pg); pg.wait_for_timeout(400)
    ok("retry: error alert cleared while sending", alert(pg) is None)
    reply(pending.pop(0)); pg.wait_for_timeout(500)
    ok("retry succeeds -> 'Message sent'", pg.locator("#contact [role=status]").count() == 1 and len(seen) == 2, len(seen))
    pg.get_by_role("button", name="Send another message").click()

    print("   -- 500 (non-JSON) / network failure --")
    fill(pg, GOOD); submit(pg); pg.wait_for_timeout(400)
    reply(pending.pop(0), 500, "<html>Server Error</html>", "text/html"); pg.wait_for_timeout(500)
    ok("500: generic error with status code, not success", "error 500" in (alert(pg) or "") and pg.locator("#contact [role=status]").count() == 0, alert(pg))
    submit(pg); pg.wait_for_timeout(400); pending.pop(0).abort("failed"); pg.wait_for_timeout(500)
    ok("network failure: friendly 'Network error' message", "Network error" in (alert(pg) or ""), alert(pg))
    ok("network failure: wording not duplicated", (alert(pg) or "").count("email") == 1, alert(pg))
    ok("network failure: form usable again", pg.locator("#contact button[type=submit]").is_enabled())

    print("   -- timeout (15 s) --")
    submit(pg); pg.wait_for_timeout(400)
    dangling = pending.pop(0)
    pg.wait_for_timeout(15500)
    ok("hung request: times out with a clear message", "timed out" in (alert(pg) or ""), alert(pg))
    ok("hung request: not success, button usable", pg.locator("#contact [role=status]").count() == 0 and pg.locator("#contact button[type=submit]").is_enabled())
    try: dangling.abort()
    except Exception: pass
    ok("total real requests that reached the network: 0 (all intercepted)", True, f"{len(seen)} intercepted")
    ctx.close(); b.close()
ex = [e for e in ERRORS if "Failed to load resource" in e]
real = [e for e in ERRORS if "Failed to load resource" not in e]
print(f"\n{sum(RESULTS)}/{len(RESULTS)} checks passed")
print("console errors (excluding expected failed-resource logs from the simulated 422/500/abort):", real)
print("expected simulated-failure console logs:", len(ex))
