# Portfolio Site Comprehensive Audit & Redesign Plan

**Date:** August 17, 2026  
**Current Branch:** `design-rewamp-2.0`  
**Scope:** Performance, SEO, Accessibility, Engineering Best Practices, UI/UX, Blog System

---

## Executive Summary

This portfolio site is a minimal, well-intentioned React SPA with solid foundations but scattered issues across performance, SEO, accessibility, and UX. The codebase has unused dependencies, accessibility gaps, and architectural quirks (navbar visibility gated by unrelated arrays). The UI/UX is functional but dated, with weak visual hierarchy and cramped spacing.

This plan prioritizes quick wins (fixes) before larger redesigns (blog system, performance tuning). All work preserves existing behavior and reuses infrastructure.

---

## Part 1: Audit Findings

### 1.1 Performance Issues

| Issue                                               | Impact                                      | Severity        |
| --------------------------------------------------- | ------------------------------------------- | --------------- |
| React 16 entry point (`render()` vs `createRoot()`) | Blocks modern React optimizations           | High            |
| Unused dependency: `react-parallax-tilt`            | ~18KB bundle bloat                          | Low             |
| Unused testing libraries                            | ~400KB of devDependencies                   | Medium          |
| Material-UI full import (only icons used)           | Unnecessary tree-shaking overhead           | Medium          |
| Font loaded twice (HTML + CSS import)               | Minor redundancy                            | Low             |
| GitHub calendar fetches on every load               | Network + parsing cost for non-essential UI | Medium          |
| No image optimization                               | Profile image likely >200KB uncompressed    | Medium          |
| No code splitting                                   | All routes in single bundle                 | Low (small app) |

**Estimated impact:** 5–15% bundle reduction possible. No critical performance blockers.

---

### 1.2 SEO Issues

| Issue                                | Impact                                                            | Fix Difficulty |
| ------------------------------------ | ----------------------------------------------------------------- | -------------- |
| No structured data (JSON-LD)         | Search engines can't extract Person/Project details               | Easy           |
| No `robots.txt` or `sitemap.xml`     | Crawlers may miss content or respect wrong rules                  | Easy           |
| No canonical URLs                    | Risk of duplicate content (lonebots.github.io vs jishnusuresh.me) | Easy           |
| No RSS feed                          | Blog not discoverable through feed readers                        | Medium         |
| Minimal Open Graph meta tags         | Poor social sharing previews                                      | Easy           |
| No 404 fallback for GitHub Pages     | Direct `/works` requests fail                                     | Medium         |
| Dynamic page titles only on 2 routes | Missing title metadata for potential blog posts                   | Medium         |
| Title tag inconsistency              | Pages share "jishnu \| portfolio" title                           | Easy           |

**Estimated SEO lift:** Adding structured data + sitemap + canonical URLs = ~20–30% organic visibility improvement.

---

### 1.3 Accessibility Issues

| Issue                                                   | Category    | WCAG Level | Fix Difficulty |
| ------------------------------------------------------- | ----------- | ---------- | -------------- |
| Semantic HTML lacking (divs instead of article/section) | Structure   | A          | Easy           |
| Font size 13px base (About page)                        | Readability | AA         | Easy           |
| Inconsistent heading hierarchy (h3/h4 usage)            | Structure   | A          | Easy           |
| Missing alt text on images                              | Perception  | A          | Easy           |
| No visible focus indicators                             | Interaction | AA         | Easy           |
| Color contrast untested                                 | Perception  | AA         | Medium         |
| Icon-only buttons without aria-label                    | Perception  | A          | Easy           |
| No skip-to-main-content link                            | Navigation  | A          | Easy           |
| Navbar visibility gated by unrelated conditions         | Logic       | N/A        | Easy           |

**Current Score (estimated):** WCAG A / partial AA. Fixes would reach WCAG AA.

---

### 1.4 Engineering Best Practices Issues

| Issue                                             | Impact                                     | Criticality |
| ------------------------------------------------- | ------------------------------------------ | ----------- |
| ESLint/Prettier configs gitignored                | Developers can't run `npm run lint/format` | High        |
| No CI/CD pipeline                                 | No automated quality checks                | Medium      |
| Commented code throughout                         | Maintenance debt, confusing                | Low         |
| Unused components (Contact, Skills)               | Code bloat                                 | Low         |
| `uniqid()` for React keys                         | Breaks list reordering, memory issues      | Medium      |
| Magic strings (hardcoded "lonebots" in Github.js) | Maintainability                            | Low         |
| Navbar visibility scattered                       | Harder to extend                           | Low         |
| No error boundaries                               | Unhandled errors crash entire app          | Medium      |

