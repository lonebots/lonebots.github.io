const fs = require('fs');
const path = require('path');
require('dotenv').config();

const ROOT_DIR = path.resolve(__dirname, '..');

const siteUrl = process.env.REACT_APP_SITE_URL?.replace(/\/$/, '');

if (!siteUrl) {
  throw new Error('REACT_APP_SITE_URL is not defined in .env');
}

if (!/^https?:\/\/[^/]+$/.test(siteUrl)) {
  throw new Error(`Invalid REACT_APP_SITE_URL: ${siteUrl}`);
}

console.log(`Using site URL: ${siteUrl}`);

/*
 * 1. package.json
 */

const packagePath = path.join(ROOT_DIR, 'package.json');

const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

packageJson.homepage = siteUrl;

fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);

console.log('Updated package.json homepage');

/*
 * 2. robots.txt
 */

const robotsPath = path.join(ROOT_DIR, 'public', 'robots.txt');

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

fs.writeFileSync(robotsPath, robots);

console.log('Generated public/robots.txt');

/*
 * 3. GitHub Pages fallback
 */

const fallbackPath = path.join(ROOT_DIR, 'public', '404.html');
if (fs.existsSync(fallbackPath)) {
  const fallback = fs
    .readFileSync(fallbackPath, 'utf8')
    .replace(/%REACT_APP_SITE_URL%/g, siteUrl)
    .replace(/%PUBLIC_URL%/g, siteUrl);
  fs.writeFileSync(fallbackPath, fallback);
}

/*
 * 3. sitemap.xml
 *
 * Your existing generate-sitemap.js should read SITE_URL
 * from the environment.
 */

console.log('REACT_APP_SITE_URL configuration complete');
