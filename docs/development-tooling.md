# Development tooling

## Package manager

`yarn.lock` is committed. Use **yarn** when available; **npm** also works (verified for `build`).

Node version is not pinned in-repo (`.node-version` is gitignored).

## Scripts

| Script                 | Underlying command                              | Notes                                                                                                                               |
| ---------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---- | --- | ----- | ------------------------------ |
| `start`                | `react-scripts start`                           | Webpack dev server, HMR                                                                                                             |
| `build`                | `react-scripts build`                           | Fails on ESLint errors **only if** ESLint config extends CRA defaults with errors-as-fail — currently no config in repo             |
| `eject`                | `react-scripts --openssl-legacy-provider eject` | `--openssl-legacy-provider` suggests OpenSSL 3 compatibility on some Node versions. Avoid ejecting unless necessary — irreversible. |
| `lint`                 | `eslint .`                                      | **Broken out of the box** — see below                                                                                               |
| `format`               | `prettier --write "\*_/_.+(js                   | jsx                                                                                                                                 | json | css | md)"` | Requires local Prettier config |
| `predeploy` / `deploy` | build + `gh-pages -d build`                     | See [deployment.md](deployment.md)                                                                                                  |

## ESLint and Prettier (gitignored)

These paths are listed in `.gitignore`:

```
.eslintignore
.eslintrc.json
.node-version
.prettierignore
.prettierrc.json
```

`package.json` devDependencies imply **Airbnb** config with **Prettier** integration:

- `eslint-config-airbnb`
- `eslint-config-prettier`
- `eslint-plugin-prettier`
- `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-plugin-import`

Without local config files, `npm run lint` exits with "couldn't find a configuration file". Agents should not assume lint passes in CI — there is none.

To restore tooling locally, recreate configs matching the Airbnb + Prettier stack or run `npm init @eslint/config` and align with existing plugins.

## Browserslist

Defined in `package.json`. Build may warn that `caniuse-lite` data is stale:

```
npx update-browserslist-db@latest
```

Informational only; build still succeeds.

## Dependencies worth knowing

| Package                                   | Status                                             |
| ----------------------------------------- | -------------------------------------------------- |
| `react-github-calendar`                   | Active — Works page                                |
| `@material-ui/core`, `@material-ui/icons` | Icons + one `Grid` usage                           |
| `uniqid`                                  | List keys throughout                               |
| `react-parallax-tilt`                     | **Unused** — safe to remove in a dedicated cleanup |
| `@testing-library/*`                      | **Unused** — no test files exist                   |

## Build artifacts

`/build` is gitignored. Generated locally by `npm run build`; deployed to `gh-pages` by `deploy` script. Do not commit `build/`.

## Editor / agent tips

- No TypeScript — plain `.js` only.
- CRA hides Webpack config unless ejected. Do not add custom Webpack without ejecting or migrating off CRA.
- PropTypes is a dependency but barely used; new components follow the existing majority (no PropTypes) unless touching `ThemeProvider`-style shared APIs.
