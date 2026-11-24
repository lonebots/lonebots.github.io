const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const prettier = require('prettier');
require('dotenv').config();

const BLOG_DIR = path.join(__dirname, '..', 'src', 'blog');
const PUBLIC_BLOG_DIR = path.join(__dirname, '..', 'public', 'blogs');
const LEGACY_PUBLIC_BLOG_DIR = path.join(__dirname, '..', 'public', 'blog');
const GENERATED_DIR = path.join(__dirname, '..', 'src', 'generated');
const GENERATED_FILE = path.join(GENERATED_DIR, 'blog.js');
const SITE_URL = process.env.REACT_APP_SITE_URL?.replace(/\/$/, '') || 'https://lonebots.github.io';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const escapeXml = escapeHtml;

const isAsset = (filename) => /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(filename);

const formatDate = (value) => {
  if (!value) {
    return undefined;
  }

  if (typeof value === 'string') {
    return value;
  }

  if (value instanceof Date) {
    return value.toISOString().split('T')[0];
  }

  return String(value);
};

const posts = [];
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

fs.rmSync(PUBLIC_BLOG_DIR, { recursive: true, force: true });
fs.rmSync(LEGACY_PUBLIC_BLOG_DIR, { recursive: true, force: true });
fs.mkdirSync(PUBLIC_BLOG_DIR, { recursive: true });
fs.mkdirSync(GENERATED_DIR, { recursive: true });

const blogDirectories = fs
  .readdirSync(BLOG_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const directory of blogDirectories) {
  const postDirectory = path.join(BLOG_DIR, directory);
  const postFile = path.join(postDirectory, 'post.md');

  if (!fs.existsSync(postFile)) {
    console.warn(`Skipping ${directory}: post.md not found`);
    continue;
  }

  const source = fs.readFileSync(postFile, 'utf8');
  const { data, content } = matter(source);

  const requiredFields = ['title', 'slug', 'date', 'excerpt', 'tags'];

  const missingFields = requiredFields.filter(
    (field) => data[field] === undefined || data[field] === null
  );

  if (missingFields.length > 0) {
    throw new Error(`Invalid frontmatter in ${postFile}. Missing: ${missingFields.join(', ')}`);
  }

  if (data.draft === true) {
    continue;
  }

  const publicPostDirectory = path.join(PUBLIC_BLOG_DIR, data.slug);

  fs.mkdirSync(publicPostDirectory, { recursive: true });

  const files = fs.readdirSync(postDirectory);
  const assets = files.filter(isAsset);

  for (const asset of assets) {
    fs.copyFileSync(path.join(postDirectory, asset), path.join(publicPostDirectory, asset));
  }

  const processedMarkdown = content.replace(
    /(!?\[[^\]]*\]\()([^)]+)(\))/g,
    (match, prefix, target, suffix) => {
      if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('/') ||
        target.startsWith('#') ||
        target.startsWith('data:')
      ) {
        return match;
      }

      const cleanTarget = target.replace(/^<|>$/g, '');

      return `${prefix}/blogs/${data.slug}/${cleanTarget}${suffix}`;
    }
  );

  posts.push({
    title: data.title,
    slug: data.slug,
    date: formatDate(data.date),
    ...(data.updated ? { updated: formatDate(data.updated) } : {}),
    excerpt: data.excerpt,
    tags: Array.isArray(data.tags) ? data.tags : [data.tags],
    ...(data.cover ? { cover: data.cover } : {}),
    content: processedMarkdown,
  });
}

posts.sort((a, b) => new Date(b.date) - new Date(a.date));

