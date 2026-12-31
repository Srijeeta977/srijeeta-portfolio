# Srijeeta Dutta: Portfolio

A premium single-page portfolio for an AI/ML and Generative AI developer. Glassy royal-blue design (midnight navy, sapphire and icy-blue, with translucent glass cards, soft blue glow, a moving blue light-streak cursor effect and tasteful motion) with dark and light themes.

> Build status: all content and features are integrated and verified (real CV, two photographs, seven projects with real screenshots, NPTEL and IBM certificate links, GitHub contribution graph). **Still pending before a public launch:** a real Formspree form ID (and one real test message). Optional: licensed audio. Run `npm run check:launch` for the live list. See [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) and [DEPLOYMENT.md](DEPLOYMENT.md).

## Stack
React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React. Fonts: Cormorant Garamond and Manrope (self-hosted via Fontsource, Latin subset only). Deploys to Vercel. No backend; the contact form uses Formspree.

## Setup
```bash
npm install
cp .env.example .env     # then fill in values (see Configuration); .env is git-ignored
npm run dev              # http://localhost:5173
```

## Commands
| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Typecheck and production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run fetch:github` | Refresh the GitHub contribution snapshot (also runs automatically before every `npm run build`, and never fails the build) |
| `npm run check:launch` | List the personal assets and settings still pending (`-- --strict` exits with an error while any are pending) |

## Structure
```
src/
  components/ui/       Button, Card, Tag, SectionHeading
  components/layout/   Navbar, ThemeToggle, MusicToggle, Footer
  components/ErrorBoundary.tsx  Friendly fallback if rendering ever fails
  components/hero/     RoleRotator, Portrait, NeuralArt
  components/projects/ Project cards, placeholder covers, case-study overlay
  components/experience/ Experience cards and rows
  sections/            Hero, Highlights, About, Experience, Projects, Achievements, Skills, Education, Certifications, BeyondCode
  data/                Central content: site, projects, experience, achievements, skills, education, certifications, beyond, highlights
  components/contact/  ContactForm (Formspree)
  hooks/               useTheme, useActiveSection, useProjectRoute, useAmbientAudio
  styles/globals.css   Design tokens (dark and light) and base styles
public/                images/, audio/, documents/, favicons, og-image.png, robots.txt, theme-init.js
docs/                  AUDIO.md (music instructions)
scripts/               check-launch-readiness.mjs, fetch-github-contributions.mjs
vercel.json            Security headers and caching (Vercel)
DEPLOYMENT.md          Step-by-step GitHub + Vercel guide
```

## Editing content
All content lives in `src/data/`. Components never hard-code it.
- **Add a project:** add an object to `projects.ts` (see `types.ts`). `tier` is `"featured"` or `"additional"`; `order` sets position. Links, screenshots, status and case-study text are optional and appear only when filled.
- **Add real links:** set `links: { github: "https://...", demo: "https://..." }`. Buttons show automatically.
- **Add screenshots:** put images in `public/images/projects/` and add `{ src: "/images/projects/x.png", alt: "..." }` to `screenshots`. The first one replaces the placeholder cover.
- **Remove or reorder:** delete the object or change `order`.
- **Experience, certifications, achievements, skills:** edit the matching file. Each internship is a separate entry.
- **Project deep links:** `/#/projects/<project-id>` opens that case study.

## Theming
Colours are CSS variables in `src/styles/globals.css`, switched by `data-theme` on `<html>`. A small script (`public/theme-init.js`) sets the theme before first paint: saved choice first, otherwise the OS preference. Use the token-based utilities (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `text-accent-ink`, `border-line`) so both themes stay consistent.