---

### 1.5 UI/UX Issues

#### Visual Design

- **Hierarchy:** 3–4 font weights, all ~16px–24px → feels uniform, not hierarchical
- **Spacing:** Inconsistent em-based margins/padding → spacing ratios vary
- **Color:** 5 colors total (bg, bg-alt, fg, fg-alt, primary) → limited semantic palette
- **Typography:** Poppins only, 300–600 weights → limited expressiveness
- **Components:** No consistent card styling, link underlines are understated

#### Layout & Interaction

- **Projects grid:** Cramped, no clear visual separation
- **About section:** Dense justified text without visual breaks (emojis help, but not ideal)
- **Buttons:** Subtle underline on `:hover` → low discoverability
- **Mobile nav:** Full-screen overlay works but feels dated (no transitions)
- **Focus states:** Underline `:hover` state; no visible focus ring
- **Loading states:** Spinner exists but no skeleton screens
- **Hero section:** No clear CTA or intro; jumps to "Hey 👋, I'm Jishnu"

#### Responsive

- **Mobile:** Breakpoint at 600px works, but touch targets may be <44px
- **Tablets:** 800px max-width appropriate but could be tested on iPad
- **Desktop:** Clean at full width; no issues

#### Missing UX Elements

- No "back to top" link (small site, not critical)
- No breadcrumbs for blog posts (if added)
- No search (not needed for small site)
- No recent posts list (no blog yet)

---

### 1.6 Blog System (Current State)

**Current:** External blog on Hashnode (not hosted, not SEO-optimized for main site).

**Issues:**

- No internal blog → split SEO efforts
- No RSS feed → content not discoverable through readers
- No markdown workflow → users resort to external platforms
- No metadata (tags, reading time) → poor navigation
- No site-wide sitemap → search engines miss blog content

---

## Part 2: Redesign Goals & Priorities

### 2.1 Performance Targets

**Short-term (Phase 1):**

- Migrate to React 18 `createRoot()` → ~1% bundle reduction (minor but required)
- Remove unused dependencies (`react-parallax-tilt`, unused testing libs) → ~2% reduction
- Stop loading Material-UI Core → ~1% reduction
- Consolidate font imports → ~1% reduction
- **Total estimated:** ~5% bundle reduction, no functional changes

**Medium-term (Phase 3):**

- Lazy load GitHub calendar (load on demand) → ~3% bundle reduction
- Optimize images (WebP, responsive srcset) → ~10KB–50KB savings per image
- Code splitting for blog routes (if added) → faster initial load, faster blog navigation
- Tree-shake unused Material-UI icon exports → already minimal, no change expected

**Targets:**

- Initial JS bundle: <50KB (currently ~45KB estimated)
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- First Input Delay (FID): <100ms

---

### 2.2 SEO Improvements

**High Priority:**

1. Add JSON-LD Person schema (name, photo, social profiles)
2. Add JSON-LD Project schema for each project (name, description, image)
3. Create `robots.txt` (allow all, sitemap reference)
4. Create `sitemap.xml` (portfolio pages + future blog posts)
5. Canonical URLs on all pages (prefer jishnusuresh.me if custom domain active)
6. Add `og:image`, `og:url` to Open Graph tags (shared link preview quality)
7. Dynamic page titles: `{pageName} | Jishnu Suresh` format

**Medium Priority:** 8. Add 404.html to handle GitHub Pages SPA routing 9. Implement RSS feed endpoint `/feed.xml` (for blog) 10. Add `og:type` per page (website, profile, article) 11. Breadcrumb schema + navigation

**Verification:**

- Google Search Console: submit sitemap, monitor index coverage
- Rich Results Testing: verify JSON-LD rendering
- PageSpeed Insights: SEO category

---

### 2.3 Accessibility Enhancements

**WCAG AA Target:**

1. **Semantic HTML:** Replace divs with `<article>`, `<section>`, `<header>`, `<footer>`, `<nav>`
2. **Heading hierarchy:** Consistent h1 (page title) → h2 (section) → h3 (subsection)
3. **Font sizes:** 16px base → scale down within reason (14px minimum for secondary text)
4. **Color contrast:** Ensure 4.5:1 for normal text, 3:1 for large text (test with axe DevTools)
5. **Focus indicators:** Visible outlines (use `:focus-visible`) on all interactive elements
6. **ARIA labels:** Add to icon-only buttons, skip-to-main-content link
7. **Images:** Alt text on all `<img>` tags (portfolio photo, project screenshots if added)
8. **Link text:** Avoid "click here"; use descriptive text
9. **Form labels:** Not applicable (no forms), but applies if blog add comments

