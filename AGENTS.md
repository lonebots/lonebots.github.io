# AGENTS.md

Personal portfolio site for Jishnu Suresh (`lonebots`). React SPA deployed to GitHub Pages at [lonebots.github.io](https://lonebots.github.io), with a custom domain at [jishnusuresh.me](https://jishnusuresh.me).

## Tech stack

| Layer     | Choice                                            |
| --------- | ------------------------------------------------- |
| Framework | React 18 (Create React App via `react-scripts` 5) |
| Routing   | React Router v6 (`BrowserRouter`, two routes)     |
| UI        | Material UI v4 icons, plain CSS (no CSS-in-JS)    |
| Data      | Static config in `src/portfolio.js`               |
| Deploy    | `gh-pages` → `gh-pages` branch                    |

No backend, no env vars, no test suite (testing libs are unused dependencies).

## Repository layout

```
public/           Static assets (index.html, favicon)
src/
  portfolio.js    All site content (header, about, projects, skills, contact)
  App.js          Shell: Header, routed content, Footer
  index.js        BrowserRouter + ThemeProvider bootstrap
  contexts/       ThemeContext (light/dark)
  components/     One folder per UI section; co-located .css files
    Access/       Profile images (imported by portfolio.js)
```

Most edits are either **content** (`portfolio.js`) or **presentation** (`components/*`, `App.css`).

## Architecture

```
index.js
  └─ BrowserRouter
       └─ ThemeProvider (localStorage + prefers-color-scheme)
            └─ App
                 ├─ Header (logo + Navbar)
                 ├─ Routes
                 │    ├─ /       → About
                 │    └─ /works  → Projects (+ GitHub contribution calendar)
                 └─ Footer (copyright + social links)
```

- **Content vs UI:** `portfolio.js` exports `header`, `about`, `projects`, `skills`, `contact`. Components import what they need. Empty arrays or missing optional fields hide related UI (see `docs/content-model.md`).
- **Theming:** `themeName` (`light` | `dark`) is applied as a class on `.app`. CSS custom properties in `App.css` drive colors. `public/index.html` mirrors theme logic for the loading spinner.
- **Routing:** Client-side only. Direct navigation to `/works` on GitHub Pages may 404 unless a SPA fallback is added (see `docs/deployment.md`).

## Commands

| Command                          | Purpose                                    |
| -------------------------------- | ------------------------------------------ |
| `yarn start` / `npm start`       | Dev server (port 3000)                     |
| `yarn build` / `npm run build`   | Production build → `build/`                |
| `yarn deploy` / `npm run deploy` | Build + push to `gh-pages` branch          |
| `yarn lint` / `npm run lint`     | ESLint (requires local config — see below) |
| `yarn format` / `npm run format` | Prettier write                             |

Lockfile is **yarn** (`yarn.lock`). Either package manager works; prefer yarn when available.

## Workflows

### Change site content

Edit `src/portfolio.js`. Rebuild or refresh dev server. No CMS or API.

### Change layout or styling

Edit the relevant component under `src/components/` and its `.css`. Shared tokens and utility classes live in `src/App.css`; global resets in `src/index.css`.

### Deploy

From the branch you intend to ship (typically `main`):

```bash
yarn deploy   # runs predeploy → build, then gh-pages -d build
```

Pushes static files to the `gh-pages` branch. GitHub Pages serves that branch for `lonebots.github.io`.

### Branching

`main` is the default branch. Feature work happens on topic branches (e.g. `design-rewamp-2.0`). Merge via PR before deploy.

## Conventions

- **Components:** Functional components, default exports, PropTypes only where used (`ThemeProvider`).
- **CSS:** BEM-ish naming (`about__desc`, `project__stack`). Theme via `.light` / `.dark` on `.app`.
- **Links:** External links use `target='__blank'` (double underscore — existing pattern).
- **Keys:** `uniqid()` for list keys (existing pattern; not ideal but consistent).
- **Icons:** `@material-ui/icons` (v4 API).
- **Document title:** Set in `useEffect` inside route components (`About`, `Projects`).

## Constraints and caveats

1. **ESLint / Prettier configs are gitignored** (`.eslintrc.json`, `.prettierrc.json`, etc.). `npm run lint` fails without a local config. Scripts and devDependencies assume Airbnb + Prettier setup.
2. **Legacy React entry:** `index.js` uses `react-dom` `render()`, not `createRoot()`.
3. **Unused code:** `Contact`, `ScrollToTop`, and `Skills` exist but are not mounted in `App.js` (`Skills` is also commented out in `About.js`). `react-parallax-tilt` is listed in `package.json` but unused.
4. **Navbar visibility logic:** Home link checks `projects.length`; Works link checks `skills.length` — not the sections they actually render. Both arrays are populated today, so nav works, but clearing `skills` would hide Works even with projects present.
5. **Missing live preview:** `livePreview: '_'` in `portfolio.js` is truthy; `ProjectContainer` renders a broken launch icon. Use `''` or omit the field instead.
6. **No CI:** No GitHub Actions. Build and deploy are manual.
7. **No tests:** Do not expect a test runner or spec files.

## Agent operating rules

1. **Read this file** at the start of every task.
2. **Read relevant `docs/`** before touching unfamiliar areas (content model, theming, deployment).
3. **Verify against code** when docs and implementation disagree; update docs after confirming behavior.
4. **Minimal diffs:** Match existing patterns. Do not refactor unrelated code or add abstractions.
5. **Content changes** → `portfolio.js`. **UI changes** → components + CSS. Avoid cross-cutting edits.
6. **Test:** Run `npm run build` (or `yarn build`) after non-trivial changes. Run lint/format only if local configs exist.
7. **Update docs** when you discover new constraints, change routing/deployment/theming, or alter the content model.
8. **Do not commit** unless explicitly asked. **Do not deploy** unless explicitly asked.
9. **Do not invent** requirements, env vars, APIs, or CI jobs that are not in the repo.

## Deep-dive docs

| Doc                                                        | Topics                                                |
| ---------------------------------------------------------- | ----------------------------------------------------- |
| [docs/content-model.md](docs/content-model.md)             | `portfolio.js` schema, conditional rendering, assets  |
| [docs/styling-and-theming.md](docs/styling-and-theming.md) | CSS variables, theme persistence, loading screen      |
| [docs/deployment.md](docs/deployment.md)                   | GitHub Pages, `homepage`, gh-pages branch             |
| [docs/development-tooling.md](docs/development-tooling.md) | ESLint/Prettier gitignore, browserslist, dependencies |
