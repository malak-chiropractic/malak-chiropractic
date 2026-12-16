#!/bin/bash
# Production static build for Wix hosting.
set -e
cd /home/claude/malak-chiropractic
rm -rf /tmp/api_hold /tmp/ks_hold; mv src/app/api /tmp/api_hold; mv src/app/keystatic /tmp/ks_hold
trap 'mv /tmp/api_hold /home/claude/malak-chiropractic/src/app/api; mv /tmp/ks_hold /home/claude/malak-chiropractic/src/app/keystatic' EXIT
rm -rf out .next && STATIC_EXPORT=1 NEXT_PUBLIC_STATIC_SITE=1 npx next build 2>&1 | grep -E "rror|✓ Gen"
cd out
# Drop RSC payloads (pages fall back to normal loads), Next starter SVGs and the internal design-system page.
find . -name "*.txt" ! -name robots.txt -delete
rm -rf design-system file.svg globe.svg next.svg vercel.svg window.svg _not-found
find . -type d -empty -delete
python3 /home/claude/malak-chiropractic/scripts/wix-postprocess.py out
cd .. && rm -f /home/claude/malak-chiropractic-wix.zip && (cd out && zip -qr /home/claude/malak-chiropractic-wix.zip .)
du -sh out; find out -type f | wc -l; ls -la /home/claude/malak-chiropractic-wix.zip
