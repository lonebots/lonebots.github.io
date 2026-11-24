# AGENTS.md

Personal portfolio and writing site for Jishnu Suresh (`lonebots`). It is a React single-page application deployed to GitHub Pages at https://lonebots.github.io.

## Tech stack

| Layer      | Choice                                                            |
| ---------- | ----------------------------------------------------------------- |
| Framework  | React 18 with Create React App / `react-scripts` 5                |
| Routing    | React Router v6 with `BrowserRouter`                              |
| Styling    | Tailwind CSS v3, theme CSS variables, `@tailwindcss/typography`   |
| Icons      | Material UI v4 icons                                              |
| Content    | Static portfolio data in `src/portfolio.js`                       |
| Writing    | Markdown posts in `src/blog/*/post.md`, parsed with `gray-matter` |
| Markdown   | `react-markdown` with `remark-gfm`                                |
| SEO        | Canonicals, Open Graph, Twitter tags, RSS, sitemap, JSON-LD       |
| CMS        | Decap CMS scaffold at `/admin/`                                   |
| Deployment | GitHub Actions and GitHub Pages                                   |

There is no application backend or test runner. Testing libraries exist as dependencies but no spec suite is configured.

## Repository layout

```text
public/
  index.html                 Base page metadata
  404.html                   GitHub Pages SPA fallback
  feed.xml                   Generated RSS feed
  sitemap.xml                Generated sitemap
  og-image.png               Common social preview image
  admin/                     Decap CMS entry point and configuration
  blog/                      Generated post HTML and copied assets

scripts/
  configure-site.js          Rewrites deployment URLs and robots.txt
  generate-blog.js           Generates blog data, SEO HTML, assets, and RSS
  generate-sitemap.js        Generates sitemap URLs

src/
  App.js                     Route shell
  index.js                   BrowserRouter and theme bootstrap
  index.css                  Global styles and theme variables
  portfolio.js               Header, profile, projects, experience, skills, contact
  blog/*/post.md             Markdown article sources
  generated/blog.js          Generated blog data; do not edit manually
  components/                Pages and reusable UI
  contexts/theme.js          Theme state and localStorage persistence
  hooks/useSchema.js         JSON-LD lifecycle hook
  utils/seo.js               Shared page title and social metadata helper
  utils/schemas.js           JSON-LD builders
  utils/blog.js              Blog sorting, filtering, and read-time helpers
```

Most edits belong in `src/portfolio.js`, `src/blog/*/post.md`, or `src/components/`.

## Routes

| Route             | Page               |
| ----------------- | ------------------ |
| `/`               | About              |
| `/projects`       | Projects list      |
| `/projects/:slug` | Project detail     |
| `/blogs`          | Writing archive    |
| `/blogs/:slug`    | Individual article |

Legacy `/blog` and `/blog/:slug` routes redirect to `/blogs` and `/blogs/:slug`.

Legacy `/works` and `/works/:slug` routes redirect to `/projects` and `/projects/:slug`.

The site uses `BrowserRouter`, not `HashRouter`. GitHub Pages routes require `public/404.html` to store the original path and redirect back to the app through `sessionStorage`.

## Portfolio content

Edit `src/portfolio.js`.

Exports:

- `header`
- `about`
- `projects`
- `skills`
- `contact`
- `experiences`

The About page displays profile content, Experience rows, and recent Writing rows.

Project content uses `slug`, `name`, `descriptionSmall`, `description`, `stack`, `sourceCode`, and `livePreview`.

Experience content uses `company`, `url`, `role`, `year_from`, `month_from`, `year_to`, `month_to`, and `description`.

## Blog content

Create a folder and article:

```text
src/blog/<slug>/post.md
```

Required frontmatter:

```yaml
---
title: Article Title
slug: article-slug
date: 2026-11-24
updated:
draft: false
excerpt: Short article summary.
tags: [engineering, robotics]
---
```

Optional frontmatter:

- `updated`: updated date
- `cover`: cover/asset reference
- `draft: true`: hides the post

Local image references should be relative to `post.md`:

```md
![Description](diagram.png)
```

The blog generator:

- Validates required frontmatter
- Skips drafts
- Copies image assets to `public/blogs/<slug>/`
- Rewrites relative Markdown links
- Writes `src/generated/blog.js`
- Generates per-post SEO HTML at `public/blogs/<slug>/index.html`
- Generates `public/feed.xml`

Never edit `src/generated/blog.js` or generated files under `public/blogs/` manually.

## Blog behavior

- Posts are sorted newest first.
- The archive supports tag filtering with `?tag=<tag>`.
- The archive supports client-side paging through `?page=<number>`.
- A single post generates an H2/H3 section index.
- The section index is fixed outside the 760px content column at wide viewport widths.
- Posts without headings render normally in the full content column.
- Markdown section IDs are generated from heading text.

## CMS

The Decap CMS scaffold is in `public/admin/`.

- CMS URL: `/admin/`
- Collections: Writing posts
- Storage: GitHub repository
- Editorial workflow: enabled
- Media target: `src/blog/<slug>/`
- Public media path: `/blogs/<slug>/`

GitHub authentication for Decap requires an OAuth provider or compatible hosted authentication service. GitHub Pages itself cannot provide CMS login.

## Styling system

Styling uses Tailwind utility classes in JSX. There are no per-component CSS files.

Theme CSS variables are declared in `src/index.css` and mapped in `tailwind.config.js`:

- `bg`
- `bg-alt`
- `fg`
- `fg-alt`
- `fg-muted`
- `primary`
- `primary-hover`
- `border`