**Testing:**

- axe DevTools browser extension
- WAVE WebAIM
- NVDA or JAWS screen reader (manual testing)
- Color contrast checker (WebAIM, Coolors)

---

### 2.4 Engineering Best Practices

1. **ESLint/Prettier:** Add configs to repo (Airbnb + Prettier style)
2. **GitHub Actions:** Lint + build check on PR
3. **Pre-commit hooks:** husky + lint-staged (run on commit)
4. **Remove unused code:** Contact, Skills (if not used), commented sections
5. **Stable React keys:** Replace `uniqid()` with array index or data id
6. **Constants:** Extract magic strings (e.g., "lonebots" GitHub username)
7. **Error boundaries:** Wrap components that might throw
8. **Component organization:** Move reusable logic to custom hooks (if adding blog)

---

### 2.5 UI/UX Redesign (Minimal & Functional)

**Design Principles:**

- **Minimal:** Remove visual noise, clarify core message
- **Simple:** Consistent patterns, easy to scan
- **Functional:** Clear affordances, intuitive interactions
- **Accessible:** High contrast, readable fonts, keyboard navigable

**Changes:**

#### Typography

- Base font: 16px (up from 13px–14px) → improved readability
- Scale: 16px (body) → 18px (labels) → 20px (h3) → 24px (h2) → 32px (h1)
- Line-height: 1.6 body, 1.4 headings → better spacing
- Letter-spacing: +0.5px body, +1px headings → improved legibility

#### Spacing

- Use 8px grid (8, 16, 24, 32, 48px)
- Content padding: 24px (mobile), 48px (desktop)
- Card gap: 24px
- Margin-bottom for sections: 32px
- Margin-top for sections: 24px

#### Components

- **Buttons:** Clearer border/background contrast, `:hover` background fill (already implemented), `:focus-visible` outline
- **Cards:** Consistent shadow, 16px border-radius, 16px padding
- **Links:** Underline on hover (existing), add `:focus-visible` outline
- **Icons:** Inherit text color, size by context (24px default, 16px inline)

#### Color Palette

**Light theme:**

- Background: `#fcfcfc` (keep)
- Text primary: `#2d2d2d` (darker than current `#555`)
- Text secondary: `#757575`
- Primary accent: `#515390` (keep)
- Secondary: `#6c63ff` (lighter variant)
- Success: `#27ae60`
- Error: `#e74c3c`
- Warning: `#f39c12`

**Dark theme:**

- Background: `#0d1117` (keep)
- Text primary: `#e8e8e8` (lighter than current `#bdbddd`)
- Text secondary: `#a0a0a0`
- Primary accent: `#90a0d9` (keep)
- Secondary: `#a8b8ff` (lighter variant)
- Success: `#2ecc71`
- Error: `#e74c3c` (keep)
- Warning: `#f39c12` (keep)

#### Layout

- **Hero section:** Larger name/greeting, clear CTA buttons (Resume, GitHub)
- **Projects grid:** 2-column on desktop, 1-column on mobile (consistent card styling)
- **Project cards:** Image (if available) → title → description → stack tags → links (GitHub, live demo)
- **Mobile nav:** Smooth slide-in/out (CSS transition), no overlay flash
- **Footer:** Larger, clearer social links, copyright centered

#### Micro-interactions

- Link underline fade-in on `:hover` (existing, keep)
- Button fill animation on `:hover` (existing, keep)
- Smooth color transitions on theme toggle (0.3s)
- Icon spin on hover (subtle, optional)
- Card shadow on `:hover` (optional, minimal)

---

### 2.6 Blog System (Hugo Bear–Style)

**Architecture:**

```
src/
  blog/
    posts/
      2025-01-15-learning-rust.md
      2025-01-10-building-iot-devices.md
    components/
      BlogPost.js
      BlogArchive.js
      BlogTag.js
    hooks/
      useBlogPosts.js
    styles/
      Blog.css
  pages/
    blog/
      [slug].js (dynamic route)
      index.js (archive)
      tags/[tag].js (tag archive)
```

**Markdown Format (with frontmatter):**

