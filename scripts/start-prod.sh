#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

bash "$ROOT_DIR/scripts/ensure-python-deps.sh"
PYTHON_BIN="$ROOT_DIR/backend/.venv/bin/python"

if [ -x "$ROOT_DIR/node_modules/.bin/next" ]; then
  NEXT_BIN="$ROOT_DIR/node_modules/.bin/next"
elif [ -x "$ROOT_DIR/frontend/node_modules/.bin/next" ]; then
  NEXT_BIN="$ROOT_DIR/frontend/node_modules/.bin/next"
else
  echo "Error: next binary not found in node_modules." >&2
  exit 1
fi

export DJANGO_INTERNAL_URL="${DJANGO_INTERNAL_URL:-http://127.0.0.1:8001}"

"$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" migrate --noinput
"$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" seed_ait

GUNICORN_BIN="$ROOT_DIR/backend/.venv/bin/gunicorn"
if [ -x "$GUNICORN_BIN" ]; then
  (cd "$ROOT_DIR/backend" && exec "$GUNICORN_BIN" config.wsgi:application --bind 127.0.0.1:8001 --workers 2 --timeout 60 --access-logfile - --error-logfile -) >/tmp/ait-django-prod.log 2>&1 &
else
  "$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" runserver 127.0.0.1:8001 --noreload >/tmp/ait-django-prod.log 2>&1 &
fi
DJANGO_PID=$!

NEXT_PID=""
cleanup() {
  if [ -n "$NEXT_PID" ] && kill -0 "$NEXT_PID" 2>/dev/null; then
    kill "$NEXT_PID" 2>/dev/null || true
  fi
  if kill -0 "$DJANGO_PID" 2>/dev/null; then
    kill "$DJANGO_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

for _ in $(seq 1 40); do
  if "$PYTHON_BIN" -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8001/api/health', timeout=1)" >/dev/null 2>&1; then
    break
  fi
  sleep 0.25
done

"$NEXT_BIN" start "$ROOT_DIR/frontend" -H 0.0.0.0 -p "${PORT:-3000}" &
NEXT_PID=$!
wait "$NEXT_PID"
