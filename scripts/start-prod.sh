#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

PYTHON_BIN="$ROOT_DIR/backend/.venv/bin/python"
if [ ! -x "$PYTHON_BIN" ]; then
  PYTHON_BIN="$(command -v python3)"
fi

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

"$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" runserver 127.0.0.1:8001 --noreload >/tmp/ait-django-prod.log 2>&1 &
DJANGO_PID=$!

cleanup() {
  if kill -0 "$DJANGO_PID" 2>/dev/null; then
    kill "$DJANGO_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

exec "$NEXT_BIN" start "$ROOT_DIR/frontend" -H 0.0.0.0 -p 3000
