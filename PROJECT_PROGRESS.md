# PROJECT_PROGRESS

Portfolio for Srijeeta Dutta. Stack: React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React.
Resume work: `cd srijeeta-portfolio && npm install && npm run dev`. Check what is still missing with `npm run check:launch`. Deployment steps: `DEPLOYMENT.md`.

## Status
| Phase | Status |
|---|---|
| 1. Analysis and architecture | Done (approved) |
| 2. Setup and design system | Done (re-verified at start of Phase 3: files present, typecheck and build pass) |
| 3. Hero and About | Done (approved) |
| 4. Professional content | Done (approved) |
| 5. Interactive features | Done (approved) |
| 6. Polish, performance and deployment preparation | Done (approved) |
| 7. Final integration: real CV, photograph, project/certificate links, GitHub graph | **Done and verified, awaiting your review.** Not launch-ready until the Formspree ID is set and tested |

## Approved content decisions (apply from Phase 4 onward)
- CGPA is **8.84/10** everywhere. The uploaded CV shows an outdated 9.32 and must be replaced.
- **EWB AWS & DevOps**: Completed. Started 26 Oct 2026, one-month programme completed Nov 2026. Do not invent an exact end date.
- **ShadowFox UI/UX**: Ongoing, started Dec 2026.
- Each internship is its own entry. Never merge by organisation or training partner (e.g. InAmigos Web Developer and AI Data Analytics stay separate; the two IBM SkillsBuild interns stay separate).
- Skills: separate category **"Web Development & Project Tools"** (React.js, JavaScript, Tailwind CSS, Vite), framed as practical project familiarity. No percentages.
- Project URLs and screenshots stay configurable and empty until supplied. No invented links, demos, certificates or screenshots.
- Virtual Volunteer (InAmigos) is omitted. Experience is tiered: AI & Cloud, AI, Cyber Security and AWS & DevOps as featured cards; the rest compact.
- Project detail views open as an in-page overlay with a hash deep-link (`#/projects/<id>`), no router library.

## Phase 2: completed
- Vite + React + TypeScript project, Tailwind v4 via `@tailwindcss/vite`, Motion, Lucide React
- Self-hosted fonts: Cormorant Garamond (headings, with italic) and Manrope (body)
- Dark and light colour tokens as CSS variables, mapped to Tailwind utilities
- Theme system: pre-paint script (no flash), saved choice in localStorage, OS preference on first visit, smooth transition, follows OS changes until the visitor chooses
- Sticky navbar with active-section underline, mobile menu, skip link, theme toggle
- Reusable `Button`, `Card`, `Tag`, `SectionHeading`
- Central `site.ts` (profile, socials, roles, nav)
- Temporary `DesignPreview` page and stub sections so nav anchors work

### Verified
- `npm run dev` serves the app; `npm run build` (typecheck + production build) passes
- Headless Chrome: OS dark and light both render the correct theme; toggle works and persists across reload
- Mobile (390px): menu opens, no horizontal scroll; nav anchor click scrolls to the section
- No console errors
- Contrast (WCAG): all text/background pairs checked are at least 4.78:1 (lowest: accent text on raised surface, light mode)

