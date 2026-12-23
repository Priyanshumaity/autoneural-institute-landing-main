#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ -x "$ROOT_DIR/node_modules/.bin/next" ]; then
  NEXT_BIN="$ROOT_DIR/node_modules/.bin/next"
elif [ -x "$ROOT_DIR/frontend/node_modules/.bin/next" ]; then
  NEXT_BIN="$ROOT_DIR/frontend/node_modules/.bin/next"
else
  echo "Error: next binary not found in node_modules." >&2
  exit 1
fi

export DJANGO_INTERNAL_URL="${DJANGO_INTERNAL_URL:-http://127.0.0.1:8001}"

# Stop any leftover local Django dev instance on 8001
if [ -f /tmp/ait-django.pid ]; then
  OLD_PID="$(cat /tmp/ait-django.pid || true)"
  if [ -n "$OLD_PID" ] && kill -0 "$OLD_PID" 2>/dev/null; then
    kill "$OLD_PID" 2>/dev/null || true
    sleep 0.3
  fi
  rm -f /tmp/ait-django.pid
fi
pkill -f "manage.py runserver 127.0.0.1:8001" 2>/dev/null || true

# Start Next.js on port 3000 immediately so platform health probes succeed within ~1-2s
"$NEXT_BIN" dev "$ROOT_DIR/frontend" -H 0.0.0.0 -p 3000 &
NEXT_PID=$!

# Bootstrap Django dependencies, migrate, seed, and start Django API on 127.0.0.1:8001
(
  : > /tmp/ait-django.log
  bash "$ROOT_DIR/scripts/ensure-python-deps.sh" >>/tmp/ait-django.log 2>&1
  PYTHON_BIN="$ROOT_DIR/backend/.venv/bin/python"
  "$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" migrate --noinput >>/tmp/ait-django.log 2>&1
  "$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" seed_ait >>/tmp/ait-django.log 2>&1
  "$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" runserver 127.0.0.1:8001 --noreload >>/tmp/ait-django.log 2>&1 &
  DJANGO_PID=$!
  echo "$DJANGO_PID" > /tmp/ait-django.pid
  wait "$DJANGO_PID"
) &
DJANGO_BOOT_PID=$!

cleanup() {
  if kill -0 "$NEXT_PID" 2>/dev/null; then
    kill "$NEXT_PID" 2>/dev/null || true
  fi
  if kill -0 "$DJANGO_BOOT_PID" 2>/dev/null; then
    kill "$DJANGO_BOOT_PID" 2>/dev/null || true
  fi
  if [ -f /tmp/ait-django.pid ]; then
    DPID="$(cat /tmp/ait-django.pid || true)"
    if [ -n "$DPID" ] && kill -0 "$DPID" 2>/dev/null; then
      kill "$DPID" 2>/dev/null || true
    fi
    rm -f /tmp/ait-django.pid
  fi
  pkill -f "manage.py runserver 127.0.0.1:8001" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

wait "$NEXT_PID"
