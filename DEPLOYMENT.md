# Deployment guide: GitHub and Vercel (beginner friendly)

This guide takes the project from your computer to a live website. **Nothing here has been run for you:** no repository was created, nothing was pushed and nothing was deployed. You do each step yourself when you are ready.

> **Before you publish:** once deployed, the site is reachable by anyone who has the link. Run `npm run check:launch` first. At the time of writing the only required item still pending is the Formspree form ID (section 4); screenshots and extra certificate links are optional. Also read the note on your CV's phone number in section 10.

---

## 0. What you need
- **Node.js 22 or newer** (`node -v` shows your version). Download the LTS version from nodejs.org if needed.
- **Git** (`git --version`). Download from git-scm.com. Accept the defaults when installing.
- A **GitHub** account (you have one: `Srijeeta977`).
- A **Vercel** account (free "Hobby" plan is fine for a personal portfolio). You sign in with GitHub in step 4.
- A **Formspree** account (free) for the contact form.

## 1. Check the project works on your computer
Open a terminal **inside the project folder** (`srijeeta-portfolio`) and run:
```bash
npm install
npm run check:launch   # what is still pending
npm run build          # must finish without errors
npm run preview        # open the printed address to look at the production build; stop it with Ctrl+C
```

## 2. Create the GitHub repository (website, no code yet)
1. Sign in at github.com, click **+** (top right), then **New repository**.
2. Name: `srijeeta-portfolio` (any name works). Choose **Public** or **Private**. Vercel can deploy either.
3. **Leave all the boxes unticked** (no README, no .gitignore, no licence). The project already has them.
4. Click **Create repository**. Keep the page open; it shows the repository address.

## 3. Send the code to GitHub
In the terminal, inside the project folder:
```bash
git init
git config user.name "Srijeeta Dutta"
git config user.email "YOUR-ID+Srijeeta977@users.noreply.github.com"
```
Tip: the `noreply` address keeps your real email out of every commit. Find yours at GitHub, Settings, Emails ("Keep my email addresses private" shows it).

Now check **what will be uploaded**:
```bash
git add .
git status
```
You should see `src/`, `public/`, `package.json`, `vercel.json` and similar. You must **not** see `node_modules`, `dist`, or any `.env` file other than `.env.example`. (`.gitignore` already excludes them.) If something unexpected appears, stop and ask before continuing.

Then:
```bash
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/Srijeeta977/srijeeta-portfolio.git
git push -u origin main
```
(Use the exact address GitHub showed you in step 2 if you chose a different name.)
GitHub does not accept your account password in the terminal. A browser window normally opens to sign in. If it asks for a password instead, create a **personal access token** at GitHub, Settings, Developer settings, Personal access tokens, and paste it as the password.

Refresh the repository page: your files should appear.

## 3b. Upload without Git commands (GitHub website only)
1. Unzip the project ZIP on your computer. Open the extracted folder `srijeeta-portfolio`.
2. On your new empty GitHub repository page click **uploading an existing file** (or **Add file > Upload files**).
3. Select **everything inside** the extracted folder and drag it into the browser: `src`, `public`, `scripts`, `docs`, `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `.gitignore`, `.env.example`, `README.md`, `DEPLOYMENT.md`, `PROJECT_PROGRESS.md`, `HANDOFF.md`. Hidden files (`.gitignore`, `.env.example`) must be included; if your file manager hides them, turn on "Show hidden files".
4. **Do not upload** `node_modules`, `dist`, or any `.env` file (the ZIP does not contain them). The GitHub website does not apply `.gitignore` for you.
5. GitHub's browser upload accepts at most 100 files per batch (25 MB per file; the largest file here is under 0.2 MB). The project has 104 files, so **upload in two batches**, committing each time: **Batch 1:** the `src` folder (56 files) and the `public` folder (19 files). **Batch 2:** everything else (`scripts`, `docs`, `tests`, `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `.gitignore`, `.env.example`, `README.md`, `DEPLOYMENT.md`, `PROJECT_PROGRESS.md`, `HANDOFF.md`). The `tests` folder is optional and can be skipped.
6. Write a commit message such as "Add portfolio source" and click **Commit changes**. Check that the repository root shows `package.json`, `index.html` and the `src` and `public` folders directly (not inside another folder).

## 4. Set up the contact form (Formspree)
1. At formspree.io, sign up and click **New form**. Set the recipient to your email and **confirm that email** (Formspree sends a confirmation message).
2. Copy the form ID: the code after `/f/` in the form's endpoint, e.g. `https://formspree.io/f/abcdwxyz` gives `abcdwxyz`.
3. In Formspree's form settings, turn on its spam filtering (the site also has a hidden honeypot field).

The ID is **not a secret** (it is visible in the page code of any site using Formspree), but keep it out of git anyway: it goes in an environment variable, never in a file you commit.

## 5. Deploy on Vercel
1. Go to vercel.com, **Sign Up**, **Continue with GitHub**, and allow access (you can limit it to this one repository).
2. Click **Add New...**, **Project**, find `srijeeta-portfolio`, click **Import**.
3. Check the settings:
   - **Framework Preset:** Vite (detected automatically)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** leave as default
