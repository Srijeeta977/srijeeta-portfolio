// Test-only static server: serves a dist folder and applies the headers from vercel.json, real 404s.
import http from "node:http"; import { readFileSync, existsSync, statSync } from "node:fs"; import { extname, join, normalize } from "node:path";
const [dir, port, cfg] = process.argv.slice(2);
const conf = JSON.parse(readFileSync(cfg, "utf8"));
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript", ".css":"text/css", ".svg":"image/svg+xml", ".png":"image/png", ".webp":"image/webp", ".jpg":"image/jpeg", ".pdf":"application/pdf", ".woff2":"font/woff2", ".txt":"text/plain; charset=utf-8", ".json":"application/json" };
const match = (src, path) => new RegExp("^" + src.replace("(.*)", ".*") + "$").test(path);
http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"); let p = decodeURIComponent(url.pathname); if (p.endsWith("/")) p += "index.html";
  const file = normalize(join(dir, p));
  const headers = {};
  for (const rule of conf.headers) if (match(rule.source, url.pathname)) for (const h of rule.headers) headers[h.key] = h.value;
  if (!file.startsWith(dir) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404, { ...headers, "content-type": "text/plain" }); return res.end("Not found"); }
  res.writeHead(200, { ...headers, "content-type": types[extname(file)] ?? "application/octet-stream" });
  req.method === "HEAD" ? res.end() : res.end(readFileSync(file));
}).listen(+port, "127.0.0.1");
