const fs = require('fs');
const path = require('path');
require('dotenv').config();

const SITE_URL = process.env.REACT_APP_SITE_URL?.replace(/\/$/, '') ?? 'https://lonebots.github.io';

if (!SITE_URL) {
  throw new Error('REACT_APP_SITE_URL is not defined in .env');
}

const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'src', 'blog');
const PORTFOLIO_FILE = path.join(ROOT_DIR, 'src', 'portfolio.js');
const SITEMAP_FILE = path.join(ROOT_DIR, 'public', 'sitemap.xml');

function getBlogPosts() {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR, { recursive: true })
    .filter((file) => file.endsWith('.md'));

  return files
    .map((file) => {
      const content = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');

      const slugMatch = content.match(/^slug:\s*(.+)$/m);

      if (!slugMatch) {
        console.warn(`Skipping ${file}: no slug found`);
        return null;
      }

      return slugMatch[1].trim().replace(/^['"]|['"]$/g, '');
    })
    .filter(Boolean);
}

function getProjects() {
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    return [];
  }

  const content = fs.readFileSync(PORTFOLIO_FILE, 'utf8');

  const slugs = [...content.matchAll(/slug:\s*['"]([^'"]+)['"]/g)];

  return slugs.map((match) => match[1]);
}

function createUrl(pathname) {
  const hashRoutedPath = pathname === '/' ? '' : `/#${pathname}`; // handle # routing
  return `  <url>\n    <loc>${SITE_URL}${hashRoutedPath}</loc>\n  </url>`;
}

function generateSitemap() {
  const blogPosts = getBlogPosts();
  const projects = getProjects();

  const urls = [
    '/',
    '/works',
    '/blog',
    ...projects.map((slug) => `/works/${slug}`),
    ...blogPosts.map((slug) => `/blog/${slug}`),
  ];

  const uniqueUrls = [...new Set(urls)];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls.map(createUrl).join('\n\n')}
</urlset>
`;

  fs.writeFileSync(SITEMAP_FILE, sitemap);

  console.log(`Sitemap generated: ${SITEMAP_FILE}`);
  console.log(`URLs: ${uniqueUrls.length}`);
}

generateSitemap();