4. Open **Environment Variables** and add:

   | Name | Value | Needed? |
   |---|---|---|
   | `VITE_FORMSPREE_ID` | your Formspree ID, e.g. `abcdwxyz` | Yes, for a working contact form |
   | `VITE_SITE_URL` | your final domain, e.g. `https://srijeetadutta.com` | Optional (only with a custom domain) |

   **Important:** these values are read **when the site is built**. If you add or change one later, you must **redeploy** (Deployments, the three dots on the latest one, **Redeploy**).
5. Click **Deploy**. After about a minute you get an address like `https://srijeeta-portfolio.vercel.app`.

`vercel.json` (already in the project) adds the security headers (content-security-policy and others) and long-term caching for built files. You do not need to configure these in the dashboard.

## 6. Test the live site
1. **Contact form:** send yourself one real message from the live site. Check that it arrives in your inbox and in the Formspree dashboard. (This has **not** been tested with a real Formspree form yet; the automated tests used a simulated server only.)
2. Switch between dark and light themes, reload, and check the choice is remembered.
3. Open the site on your phone and click through every menu item.
4. Open a project case study and the certifications "Show more" button.
5. Right-click the page, **View page source**: with Vercel you should see a `canonical` link and `og:image` pointing at your real address (they are only added when the real address is known).
6. Optional: paste the address into a social preview checker (for example the LinkedIn Post Inspector) to see the preview card.

## 6b. GitHub contribution graph: keeping it fresh
The graph is a snapshot taken **during each build** (`npm run build` runs `scripts/fetch-github-contributions.mjs` first), so every deploy refreshes it with no setup and no token. To refresh it without editing code, use a Vercel **Deploy Hook**: Project, Settings, Git, Deploy Hooks, create one for `main`, then call its URL on a schedule (for example a weekly GitHub Actions cron job, or a free cron service). Treat the hook URL like a password. Optional: set `GITHUB_TOKEN` in Vercel (read-only, no scopes) to use GitHub's official API; never put a token in a file.

## 7. Custom domain (optional)
1. Buy a domain from any registrar.
2. Vercel project, **Settings**, **Domains**, add it and follow the DNS instructions shown (usually one `A` or `CNAME` record at your registrar).
3. Set `VITE_SITE_URL=https://yourdomain` in Environment Variables and **redeploy**.

## 8. Updating the site later
Edit your files, then:
```bash
git add .
git commit -m "Describe what you changed"
git push
```
Vercel rebuilds and publishes automatically within a minute or two. Typical updates:
- **CV:** replace `public/documents/Srijeeta_Dutta_CV.pdf` (keep the file name).
- **Portrait:** replace `public/images/srijeeta-dutta.jpg` (or edit `photo`, `photoSize`, `photoAlt` in `src/data/site.ts`).
- **Project links, status, screenshots:** `src/data/projects.ts` (screenshots go in `public/images/projects/`).
- **Certificate links:** `src/data/certifications.ts` (the four NPTEL links are already set).
- **Music:** currently disabled on purpose (no licensed track). To enable it see `docs/AUDIO.md`: add the file, set `music.enabled: true`, push.

Keep every image, font and audio file **inside the project** (`public/`). The content-security policy in `vercel.json` blocks images and scripts loaded from other websites on purpose. If you ever add a third-party service (analytics, an embed), `vercel.json` must be updated to allow it.

**Roll back a bad update:** Vercel, **Deployments**, pick an earlier good one, three dots, **Instant Rollback**.

## 9. Troubleshooting
| Problem | Likely cause and fix |
|---|---|
| Build fails on Vercel | Open the failed deployment's log. Run `npm run build` on your computer to see the same error. |
| Contact form says "not connected yet" | `VITE_FORMSPREE_ID` is missing or was added after the last build. Add it, then **Redeploy**. |
| Form says it could not send | Check the ID is correct and the Formspree form is confirmed and active. The visitor's message is kept in the form so nothing is lost. |
| CV button does not download on iPhone | iOS Safari opens PDFs in its viewer instead of saving them; use the share icon there. The file itself is correct. |
| GitHub graph says "not available" | The build could not reach GitHub. Check the Vercel build log for a `[github-contributions]` line, then Redeploy. |
| No music control visible | Expected: music is disabled until you add a licensed track (`docs/AUDIO.md`). |
| `git push` asks for a password | Use the browser sign-in, or a personal access token (step 3). |
| Page changes do not appear | Hard refresh (Ctrl+Shift+R). Check the latest deployment on Vercel is "Ready". |
| `git status` shows `node_modules` | Do not commit. Check `.gitignore` is in the project folder and unchanged. |

## 10. Keeping it safe
- **Your CV contains your phone number** (and the PDF is downloadable by anyone, and can be found by search engines once the site is public). That is your decision, but if you would rather not publish it, export a version without the number and replace `public/documents/Srijeeta_Dutta_CV.pdf`.
- Never commit `.env` files, passwords or tokens. Only `.env.example` (blank values) is meant for git.
- Run `npm audit` now and then, and `npm update` carefully (check `npm run build` afterwards).
- Your email address appears on the site as plain text so people can contact you, which means spam bots can find it. That is a deliberate trade-off; the contact form is the alternative.
