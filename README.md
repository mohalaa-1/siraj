# Siraj — سراج | Educational platform MVP

Arabic-first bilingual demo for a presentation. All accounts, prices, profiles, ratings, testimonials and learning material are sample data. No payments, external authentication, or backend are connected.

## 1. Quick presentation (no npm, no installation)

Extract the ZIP to a normal folder. Double-click **Siraj-Demo.html** in Microsoft Edge, Chrome or another modern browser. This is a self-contained snapshot of the React app: CSS, JavaScript and official logo are embedded. If the browser restricts storage on local files, use option 2. Browser storage is tied to the same file/origin and browser profile; it is not synchronized between the standalone file, localhost and Vite.

## 2. Recommended local server (Node.js installed; no npm packages needed)

On Windows double-click `START-SIRAJ-WINDOWS.cmd`, or open a terminal in the extracted Siraj folder and run:

```powershell
node serve-preview.mjs
```

Open http://127.0.0.1:4173 in your browser. The preview server binds only to localhost. To stop it, close the server terminal or press Ctrl+C. If port 4173 is busy, set `$env:PORT=4174` in PowerShell before starting and use the new port manually.

Python alternative from the extracted project root:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory preview
```

## 3. Editable React/Vite source (internet required for initial npm install)

Install Node.js LTS. In a terminal at the project root:

```powershell
cd apps/web
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). To build and serve the production output locally:

```powershell
npm run build
npm run preview
```

The `apps/web` source uses React 18, React Router 6 and Lucide React, with separate CSS, components, pages, utility functions, mock data and storage service. Vite dependencies were not available in the creation environment, so actual npm install and Vite build remain to be verified on an internet-connected machine. The included offline demo uses a locally available React 16 distribution plus a small hash-router and SVG icon compatibility implementation. It uses system typography offline; the standard Vite source requests Cairo and Inter (with system fallback). Do not deploy the compatibility preview as a production app.

## 4. Demo accounts

On the login page, click Student, Teacher or Admin to sign in instantly, or enter these credentials manually. All accounts use `Siraj123!`.

| Role | Email |
|---|---|
| Student | student@siraj.demo |
| Teacher | teacher@siraj.demo |
| Admin | admin@siraj.demo |

New local Student and Teacher registrations also use the shared demo password. Public registration intentionally excludes administrators. This is not real security; do not enter sensitive information or reuse actual credentials.

## 5. Suggested live presentation (about 4–6 minutes)

1. Start on Arabic homepage. Show the official logo, categories and featured courses.
2. Open Courses; demonstrate search, category filters and details.
3. Sign in as Student. Open Web Development Essentials, enroll (no charge), mark a lesson complete and show dashboard progress at 33%.
4. Log out, sign in as Teacher, select Create course. Fill Arabic title and description, optionally English translations, price, duration, and at least one lesson title/body. Save and open Courses to show the new listing.
5. Log out, sign in as Admin. Show enrollment, statistics and course management. Course deletion removes its enrollments.
6. Switch to English and show the LTR layout. Resize to mobile to show responsive design.

Changes persist in the browser's localStorage when the browser permits storage. To reset the demo, clear localStorage for the current page/origin (key `siraj.mvp.v1`) using browser developer tools, then reload. Use a fresh browser profile if you need a clean presentation.

## 6. Source map

```
apps/web/
  index.html
  public/images/siraj-logo.png
  src/
    App.jsx, main.jsx
    components/       # Navbar, Footer, Sidebar, CourseCard, TeacherCard, StatCard, common
    pages/            # Public, auth, marketplace, details, dashboards and learning
    data/mockData.js
    scripts/          # constants, helpers, utilities
    services/storageService.js
    styles/           # variables, global, typography, layout, components, responsive
preview/              # Prebuilt dependency-free modular local preview
Siraj-Demo.html        # Self-contained offline presentation snapshot
serve-preview.mjs      # No-dependency localhost server
START-SIRAJ-WINDOWS.cmd
PROJECT_STATUS.md
TEST_RESULTS.json
```

## 7. Updating the offline snapshot

The normal source workflow is Vite. Offline build helper scripts are supplied in `tools/`; they require TypeScript (`npm install --no-save typescript` at root if needed). Run `node tools/build-offline.cjs` and `node tools/build-standalone.cjs` to regenerate the two preview artifacts after source changes. The browser smoke script requires Python Playwright and a Chromium installation (adjust executable path for your machine); the included recorded test used the standalone page in a restricted environment with injected storage.
