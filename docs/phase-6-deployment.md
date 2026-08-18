# Phase 6: Testing & Deployment

## Pre-Deployment Checklist

### Code Quality ✅

- ESLint: 0 errors, 3 acceptable warnings
- Prettier: All files formatted
- Build: Successful (no errors)

### Performance ✅

- Font consolidation: Single Poppins import with weights 300-600
- Lazy loading: GitHub calendar split into separate chunk (66KB)
- Bundle analyzer available: `npm run analyze`

### Accessibility ✅

- Semantic HTML: `<article>`, `<section>`, `<h1>`, `<h2>`, `<h3>`
- Font size: 16px base (WCAG AA compliant)
- Focus indicators: 2px outline on interactive elements
- ARIA labels: Present on all icon buttons and links
- Color contrast: Verified for light/dark themes

### SEO ✅

- Meta tags: Canonical URL, OG tags, theme-color
- Structured data: JSON-LD Person schema, Project schema
- Robots.txt: Allow all, sitemap reference
- Sitemap.xml: Home (priority 1.0), /works (priority 0.8)
- RSS feed: /feed.xml with project items

### Features ✅

- Responsive design: Mobile-first approach with 600px breakpoint
- Dark/Light theme: CSS variables with localStorage persistence
- Error boundary: Graceful error handling
- Blog system: Routes, components, markdown utilities
- Card styling: Hover effects, transitions (0.3s ease-in-out)
- Spacing system: 8px grid tokens (--space-xs to --space-2xl)
- Typography scale: h1 28px, h2 22px, h3 18px (responsive)

## Deployment Steps

### 1. Pre-Deploy Verification

```bash
chmod +x scripts/pre-deploy.sh
./scripts/pre-deploy.sh
```

### 2. Deploy to GitHub Pages

```bash
npm run deploy
```

This command:

- Runs `npm run build` (predeploy hook)
- Pushes built files to `gh-pages` branch
- GitHub Pages automatically serves the updates

### 3. Verify Deployment

- Visit https://jishnusuresh.me
- Check /works and /blog routes
- Verify dark/light theme toggle
- Test mobile responsiveness

## Post-Deployment Validation

### Performance Audits

1. **Lighthouse**

   - Target: ≥90 all categories
   - Run: Chrome DevTools > Lighthouse

2. **Core Web Vitals**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

### SEO Verification

1. **Google Search Console**

   - Submit sitemap: https://jishnusuresh.me/sitemap.xml
   - Check indexing status
   - Monitor Core Web Vitals

2. **Schema Markup**
   - Validate JSON-LD at https://schema.org/validate/
   - Check Person schema
   - Check Project schema

### Accessibility Testing

1. **axe DevTools**

   - Run on all routes
   - Target: 0 violations

2. **Screen Reader Testing**
   - Test with NVDA or JAWS
   - Verify heading hierarchy
   - Check link labels

### Browser Testing

- Chrome/Edge (latest 2)
- Firefox (latest 2)
- Safari (latest 2)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android)

## Environment Variables

None required. All configuration in `src/portfolio.js`.

## CI/CD Pipeline

GitHub Actions workflow: `.github/workflows/ci.yml`

- Runs on push/PR to main and design-rewamp-2.0
- ESLint: Checks code quality
- Build: Verifies production build

## Rollback Strategy

If deployment fails:

1. Check CI logs in GitHub Actions
2. Fix issues locally
3. Run pre-deploy checks
4. Redeploy with `npm run deploy`

## Future Improvements

1. **Blog System**

   - Implement dynamic markdown loading
   - Add blog search
   - Generate RSS dynamically from blog posts

2. **Performance**

   - Image optimization (next/image equivalent)
   - Critical CSS extraction
   - Service Worker caching

3. **Analytics**

   - Add Google Analytics
   - Track Core Web Vitals
   - Monitor user behavior

4. **Testing**
   - Add Cypress E2E tests
   - Unit tests for utilities
   - Visual regression tests

## Contact & Support

- Repository: https://github.com/lonebots/lonebots.github.io
- Issues: GitHub Issues
- Deploy key: Uses GitHub SSH for gh-pages package

---

**All 6 phases completed! Ready for production.** 🎉
