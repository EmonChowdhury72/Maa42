# Maa42 v1.0.0-RC1 · Corporate website

This standalone Astro project comes from commit `b87bd37ed306749fbfc77c551e5f42ea2413d6ad`. The ZIP has one project root, `Maa42-v1.0.0-RC1-Source\`. Use that folder for npm, Git and Vercel. It contains `package.json`, `package-lock.json`, `astro.config.mjs` and `vercel.json`.

**Release status** — RC1 is for protected review. Privacy, terms, medical disclaimer and safety copy still require approval. Keep public promotion on hold until the owners approve content, security, operations and the final release. A deployment can expose draft pages even when a search engine is told to ignore them.

## 1. Prepare Windows

Install the Windows x64 version of Node.js 24 LTS with npm 11. Open a new Windows PowerShell or PowerShell 7 window. The `.cmd` suffix uses the Windows executable wrapper without changing your execution policy. Internet access to the npm registry is required for the first installation.

No Python, database, external font service, account, API key or `.env` file is needed to build or preview the site. No environment template is required. The only optional local port setting is described below.

## 2. Extract and install

Save the ZIP in Downloads. If the target directory already exists, choose a new extraction directory to avoid mixing versions. Use a short local path outside synchronized folders. Run these commands in the same PowerShell window.

```powershell
$ErrorActionPreference = 'Stop'
$name = 'Maa42-v1.0.0-RC1-Source'
$zip = Join-Path $HOME "Downloads\$name.zip"
$parent = Join-Path $HOME 'Maa42-Releases'
$root = Join-Path $parent $name
Get-FileHash -Algorithm SHA256 -LiteralPath $zip
if (Test-Path -LiteralPath $root) { throw "Choose an empty target for $root" }
New-Item -ItemType Directory -Force -Path $parent | Out-Null
Expand-Archive -LiteralPath $zip -DestinationPath $parent
Set-Location -LiteralPath $root
Get-Location
Get-Item package.json, package-lock.json, astro.config.mjs, vercel.json
node.exe --version
npm.cmd --version
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed' }
```

Compare the hash to the supplied SHA-256 before use. If you extracted using Windows Explorer, enter the inner directory containing `package.json`. Do not run npm one directory above it. Keep the lockfile and optional platform dependencies.

## 3. Build and run locally

```powershell
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
Get-Item .\artifacts\rc1\web\index.html, .\.vercel\output\config.json
npm.cmd run preview
```

Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/) in the browser. Stop with Ctrl+C. If port 3000 is busy, set `$env:MAA_PORT = '3210'` before running the preview, then browse to port 3210. The preview validates the generated files and binds to loopback. For live editing use `npm.cmd run dev` and open the local address printed by Astro. Rebuild before final review.

From another window, while the preview is running on port 3000, these checks should return a healthy version, 200, 404 and 405 in order.

```powershell
curl.exe -sS http://127.0.0.1:3000/healthz
curl.exe -s -o NUL -w "%{http_code}\n" http://127.0.0.1:3000/contact
curl.exe -s -o NUL -w "%{http_code}\n" http://127.0.0.1:3000/professionals/signup
curl.exe -s -o NUL -w "%{http_code}\n" -X POST http://127.0.0.1:3000/contact
```

## 4. Manual Vercel deployment from PowerShell

The local build never uploads files. Only run the following steps with permission to create a deployment. A GitHub push is unnecessary. Use a **separate corporate project** with Node 24, the project root above and no production domain attached during review. Choose the Other framework preset. Leave output directory overrides unset. The project generates Vercel Build Output API v3 in `.vercel/output`. Keep `.vercel/project.json` private.

1. In Vercel, confirm the intended account, project and access controls. Require authentication for previews and disable public sharing. If access control is unavailable, keep review local. Do not link the maternal application or a live website project.
2. In the project root, sign in and link to the intended project. Check the selected team and project carefully. The CLI can be run through npx without installing it globally.

```powershell
npx.cmd vercel@latest login
if ($LASTEXITCODE -ne 0) { throw 'Login failed' }
npx.cmd vercel@latest link
if ($LASTEXITCODE -ne 0) { throw 'Link failed' }
```

3. Build a protected preview and upload only the prebuilt Vercel output. This step creates a real remote preview. Authentication is enforced in Vercel. The preview build also adds a noindex header and disallows crawling.

```powershell
npm.cmd run build:preview
if ($LASTEXITCODE -ne 0) { throw 'Preview build failed' }
npx.cmd vercel@latest deploy --prebuilt
```

4. Verify that signed-out visitors cannot access the preview. Sign in and check home, contact, product, professionals, research, trust pages and a missing route. Confirm the legacy path `/professionals/medical-students` redirects to `/professionals/students`. Verify there is no applicant login, evidence upload, beta launch link or inquiry form. Inspect email drafts without sending sensitive data.
5. **Only after separate approval for public release**, review the linked production domains, establish a safe rollback deployment, and rebuild the approved source. Do not promote the crawler-blocked preview artifact. The following command targets production and can change live traffic.

```powershell
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw 'Install failed' }
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Production build failed' }
npx.cmd vercel@latest deploy --prebuilt --prod
```

Confirm the domain, HTTPS, canonical links, redirects, robots, sitemap and headers after deployment. Roll back in Vercel to the previously verified safe deployment if any safety or routing check fails. No DNS or account configuration is embedded in the project.

## Source and deployment boundaries

- `src/` contains the English public routes, components, layouts, content and styles. `public/` contains the retained logos and images. `fonts/` contains all 29 WOFF2 files used in RC1, local CSS and licenses.
- `release/` contains build checks, local serving and the Vercel adapter. `npm run build:rc` is an alias for `npm run build`. The site has 29 distinct pages and one historical alias. The four draft trust pages are omitted from the 25-entry sitemap.
- `artifacts/rc1/` is generated for local verification. `.vercel/output/` is regenerated for deployment with route-specific security headers, redirects and static error handling. Never serve the source folder. Do not commit either output or any credentials.
- This distribution selects the corporate branches from RC1, vendors the exact font assets and trims development dependencies. It omits the internal design playground, private records, test forms, Django service and all credential workflows. The only contact handoff is the approved public mailto address. The maternal app and MaterniBot data are outside this project.
- `vercel.json` defines the install and build commands for a source-based build. The manual prebuilt procedure above is sufficient. If using Git later, ensure the project root is the directory containing `vercel.json` and disable automatic publication until approved. Check `git status` before any manual commit.
