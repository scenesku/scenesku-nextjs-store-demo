#!/bin/bash
# Blog SEO validation script
# Run against dev server: npm run dev, then: bash scripts/validate-blog-seo.sh
#
# Usage: bash scripts/validate-blog-seo.sh [BASE_URL]
# Default BASE_URL: http://localhost:3000

BASE_URL="${1:-http://localhost:3000}"
PASS=0
FAIL=0

check() {
  local desc="$1"
  local result="$2"
  if [ "$result" = "true" ]; then
    echo "  ✓ $desc"
    PASS=$((PASS + 1))
  else
    echo "  ✗ $desc"
    FAIL=$((FAIL + 1))
  fi
}

echo "=== Blog SEO Validation ==="
echo "Base URL: $BASE_URL"
echo ""

# 1. /blog returns 200
echo "[1] Blog index page"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/blog")
check "/blog returns 200" "$([ "$STATUS" = "200" ] && echo true || echo false)"

# 2. /blog/{slug} returns 200 (test with first available post)
echo "[2] Blog post page"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/blog/best-mac-mini-m4-accessories-2026")
check "/blog/{slug} returns 200" "$([ "$STATUS" = "200" ] && echo true || echo false)"

# 3. Self-referencing canonical on blog index
echo "[3] Blog index canonical"
CANONICAL=$(curl -s "$BASE_URL/blog" | grep -o 'rel="canonical" href="[^"]*"' | head -1)
check "Blog index has canonical" "$(echo "$CANONICAL" | grep -q '/blog"' && echo true || echo false)"

# 4. Self-referencing canonical on blog post
echo "[4] Blog post canonical"
CANONICAL=$(curl -s "$BASE_URL/blog/best-mac-mini-m4-accessories-2026" | grep -o 'rel="canonical" href="[^"]*"' | head -1)
check "Blog post has self-referencing canonical" "$(echo "$CANONICAL" | grep -q '/blog/best-mac-mini-m4-accessories-2026"' && echo true || echo false)"

# 5. /en/blog redirects to /blog with 301
echo "[5] Locale blog redirects"
for LOCALE in en de ja fr; do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-redirs 0 "$BASE_URL/$LOCALE/blog")
  LOCATION=$(curl -s -o /dev/null -w "%{redirect_url}" --max-redirs 0 "$BASE_URL/$LOCALE/blog")
  check "/$LOCALE/blog → 301 redirect" "$([ "$STATUS" = "301" ] && echo true || echo false)"
done

# 6. /en/blog/{slug} redirects to /blog/{slug}
echo "[6] Locale blog post redirects"
for LOCALE in en de ja fr; do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-redirs 0 "$BASE_URL/$LOCALE/blog/best-mac-mini-m4-accessories-2026")
  check "/$LOCALE/blog/{slug} → 301 redirect" "$([ "$STATUS" = "301" ] && echo true || echo false)"
done

# 7. Sitemap contains only /blog URLs (no locale-prefixed blog)
echo "[7] Sitemap validation"
SITEMAP=$(curl -s "$BASE_URL/sitemap.xml")
HAS_BLOG=$(echo "$SITEMAP" | grep -c "/blog/")
HAS_LOCALE_BLOG=$(echo "$SITEMAP" | grep -c "/en/blog\|/de/blog\|/ja/blog\|/fr/blog")
check "Sitemap contains /blog entries" "$([ "$HAS_BLOG" -gt 0 ] && echo true || echo false)"
check "Sitemap has no locale-prefixed blog URLs" "$([ "$HAS_LOCALE_BLOG" -eq 0 ] && echo true || echo false)"

# 8. No hreflang alternates on blog pages
echo "[8] No hreflang on blog pages"
HREFLANG=$(curl -s "$BASE_URL/blog/best-mac-mini-m4-accessories-2026" | grep -c 'hreflang')
check "Blog post has no hreflang alternates" "$([ "$HREFLANG" -eq 0 ] && echo true || echo false)"

echo ""
echo "=== Results: $PASS passed, $FAIL failed ==="
