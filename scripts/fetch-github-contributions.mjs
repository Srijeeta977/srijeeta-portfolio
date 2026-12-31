// Saves a snapshot of the public GitHub contribution calendar to src/data/github-contributions.json.
//
// Why a build-time snapshot: GitHub's website does not allow browsers on other sites to read the
// calendar, and the official API needs a secret token that must never ship in frontend code. So the data
// is fetched here (in Node, at build time), validated, and bundled as plain numbers. Nothing is invented:
// if fetching or validation fails, the existing snapshot is kept, or none exists and the site shows an
// honest "not available" card instead of a graph.
//
// Sources (first that works):
//   1. GITHUB_TOKEN (optional, build-time only, read-only/no scopes needed): official GraphQL API.
//   2. The public profile calendar fragment: https://github.com/users/<name>/contributions (no token).
//
// Usage:  npm run fetch:github          (strict: exits 1 on failure)
//         runs automatically before `npm run build` in soft mode (never fails the build)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";

const USERNAME = "Srijeeta977";
const OUT = new URL("../src/data/github-contributions.json", import.meta.url);
const GRAPHQL_LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

/** Throws unless the calendar looks like a genuine GitHub year of data. */
export function validate(days, headerTotal) {
  if (!Array.isArray(days) || days.length < 350 || days.length > 380) throw new Error(`unexpected number of days: ${days?.length}`);
  let prev = "";
  for (const d of days) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || Number.isNaN(Date.parse(d.date))) throw new Error(`bad date ${d.date}`);
    if (d.date <= prev) throw new Error("dates not strictly increasing");
    prev = d.date;
    if (!Number.isInteger(d.count) || d.count < 0) throw new Error(`bad count on ${d.date}`);
    if (![0, 1, 2, 3, 4].includes(d.level)) throw new Error(`bad level on ${d.date}`);
    if ((d.count === 0) !== (d.level === 0)) throw new Error(`count/level disagree on ${d.date}`);
  }
  const total = days.reduce((n, d) => n + d.count, 0);
  if (headerTotal !== undefined && headerTotal !== total) throw new Error(`total mismatch: header ${headerTotal} vs days ${total}`);
  return total;
}

/** Parses the HTML fragment from github.com/users/<name>/contributions. */
export function parseContributionHtml(html) {
  const tips = new Map();
  for (const m of html.matchAll(/<tool-tip\b[^>]*?\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const t = m[2].trim();
    const n = /^No contributions/i.test(t) ? 0 : Number(/^(\d[\d,]*) contribution/i.exec(t)?.[1]?.replace(/,/g, ""));
    if (Number.isFinite(n)) tips.set(m[1], n);
  }
  const days = [];
  for (const m of html.matchAll(/<td\b[^>]*\bContributionCalendar-day\b[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="([^"]+)"/.exec(tag)?.[1];
    const level = /data-level="(\d)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (!date || level === undefined || !id || !tips.has(id)) throw new Error("calendar cell without a matching tooltip");
    days.push({ date, count: tips.get(id), level: Number(level) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const header = /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i.exec(html)?.[1];
  return { days, headerTotal: header ? Number(header.replace(/,/g, "")) : undefined };
}

/** Normalises the GraphQL contributionCalendar object. */
export function parseGraphql(json) {
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error(`GraphQL: no calendar (${JSON.stringify(json?.errors ?? json).slice(0, 200)})`);
  const days = cal.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, count: d.contributionCount, level: GRAPHQL_LEVELS[d.contributionLevel] }));
  days.sort((a, b) => a.date.localeCompare(b.date));
  return { days, headerTotal: cal.totalContributions };
}

async function viaGraphql(token) {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-build" },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  return parseGraphql(await res.json());
}

async function viaProfile() {
  const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
    headers: { "User-Agent": "Mozilla/5.0 (portfolio-build)", Accept: "text/html" },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`profile HTTP ${res.status}`);
  return parseContributionHtml(await res.text());
}

async function main() {
  const soft = process.argv.includes("--soft");
  const errors = [];
  for (const [name, run] of [
    ...(process.env.GITHUB_TOKEN ? [["GraphQL API", () => viaGraphql(process.env.GITHUB_TOKEN)]] : []),
    ["public profile", viaProfile],
  ]) {
    try {
      const { days, headerTotal } = await run();
      const total = validate(days, headerTotal);
      writeFileSync(OUT, JSON.stringify({ username: USERNAME, fetchedAt: new Date().toISOString(), source: name, total, days }) + "\n");
      console.log(`[github-contributions] saved ${days.length} days, ${total} contributions (via ${name}).`);
      return;
    } catch (e) {
      errors.push(`${name}: ${e.message}`);
    }
  }
  const kept = existsSync(OUT) ? ` Keeping the existing snapshot (${JSON.parse(readFileSync(OUT, "utf8")).fetchedAt}).` : " No snapshot exists, so the site will show its honest 'not available' card.";
  console.warn(`[github-contributions] could not update: ${errors.join(" | ")}.${kept}`);
  if (!soft) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