## Configuration
- **Profile, links, nav:** `src/data/site.ts`
- **CV:** replace `public/documents/Srijeeta_Dutta_CV.pdf` (the file served by the Download CV button; `cvAvailable` is already `true`). Keep the same file name
- **Portrait:** the photograph is `public/images/srijeeta-dutta.jpg` (used unaltered in Hero and About). To change it, replace the file or edit `photo`, `photoSize` and `photoAlt` in `src/data/site.ts`. The original is 455x528 px; a larger original (about 900x1100) would look sharper on high-density screens
- **Hero roles and highlights:** `roles` in `site.ts`, `src/data/highlights.ts`
### Contact form (Formspree)
1. Create a free form at formspree.io; it gives you an ID (the part after `/f/` in the endpoint URL, e.g. `abcdwxyz`). Set the form's recipient to your email.
2. Local: copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=abcdwxyz`, then restart `npm run dev`.
3. Vercel: add `VITE_FORMSPREE_ID` under Project Settings, Environment Variables, then **redeploy**. The value is read at build time, so a deployment made before setting it will not have a working form.
4. In the Formspree dashboard, enable its spam filtering (and reCAPTCHA if you like) as a second layer on top of the built-in hidden honeypot field.
5. **Send yourself a real test message** after deploying. Until the ID is set the form shows a "not connected yet" notice with your email address and the Send button is disabled; it never pretends to send. The ID is public by design (it is visible in any site that uses Formspree), so it is not a secret and no private keys are used.

### Ambient music (optional, currently disabled)
No original or licensed track has been supplied, so `music.enabled` is `false` in `src/data/site.ts`: no control is shown, nothing is requested and nothing ever autoplays. To enable it later:

Off by default; it never plays until a visitor clicks the speaker icon, and it remembers their choice.
1. Use an **original or properly licensed** royalty-free instrumental (soft piano, subtle atmosphere, no vocals or beat). Check that the licence allows use on a public website.
2. Save it as `public/audio/ambient-placeholder.mp3` (or point `music.src` in `src/data/site.ts` elsewhere). A short seamless loop of about 2-4 MB works best. The build checks that the file exists, so rebuild or redeploy after adding it (details in `docs/AUDIO.md`).
3. If the licence requires attribution, set `music.credit` in `src/data/site.ts`.
4. Set `music.enabled` to `true`. If the file is missing the control shows as unavailable instead of failing silently.

### Project filters
Filter chips come from each project's `categories` in `src/data/projects.ts`. Add a new category name to `ProjectCategory` in `types.ts` and `categoryOrder` in `projects.ts`; a chip appears only when at least one project uses it.

### GitHub contribution graph
The graph under Projects shows **real** activity for `Srijeeta977`, never generated data. Browsers cannot read GitHub's calendar directly and the official API needs a secret token that must never reach frontend code, so the data is fetched **at build time** by `scripts/fetch-github-contributions.mjs`, validated (365 days, counts and levels consistent, totals cross-checked) and saved to `src/data/github-contributions.json`. The page shows the snapshot date. It refreshes on every `npm run build` (so on every Vercel deploy). If a fetch fails, the previous snapshot is kept; if none exists, the site shows an honest "not available" card with a link to the profile.
- No token is required: the default source is the public profile calendar. Optionally set `GITHUB_TOKEN` (build-time only, a read-only token with no scopes, in Vercel's environment variables, never in a file) to use the official GraphQL API instead.
- To keep the graph fresh between deploys, create a Vercel Deploy Hook and call it on a schedule (see DEPLOYMENT.md).
- Limitation: the public profile page is not a documented API, so GitHub could change its markup. The script validates everything and fails safe (keeps the old snapshot) rather than showing wrong numbers.

### Site URL, SEO and social preview
Title, description, Open Graph and Twitter card tags, favicons and `robots.txt` are included. The canonical link, `og:url`, `og:image` and JSON-LD are **added at build time only when the real address is known**, so nothing is ever guessed: on Vercel the production domain is picked up automatically, or set `VITE_SITE_URL=https://your-domain` (see `.env.example`). The preview image is `public/og-image.png` (text only; replace it with your own 1200x630 image if you like).

## Security notes
- No API keys or secrets are used. The only environment variable is the public Formspree form ID, set in Vercel and in a git-ignored `.env`.
- `vercel.json` sets a strict Content-Security-Policy (own origin plus `https://formspree.io` for the form), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`. Keep images, fonts and audio inside `public/`. If you add a third-party script or embed, update the policy in `vercel.json`.
- External links use `rel="noopener noreferrer"`. The form has client validation, a honeypot field and a request timeout.

## Deployment (Vercel + GitHub)
See **[DEPLOYMENT.md](DEPLOYMENT.md)** for the full beginner guide (Git setup, GitHub repository, Vercel import, environment variables, testing, custom domain, updates and rollback). In short: push to GitHub, import the repo in Vercel (Vite preset, build `npm run build`, output `dist`), set `VITE_FORMSPREE_ID`, deploy, then send yourself one real test message. Nothing is deployed automatically by this project.

## Page structure (nine navigation items, in page order)
Home, About, Experience, Projects, Achievements (certificates and other achievements together), Academics, Extracurricular, Skills, Contact.

- **Projects:** seven in total. Four featured (Digital Twin, AdmitAI, CareerGPT, EcoPilot AI) and three under "More projects" (Smart Stadium Assistant, Hand Gesture-Based Air Canvas, Emotion Detection Playlist Generator). Data: `src/data/projects.ts`. Screenshots: `public/images/shot-*.webp`.
- **Achievements:** four NPTEL certificates, two IBM SkillsBuild certificates, then five other achievements, in a fixed order. Data: `src/data/achievements.ts`.
- **Photographs:** Hero uses `public/images/hero-srijeeta.webp` (set in `src/data/site.ts` as `heroPhoto`); About uses `public/images/srijeeta-dutta.jpg` (`photo`).
- **Cursor streak:** `src/components/ui/CursorStreak.tsx`. Mouse and pen only, off for touch devices and `prefers-reduced-motion`, never blocks clicks, fades when the pointer rests. Colour comes from the `--streak` token.
- **Theme tokens:** `src/styles/globals.css` (dark and light royal-blue palettes, `.glass`, `.glass-lift`, ambient background).