### Files created
`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `.env.example`,
`public/favicon.svg`, `public/{images,audio,documents}/` (empty),
`src/main.tsx`, `src/App.tsx`, `src/styles/globals.css`, `src/data/site.ts`,
`src/hooks/{useTheme,useActiveSection}.ts`,
`src/components/ui/{Button,Card,Tag,SectionHeading}.tsx`,
`src/components/layout/{Navbar,ThemeToggle}.tsx`,
`src/sections/DesignPreview.tsx` (temporary), `README.md`, `PROJECT_PROGRESS.md`

### Files modified
None (first build phase).

## Phase 3: completed
- **Hero**: name, "AI/ML & Generative AI Developer" eyebrow, rotating role headline, intro, CTAs, LinkedIn and GitHub icons, arch-shaped portrait frame with neural-network line art
- **Role headline** (`RoleRotator`): one title at a time (AI Engineer, Software Developer, ML Researcher, Full-Stack Developer), blur/slide transition, loops every 2.8s. Labelled "Career direction" so it does not read as job titles. Screen readers get the list once; reduced-motion visitors see all four statically
- **Highlights strip** (overlaps hero bottom): CGPA 8.84/10, SIH 2025 Top 50 pre-final, Tech Maker Award, Top 10%. Data in `src/data/highlights.ts`
- **About**: concise copy from CV facts only, focus tags, three stats (8.84 CGPA, 60+ DSA problems, 2028 expected graduation)
- `Reveal` scroll-in animation (static under reduced motion)
- `DesignPreview.tsx` removed; remaining sections are stubs until Phase 4

### Verified (Phase 3)
- `tsc` and `npm run build` pass; no console errors
- Headless Chrome: role order cycles exactly as specified; reduced-motion shows 4 static roles; role text fits at 390px; no horizontal scroll
- Dark, light and mobile screenshots reviewed; fixed a hard glow edge at the hero bottom in light mode (mask fade in `.glow-bg`)
- Social links point to the confirmed LinkedIn and GitHub URLs; GitHub/LinkedIn marks are inline SVGs (Lucide v1 has no brand icons); visually checked

### Files created (Phase 3)
`src/data/highlights.ts`, `src/components/ui/{BrandIcons,Reveal}.tsx`, `src/components/hero/{RoleRotator,NeuralArt,Portrait}.tsx`, `src/sections/{Hero,Highlights,About}.tsx`

### Files modified (Phase 3)
`src/App.tsx` (real sections + stubs), `src/data/site.ts` (`cvAvailable`, `photo`), `src/styles/globals.css` (glow mask), `PROJECT_PROGRESS.md`, `README.md`

### Files removed
`src/sections/DesignPreview.tsx`

### Placeholders to replace
- **CV**: button shows disabled "CV coming soon" until the corrected PDF is at `public/documents/Srijeeta_Dutta_CV.pdf` and `cvAvailable` is `true` in `site.ts`
- **Portrait**: set `photo` in `site.ts` (e.g. `/images/srijeeta.jpg`); used in both Hero and About. Until then a labelled placeholder is shown

## Phase 4: completed
- **Experience**: 10 separate internships (none merged). Four featured timeline cards (AWS & DevOps, Artificial Intelligence, AI & Cloud Technologies, Cyber Security) and six compact rows. EWB AWS & DevOps shown **Completed** (26 Oct 2026 - Nov 2026, no exact end date claimed); ShadowFox shown **Ongoing** (Dec 2026 - Present)
- **Projects**: 4 featured in the agreed order (Digital Twin, AdmitAI, CareerGPT, EcoPilot AI) with the agreed descriptions, features and technologies; 5 additional in a gallery. Each opens a case-study overlay at `#/projects/<id>` (direct links work; Esc, close button and Back all close it; focus is trapped and restored; page scroll locked)
- **Placeholder covers**: abstract SVG motifs, each labelled "Illustrative placeholder". A real screenshot replaces it automatically once added to `screenshots`
- **Achievements**: SIH 2025, Tech Maker Award, Top 10% as primary cards; 60+ DSA and badminton as secondary
- **Skills**: 9 categories including "Web Development & Project Tools" (React.js, JavaScript, Tailwind CSS, Vite) with a familiarity note; no percentages; "Java (Basic)" labelled
- **Education**: IEM prominent (CGPA 8.84/10, Cyber Security minor, 2024-2028, CV coursework); Holy Child Institute secondary
- **Certifications**: 3 NPTEL featured cards; 7 others listed
- **Beyond the Code**: 7 items
- Case-study blocks (problem, solution, contribution, implementation) and GitHub/Demo buttons render **only when data exists**; nothing is invented

