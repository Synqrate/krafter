#!/usr/bin/env bash
#
# Первичная настройка сервера (Ubuntu/Debian): Node через NodeSource, PM2, клон репо.
# Запуск: sudo bash scripts/setup-server.sh
#
# Переменные:
#   GIT_REPO_URL — URL репозитория (обязательно)
#   APP_DIR      — каталог установки (по умолчанию: /var/www/playcrafter)
#   GIT_BRANCH   — ветка (по умолчанию: main)
#

set -euo pipefail

GIT_REPO_URL="${GIT_REPO_URL:-}"
APP_DIR="${APP_DIR:-/var/www/playcrafter}"
GIT_BRANCH="${GIT_BRANCH:-main}"

if [[ -z "$GIT_REPO_URL" ]]; then
  echo "Задайте GIT_REPO_URL, например:"
  echo "  export GIT_REPO_URL=https://github.com/you/playcrafter.git"
  echo "  sudo -E bash scripts/setup-server.sh"
  exit 1
fi

if [[ "${EUID:-0}" -ne 0 ]]; then
  echo "Запустите с правами root: sudo bash scripts/setup-server.sh"
  exit 1
fi

apt-get update -y
apt-get install -y curl git ca-certificates

if ! command -v node >/dev/null 2>&1; then
  echo "Установка Node.js 22.x (NodeSource)..."
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

npm install -g pm2

mkdir -p "$APP_DIR"
if [[ ! -d "$APP_DIR/.git" ]]; then
  git clone --branch "$GIT_BRANCH" "$GIT_REPO_URL" "$APP_DIR"
else
  echo "Репозиторий уже есть в $APP_DIR, пропуск clone"
fi

chown -R "${SUDO_USER:-root}:${SUDO_USER:-root}" "$APP_DIR" 2>/dev/null || true

echo ""
echo "Дальше от имени пользователя деплоя:"
echo "  cd $APP_DIR"
echo "  chmod +x scripts/deploy.sh scripts/setup-domain.sh"
echo "  ./scripts/deploy.sh"
echo ""
echo "Один раз PM2:"
echo "  cd $APP_DIR && npm ci && npm run build"
echo "  pm2 start scripts/ecosystem.config.cjs && pm2 save && pm2 startup"
echo ""
echo "Привязка домена и Let's Encrypt (DNS уже на IP сервера):"
echo "  export DOMAIN=example.com"
echo "  export EMAIL_SSL=you@example.com"
echo "  sudo -E bash scripts/setup-domain.sh"