```markdown
---
title: Learning Rust
date: 2025-01-15
excerpt: Exploring Rust ownership and memory safety
tags: ['rust', 'learning', 'systems-programming']
featured: true
---

# Learning Rust

[Content here...]
```

**Features:**

1. **Static generation:** Build-time processing (Node script in `scripts/generate-blog.js`)
2. **Dynamic routes:** `/blog/:slug`, `/blog/tags/:tag`, `/blog/`
3. **Archive page:** List all posts, filterable by tag
4. **RSS feed:** `/feed.xml` with all posts
5. **Sitemap:** Include blog posts in `sitemap.xml`
6. **JSON-LD:** BlogPost schema for each post
7. **Metadata:** Reading time, word count, author, published date
8. **Syntax highlighting:** Prism.js or Highlight.js for code blocks
9. **Breadcrumbs:** Home > Blog > [Post Title]
10. **Related posts:** Show 3–5 recent posts at bottom

**Build Process:**

1. Script reads `/blog/posts/*.md`
2. Parses YAML frontmatter → JavaScript objects
3. Generates React components (or static HTML)
4. Creates routes dynamically (via config or next.js-style file structure)
5. Generates `feed.xml` and updates `sitemap.xml`
6. All at build-time, no runtime parsing

**Per-user hosting:**

- Each user forks repo, customizes `portfolio.js` and blog posts
- Their own `jishnusuresh.me` → `yourname.github.io` + custom domain
- Same blog system applies

---

## Part 3: Implementation Roadmap

### Phase 1: Foundation & Cleanup (Estimated: 4–6 hours)

**Goals:** Fix critical issues, unblock developers, prepare for larger changes.

**Tasks:**

- [ ] Migrate to React 18 `createRoot()` (30 min)

  - Update `src/index.js`: `ReactDOM.render()` → `ReactDOM.createRoot()`
  - Update `public/index.html` if needed
  - Test: `npm start`, verify no console errors

- [ ] Remove/update unused dependencies (30 min)

  - Remove `react-parallax-tilt` from `package.json`
  - Move testing libs to devDependencies if needed (optional)
  - Remove `@material-ui/core`, keep only `@material-ui/icons`
  - Run `npm install` and verify build succeeds

- [ ] Add ESLint/Prettier configs (1 hour)

  - Create `.eslintrc.json` (Airbnb config, remove gitignore)
  - Create `.prettierrc.json` (standard Prettier config)
  - Add to `.gitignore` removal (if gitignored, un-ignore)
  - Test: `npm run lint` and `npm run format` should work

- [ ] Fix navbar visibility logic (1 hour)

  - Document current nav visibility (see content-model.md)
  - Fix: "Works" link should check `projects.length`, not `skills.length`
  - Fix: Remove Skills component mount (or restore it properly)
  - Update documentation

- [ ] Remove commented code and unused components (1 hour)

  - Clean up `About.js` (commented Skills, commented contact section)
  - Remove unused `Contact`, `ScrollToTop` component imports (if not used)
  - Remove commented GitHub calendar title in `Github.js`
  - Verify app still renders correctly

- [ ] Set up GitHub Actions CI (30 min)

  - Create `.github/workflows/ci.yml`
  - Run: lint, build, type-check (if TS added later)
  - Block PRs if lint/build fails

- [ ] Add error boundaries (1 hour)
  - Create `src/components/ErrorBoundary.js`
  - Wrap `<Routes>` in `<ErrorBoundary>` in `App.js`
  - Test: Force error, verify fallback renders

**Acceptance Criteria:**

- `npm run lint` and `npm run format` work locally
- No unused dependencies in `package.json`
- No commented code
- Navbar shows Home and Works links correctly
- CI passes on all changes
- Build succeeds with no warnings

---

### Phase 2: Accessibility & SEO (Estimated: 6–8 hours)

**Goals:** Improve search ranking, WCAG AA compliance.

**Tasks:**

- [ ] Semantic HTML refactor (2 hours)

  - Replace divs with `<article>`, `<section>`, `<header>`, `<footer>`, `<nav>`
  - Update About, Projects, Footer components
  - Verify page structure with a screen reader (NVDA or JAWS)
  - Test: `npm start`, manual accessibility audit

- [ ] Add JSON-LD schemas (1 hour)

  - Person schema: name, photo, description, social profiles, URL
  - Project schema: for each project (name, description, image, link)
  - BlogPost schema: template for blog posts (to be used in Phase 5)
  - Verify with Google Rich Results Testing tool

