# Content model

All user-facing copy and links live in `src/portfolio.js`. Components import named exports; there is no runtime fetching or CMS.

## Exports

### `header`

| Field      | Used by  | Notes                                                                                                    |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `homepage` | `Header` | If set, logo links here. Currently `https://jishnusuresh.me/` (custom domain, not the GitHub Pages URL). |
| `title`    | `Header` | Fallback text when `homepage` is empty. Logo image is preferred when `homepage` is set.                  |

### `about`

| Field                                               | Used by                              | Notes                                                                                                                                                |
| --------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `photo`                                             | `Header`                             | Imported image from `components/Access/lonebots_logo.png`.                                                                                           |
| `fname`, `lname`, `role`, `nickname`, `description` | Mostly unused in current `About.js`  | Bio text is hard-coded in the component; these fields are legacy/template leftovers except `fname` (greeting) and `social`/`resume` (navbar/footer). |
| `resume`                                            | `Navbar`                             | Shows Resume nav link when truthy.                                                                                                                   |
| `social`                                            | `Footer/Social`, `About` (commented) | `github`, `linkedin`, `instagram`, `twitter` URLs.                                                                                                   |

### `projects`

Array of project objects rendered on `/works` by `Projects` → `ProjectContainer`.

| Field         | Required | Notes                                                                                              |
| ------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `name`        | yes      | Heading                                                                                            |
| `description` | yes      | Body copy                                                                                          |
| `stack`       | optional | String array → tag list                                                                            |
| `sourceCode`  | optional | GitHub icon link                                                                                   |
| `livePreview` | optional | Launch icon link. **Do not use `'_'`** — it is truthy and renders a broken link. Omit or use `''`. |

If `projects.length === 0`, the Projects route renders `null` (blank page). Navbar Home link is also hidden (see visibility quirk below).

### `skills`

String array. `Skills` component exists but is **commented out** in `About.js`. Still affects navbar: Works link is shown only when `skills.length > 0`.

### `contact`

| Field       | Used by                         | Notes                                                                                  |
| ----------- | ------------------------------- | -------------------------------------------------------------------------------------- |
| `email`     | `Navbar`, `Contact` (unmounted) | Navbar Blog link is gated on `contact.email` being set — not on a dedicated blog flag. |
| `blog`      | `Navbar`                        | Hashnode URL.                                                                          |
| `know_more` | `Projects`                      | "explore more projects?" button at bottom of Works page.                               |

`Contact` section component is implemented but **not imported in `App.js`**.

## Conditional rendering map

```
projects.length > 0  →  Navbar "Home" link (route is actually About, not projects)
skills.length > 0    →  Navbar "Works" link (route is Projects, not skills)
contact.email         →  Navbar "Blog" link
about.resume          →  Navbar "Resume" link
projects.length > 0  →  /works page content (Projects component)
```

These conditions come from an earlier template layout and do not always match the current information architecture. When changing nav behavior, check all four gates above.

## Assets

Profile images live in `src/components/Access/`:

- `lonebots_logo.png` — active header logo (via `portfolio.js`)
- `avatar.png`, `avatar_color.png`, `readme-img.png` — present but unused in current code

Favicon: `public/logo.png`.

Adding a new image: place under `Access/` (or `public/` for static URLs), import in `portfolio.js` if used in JS.

## GitHub calendar

`Github.js` hardcodes username `lonebots` for `react-github-calendar`. It is only rendered on the Works page. Changing GitHub username requires editing the component, not `portfolio.js`.
