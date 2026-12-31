const urls = process.argv.slice(2);
for (const u of urls) {
  try {
    const r = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(25000), headers: { "User-Agent": "Mozilla/5.0 (link check)" } });
    const t = (await r.text()).slice(0, 400000);
    console.log(r.status, u.slice(0, 95), "|", (/<title[^>]*>([^<]*)/i.exec(t)?.[1] ?? "").trim().slice(0, 60));
  } catch (e) { console.log("ERR", u.slice(0, 95), "|", e.cause?.code ?? e.message); }
}
