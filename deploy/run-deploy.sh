#!/usr/bin/env bash
set -euo pipefail

ENV_NAME="${1:?Usage: ./deploy/run-deploy.sh production}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CONFIG="${SCRIPT_DIR}/config/${ENV_NAME}.env"

if [[ ! -f "$CONFIG" ]]; then
  echo "Unknown environment: ${ENV_NAME}" >&2
  exit 1
fi

set -a
# shellcheck source=/dev/null
source "$CONFIG"
set +a

if [[ -z "${DEPLOY_HOST:-}" ]]; then
  echo "Set DEPLOY_HOST (e.g. export DEPLOY_HOST=216.128.156.32)" >&2
  exit 1
fi

exec bash "${SCRIPT_DIR}/deploy.sh"
