# Styling and theming

Plain CSS only — no Sass, CSS modules, or styled-components.

## Theme system

**State:** `ThemeContext` (`src/contexts/theme.js`) holds `[{ themeName, toggleTheme }]`.

**Initialization order:**

1. If `localStorage.themeName` exists → use it (user manually toggled before).
2. Else → follow `prefers-color-scheme: dark` and listen for changes.

**Application:** `App.js` sets `className={`${themeName} app`}` on the root div. All theme colors flow from CSS variables defined on `.light` and `.dark` in `App.css`.

| Token           | Light     | Dark      |
| --------------- | --------- | --------- |
| `--clr-bg`      | `#fcfcfc` | `#0d1117` |
| `--clr-primary` | `#515390` | `#90a0d9` |
| `--clr-fg`      | `#555`    | `#bdbddd` |

Accent color `#515390` also appears in the loading spinner (`public/index.html`) and GitHub calendar (`Github.js`).

**Persistence:** Toggle writes `localStorage.themeName`. A prior bug fix (commit `8895a39`) ensured refresh respects stored preference instead of resetting to system theme.

## Loading screen

`public/index.html` embeds an inline SVG spinner inside `#root` before React mounts. Inline script `setLoadTheme()` applies `light` or `dark` to `#loader` using the same localStorage / system preference logic as `ThemeContext`.

When React hydrates, it replaces `#root` contents — the loader disappears after first paint.

## Layout

- **Max content width:** `800px` on `main` (`App.css`).
- **Font:** Poppins (loaded in `index.html` and duplicated import in `App.css`).
- **Responsive breakpoint:** `600px` — mobile nav becomes full-screen overlay; hamburger toggles `.nav__list` via inline `display: flex`.

## Shared utility classes (`App.css`)

Reused across components:

- `.center`, `.section`, `.section__title`
- `.link`, `.link--nav`, `.link--icon`
- `.btn`, `.btn--outline`, `.btn--plain`, `.btn--icon`

Component CSS files add layout-specific rules and occasionally override tokens (e.g. `.about__desc` font weight).

## Material UI usage

Only `@material-ui/icons` is used — no MUI layout components except `Grid` wrapper in `Github.js`. Icons inherit color from parent `.link--icon` rules.

## Making theme changes

1. Adjust CSS variables in `.light` / `.dark` blocks in `App.css`.
2. Update hardcoded colors in `public/index.html` (loader) and `Github.js` (calendar) if they should stay in sync.
3. Test both themes and a fresh visit (no localStorage) vs. toggled preference.
