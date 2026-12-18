const fs = require('fs');
const path = require('path');
require('dotenv').config();
const matter = require('gray-matter');

const SITE_URL = process.env.REACT_APP_SITE_URL?.replace(/\/$/, '') ?? 'https://lonebots.github.io';

if (!SITE_URL) {
  throw new Error('REACT_APP_SITE_URL is not defined in .env');
}

const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'src', 'blog');
const PORTFOLIO_FILE = path.join(ROOT_DIR, 'src', 'portfolio.js');
const SITEMAP_FILE = path.join(ROOT_DIR, 'public', 'sitemap.xml');
const GTM_ID = process.env.GOOGLE_TAG_MANAGER_ID;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const parseProjects = () => {
  if (!fs.existsSync(PORTFOLIO_FILE)) return [];

  const content = fs.readFileSync(PORTFOLIO_FILE, 'utf8');
  const projectsStart = content.indexOf('const projects =');
  if (projectsStart === -1) return [];

  const arrayStart = content.indexOf('[', projectsStart);
  let depth = 0;
  let objectStart = -1;
  const objects = [];

  for (let index = arrayStart; index < content.length; index += 1) {
    if (content[index] === '{') {
      if (depth === 0) objectStart = index;
      depth += 1;
    } else if (content[index] === '}') {
      depth -= 1;
      if (depth === 0 && objectStart !== -1) {
        objects.push(content.slice(objectStart, index + 1));
        objectStart = -1;
      }
    } else if (content[index] === ']' && depth === 0) {
      break;
    }
  }

  return objects
    .map((body) => {
      const slug = body.match(/slug:\s*['"]([^'"]+)['"]/)?.[1];
      const name = body.match(/name:\s*['"]([^'"]+)['"]/)?.[1];
      let description =
        body.match(/description:\s*['"]([^'"]+)['"]/)?.[1] ||
        body.match(/description:\s*`([^`]+)`/)?.[1];

      if (!description) {
        const descriptionMatch = body.match(/description:\s*(['"])([\s\S]*?)\1,/);
        description = descriptionMatch?.[2];
      }

      if (!slug || !name || !description) return null;
      return { slug, name, description: description.replace(/\\n/g, ' ').trim() };
    })
    .filter(Boolean);
};

const pageHead = ({ title, description, canonical, ogType = 'website', schema }) => `<!doctype html>
<html lang="en">
  <head>
    <script>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
    </script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="Jishnu Suresh" />
    <meta name="robots" content="index, follow" />
    <meta name="language" content="English" />
    <link rel="icon" href="${SITE_URL}/logo.png" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" type="application/rss+xml" title="Writing | Jishnu Suresh" href="${SITE_URL}/feed.xml" />
    <meta itemprop="name" content="${escapeHtml(title)}" />
    <meta itemprop="description" content="${escapeHtml(description)}" />
    <meta itemprop="image" content="${SITE_URL}/og-image.png" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:site_name" content="Jishnu Suresh" />
    <meta property="og:image" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:alt" content="${escapeHtml(title)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
    <meta name="twitter:image:alt" content="${escapeHtml(title)}" />
    ${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
  </head>
  <body>
    <noscript>
      <iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>
    </noscript>
    <script>
      sessionStorage.setItem('redirect', ${JSON.stringify(new URL(canonical).pathname)});
      window.location.replace('/');
    </script>
  </body>
</html>`;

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
      const { data } = matter(content);

      if (!data.slug || data.draft === true) {
        console.warn(`Skipping ${file}: no slug or draft`);
        return null;
      }

      return data.slug;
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
  const route = pathname === '/' ? '' : pathname.replace(/\/+$/, '');
  return `  <url>\n    <loc>${SITE_URL}${route}</loc>\n  </url>`;
}

function generateSitemap() {
  const blogPosts = getBlogPosts();
  const projects = getProjects();
  const parsedProjects = parseProjects();

  const publicDir = path.join(ROOT_DIR, 'public');
  const projectsDir = path.join(publicDir, 'projects');
  fs.mkdirSync(projectsDir, { recursive: true });

  const projectsCanonical = `${SITE_URL}/projects`;
  fs.writeFileSync(
    path.join(projectsDir, 'index.html'),
    pageHead({
      title: 'Projects | Jishnu Suresh',
      description: 'A collection of software, robotics, and experimental projects.',
      canonical: projectsCanonical,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Projects | Jishnu Suresh',
        description: 'A collection of software, robotics, and experimental projects.',
        url: projectsCanonical,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Jishnu Suresh',
          url: `${SITE_URL}/`,
        },
      },
    })
  );

  for (const project of parsedProjects) {
    const canonical = `${SITE_URL}/projects/${project.slug}`;
    const projectDir = path.join(projectsDir, project.slug);
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(
      path.join(projectDir, 'index.html'),
      pageHead({
        title: `${project.name} | Jishnu Suresh`,
        description: project.description,
        canonical,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: project.name,
          description: project.description,
          url: canonical,
          applicationCategory: 'Developer Tool',
          author: {
            '@type': 'Person',
            name: 'Jishnu Suresh',
            url: `${SITE_URL}/`,
          },
        },
      })
    );
  }

  const urls = [
    '/',
    '/projects',
    '/blogs',
    ...projects.map((slug) => `/projects/${slug}/`),
    ...blogPosts.map((slug) => `/blogs/${slug}/`),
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
