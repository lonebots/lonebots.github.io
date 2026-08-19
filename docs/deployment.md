# Deployment

Static site hosted on **GitHub Pages** from the **`gh-pages` branch**.

## Configuration

`package.json`:

```json
"homepage": "https://lonebots.github.io"
```

CRA uses this for asset paths in production builds. Build output assumes hosting at domain root (`/`).

## Deploy command

```bash
yarn deploy
# equivalent: npm run deploy
```

Runs:

1. `predeploy` → `npm run build` → outputs to `build/`
2. `deploy` → `gh-pages -d build` → force-pushes `build/` contents to `gh-pages` branch

Requires push access to the repository. There is no CI pipeline — deploy is manual from a maintainer machine.

## Custom domain

`portfolio.js` links the header logo to `https://jishnusuresh.me/`. `public/index.html` OG tags also reference `jishnusuresh.me`.

No `CNAME` file is tracked in this repo or on the current `gh-pages` branch snapshot. Custom domain DNS is configured outside the codebase (GitHub Pages settings or DNS provider).

## SPA routing on GitHub Pages

The app uses `BrowserRouter` with routes:

- `/` — About
- `/works` — Projects

GitHub Pages serves static files. **Direct requests or refreshes on `/works` may return 404** unless:

- A `404.html` copy of `index.html` is added to `public/` (CRA copies it to `build/`), or
- The site switches to `HashRouter`.

In-app navigation via React Router works without extra config. Test hard refresh on `/works` after deploy if routing changes are made.

## What gets deployed

Only the `build/` folder contents land on `gh-pages` — not source, not `node_modules`. The deployed `index.html` on `origin/gh-pages` may lag behind `main` if deploy has not been run recently.

## Pre-deploy checklist

1. Build succeeds locally: `npm run build`
2. On intended release branch (usually `main`)
3. Spot-check `build/` with `npx serve -s build` if routing or asset paths changed
4. Run `yarn deploy` / `npm run deploy`
5. Verify live site after GitHub Pages propagation (~1–2 min)
