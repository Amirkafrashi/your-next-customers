#!/bin/bash
# Install Node.js deps, build Next.js standalone, configure systemd. Runs on VPS after extract.
set -euo pipefail

APP_DIR="${DEPLOY_APP_DIR:-/opt/your-next-customers}"
PORT="${DEPLOY_PORT:-8787}"
SERVICE_NAME="${DEPLOY_SERVICE_NAME:-your-next-customers}"

cd "$APP_DIR"

export DEBIAN_FRONTEND=noninteractive
if command -v apt-get >/dev/null 2>&1; then
  apt-get update -qq
  apt-get install -y -qq curl ca-certificates >/dev/null
fi

# Install Node.js 20 if missing
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | cut -d. -f1 | tr -d v)" -lt 18 ]]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y -qq nodejs
fi

echo ">>> Node $(node -v) npm $(npm -v)"

npm ci --omit=dev=false
npm run build

# Standalone output paths
STANDALONE="$APP_DIR/.next/standalone"
cp -r "$APP_DIR/public" "$STANDALONE/public"
cp -r "$APP_DIR/.next/static" "$STANDALONE/.next/static"

cat > "/etc/systemd/system/${SERVICE_NAME}.service" <<UNIT
[Unit]
Description=Your Next Customers (${SERVICE_NAME})
After=network.target

[Service]
Type=simple
WorkingDirectory=${STANDALONE}
Environment=NODE_ENV=production
Environment=PORT=${PORT}
Environment=HOSTNAME=0.0.0.0
Environment=NEXT_PUBLIC_SITE_URL=https://openlead.airus.us
EnvironmentFile=-${APP_DIR}/.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
UNIT

# Stop legacy Python app if it holds the same port
systemctl stop leadgen-brain 2>/dev/null || true
systemctl disable leadgen-brain 2>/dev/null || true

systemctl daemon-reload
systemctl enable "${SERVICE_NAME}"
systemctl restart "${SERVICE_NAME}"
sleep 3
systemctl is-active "${SERVICE_NAME}"

curl -sf -o /dev/null "http://127.0.0.1:${PORT}/" || (
  journalctl -u "${SERVICE_NAME}" -n 40 --no-pager
  exit 1
)

echo ">>> ${SERVICE_NAME} running on port ${PORT}"