### Verified (Phase 4)
- `tsc` and `npm run build` pass; no console errors
- Headless Chrome: 8.84 present and 9.32 absent in page text; featured order correct; 9 placeholder labels; 10 experience entries with correct statuses; overlay open/close, deep link, unknown-id link, Esc, focus on close button, reduced-motion overlay all work
- No horizontal scroll at 390px and 768px; dark, light and mobile screenshots reviewed for every section
- **Bugs found and fixed during verification**: (1) featured-card cover grew past its column and covered the text; (2) the Phase 3 `.glow-bg` mask also faded section *content* in the bottom third (affected Projects/Skills/Certifications and Hero). The glow is now a `::before` pseudo-element, so only the background is masked. Placeholder motifs use `meet` so they are never cropped

### Files created (Phase 4)
`src/data/{types,projects,experience,achievements,skills,education,certifications,beyond}.ts`,
`src/hooks/useProjectRoute.ts`,
`src/components/ui/StatusBadge.tsx`,
`src/components/experience/{ExperienceCard,CompactExperienceRow}.tsx`,
`src/components/projects/{PlaceholderCover,ProjectLinks,FeaturedProjectCard,ProjectCard,ProjectDetail}.tsx`,
`src/sections/{Experience,Projects,Achievements,Skills,Education,Certifications,BeyondCode}.tsx`

### Files modified (Phase 4)
`src/App.tsx` (new sections wired in; only Contact remains a stub), `src/styles/globals.css` (glow pseudo-element fix), `PROJECT_PROGRESS.md`, `README.md`

### Pending content (all data-driven, edit `src/data/*.ts`)
- Project `links.github` / `links.demo`. The CV indicates demos for Digital Twin, EcoPilot AI, CareerGPT and Smart Stadium Assistant, and GitHub repos for all but Digital Twin, but the URLs were not supplied
- Project `status` (Completed / In Progress / Demo Available): not set, because the CV does not say. Badge appears once set
- Case-study `problem` and `solution` text, and `contribution` for projects other than AdmitAI and CareerGPT
- Real project screenshots, certificate links/images, internship certificate links, achievement proof
- EWB exact end date, if you want one shown
- ~~Nav: Education, Certifications and Beyond the Code kept "Skills" highlighted implicitly~~ Resolved in Phase 5 (explicit mapping)

## Phase 5: completed
- **Nav active-section fix**: `NavItem.includes` in `site.ts` maps Education, Certifications and Beyond the Code to **Skills**; at the very bottom of the page the last item (Contact) is active. `useActiveSection` now takes the nav items
- **Project filtering**: chips (All, GenAI, Machine Learning, NLP, Computer Vision, Web) generated from the projects' `categories`, with live counts, `aria-pressed`, a screen-reader announcement, and an empty state. Featured cards keep their own number (02, 03...) when filtered; the filter survives opening and closing a case study. Order of chips: `categoryOrder` in `projects.ts`
- **Collapsible certifications**: the 3 NPTEL certifications stay visible; the other 7 are behind an accessible disclosure (`aria-expanded`, `aria-controls`, collapsed content is `inert`)
- **Ambient music** (`useAmbientAudio`, `MusicToggle`): OFF by default, never autoplays, no audio is downloaded until the visitor clicks play. Fades in (1.4 s) and out (0.9 s), loops, pauses while the tab is hidden and resumes on return. The on/off preference is remembered in localStorage; a returning visitor still needs one click (browsers block sound without a gesture) and sees "Resume" with a small dot. If the file is missing **or not playable** the control is disabled and labelled "Ambient music unavailable". Config in `site.music` (`enabled`, `src`, `volume`, `credit`). Instructions in `public/audio/README.txt`
- **Contact section + form** (`Contact.tsx`, `ContactForm.tsx`): Formspree via `VITE_FORMSPREE_ID`. Client validation (trimmed values, length limits, email format), per-field accessible errors with focus on the first invalid field, loading state (disabled inputs, spinner), double-submit guard, 15 s timeout, success shown **only** after a 2xx response, error alert with the server's reason plus a direct-email fallback, hidden honeypot field (`_gotcha`), "not connected yet" notice with a disabled button when no ID is set. No keys in code; the ID is public by design. Direct email / LinkedIn / GitHub links alongside

