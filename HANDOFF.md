# Deployment handoff (paste this whole file to ChatGPT to continue)

Nothing has been deployed or pushed. The owner (Srijeeta Dutta, GitHub user `Srijeeta977`) will create the GitHub repository and the Vercel project, a beginner following steps. Do not invent URLs. Full beginner guide: `DEPLOYMENT.md`.

## A. Project details
| Item | Value |
|---|---|
| Name | srijeeta-portfolio (single-page personal portfolio) |
| Framework | React 19 (no Next.js, no router library; deep links use `#/projects/<id>` hashes) |
| Language | TypeScript |
| Build tool | Vite 8 with Tailwind CSS v4 (`@tailwindcss/vite`; no tailwind or postcss config files are needed) |
| Package manager | npm (`package-lock.json` is included) |
| Node.js | 22.x (`engines` is set in package.json; Vite 8 needs 20.19+ or 22.12+) |
| Project directory | The folder that directly contains `package.json` (repository root) |
| Entry point | `index.html` -> `src/main.tsx` |
| Install | `npm install` |
| Dev command | `npm run dev` (http://localhost:5173) |
| Build command | `npm run build` (runs a soft GitHub-graph fetch, `tsc --noEmit`, then `vite build`) |
| Output directory | `dist` |
| Routing / rewrites | None needed (single page, hash links). `vercel.json` only adds security and cache headers. |

## B. GitHub
- Recommended repository name: `srijeeta-portfolio`.
- Safe to be public: yes. It contains no secrets. The CV PDF (`public/documents/Srijeeta_Dutta_CV.pdf`) is served publicly by the website and contains the phone number 8902963174; she should decide whether that is acceptable, since anyone can download it from the live site and the repository.
- Upload: everything inside the project folder, 104 files, in two browser batches because GitHub's web upload allows 100 files at a time: batch 1 = `src` + `public`; batch 2 = everything else (see DEPLOYMENT.md section 3b). `tests/` is optional. Exclude `node_modules`, `dist`, any `.env` or `.env.local`.
- `.gitignore` is already included (ignores node_modules, dist, .env files except `.env.example`, .vercel, logs, OS/editor files).
- README.md is already present. Largest file is under 0.2 MB, so no size problems.

## C. Vercel settings (import the GitHub repository at vercel.com/new)
| Setting | Value |
|---|---|
| Framework Preset | Vite (auto-detected) |
| Root Directory | `./` (leave default) |
| Build Command | `npm run build` (default is fine) |
| Output Directory | `dist` (default) |
| Install Command | `npm install` (default) |
| Node.js version | 22.x (from package.json; Vercel project setting should also be 22.x) |

## D. Environment variables and services
| Name | Required? | Notes |
|---|---|---|
| `VITE_FORMSPREE_ID` | Required for the contact form to work | Public form ID (the part after `/f/` in the Formspree endpoint). Not a secret. Set in Vercel > Project > Settings > Environment Variables for Production (and Preview), then **redeploy** because it is read at build time. Without it the form shows "not connected yet" and Send is disabled; the email link still works. |
| `VITE_SITE_URL` | Optional | Custom-domain URL, for canonical and social-preview tags. On vercel.app it is detected automatically. |
| `GITHUB_TOKEN` | Optional, not recommended to set | Only used at build time by `scripts/fetch-github-contributions.mjs`; without it the public profile page is used. Never put it in the frontend or repository. |

External services: Formspree (contact form) only. The GitHub contribution graph is a build-time snapshot of the public profile (`src/data/github-contributions.json`); if a fetch fails the build still succeeds and the last snapshot is used. No other APIs.

**Not tested:** real Formspree delivery (no ID exists yet; only a mocked response was tested), the live Vercel deployment, and whether the NPTEL, Credly, LinkedIn and demo sites load (they were unreachable from the build sandbox; the URLs are exactly as the owner supplied them). Do not claim the contact form works until the owner receives a real test email.

## E. Shortest reliable sequence (beginner)
1. Create the repository: github.com > **+** > New repository > name `srijeeta-portfolio` > leave README/.gitignore/licence unticked > Create.
2. Unzip the project. In the empty repository click **uploading an existing file**, drag in everything inside the extracted folder (include hidden `.gitignore` and `.env.example`; exclude `node_modules`, `dist`, `.env*`). Commit. Check `package.json` and `index.html` are at the repository root.
3. Formspree (free): create a form at formspree.io pointing to her email; copy the form ID.
4. vercel.com > Sign up with GitHub > **Add New > Project** > import `srijeeta-portfolio`.
5. Confirm settings in section C. Under **Environment Variables** add `VITE_FORMSPREE_ID` = the form ID. Click **Deploy**.
6. When finished, Vercel shows the public URL (like `https://srijeeta-portfolio-xxxx.vercel.app`). That is the URL for the submission.
7. Check the live site: all nine nav items scroll correctly; dark/light toggle; each project card and its screenshot; the 6 certificate "Verify certificate" links; CV download; GitHub graph; send one real message through the contact form and confirm the email arrives; test on a phone.

## F. Troubleshooting
- Build fails with "tsc" errors: make sure all files were uploaded (especially `src/data`, `public/images`).
- Blank page / 404 on images: check `public/images/*.webp` and `public/documents/*.pdf` were uploaded and names are unchanged (case-sensitive).
- Form says "not connected yet": the variable is missing or was added after the build; add it and **Redeploy**.
- Wrong Node version: Vercel > Settings > General > Node.js Version = 22.x.