for (const post of posts) {
  const seoDirectory = path.join(PUBLIC_DIR, 'blog', post.slug);
  fs.mkdirSync(seoDirectory, { recursive: true });

  const canonicalUrl = `${SITE_URL}/blogs/${post.slug}/`;
  const ogImage = `${SITE_URL}/og-image.png`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    image: [ogImage],
    author: {
      '@type': 'Person',
      name: 'Jishnu Suresh',
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Person',
      name: 'Jishnu Suresh',
      url: `${SITE_URL}/`,
    },
  };

  const seoHtml = `<!doctype html>
<html lang="en">
  <head>
    <script>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PBVNJX4F');
    </script>
    <script>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PBVNJX4F');
    </script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(post.title)} | Jishnu Suresh</title>
    <meta name="description" content="${escapeHtml(post.excerpt)}" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="Jishnu Suresh" />
    <meta name="language" content="English" />
    <meta itemprop="name" content="${escapeHtml(post.title)} | Jishnu Suresh" />
    <meta itemprop="description" content="${escapeHtml(post.excerpt)}" />
    <meta itemprop="image" content="${ogImage}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="Writing | Jishnu Suresh" href="${SITE_URL}/feed.xml" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(post.title)} | Jishnu Suresh" />
    <meta property="og:description" content="${escapeHtml(post.excerpt)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:alt" content="${escapeHtml(post.title)} | Jishnu Suresh" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Jishnu Suresh" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(post.title)} | Jishnu Suresh" />
    <meta name="twitter:description" content="${escapeHtml(post.excerpt)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="${escapeHtml(post.title)} | Jishnu Suresh" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head>
  <body>
    <noscript>
      <h1>${escapeHtml(post.title)}</h1>
      <p>${escapeHtml(post.excerpt)}</p>
    </noscript>
    <script>
      sessionStorage.setItem('redirect', ${JSON.stringify(`/blogs/${post.slug}/`)});
      window.location.replace('/');
    </script>
  </body>
</html>
`;

  fs.writeFileSync(path.join(seoDirectory, 'index.html'), seoHtml);
}

const feedItems = posts
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blogs/${post.slug}/</link>
      <description>${escapeXml(post.excerpt)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <guid isPermaLink="true">${SITE_URL}/blogs/${post.slug}/</guid>
      ${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('\n      ')}
    </item>`
  )
  .join('\n');

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Writing | Jishnu Suresh</title>
    <link>${SITE_URL}/blogs/</link>
    <description>Writing on software engineering, robotics, and systems.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${feedItems}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'feed.xml'), feed);

const writingSeoDirectory = path.join(PUBLIC_DIR, 'blog');
fs.mkdirSync(writingSeoDirectory, { recursive: true });
const writingCanonical = `${SITE_URL}/blogs/`;
const writingSeoHtml = `<!doctype html>
<html lang="en">
  <head>
    <script>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PBVNJX4F');
    </script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Writing | Jishnu Suresh</title>
    <meta name="description" content="Writing on software engineering, robotics, and systems." />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="Jishnu Suresh" />
    <meta name="language" content="English" />
    <meta itemprop="name" content="Writing | Jishnu Suresh" />
    <meta itemprop="description" content="Writing on software engineering, robotics, and systems." />
    <meta itemprop="image" content="${OG_IMAGE}" />
    <link rel="canonical" href="${writingCanonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${writingCanonical}" />
    <meta property="og:title" content="Writing | Jishnu Suresh" />
    <meta property="og:description" content="Writing on software engineering, robotics, and systems." />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Writing | Jishnu Suresh" />
    <meta name="twitter:description" content="Writing on software engineering, robotics, and systems." />
    <meta name="twitter:image" content="${OG_IMAGE}" />
  </head>
  <body>
    <noscript>
      <h1>Writing | Jishnu Suresh</h1>
      <p>Writing on software engineering, robotics, and systems.</p>
    </noscript>
    <script>
      sessionStorage.setItem('redirect', '/blogs/');
      window.location.replace('/');
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(writingSeoDirectory, 'index.html'), writingSeoHtml);

const generatedSource = `/* eslint-disable */

export const posts = ${JSON.stringify(posts, null, 2)};
`;

const formattedSource = prettier.format(generatedSource, {
  parser: 'babel',
  singleQuote: true,
});

fs.writeFileSync(GENERATED_FILE, formattedSource);

console.log(`Generated ${posts.length} blog post(s).`);
