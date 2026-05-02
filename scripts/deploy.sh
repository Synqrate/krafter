#!/usr/bin/env bash
#
# Авто-развёртывание Next.js на сервере (Linux).
#
# Использование:
#   chmod +x scripts/deploy.sh
#   ./scripts/deploy.sh
#
# Переменные окружения (опционально):
#   DEPLOY_PATH   — каталог с клоном репозитория (по умолчанию: родитель scripts/)
#   GIT_BRANCH    — ветка (по умолчанию: main)
#   PM2_APP_NAME  — имя приложения в PM2 (по умолчанию: playcrafter-landing)
#   SKIP_GIT      — если 1, не выполнять git pull
#   SKIP_PM2      — если 1, не перезапускать PM2
#
# Пример одноразовой настройки на сервере:
#   export DEPLOY_PATH=/var/www/playcrafter
#   cd "$DEPLOY_PATH" && git clone <your-repo-url> . && npm ci
#
# Домен и HTTPS (Nginx + certbot), после первого деплоя и PM2:
#   export DOMAIN=your-site.com
#   export EMAIL_SSL=you@example.com
#   sudo -E bash scripts/setup-domain.sh
#

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
DEPLOY_PATH="${DEPLOY_PATH:-$ROOT_DIR}"
GIT_BRANCH="${GIT_BRANCH:-main}"
PM2_APP_NAME="${PM2_APP_NAME:-playcrafter-landing}"
SKIP_GIT="${SKIP_GIT:-0}"
SKIP_PM2="${SKIP_PM2:-0}"

log() {
  printf '[%s] %s\n' "$(date -u +'%Y-%m-%dT%H:%M:%SZ')" "$*"
}

fail() {
  log "ERROR: $*"
  exit 1
}

command -v node >/dev/null 2>&1 || fail "Node.js не найден. Установите Node 20+ (например, через nvm)."
command -v npm >/dev/null 2>&1 || fail "npm не найден."

cd "$DEPLOY_PATH" || fail "Каталог не найден: $DEPLOY_PATH"

if [[ "$SKIP_GIT" != "1" ]]; then
  command -v git >/dev/null 2>&1 || fail "git не найден."
  log "Git: fetch + checkout $GIT_BRANCH"
  git fetch origin
  git checkout "$GIT_BRANCH"
  git pull origin "$GIT_BRANCH" --ff-only
fi

export NODE_ENV=production

log "npm ci"
npm ci

log "npm run build"
npm run build

if [[ "$SKIP_PM2" != "1" ]] && command -v pm2 >/dev/null 2>&1; then
  ECOSYSTEM="${DEPLOY_PATH}/scripts/ecosystem.config.cjs"
  if [[ -f "$ECOSYSTEM" ]]; then
    log "PM2: reload $PM2_APP_NAME (ecosystem)"
    pm2 startOrReload "$ECOSYSTEM" --only "$PM2_APP_NAME" --update-env
  else
    log "PM2: restart $PM2_APP_NAME (без ecosystem — убедитесь, что процесс уже создан)"
    pm2 restart "$PM2_APP_NAME" --update-env || fail "PM2: создайте процесс: pm2 start npm --name $PM2_APP_NAME -- start"
  fi
  pm2 save || true
elif [[ "$SKIP_PM2" != "1" ]]; then
  log "PM2 не установлен — пропуск перезапуска. Запуск вручную: cd $DEPLOY_PATH && NODE_ENV=production npm start"
fi

log "Готово."
