#!/bin/bash

set -e

echo "Pre-Deployment Verification"
echo "==========================="

echo ""
echo "1. Running linter..."
npm run lint
echo "Linting passed"

echo ""
echo "2. Building production bundle..."
npm run build
echo "Build succeeded"

echo ""
echo "3. Verifying build directory..."

if [ ! -d "build" ]; then
  echo "Build directory is missing"
  exit 1
fi

BUILT_SIZE=$(du -sh build/ | cut -f1)
echo "Build size: $BUILT_SIZE"

echo ""
echo "4. Checking critical files..."

CRITICAL_FILES=(
  "build/index.html"
  "build/404.html"
  "build/robots.txt"
  "build/sitemap.xml"
  "build/feed.xml"
)

for file in "${CRITICAL_FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "  $file"
  else
    echo "  $file MISSING"
    exit 1
  fi
done

echo ""
echo "5. Checking site URL..."

if grep -q "https://" build/index.html; then
  echo "Site URL found in production HTML"
else
  echo "No HTTPS site URL found in build/index.html"
  exit 1
fi

echo ""
echo "6. Checking SEO files..."

if grep -q "<urlset" build/sitemap.xml; then
  echo "Sitemap is valid"
else
  echo "Invalid or empty sitemap.xml"
  exit 1
fi

if grep -q "Sitemap:" build/robots.txt; then
  echo "robots.txt references sitemap"
else
  echo "robots.txt does not reference sitemap"
  exit 1
fi

echo ""
echo "7. Checking Google Tag Manager..."

if grep -q "GTM-" build/index.html; then
  echo "Google Tag Manager detected"
else
  echo "Google Tag Manager not detected"
  exit 1
fi

echo ""
echo "8. Checking production metadata..."

if grep -q 'rel="canonical"' build/index.html; then
  echo "Canonical URL found"
else
  echo "Canonical URL missing"
  exit 1
fi

if grep -q 'application/ld+json' build/index.html; then
  echo "Structured data found"
else
  echo "Structured data missing"
  exit 1
fi

echo ""
echo "9. Checking build for obvious development URLs..."

if grep -q "localhost" build/index.html; then
  echo "localhost reference found in production HTML"
  exit 1
else
  echo "No localhost reference found"
fi

echo ""
echo "==========================="
echo "All pre-deployment checks passed"
echo "==========================="
echo ""
echo "Production build is ready."