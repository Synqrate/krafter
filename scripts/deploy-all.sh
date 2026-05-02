#!/usr/bin/env bash
#
# Одна команда: сервер → репозиторий → сборка → PM2 → Nginx → Let's Encrypt (SSL).
# Ubuntu/Debian. Нужны DNS A/AAAA на этот сервер до запуска.
#
#   sudo -E bash scripts/deploy-all.sh
#
# Одной строкой (первый запуск с клонированием):
#   sudo -E env DOMAIN=site.com EMAIL_SSL=you@mail.com GIT_REPO_URL=https://github.com/you/repo.git bash scripts/deploy-all.sh
#
# Повторный деплой того же сервера (только обновление кода + SSL уже есть):
#   sudo -E env DOMAIN=site.com EMAIL_SSL=you@mail.com bash scripts/deploy-all.sh
#
# Обязательные переменные:
#   DOMAIN         — например playcrafter.example.com
#   EMAIL_SSL      — email для Let's Encrypt
#   GIT_REPO_URL   — если каталог APP_DIR ещё без git clone
#
# Опционально:
#   APP_DIR        — каталог приложения (по умолчанию /var/www/playcrafter)
#   GIT_BRANCH     — ветка (main)
#   DEPLOY_USER    — пользователь для npm/pm2 (по умолчанию SUDO_USER при sudo)
#   INCLUDE_WWW    — 1 = www.домен в сертификате (нужна DNS для www)
#   APP_PORT       — порт Next (3000)
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

DOMAIN="${DOMAIN:-}"
EMAIL_SSL="${EMAIL_SSL:-}"
GIT_REPO_URL="${GIT_REPO_URL:-}"
APP_DIR="${APP_DIR:-/var/www/playcrafter}"
GIT_BRANCH="${GIT_BRANCH:-main}"
INCLUDE_WWW="${INCLUDE_WWW:-1}"
APP_PORT="${APP_PORT:-3000}"

if [[ "${EUID:-0}" -ne 0 ]]; then
  echo "Повтор с sudo (сохраняем переменные окружения)..."
  exec sudo -E bash "$SCRIPT_DIR/deploy-all.sh" "$@"
fi

DEPLOY_USER="${DEPLOY_USER:-${SUDO_USER:-}}"
if [[ -z "$DEPLOY_USER" || "$DEPLOY_USER" == "root" ]]; then
  echo "Запускайте так: sudo -E bash scripts/deploy-all.sh"
  echo "или задайте DEPLOY_USER=ubuntu (пользователь для PM2 и файлов)."
  exit 1
fi

if [[ -z "$DOMAIN" || -z "$EMAIL_SSL" ]]; then
  echo "Задайте домен и email для SSL:"
  echo "  export DOMAIN=example.com"
  echo "  export EMAIL_SSL=you@example.com"
  echo "  export GIT_REPO_URL=https://github.com/you/repo.git   # при первом запуске"
  echo "  sudo -E bash scripts/deploy-all.sh"
  exit 1
fi

log() { printf '[deploy-all] %s\n' "$*"; }

log "Пользователь деплоя: $DEPLOY_USER → $APP_DIR"

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y curl git ca-certificates nginx certbot python3-certbot-nginx

if ! command -v node >/dev/null 2>&1; then
  log "Установка Node.js 22.x"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

npm install -g pm2

mkdir -p "$APP_DIR"

if [[ ! -d "$APP_DIR/.git" ]]; then
  if [[ -z "$GIT_REPO_URL" ]]; then
    echo "Нет репозитория в $APP_DIR — задайте GIT_REPO_URL для клонирования."
    exit 1
  fi
  log "git clone → $APP_DIR"
  git clone --branch "$GIT_BRANCH" "$GIT_REPO_URL" "$APP_DIR"
fi

chown -R "$DEPLOY_USER:$DEPLOY_USER" "$APP_DIR"

log "git pull + npm ci + build + PM2"
sudo -u "$DEPLOY_USER" bash <<DEPLOY_EOF
set -euo pipefail
cd "$APP_DIR"
git fetch origin
git checkout "$GIT_BRANCH"
git pull origin "$GIT_BRANCH" --ff-only
export NODE_ENV=production
npm ci
npm run build
pm2 startOrReload scripts/ecosystem.config.cjs --only playcrafter-landing --update-env
pm2 save
DEPLOY_EOF

export DOMAIN EMAIL_SSL INCLUDE_WWW APP_PORT SKIP_CERTBOT=0 REMOVE_NGINX_DEFAULT=1
log "Nginx + SSL (certbot)"
bash "$SCRIPT_DIR/setup-domain.sh"

log "Готово: https://${DOMAIN}/"
