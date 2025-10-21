#!/usr/bin/env bash
set -euo pipefail

# Run as deploy user on the VPS
# Usage: ./scripts/deploy.sh

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="${PROJECT_ROOT}/apps/backend"
ADMIN_DIST="${PROJECT_ROOT}/apps/admin-frontend/dist"
CLIENT_DIST="${PROJECT_ROOT}/apps/client-frontend/dist"
MARKETING_DIST="${PROJECT_ROOT}/apps/marketing-frontend/dist"
PUBLIC_ROOT="/var/www/public"
ADMIN_ROOT="${PUBLIC_ROOT}/admin"
CLIENT_ROOT="${PUBLIC_ROOT}/client"
MARKETING_ROOT="/var/www/mmapkdownload.com"
ENV_FILE="${BACKEND_DIR}/.env"

if [[ ! -f "${ENV_FILE}" ]]; then
  echo "Missing backend .env file at ${ENV_FILE}" >&2
  exit 1
fi

pnpm install --frozen-lockfile

pnpm --filter backend run prisma:generate
pnpm --filter backend exec prisma migrate deploy
pnpm --filter backend exec prisma db seed

pnpm --filter backend build
pnpm --filter admin-frontend build
pnpm --filter client-frontend build
pnpm --filter marketing-frontend build

mkdir -p "${ADMIN_ROOT}" "${CLIENT_ROOT}"
rsync -a --delete "${ADMIN_DIST}/" "${ADMIN_ROOT}/"
rsync -a --delete "${CLIENT_DIST}/" "${CLIENT_ROOT}/"
mkdir -p "${MARKETING_ROOT}"
rsync -a --delete "${MARKETING_DIST}/" "${MARKETING_ROOT}/"

pm2 describe bill-backend >/dev/null 2>&1 || pm2 start "${BACKEND_DIR}/dist/server.js" --name bill-backend --time
pm2 reload bill-backend
pm2 save

echo "Deployment finished successfully."