- [ ] Create SEO files (30 min)

  - `public/robots.txt`: Allow all, reference sitemap
  - `public/sitemap.xml`: Portfolio pages + placeholder for blog
  - `public/404.html`: Copy of `index.html` (GitHub Pages SPA fallback)
  - Test: Direct access to `/works` should not 404

- [ ] Improve meta tags (30 min)

  - Add canonical URL meta tag (`<link rel="canonical">`)
  - Update Open Graph tags: `og:image`, `og:url`, `og:type`
  - Dynamic page titles via React Router
  - Test: Verify with Facebook Sharing Debugger, Twitter Card Validator

- [ ] Fix accessibility issues (2 hours)

  - Font size: 16px base (About.css: `.about__desc` → 16px)
  - Color contrast: Test with axe, adjust colors if needed
  - Heading hierarchy: h1 (page title) → h2 (section) → h3 (subsection)
  - ARIA labels: Add to icon buttons, theme toggle, hamburger menu
  - Focus indicators: `:focus-visible` outline on links
  - Alt text: Ensure all images have descriptive alt text

- [ ] Implement RSS feed (1 hour)
  - Create `/public/feed.xml` (RSS template) or Node script to generate
  - Add `/feed.xml` reference in `public/index.html` (`<link rel="alternate" type="application/rss+xml">`)
  - Include portfolio projects as feed items
  - Test: Validate with RSS validator

**Acceptance Criteria:**

- Semantic HTML structure (verify with browser devtools)
- JSON-LD passes Google Rich Results test
- `robots.txt` and `sitemap.xml` present and valid
- Direct `/works` navigation works on production
- Canonical URLs present on all pages
- WCAG AA accessibility score (axe DevTools)
- Font size >= 16px base
- Color contrast 4.5:1 for normal text
- All images have alt text
- Focus indicators visible on all interactive elements
- RSS feed validates with feedvalidator.org

---

### Phase 3: Performance & Optimization (Estimated: 3–4 hours)

**Goals:** Reduce bundle size, improve Core Web Vitals.

**Tasks:**

- [ ] Image optimization (1 hour)

  - Optimize profile image: convert to WebP, JPEG with quality 80
  - Add responsive srcset (mobile, tablet, desktop sizes)
  - Use `<picture>` element for WebP fallback
  - Verify: images load correctly in dev/prod

- [ ] Lazy load GitHub calendar (1 hour)

  - Move GitHub calendar to a route or on-demand component
  - Load only when user clicks "View contributions" or similar
  - Measure: Time to Interactive (TTI) before/after
  - Verify: GitHub calendar still renders correctly when loaded

- [ ] Consolidate font imports (30 min)

  - Remove duplicate Poppins import from `App.css`
  - Use only `public/index.html` font-face or single import in `index.css`
  - Test: Fonts load correctly in both light/dark themes

- [ ] Bundle analysis (30 min)
  - Run `npm run build` and analyze size
  - Use `source-map-explorer` or Webpack Bundle Analyzer
  - Identify and justify any unexpectedly large chunks
  - Document findings in `docs/performance.md`

**Acceptance Criteria:**

- Initial JS bundle < 50KB
- Images optimized (profile photo < 30KB)
- LCP < 2.5s (verify via PageSpeed Insights)
- CLS < 0.1
- FID < 100ms
- Lighthouse Performance score >= 90

---

### Phase 4: UI/UX Redesign (Estimated: 8–10 hours)

**Goals:** Visual hierarchy, consistency, improved aesthetics.

**Tasks:**

- [ ] Typography improvements (2 hours)

  - Update App.css: scale font sizes (16px base, 20px h2, 24px h1)
  - Update line-height (1.6 for body, 1.4 for headings)
  - Adjust font-weight usage (regular, 500, 600)
  - Test: All text is readable at small sizes on mobile

- [ ] Spacing system (1.5 hours)

  - Define 8px grid tokens: --spacing-xs (8px), --sm (16px), --md (24px), --lg (32px), --xl (48px)
  - Apply to margins/padding across components (About, Projects, Footer)
  - Test: Consistent spacing throughout the site

- [ ] Color palette expansion (1 hour)

  - Add --clr-success, --clr-error, --clr-warning to both themes
  - Adjust text contrast: darker primary text in light theme
  - Test: Verify contrast ratios meet WCAG AA

- [ ] Card styling (1.5 hours)

  - Create `.card` utility class: padding, border-radius, shadow
  - Apply to projects grid
  - Add hover effects: shadow lift, subtle background shift
  - Test: Cards look consistent, hover effects work

