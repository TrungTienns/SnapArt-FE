#!/usr/bin/env bash

set -Eeuo pipefail

APP_DIR="${APP_DIR:-/var/www/snapart-fe}"
PM2_APP="${PM2_APP:-snapart-fe}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:3000}"
BACKUP_DIR=""

cd "$APP_DIR"

restore_previous_build() {
  if [[ -z "$BACKUP_DIR" || ! -d "$BACKUP_DIR" ]]; then
    return
  fi

  echo "Deployment failed; restoring the previous Next.js build."
  rm -rf "$APP_DIR/.next"
  mv "$BACKUP_DIR" "$APP_DIR/.next"
  BACKUP_DIR=""
  pm2 restart "$PM2_APP" >/dev/null 2>&1 || true
}

trap restore_previous_build ERR

if [[ -d "$APP_DIR/.next" ]]; then
  BACKUP_DIR="$(mktemp -d /tmp/snapart-next-backup.XXXXXX)"
  rmdir "$BACKUP_DIR"
  mv "$APP_DIR/.next" "$BACKUP_DIR"
fi

echo "Installing dependencies…"
npm ci

echo "Building FE…"
npm run build

echo "Starting the new build…"
pm2 restart "$PM2_APP" --update-env

echo "Waiting for the app to answer…"
for attempt in {1..20}; do
  if curl --fail --silent --show-error "$HEALTH_URL" >/dev/null; then
    echo "FE deployment completed successfully."
    trap - ERR
    [[ -z "$BACKUP_DIR" ]] || rm -rf "$BACKUP_DIR"
    exit 0
  fi
  sleep 1
done

echo "The new process did not answer on ${HEALTH_URL}."
exit 1