### Verified (Phase 5), 188 automated browser checks, all passing
Playwright against the dev server and the production build, desktop and mobile, dark and light.
| Suite | Checks | Covers |
|---|---|---|
| Nav, filters, certifications | 58 | Active item for every section and nav click, sub-sections map to Skills, bottom of page = Contact; every filter's counts, order, pressed state, live announcement, keyboard (Enter/Space), filter survives overlay; collapse/expand by mouse and keyboard, `inert`, 7 items |
| Music | 45 | OFF by default, no autoplay, no download before click, play/pause, fade-in/out, loop, preference stored and remembered across reload (no autoplay on reload), tab hide/show, keyboard, missing file (disabled and honest), unplayable file (reports unavailable, nothing saved), mobile and light theme |
| Contact | 61 | Not configured on dev **and production build** (notice, disabled button, zero network requests, no endpoint or secrets in the bundle); configured with a test ID: all validation rules, honeypot, loading, exact request body, double submit, success only after 2xx, 422 with retry, 500, network failure, 15 s timeout, focus management, labels and ARIA |
| Responsive + axe-core | 24 | No horizontal scroll at 320, 360, 390, 768, 1024, 1280 px in both themes (certifications expanded); navbar controls fit and are at least 40 px; axe-core WCAG 2.0/2.1 A/AA + best practices: 0 violations in dark and light at 1280 and 390 px (with the form showing errors) |
- `tsc` and `npm run build` pass; no console errors
- **Important**: every Formspree call in the tests was intercepted by the test harness. **No real message was sent and real delivery has not been tested.** Success handling is verified only against simulated responses. A live test needs your real form ID (see below). The test audio was a generated tone served by the harness; no audio file was added to the project

### Issues found during verification and fixed
1. After a successful send, keyboard focus fell to the page body (screen-reader users might not hear the confirmation). Focus now moves to the confirmation, and back to the Name field after "Send another message"
2. An existing but unplayable audio file left the music button silently doing nothing. It now reports "Ambient music unavailable"
3. Network/timeout messages repeated "email me directly" twice. Reworded
4. 320 px overflow (32 px): the two small achievement cards and the contact grid. Fixed with `min-w-0`, smaller phone sizing and an explicit single-column grid
5. axe-core: invalid `<dl>` structure in the Education school card; logo link's accessible name did not contain its visible text. Both fixed (these came from Phases 3 and 4)
- Not exercised: the filter empty state (no category is currently empty, so it cannot be reached), and `music.enabled: false` (a one-line switch)

### Files created (Phase 5)
`src/hooks/useAmbientAudio.ts`, `src/components/layout/MusicToggle.tsx`, `src/components/projects/ProjectFilters.tsx`, `src/components/contact/ContactForm.tsx`, `src/sections/Contact.tsx`, `public/audio/README.txt`

### Files modified (Phase 5)
`src/hooks/useActiveSection.ts`, `src/data/site.ts` (`music`, `NavItem.includes`), `src/data/projects.ts` (`categoryOrder`), `src/sections/Projects.tsx`, `src/sections/Certifications.tsx`, `src/sections/Education.tsx`, `src/sections/Achievements.tsx`, `src/components/layout/Navbar.tsx`, `src/components/projects/FeaturedProjectCard.tsx`, `src/styles/globals.css` (`--danger` colour), `src/App.tsx`, `PROJECT_PROGRESS.md`, `README.md`

### Notes
- (Superseded in Phase 6) The music availability probe is now skipped in production builds when the audio file did not exist at build time, so there is no 404 in the console. Dev still probes (twice under StrictMode, harmless)
- Test scripts were kept outside the project (scratch folder) and are not part of the repo

## Phase 6: completed (polish, performance, deployment preparation)