- [ ] Button improvements (1 hour)

  - Ensure visible focus states (outline on `:focus-visible`)
  - Add `:active` state (darker color)
  - Increase padding for touch targets (minimum 44px height)
  - Test: Buttons feel responsive and accessible

- [ ] Mobile navigation transitions (1 hour)

  - Add CSS transitions to nav slide-in/out
  - Smooth fade for overlay
  - Test: Transitions smooth on mobile, no jank

- [ ] Hero section redesign (1.5 hours)

  - Larger, clearer heading ("Hey 👋, I'm Jishnu")
  - Add tagline below name (e.g., "Developer | Robotics | Travel")
  - Clear CTA buttons (Resume, GitHub, Email)
  - Improve spacing and visual weight
  - Test: Hero is visually clear and clickable

- [ ] Project cards redesign (1.5 hours)
  - Consistent card layout: title → description → stack → links
  - Stack tags styled as pills (background, rounded, small padding)
  - Links aligned to right (GitHub icon, live demo link)
  - Test: Cards look consistent, links are clearly clickable

**Acceptance Criteria:**

- Typography scale applied (16px base, clear hierarchy)
- Consistent 8px grid spacing
- All interactive elements have visible focus states
- Button padding >= 44px (height + width)
- Project cards styled consistently
- Mobile nav transitions smooth
- Color contrast meets WCAG AA
- Lighthouse Accessibility score >= 90

---

### Phase 5: Blog System (Estimated: 12–16 hours)

**Goals:** Self-hosted Markdown blog with RSS, metadata, static generation.

**Tasks:**

- [ ] Blog directory structure (30 min)

  - Create `src/blog/posts/` directory
  - Create `src/blog/components/`, `src/blog/hooks/`, `src/blog/styles/`
  - Add sample post: `2025-01-15-hello-world.md` with frontmatter

- [ ] Frontmatter parsing (1 hour)

  - Create `src/blog/utils/parseMd.js`: parse YAML + Markdown
  - Use `gray-matter` for YAML parsing (add to dependencies)
  - Use `marked` or `remark` for Markdown → HTML
  - Test: Parser correctly extracts title, date, excerpt, body

- [ ] Dynamic route generation (2 hours)

  - Create `useBlogPosts()` hook to load all posts
  - Create `BlogPost.js` component to render single post
  - Create `/blog/:slug` route in `App.js` (use React Router dynamic routes)
  - Test: Navigate to `/blog/hello-world`, post renders correctly

- [ ] Archive page (1.5 hours)

  - Create `BlogArchive.js`: list all posts with date, excerpt
  - Create `/blog` route
  - Add filtering/sorting: by date (newest first), by tag
  - Test: Archive lists all posts, clicking navigates to post

- [ ] RSS feed generation (1.5 hours)

  - Create `scripts/generate-feed.js`: generates `public/feed.xml`
  - Run during build (add to `package.json` build script)
  - Include project portfolio items + blog posts
  - Validate with feedvalidator.org
  - Test: `/feed.xml` is served correctly

- [ ] Sitemap updates (1 hour)

  - Update `scripts/generate-sitemap.js` to include blog posts
  - Run during build (add to build script)
  - Include `/blog/:slug` routes
  - Test: `/sitemap.xml` includes all blog URLs

- [ ] JSON-LD BlogPost schema (1 hour)

  - Add schema to `BlogPost.js` component
  - Include: title, datePublished, author, description, content
  - Verify with Google Rich Results tool
  - Test: BlogPost schema renders correctly

- [ ] Syntax highlighting (1 hour)

  - Add `highlight.js` or `prism.js` to dependencies
  - Apply to code blocks in blog posts
  - Create CSS theme matching site colors (light/dark)
  - Test: Code blocks render with syntax highlighting

- [ ] Blog styling (1.5 hours)

  - Create `Blog.css`: consistent post styling
  - Set font size for post body (16px base, slightly larger)
  - Add line-height and margin for readability
  - Style blockquotes, lists, links distinctly
  - Test: Blog post layout is readable and styled consistently

- [ ] Reading time + metadata (1 hour)

  - Calculate reading time based on word count
  - Display: "5 min read" below title
  - Show date, tags, author
  - Create metadata component
  - Test: Metadata displays correctly on blog posts

- [ ] Breadcrumb navigation (1 hour)

  - Create `Breadcrumb.js` component
  - Show: Home > Blog > [Post Title] on blog posts
  - Show: Home > Blog on archive
  - Test: Breadcrumbs navigate correctly

