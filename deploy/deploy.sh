#!/usr/bin/env bash
# Build the site and switch Caddy to the new release atomically.
# Run on the server from /opt/docker/showroom. The live site only changes at the last two steps,
# so a failed build or an invalid Caddyfile leaves the current version untouched.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=/var/www/mirelli

git pull --ff-only
npm ci --no-audit --no-fund --ignore-scripts
npm run build
# Next also writes RSC payloads and a default 404 page that are never served.
find out -name 'index.txt' -delete
rm -rf out/404 out/404.html

caddy validate --config deploy/Caddyfile --adapter caddyfile

rel="$ROOT/releases/$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
mkdir -p "$rel"
cp -a out "$rel/site"
cp -a demos "$rel/demos"
sudo mkdir -p /etc/caddy/sites
sudo install -m 644 deploy/Caddyfile /etc/caddy/Caddyfile
ln -sfn "$rel" "$ROOT/current"
sudo systemctl reload caddy

# Requests, statistics and CRM (server/contact). The CRM password is made here once and stays on the server.
CENV=server/contact/.env
touch "$CENV" && chmod 600 "$CENV"
if ! grep -q '^CRM_PASSWORD=.' "$CENV"; then
  printf '\nCRM_PASSWORD=%s\n' "$(node -e 'const a="abcdefghjkmnpqrstuvwxyz23456789",r=require("crypto").randomInt;console.log([0,1,2].map(()=>Array.from({length:4},()=>a[r(a.length)]).join("")).join("-"))')" >> "$CENV"
fi
pm2 startOrReload deploy/ecosystem.config.cjs --update-env
pm2 save >/dev/null

# Tell search engines about the new pages (never fails the deploy).
node tools/indexnow.mjs || true
ls -1dt "$ROOT"/releases/* | tail -n +6 | xargs -r rm -rf
echo "deployed $rel"
echo "CRM: https://crm.mirelli.eu  password: grep CRM_PASSWORD $PWD/$CENV"
