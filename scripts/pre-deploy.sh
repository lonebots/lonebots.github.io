#!/bin/bash

# Pre-deployment verification script
echo "🚀 Pre-Deployment Verification"
echo "================================"

echo ""
echo "1. Running linter..."
npm run lint
if [ $? -ne 0 ]; then
  echo "❌ Linting failed. Fix errors before deploying."
  exit 1
fi
echo "✅ Linting passed"

echo ""
echo "2. Checking build..."
npm run build
if [ $? -ne 0 ]; then
  echo "❌ Build failed. Fix errors before deploying."
  exit 1
fi
echo "✅ Build succeeded"

echo ""
echo "3. Verifying build size..."
BUILT_SIZE=$(du -sh build/ | cut -f1)
echo "   Build size: $BUILT_SIZE"

echo ""
echo "4. Checking critical files..."
CRITICAL_FILES=("build/index.html" "build/404.html" "build/robots.txt" "build/sitemap.xml" "build/feed.xml")
for file in "${CRITICAL_FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "   ✅ $file"
  else
    echo "   ❌ $file MISSING"
    exit 1
  fi
done

echo ""
echo "5. Verifying semantic HTML..."
if grep -q "<h1>" build/index.html && grep -q "<main>" build/index.html; then
  echo "   ✅ Semantic HTML verified"
else
  echo "   ❌ Semantic HTML issues detected"
fi

echo ""
echo "✅ All pre-deployment checks passed!"
echo ""
echo "Ready to deploy with: npm run deploy"