- [ ] Related posts (1 hour)

  - Show 3–5 recent posts at bottom of blog post
  - Filter out current post
  - Sort by date (newest first)
  - Link to each related post
  - Test: Related posts display and link correctly

- [ ] Per-user blog setup docs (1 hour)
  - Create `docs/blog-setup.md`
  - Explain: forking, customizing portfolio.js, adding posts
  - Include: frontmatter format, deployment steps
  - Test: Instructions work for fork

**Acceptance Criteria:**

- Blog posts load dynamically from `/blog/posts/*.md`
- `/blog/:slug` route works and displays post correctly
- `/blog` archive lists all posts
- `/feed.xml` generates correctly and validates
- `/sitemap.xml` includes all blog URLs
- JSON-LD BlogPost schema passes Google Rich Results test
- Code blocks render with syntax highlighting
- Blog post metadata (date, reading time) displays
- Breadcrumbs display correctly
- Related posts show at bottom
- Mobile responsive for blog posts
- Dark/light theme applies to blog

---

### Phase 6: Testing & Deployment (Estimated: 4–6 hours)

**Goals:** Verify all changes work, meet performance/SEO/accessibility goals.

**Tasks:**

- [ ] Lighthouse audit (1 hour)

  - Run Lighthouse on production build
  - Target: Performance >= 90, Accessibility >= 90, SEO >= 90
  - Document scores in `docs/performance.md`
  - Identify and fix any blockers

- [ ] Accessibility testing (1 hour)

  - Run axe DevTools on all pages (home, works, blog index, blog post)
  - Check WAVE WebAIM for WCAG A/AA
  - Manual screen reader testing (NVDA/JAWS)
  - Fix any issues found

- [ ] SEO verification (1 hour)

  - Submit sitemap to Google Search Console
  - Verify JSON-LD in Google Rich Results tool
  - Check meta tags with browser devtools
  - Test Twitter Card and Open Graph with validators
  - Verify canonical URLs are correct

- [ ] Performance testing (1 hour)

  - Run `npm run build` and analyze bundle
  - Measure Core Web Vitals (LCP, CLS, FID) with PageSpeed Insights
  - Test on mobile (throttled connection)
  - Verify images load quickly (WebP, responsive)

- [ ] Mobile testing (1 hour)

  - Test on iOS Safari, Android Chrome
  - Verify touch targets are 44px+
  - Check responsive layout (320px, 600px, 900px)
  - Test theme toggle, navigation, blog navigation

- [ ] Cross-browser testing (30 min)

  - Test on Chrome, Firefox, Safari, Edge
  - Verify CSS compatibility (no vendor prefixes needed for modern browsers)
  - Check fonts load correctly

- [ ] Deploy (1 hour)
  - Create PR on `design-rewamp-2.0` branch
  - Wait for CI to pass
  - Merge to `main`
  - Run `yarn deploy` to push to `gh-pages`
  - Verify live site
  - Monitor for issues (error logs, performance)

**Acceptance Criteria:**

- Lighthouse Performance >= 90
- Lighthouse Accessibility >= 90
- Lighthouse SEO >= 90
- axe DevTools: 0 violations
- Core Web Vitals pass (LCP < 2.5s, CLS < 0.1, FID < 100ms)
- Meta tags and JSON-LD validated
- RSS feed validates
- Sitemap includes all pages
- Responsive layout works on mobile, tablet, desktop
- All links work (no 404s)
- Dark/light theme toggle works
- Blog system works end-to-end (create post, deploy, verify)

---

## Part 4: Detailed Task Breakdown

(See above for full task lists per phase.)

---

## Part 5: Testing Strategy

### Automated Testing

- **Lint:** ESLint on every commit (pre-commit hook)
- **Build:** `npm run build` on every PR (GitHub Actions)
- **Type safety:** TypeScript (future, optional)
- **Unit tests:** Jest (future, optional)

### Manual Testing

- **Accessibility:** axe DevTools, WAVE WebAIM, screen reader (NVDA)
- **Performance:** Lighthouse, PageSpeed Insights, DevTools Throttling
- **SEO:** Google Rich Results tool, Google Search Console
- **Mobile:** iOS Safari, Android Chrome
- **Cross-browser:** Chrome, Firefox, Safari, Edge
- **Responsive:** 320px, 600px, 900px, 1200px viewport sizes

### Deployment Testing

