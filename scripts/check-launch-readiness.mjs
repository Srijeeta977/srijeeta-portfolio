// Prints what is still missing before the portfolio can be launched publicly.
// Run with:  npm run check:launch      (exits 0 always; this is a report, not a build gate)
// Run strictly with:  npm run check:launch -- --strict   (exits 1 while anything is pending)
import { existsSync, readFileSync } from "node:fs";
import { site } from "../src/data/site.ts";
import { projects } from "../src/data/projects.ts";
import { certificates } from "../src/data/achievements.ts";

const root = new URL("../", import.meta.url).pathname;
const rows = [];
const add = (area, ok, detail) => rows.push({ area, ok, detail });

// CV
const cvFile = existsSync(`${root}public${site.cvPath}`);
add("CV file", cvFile, cvFile ? site.cvPath : `Add the corrected CV (CGPA 8.84) as public${site.cvPath}`);
add("CV button enabled", site.cvAvailable === true, site.cvAvailable ? "cvAvailable is true" : "Set cvAvailable: true in src/data/site.ts after adding the file");
if (site.cvAvailable && !cvFile) add("CV flag matches file", false, "cvAvailable is true but the file is missing: the button would 404");

// Portrait
const photoOk = !!site.photo && existsSync(`${root}public${site.photo}`);
add("Portrait", photoOk, site.photo ? (photoOk ? site.photo : `${site.photo} is set but the file is missing`) : "Set `photo` in src/data/site.ts and add the image under public/images/");

// Audio
const audio = existsSync(`${root}public${site.music.src}`);
add("Ambient audio (optional)", audio || !site.music.enabled, audio ? site.music.src : site.music.enabled ? `Enabled but no file: add a licensed/original track as public${site.music.src} or set music.enabled to false` : "Disabled on purpose (no licensed track yet); the control is hidden");

// Formspree
let formId = process.env.VITE_FORMSPREE_ID ?? "";
for (const f of [".env.local", ".env"]) {
  if (!formId && existsSync(root + f)) formId = /^VITE_FORMSPREE_ID=(.*)$/m.exec(readFileSync(root + f, "utf8"))?.[1]?.trim() ?? "";
}
add("Formspree form ID", !!formId, formId ? "Set locally. Also set it in Vercel before building, then send one real test message." : "Create a Formspree form and set VITE_FORMSPREE_ID (locally and in Vercel)");

// Projects
const noLinks = projects.filter((p) => !p.links.github && !p.links.demo).map((p) => p.title);
add("Project links", noLinks.length === 0, noLinks.length ? `${noLinks.length}/${projects.length} projects have no GitHub/demo URL: ${noLinks.join(", ")}` : "All projects linked");
const noStatus = projects.filter((p) => !p.status).length;
add("Project status labels", noStatus === 0, noStatus ? `${noStatus}/${projects.length} projects have no status` : "All set");
const noShots = projects.filter((p) => p.screenshots.length === 0).length;
add("Project screenshots", noShots === 0, noShots ? `${noShots}/${projects.length} projects use the illustrative placeholder cover` : `All ${projects.length} projects use real screenshots`);
const brokenShots = projects.flatMap((p) => p.screenshots.filter((s) => !existsSync(`${root}public${s.src}`)).map((s) => `${p.title}: ${s.src}`));
if (brokenShots.length) add("Screenshot files exist", false, brokenShots.join("; "));

// Certificates (NPTEL + IBM SkillsBuild; all carry a verification link)
const unlinked = certificates.filter((c) => !c.verifyUrl).length;
add("Certificate verification links", unlinked === 0, unlinked ? `${unlinked}/${certificates.length} certificates have no link` : `${certificates.length}/${certificates.length} linked (4 NPTEL, 2 IBM SkillsBuild)`);

// GitHub contribution snapshot
const snapPath = `${root}src/data/github-contributions.json`;
if (existsSync(snapPath)) {
  const snap = JSON.parse(readFileSync(snapPath, "utf8"));
  const ageDays = Math.floor((Date.now() - Date.parse(snap.fetchedAt)) / 864e5);
  add("GitHub contribution snapshot", true, `${snap.total} contributions, fetched ${snap.fetchedAt.slice(0, 10)} (${ageDays} day(s) ago); refreshed on every build`);
} else add("GitHub contribution snapshot", false, "Missing: run `npm run fetch:github` (the site shows an honest 'not available' card until then)");

// Site URL (SEO)
const siteUrl = process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
add("Site URL for SEO", !!siteUrl, siteUrl ? siteUrl : "Optional: set VITE_SITE_URL once you have the final domain (adds canonical + social preview image). Vercel sets it automatically on deploys.");

const pending = rows.filter((r) => !r.ok);
console.log("\nLaunch readiness\n");
for (const r of rows) console.log(`${r.ok ? "  OK       " : "  PENDING  "}${r.area.padEnd(38)}${r.detail}`);
console.log(`\n${pending.length === 0 ? "Nothing pending." : `${pending.length} item(s) pending. The site works without them but should not be launched publicly yet.`}\n`);
if (process.argv.includes("--strict") && pending.length) process.exit(1);