### Changes
- **Footer** (name, current year, positioning, email/LinkedIn/GitHub, back to top) and a root **ErrorBoundary** (friendly fallback with email link and reload instead of a blank page)
- **SEO/social:** title and shorter description (145 chars), `robots.txt` (fixes the Lighthouse "robots.txt is not valid" deduction: the host used to return the HTML page for it), robots meta, Open Graph and Twitter tags, `theme-color` per scheme, favicon (SVG + 48px PNG), apple-touch-icon, text-only `og-image.png` (1200x630, no photo), `<noscript>` fallback with name and contact links. Canonical, `og:url`, `og:image` and JSON-LD (Person: name, url, sameAs, knowsAbout; no job-title claim) are added **at build time only when the real site URL is known** (`VITE_SITE_URL`, or Vercel's production domain), so no address is guessed
- **Fonts:** Latin-only `@font-face` (the Fontsource packages also shipped Cyrillic/Greek/Vietnamese files nobody downloads but that bloated `dist`), plus `<link rel="preload">` for the two main fonts (injected at build). Built CSS 46 kB to 39 kB; only three font files remain in `dist`
- **Theme init** moved to `public/theme-init.js` so the CSP needs no inline script. Fixed an edge case found by testing: with browser storage blocked, the OS theme was not applied (light-mode visitors got dark)
- **Music:** the build checks whether the audio file exists; if not, no probe request is made (no console 404). Instructions moved from `public/audio/README.txt` (which was being deployed) to `docs/AUDIO.md`
- **Security/GitHub:** `vercel.json` (strict CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, immutable asset caching), expanded `.gitignore` (`.env*` except `.env.example`, `.vercel`, editor/OS files), `.env.example` documents `VITE_FORMSPREE_ID` and optional `VITE_SITE_URL`, `scripts/check-launch-readiness.mjs` (`npm run check:launch`) reports every pending asset
- **Docs:** `DEPLOYMENT.md` (beginner GitHub + Vercel guide), README updated

### Not changed (deliberately)
- No LazyMotion / code-splitting of sections: the gain was small, it would change the nav underline animation and risks anchor navigation. No `content-visibility`. Phase 2-5 components and features untouched apart from additions above
- No dependency removed: all four runtime dependencies and both font packages are used. `npm audit`: 0 vulnerabilities

### Verification (final code)
- `tsc --noEmit` and `npm run build` pass, no warnings
- Browser suites: nav/filters/certifications 58/58, music 45/45, contact 61/61 (all Formspree traffic **simulated**), responsive + axe 24/24 (no horizontal scroll at 320/360/390/768/1024/1280 in both themes; axe 0 violations dark/light at 1280 and 390), Phase 6 checks 49/49 (static files, headers, meta tags, theme persistence incl. blocked storage, anchors/external links, project deep links, error boundary, no-JS fallback, zero CSP violations), keyboard 10/10 (skip link first, whole page reachable, visible focus ring everywhere, dialog traps focus and Escape closes it). Total **247 checks passing**. The nav, filter and music suites and the responsive/axe suite were also re-run against a server that applies the real `vercel.json` headers (CSP enforced), with no violations
- Lighthouse (production build): **desktop 100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO). **Mobile Accessibility, Best Practices and SEO 100; Performance 89-96 across runs (typically 93-95)**. Baseline before Phase 6: mobile 96 / 100 / 100 / 91, desktop 100 / 100 / 100 / 91. Mobile FCP/LCP about 1.0 s, CLS 0; the run-to-run spread is Total Blocking Time (230-450 ms under Lighthouse's 4x CPU throttling), caused by React and Motion start-up
- Bundle: JS 131 kB gzip (react-dom about 50%, Motion about 36%, app code about 9%, icons about 2%), CSS 8 kB gzip, 253 KiB total transfer, fonts 3 files (about 100 kB)
- Style audit (computed styles): all section headings 48px Cormorant, one eyebrow style, only the two intended font families, consistent 112px section padding (96px for the three Skills sub-sections, intentionally), card radius 24px, no console errors
- Secret scan: no keys, tokens or Formspree IDs in source or `dist`; git dry run in a scratch copy confirmed `node_modules`, `dist` and `.env*` are not tracked

### Not verified (cannot be, yet)
- **Real Formspree delivery**: no real form ID exists, so only simulated responses were tested. Send yourself one real message after deploying
- The live Vercel behaviour (headers, canonical, `og:image`) is reproduced locally but not tested on Vercel itself; nothing was deployed or pushed
- Music with a real audio file; screenshots, portrait and CV states other than "pending"; cross-browser testing beyond Chromium; a real screen-reader pass (axe and keyboard checks only)

### Files created (Phase 6)
`src/components/layout/Footer.tsx`, `src/components/ErrorBoundary.tsx`, `src/globals.d.ts`, `public/robots.txt`, `public/theme-init.js`, `public/og-image.png`, `public/apple-touch-icon.png`, `public/favicon-48.png`, `vercel.json`, `scripts/check-launch-readiness.mjs`, `docs/AUDIO.md`, `DEPLOYMENT.md`, `.gitkeep` files in `public/{audio,documents,images}`

### Files modified (Phase 6)
`index.html`, `vite.config.ts`, `package.json` (`check:launch`), `src/App.tsx`, `src/main.tsx`, `src/styles/globals.css` (Latin-only fonts), `src/hooks/useAmbientAudio.ts`, `.gitignore`, `.env.example`, `README.md`, `PROJECT_PROGRESS.md`. Removed: `public/audio/README.txt` (moved)

### Known limitations
- Mobile Performance varies between runs (see above); desktop is 100
- Keyboard focus jumps (e.g. from the nav to the project filters) use the page's smooth scrolling and take about 1-2 s over the long Experience section; focus itself is correct
- The email address is plain text on the page, so scrapers can read it
- Open Graph image is generic text; replace `public/og-image.png` if you prefer your own
- Only Latin characters are bundled for the web fonts (other scripts fall back to system fonts)

## Phase 7: final integration (CV, photograph, project and certificate data, GitHub graph)

### What was integrated
- **CV:** your attached PDF is at `public/documents/Srijeeta_Dutta_CV.pdf`, byte-identical to the upload (not edited or regenerated). `cvAvailable: true`; the Hero button downloads it. The CV states CGPA 8.84/10 (the old 9.32 is gone)
- **Photograph:** `public/images/srijeeta-dutta.jpg`, byte-identical to your upload (no editing of any kind; only CSS framing in the arch, anchored so the face stays centred). Used in Hero (eager, high fetch priority) and About (lazy), with width/height attributes, a descriptive alt text (`photoAlt` in `src/data/site.ts`) and no layout shift. The original is only 455x528 px: fine on desktop and mobile, slightly soft on high-density screens; a larger original would be sharper
- **Projects:** all nine kept and all marked **Completed**. Links exactly as supplied: Digital Twin demo only (no GitHub URL was given); AdmitAI **GitHub only** (no demo button anywhere, not described as live); CareerGPT, EcoPilot AI and Smart Stadium Assistant GitHub + demo; Air Canvas, Emotional Grammar Corrector, Emotion Detection Playlist Generator and College Helpdesk Chatbot GitHub only. No new descriptions, technologies, metrics or contributions were written
- **Certificates:** the four NPTEL certificates are featured with exact titles, institutions, levels, scores and verification links (new: Programming in Java, IIT Kharagpur, Elite + Gold 96%). Each card has a "Verify certificate" link opening the exact URL in a new tab. The seven other certifications stay as before, without links (none supplied)
- **GitHub contribution graph** (Projects section): real data only, see below
- **Contact/social:** Hero now has LinkedIn, GitHub and email icons; Contact section and footer already had all three. All verified
- **CV reconciliation:** EWB internship now also carries the two technical bullet points from the CV (VPC/peering, EC2/bastion/ICMP). Skills now say "Java" (the CV no longer says "Basic"). Everything else already matched the CV
- **Music:** `music.enabled` is now `false`. The control is hidden (no dead button), no audio request, no `<audio>` element, nothing stored, never autoplays. The feature code is untouched and still passes its 45 tests when enabled in a scratch copy
- **Formspree audit:** no form ID exists (no `.env`, no ID anywhere in the code); the variable is referenced correctly as `VITE_FORMSPREE_ID`; there is no simulated or fake success path (success is shown only after a 2xx from Formspree; with no ID the form says it is not connected and the button is disabled). **Real delivery has not been tested.**
- **Screenshots:** card structure unchanged. Illustrative covers are labelled "Illustrative placeholder" with the accessible name "Not a screenshot". Adding a real screenshot to a project's `screenshots` array replaces its cover (see README)

### GitHub contribution graph: how it works and limits
- GitHub offers no browser-readable public source and its official API needs a secret token, so the snapshot is fetched **at build time** by `scripts/fetch-github-contributions.mjs` (runs before every `npm run build`; also `npm run fetch:github`), validated and saved to `src/data/github-contributions.json`. No token in frontend code, nothing third-party at runtime, CSP unchanged
- Validation refuses to save anything inconsistent: 350-380 days, ascending dates, counts and levels agree, per-day counts add up to GitHub's own "N contributions in the last year" header
- Current snapshot (fetched 2026-12-20 from the public profile): 365 days, 157 contributions on 27 active days. The component shows the snapshot date. 5-level intensity scale from GitHub's own levels, month and Mon/Wed/Fri labels, legend, responsive (scrolls inside its card on narrow screens, starting at the latest weeks), dark and light
- If a fetch fails, the previous snapshot is kept; with no snapshot the site shows an honest "not available" card with a profile link (tested)
- Limits: it is a snapshot (refreshed per deploy; use a Vercel Deploy Hook on a schedule for more frequent updates, see DEPLOYMENT.md). The public profile calendar is not a documented API, so GitHub could change it; the script then fails safe. The optional `GITHUB_TOKEN` (build-time only) switches to the official GraphQL API; that path is parser-tested but not run against the real API

### Verified
- `tsc --noEmit` and `npm run build` pass; `npm audit` 0 vulnerabilities; secret scan clean; git dry run in a scratch copy: 81 files, no `node_modules`, `dist` or `.env*` other than `.env.example`
- Browser suites (all on the final build): nav/filters/certs 58/58, music 45/45 (scratch copy with music enabled), contact 61/61 (Formspree simulated), responsive + axe 24/24 (0 violations both themes at 1280 and 390), Phase 6 checks 49/49, keyboard 10/10, **integration 76/76** (CV downloads on desktop/tablet/mobile and equals the upload; photo loads in both themes on desktop/mobile and equals the upload; nine projects, statuses, every link exact; four NPTEL cards and links exact and open correct URLs), **heatmap/social/footer/music 32/32** (every cell matches the snapshot, tooltips sum to the total, distinct colours per level, no horizontal scroll at 320 px, fallback card, social links in Hero/Contact/footer, footer content, music fully absent, no 4xx/5xx requests). The nav, filter, certification and responsive suites were also re-run against a server applying the real `vercel.json` headers (CSP): no violations. Total **355 checks passing**
- Two issues found and fixed during this pass: axe flagged the certificate links' accessible name not containing their visible text; January was missing from the heatmap's month labels
- Lighthouse (production build): **mobile 96 / 100 / 100 / 100 (three runs, all 96)** and **desktop 100 / 100 / 100 / 100**. JS about 136 kB gzip (up about 4 kB for the contribution data); mobile transfer 296 KiB including the photo
- Link liveness from this sandbox: your 8 GitHub repositories and your profile return HTTP 200. LinkedIn, NPTEL and the four demo sites are unreachable from here (network allow-list), so they are exact but **not live-checked**; please click each once

### Not verified
- Real Formspree delivery; the live behaviour on Vercel; the demo and NPTEL pages loading; the GraphQL token path against the real API; real screen readers; browsers other than Chromium

### Items that differ between the new CV and the site (kept, please decide)
The site keeps content you approved earlier that is not on the new, shorter CV. Nothing was deleted: ShadowFox UI/UX (ongoing), InAmigos AI Data Analytics and Web Developer, AlumniK Application Tester, Elexico Technical Researcher internships; the third-place intra-university badminton achievement; Other Tools (SolidWorks, Solid Edge, AutoCAD); the Web Development & Project Tools skills category; the five projects not on the CV (Smart Stadium Assistant, Air Canvas, Emotional Grammar Corrector, Emotion Detection Playlist Generator, College Helpdesk Chatbot); and the extra certifications. The CV also lists extracurriculars (singing, public speaking, voice acting, etc.), which match the Beyond the Code section. Say the word to remove any item.

### CV notes
- The CV is 2 pages (you described it as one page)
- It contains your phone number, and the file is public once deployed

### Files added
`public/documents/Srijeeta_Dutta_CV.pdf`, `public/images/srijeeta-dutta.jpg`, `src/data/github.ts`, `src/data/github-contributions.json`, `src/components/projects/GithubHeatmap.tsx`, `scripts/fetch-github-contributions.mjs`

### Files modified
`src/data/site.ts`, `src/data/projects.ts`, `src/data/certifications.ts`, `src/data/skills.ts`, `src/data/experience.ts`, `src/sections/Certifications.tsx`, `src/sections/Projects.tsx`, `src/sections/Hero.tsx`, `src/components/hero/Portrait.tsx`, `scripts/check-launch-readiness.mjs`, `package.json` (`prebuild`, `fetch:github`), `README.md`, `DEPLOYMENT.md`, `PROJECT_PROGRESS.md`

## Phase 8: royal-blue glass redesign and structural changes (completed, awaiting owner approval of the preview)
**Structure:** Hero shows the new transparent photograph on the right (stats strip below Hero removed). About keeps the earlier photograph on the left and now has four cards (2028 Expected Graduation, 8.84 CGPA, Tech Maker Award, Top 10%). Certifications and Achievements merged into one Achievements section (4 NPTEL, 2 IBM SkillsBuild, 5 achievements; old extra certificates removed). New Academics section (the former Education content) and new Extracurricular section (7 activities). Navigation: Home, About, Experience, Projects, Achievements, Academics, Extracurricular, Skills, Contact.
**Projects:** exactly seven (final, confirmed by the owner). Emotional Grammar Corrector and College Helpdesk Chatbot removed from the display only. All seven use their real screenshots.
**Design:** royal-blue glass palette in both themes, glass navigation and cards, ambient blue background, hover lift and glow, image reveal, floating hero accents, new cursor light-streak. Icons, social image and meta colours regenerated in blue. `prefers-reduced-motion` honoured throughout.
**Bugs found and fixed during testing:** horizontal overflow at 320px in Extracurricular; order-dependent active-section highlight when scrolling up (now computed deterministically from a probe line); cursor streak never drew (points were reset on each new move); white-on-blue primary button contrast in dark mode raised above 4.5:1.
**Test status (final build):** see the numbers in the final report. Not verified: real Formspree delivery (no ID configured), live Vercel behaviour, NPTEL/Credly/demo pages loading (blocked from the build sandbox), real screen readers, non-Chromium browsers.

## Known issues / notes
- TypeScript 7 is installed: `baseUrl` is not supported, so the `@/` alias uses `paths` only. `vite.config.ts` is excluded from type-checking (no `@types/node`).

## Required from you (before launch)
1. **Formspree form ID** -> `.env` as `VITE_FORMSPREE_ID` (locally) **and** as an environment variable in Vercel (read at build time). Then send one real message and confirm it arrives. Until then the form shows "not connected yet" and cannot send
2. Click-check the LinkedIn, NPTEL and demo links once (they could not be reached from the build environment)
3. Decide on the CV phone number and on the items listed under "Items that differ between the new CV and the site"
4. Optional: project screenshots (`public/images/projects/`, then `screenshots` in `src/data/projects.ts`); links for the 7 other certifications; a larger original photo; a licensed or original audio track (`docs/AUDIO.md`; music stays disabled until then); the exact EWB end date
5. Your explicit approval before anything is pushed to GitHub or deployed

## Next steps
1. Review Phase 7. Supply the pending items above (`npm run check:launch` lists them live)
2. Follow `DEPLOYMENT.md` when you decide to publish (nothing has been pushed or deployed)
3. After deploying: send a real test message through the contact form, then check the live preview card and Lighthouse once on the live URL