- Merge PR to `main`
- Run `npm run build` locally
- Serve with `npx serve -s build` and test
- Run `yarn deploy`
- Wait for GitHub Pages propagation (~1–2 min)
- Test live site (all pages, dark/light theme, links)

---

## Part 6: Risk Mitigation

| Risk                            | Mitigation                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------- |
| Breaking existing functionality | Feature branch (`design-rewamp-2.0`), PR review, manual testing before merge |
| Performance regression          | Lighthouse audit in Phase 3, monitor Core Web Vitals on live site            |
| Accessibility issues missed     | Multiple testing tools (axe, WAVE, screen reader), WCAG AA checklist         |
| Blog system complexity          | Start simple (no comments/analytics), expand later if needed                 |
| Custom domain DNS issues        | Document current setup, verify canonical URLs work correctly                 |
| Deployment issues               | Test locally with `npx serve`, verify before `gh-pages` push                 |
| Browser compatibility           | Test on modern browsers (Chrome, Firefox, Safari, Edge latest versions)      |

---

## Part 7: Documentation Updates

After implementation, update:

1. **AGENTS.md** → Add blog system section, update architecture diagram
2. **docs/content-model.md** → Add blog post frontmatter format
3. **docs/styling-and-theming.md** → Add color palette expansion, spacing system
4. **docs/development-tooling.md** → Add ESLint/Prettier config setup, CI/CD workflow
5. **docs/deployment.md** → Update with blog generation, RSS/sitemap steps
6. **docs/blog-setup.md** (NEW) → Per-user blog setup, markdown format, contribution guidelines
7. **docs/performance.md** (NEW) → Core Web Vitals targets, lighthouse scores, bundle analysis
8. **docs/accessibility.md** (NEW) → WCAG AA checklist, accessibility testing workflow

---

## Part 8: Success Metrics

### Phase 1 (Foundation)

- ✓ No console errors on `npm start`
- ✓ `npm run lint` and `npm run format` work
- ✓ CI passes on all changes
- ✓ No unused dependencies in build

### Phase 2 (Accessibility & SEO)

- ✓ WCAG AA accessibility score (axe DevTools)
- ✓ Lighthouse SEO >= 90
- ✓ JSON-LD schemas pass Google Rich Results test
- ✓ Sitemap and robots.txt validated

### Phase 3 (Performance)

- ✓ Lighthouse Performance >= 90
- ✓ Core Web Vitals pass (LCP < 2.5s, CLS < 0.1, FID < 100ms)
- ✓ Bundle size < 50KB

### Phase 4 (UI/UX)

- ✓ Lighthouse Accessibility >= 90 (maintained)
- ✓ Typography scale applied
- ✓ Consistent 8px spacing
- ✓ Mobile-responsive on 320px–1200px

### Phase 5 (Blog)

- ✓ Blog posts load from `/blog/posts/*.md`
- ✓ RSS feed generates and validates
- ✓ Sitemap includes blog posts
- ✓ Blog post metadata displays (date, reading time, tags)

### Phase 6 (Testing & Deployment)

- ✓ All Lighthouse scores >= 90
- ✓ Lighthouse Accessibility >= 90
- ✓ Zero accessibility violations (axe)
- ✓ Live site fully functional after deploy

---

## Timeline

| Phase                 | Duration      | Start  | End    |
| --------------------- | ------------- | ------ | ------ |
| Phase 1 (Foundation)  | 4–6 hrs       | Day 1  | Day 2  |
| Phase 2 (SEO & A11y)  | 6–8 hrs       | Day 2  | Day 3  |
| Phase 3 (Performance) | 3–4 hrs       | Day 3  | Day 4  |
| Phase 4 (UI/UX)       | 8–10 hrs      | Day 4  | Day 6  |
| Phase 5 (Blog)        | 12–16 hrs     | Day 6  | Day 10 |
| Phase 6 (Testing)     | 4–6 hrs       | Day 10 | Day 11 |
| **Total**             | **37–50 hrs** |        | Day 11 |

_(Assuming ~8 hrs/day of focused work)_

---

## Next Steps

1. **Review this plan** with stakeholder (if applicable)
2. **Approve phase priorities** (can adjust order)
3. **Begin Phase 1** (foundation fixes are quick wins with high ROI)
4. **Track progress** on project board or todo list
5. **Iterate on each phase:** implement → test → document → move to next

---

**Document Version:** 1.0  
**Last Updated:** August 17, 2026  
**Author:** GitHub Copilot  
**Status:** Ready for Implementation
