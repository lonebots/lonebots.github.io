const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const prettier = require('prettier');

const BLOG_DIR = path.join(__dirname, '..', 'src', 'blog');
const PUBLIC_BLOG_DIR = path.join(__dirname, '..', 'public', 'blog');
const GENERATED_DIR = path.join(__dirname, '..', 'src', 'generated');
const GENERATED_FILE = path.join(GENERATED_DIR, 'blog.js');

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

fs.rmSync(PUBLIC_BLOG_DIR, { recursive: true, force: true });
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

      return `${prefix}/blog/${data.slug}/${cleanTarget}${suffix}`;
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

const generatedSource = `/* eslint-disable */

export const posts = ${JSON.stringify(posts, null, 2)};
`;

const formattedSource = prettier.format(generatedSource, {
  parser: 'babel',
  singleQuote: true,
});

fs.writeFileSync(GENERATED_FILE, formattedSource);

console.log(`Generated ${posts.length} blog post(s).`);
