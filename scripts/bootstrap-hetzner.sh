#!/usr/bin/env bash
set -euo pipefail

# Usage: curl -sS https://raw.githubusercontent.com/deskhei9-bot/bill-invoicing/main/scripts/bootstrap-hetzner.sh | bash
# Or copy this file to the server and execute as root.

APP_USER="deploy"
APP_HOME="/var/www"
REPO_URL="https://github.com/deskhei9-bot/bill-invoicing.git"
PROJECT_DIR="${APP_HOME}/bill"
NODE_VERSION="20"

if [[ $EUID -ne 0 ]]; then
  echo "Run this script as root" >&2
  exit 1
fi

apt update && apt upgrade -y
apt install -y build-essential git curl ufw nginx

if ! command -v node >/dev/null; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_VERSION}.x" | bash -
  apt install -y nodejs
fi

corepack enable
corepack prepare pnpm@latest --activate

if ! id -u "${APP_USER}" >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" "${APP_USER}"
  usermod -aG sudo "${APP_USER}"
fi

mkdir -p "${APP_HOME}"
chown "${APP_USER}:${APP_USER}" "${APP_HOME}"

if [[ ! -d "${PROJECT_DIR}" ]]; then
  sudo -u "${APP_USER}" git clone "${REPO_URL}" "${PROJECT_DIR}"
else
  sudo -u "${APP_USER}" bash -c "cd '${PROJECT_DIR}' && git pull"
fi

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

systemctl enable nginx
systemctl start nginx

echo "Bootstrap complete. Switch to ${APP_USER} user to continue deployment."
