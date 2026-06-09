#!/usr/bin/env bash
# Remote deploy script executed on VPS (called from GitHub Actions via SSH)
set -euo pipefail

APP_DIR="/opt/your-next-customers"
REPO="https://github.com/Amirkafrashi/your-next-customers.git"

export DEBIAN_FRONTEND=noninteractive

if test -d "$APP_DIR/.git"; then
  cd "$APP_DIR"
  git fetch origin main
  git reset --hard origin/main
else
  rm -rf "$APP_DIR"
  git clone "$REPO" "$APP_DIR"
fi

echo "NEXT_PUBLIC_SITE_URL=https://openlead.airus.us" > "$APP_DIR/.env"

DEPLOY_APP_DIR="$APP_DIR" DEPLOY_PORT=8787 DEPLOY_SERVICE_NAME=your-next-customers \
  bash "$APP_DIR/deploy/remote-setup.sh"

bash "$APP_DIR/deploy/setup-openlead-nginx.sh" 2>/dev/null || true

curl -sf "http://127.0.0.1:8787/" >/dev/null
echo "Deploy OK on port 8787"