The Tailwind design tokens include:

- Shell widths: `max-w-shell`, `w-shell`
- Reading width: `max-w-post-shell`
- Post index width: `w-index`
- Shared text sizes: `text-body`, `text-small`, `text-meta`, `text-h1`, `text-h2`, `text-post`
- Custom breakpoints: `mobile` and `index`
- Shared list grid: `grid-cols-list`

Prefer existing semantic design tokens over arbitrary bracket values such as `text-[1.05rem]`, `w-[760px]`, or `grid-cols-[...]`.

Keep sections visually minimal. Avoid unnecessary borders, rules, cards, and repeated separators.

## Page layout

- Header and content share the 760px shell.
- Header contains the Jishnu Suresh name, About, Projects, Writing, and theme toggle.
- About page shows the profile image, intro, Experience, and recent Writing.
- Projects page lists projects without heavy cards or horizontal separators.
- Project detail pages use the project name and content.
- Writing page uses compact rows and pagination.
- Post pages use the 760px content column with H2/H3 index outside on sufficiently wide screens.
- Footer uses the same 760px shell and no decorative top border.

The portrait source is `src/components/Access/avatar-original-rounded.png`. It is displayed as a 144px circular image, with the original subject aligned evenly inside.

## SEO

Title pattern:

```text
{Page Title} | Jishnu Suresh
```

Examples:

- `About | Jishnu Suresh`
- `Projects | Jishnu Suresh`
- `Writing | Jishnu Suresh`
- `<Article Title> | Jishnu Suresh`
- `<Project Name> | Jishnu Suresh`

Descriptions must be properly cased and sentence-complete. Do not lowercase names or descriptions globally.

Shared metadata helper:

- `src/utils/seo.js`
- Sets document title
- Sets canonical URL
- Sets description
- Sets Open Graph type, title, description, URL, and image
- Sets Twitter title, description, and image

JSON-LD helpers:

- `src/utils/schemas.js`
- `src/hooks/useSchema.js`

Page-specific structured data:

- About: Person
- Projects list: CollectionPage
- Project detail: SoftwareApplication
- Writing list: CollectionPage
- Individual posts: BlogPosting

Use the common social image `/og-image.png` unless a future post-specific override is deliberately implemented.

Post canonical URLs use:

```text
https://<site>/blogs/<slug>/
```

The RSS feed is generated at `public/feed.xml`.
The sitemap is generated at `public/sitemap.xml`.
The sitemap contains clean routes, not HashRouter URLs.

## Build and environment

Environment file:

```text
.env
REACT_APP_SITE_URL=https://lonebots.github.io
```

Use `env.example` as the template.

`REACT_APP_SITE_URL` is required for the build.

The configure script injects it into:

- `package.json` `homepage`
- `public/robots.txt`
- Generated canonical and social URLs

For local development, the usual value is `http://localhost:3000`.

## Commands

| Command                 | Purpose                                                            |
| ----------------------- | ------------------------------------------------------------------ |
| `npm start`             | Start React development server on port 3000                        |
| `npm run dev`           | Generate blog output, then start development server                |
| `npm run build`         | Configure site, generate blog/RSS/SEO, generate sitemap, and build |
| `npm run configure`     | Run configure plus blog and sitemap generators                     |
| `npm run generate-blog` | Regenerate blog data, asset copies, SEO HTML, and RSS              |
| `npm run sitemap`       | Regenerate `public/sitemap.xml`                                    |
| `npm run lint`          | Run ESLint                                                         |
| `npm run lint` | Generates blog data first, then runs ESLint |
| `npm run format`        | Format committed source files with Prettier                        |
| `npm run analyze`       | Inspect production bundle source maps                              |
| `npm run deploy`        | Run legacy `gh-pages` deployment                                   |

Lockfile: `package-lock.json`. Use npm, not yarn or pnpm.

## Deployment

GitHub Actions builds and deploys the site to GitHub Pages.

- Pull requests to `main` run CI lint/build.
- Pushes to `main` can deploy through the Pages workflow.
- `public/404.html` supplies the SPA deep-link fallback.
- Do not manually deploy or commit unless explicitly requested.

## Conventions

- Use functional React components and default exports.
- Use stable React keys: project slug, post slug, tag, or experience identity.
- Use `_blank` with `rel="noreferrer"` for external links.
- Use `NavLink` for active navigation states.
- Use `useEffect` for document title and page metadata.
- Use `useSchema` for JSON-LD lifecycle updates.
- Use Tailwind design tokens and avoid arbitrary bracket classes.
- Keep routes and visible labels consistent:
  - Project UI = Projects
  - Employment UI = Experience
  - Article UI = Writing
- Preserve `/works` redirects for existing external links and bookmarks.
- Do not commit generated files by hand.

## Validation

After non-trivial code changes:

1. Run `npm run lint`.
2. Run `npm run build`.
3. For UI work, verify desktop and mobile widths.
4. For route or SEO work, verify direct source responses at `/`, `/projects/`, `/projects/:slug/`, `/blogs/`, and `/blogs/:slug/`.
5. For blog changes, run `npm run generate-blog` and verify RSS/sitemap output.

## Agent operating rules

1. Read this file at the start of every task.
2. Verify behavior against implementation when documentation differs.
3. Make focused changes; do not refactor unrelated code.
4. Match existing Tailwind and component patterns.
5. Update this file whenever routing, content models, deployment, theming, SEO, or build workflows change.
6. Do not commit or deploy unless explicitly asked.
7. Do not invent environment variables or services.
8. Keep the repository source of truth accurate.
