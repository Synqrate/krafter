#!/usr/bin/env bash
#
# Привязка домена к приложению на Linux: Nginx → Next.js (PM2 на localhost).
# TLS через Let's Encrypt (certbot). Ubuntu/Debian.
#
# Требуется:
#   - A/AAAA записи DNS домена на IP этого сервера
#   - Уже запущенное приложение: PM2 слушает 127.0.0.1:APP_PORT (см. ecosystem.config.cjs)
#
# Запуск (root):
#   export DOMAIN=playcrafter.example.com
#   export EMAIL_SSL=you@example.com          # для Let's Encrypt (соглашения)
#   sudo -E bash scripts/setup-domain.sh
#
# Переменные:
#   DOMAIN        — обязательно, основной хост (без https://)
#   EMAIL_SSL     — email для certbot (рекомендуется)
#   INCLUDE_WWW   — если 1, в server_name добавится www.$DOMAIN (нужна DNS запись www)
#   APP_PORT      — порт Next.js (как в PM2, по умолчанию 3000)
#   SKIP_CERTBOT  — если 1, только HTTP (80), без HTTPS
#   REMOVE_NGINX_DEFAULT — если 1, отключает sites-enabled/default (удобно на VPS с одним сайтом)
#
# После успешного certbot конфиг будет дополнен SSL; при необходимости:
#   certbot renew --dry-run
#

set -euo pipefail

DOMAIN="${DOMAIN:-}"
EMAIL_SSL="${EMAIL_SSL:-}"
INCLUDE_WWW="${INCLUDE_WWW:-1}"
APP_PORT="${APP_PORT:-3000}"
SKIP_CERTBOT="${SKIP_CERTBOT:-0}"
REMOVE_NGINX_DEFAULT="${REMOVE_NGINX_DEFAULT:-0}"

if [[ -z "$DOMAIN" ]]; then
  echo "Задайте домен, например:"
  echo "  export DOMAIN=playcrafter.example.com"
  echo "  export EMAIL_SSL=admin@example.com"
  echo "  sudo -E bash scripts/setup-domain.sh"
  exit 1
fi

if [[ "${EUID:-0}" -ne 0 ]]; then
  echo "Запустите от root: sudo -E bash scripts/setup-domain.sh"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE="${SCRIPT_DIR}/nginx/playcrafter.conf.template"
NGINX_SITE="/etc/nginx/sites-available/playcrafter"
NGINX_ENABLED="/etc/nginx/sites-enabled/playcrafter"

if [[ ! -f "$TEMPLATE" ]]; then
  echo "Не найден шаблон: $TEMPLATE"
  exit 1
fi

if [[ "$INCLUDE_WWW" == "1" ]]; then
  SERVER_NAMES="${DOMAIN} www.${DOMAIN}"
  CERT_DOMAINS=(-d "$DOMAIN" -d "www.${DOMAIN}")
else
  SERVER_NAMES="${DOMAIN}"
  CERT_DOMAINS=(-d "$DOMAIN")
fi

apt-get update -y
apt-get install -y nginx

sed -e "s/__SERVER_NAMES__/${SERVER_NAMES}/g" \
    -e "s/__APP_PORT__/${APP_PORT}/g" \
  "$TEMPLATE" >"$NGINX_SITE"

ln -sf "$NGINX_SITE" "$NGINX_ENABLED"
if [[ "$REMOVE_NGINX_DEFAULT" == "1" ]] && [[ -e /etc/nginx/sites-enabled/default ]]; then
  rm -f /etc/nginx/sites-enabled/default
fi
nginx -t
systemctl reload nginx

echo "[nginx] Прокси на 127.0.0.1:${APP_PORT} для: ${SERVER_NAMES}"

if [[ "$SKIP_CERTBOT" == "1" ]]; then
  echo "[ssl] SKIP_CERTBOT=1 — HTTPS не настраивался. Проверьте http://${DOMAIN}/"
  exit 0
fi

apt-get install -y certbot python3-certbot-nginx

if [[ -z "$EMAIL_SSL" ]]; then
  echo "Для certbot лучше задать EMAIL_SSL=your@email.com (соглашение LE)."
  certbot --nginx "${CERT_DOMAINS[@]}" --non-interactive --agree-tos --register-unsafely-without-email
else
  certbot --nginx "${CERT_DOMAINS[@]}" --non-interactive --agree-tos -m "$EMAIL_SSL"
fi

systemctl reload nginx
echo "[ssl] Готово. Откройте https://${DOMAIN}/"
