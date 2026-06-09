#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

DEPLOY_HOST="${DEPLOY_HOST:?Set DEPLOY_HOST}"
DEPLOY_USER="${DEPLOY_USER:-root}"
DEPLOY_APP_DIR="${DEPLOY_APP_DIR:-/opt/your-next-customers}"
DEPLOY_PORT="${DEPLOY_PORT:-8787}"
DEPLOY_SERVICE_NAME="${DEPLOY_SERVICE_NAME:-your-next-customers}"
DEPLOY_ENVIRONMENT="${DEPLOY_ENVIRONMENT:-production}"

SSH_OPTS=(-o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null)

if [[ -n "${DEPLOY_SSH_KEY:-}" ]]; then
  KEY_FILE="$(mktemp)"
  trap 'rm -f "$KEY_FILE"' EXIT
  printf '%s\n' "$DEPLOY_SSH_KEY" >"$KEY_FILE"
  chmod 600 "$KEY_FILE"
  SSH_OPTS+=(-i "$KEY_FILE")
fi

REMOTE="${DEPLOY_USER}@${DEPLOY_HOST}"
ARCHIVE="/tmp/your-next-customers-${DEPLOY_ENVIRONMENT}-$$.tar.gz"

echo ">>> Packaging (${DEPLOY_ENVIRONMENT})..."
tar czf "$ARCHIVE" \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.env' \
  --exclude='.env.local' \
  --exclude='.git' \
  .

echo ">>> Uploading to ${REMOTE}:${DEPLOY_APP_DIR}..."
ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '${DEPLOY_APP_DIR}'"
scp "${SSH_OPTS[@]}" "$ARCHIVE" "${REMOTE}:/tmp/your-next-customers.tar.gz"

echo ">>> Extracting (preserving .env)..."
ssh "${SSH_OPTS[@]}" "$REMOTE" bash -s <<REMOTE_SCRIPT
set -euo pipefail
APP_DIR='${DEPLOY_APP_DIR}'
if test -f "\$APP_DIR/.env"; then
  cp "\$APP_DIR/.env" /tmp/your-next-customers.env.bak
fi
rm -rf "\$APP_DIR"
mkdir -p "\$APP_DIR"
tar xzf /tmp/your-next-customers.tar.gz -C "\$APP_DIR"
rm -f /tmp/your-next-customers.tar.gz
if test -f /tmp/your-next-customers.env.bak; then
  mv /tmp/your-next-customers.env.bak "\$APP_DIR/.env"
fi
REMOTE_SCRIPT

rm -f "$ARCHIVE"

echo ">>> Running remote setup..."
ssh "${SSH_OPTS[@]}" "$REMOTE" \
  "DEPLOY_APP_DIR='${DEPLOY_APP_DIR}' DEPLOY_PORT='${DEPLOY_PORT}' DEPLOY_SERVICE_NAME='${DEPLOY_SERVICE_NAME}' bash '${DEPLOY_APP_DIR}/deploy/remote-setup.sh'"

echo ""
echo ">>> Deploy finished (${DEPLOY_ENVIRONMENT})"
echo "    https://openlead.airus.us"
