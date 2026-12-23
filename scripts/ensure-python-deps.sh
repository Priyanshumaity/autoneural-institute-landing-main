#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VENV_DIR="$ROOT_DIR/backend/.venv"
VENV_PY="$VENV_DIR/bin/python"
REQ_FILE="$ROOT_DIR/backend/requirements.txt"
LOCK_DIR="/tmp/ait-venv.lock"

if [ -x "$VENV_PY" ] && "$VENV_PY" -c "import django, rest_framework, pyotp, corsheaders, razorpay, psycopg2, pkg_resources, gunicorn" >/dev/null 2>&1; then
  exit 0
fi

# Acquire simple atomic lock so concurrent scripts never clobber backend/.venv
LOCKED=0
for _ in $(seq 1 120); do
  if mkdir "$LOCK_DIR" 2>/dev/null; then
    LOCKED=1
    break
  fi
  sleep 0.5
done

cleanup_lock() {
  if [ "$LOCKED" -eq 1 ]; then
    rmdir "$LOCK_DIR" 2>/dev/null || true
  fi
}
trap cleanup_lock EXIT INT TERM

# Re-check after acquiring lock
if [ -x "$VENV_PY" ] && "$VENV_PY" -c "import django, rest_framework, pyotp, corsheaders, razorpay, psycopg2, pkg_resources, gunicorn" >/dev/null 2>&1; then
  exit 0
fi

echo "Bootstrapping Python virtual environment for Django backend..."
SYS_PY="$(command -v python3)"
rm -rf "$VENV_DIR"

if "$SYS_PY" -m venv "$VENV_DIR" >/dev/null 2>&1 && [ -x "$VENV_DIR/bin/pip" ]; then
  "$VENV_DIR/bin/pip" install --disable-pip-version-check -q -r "$REQ_FILE"
  exit 0
fi

rm -rf "$VENV_DIR"
"$SYS_PY" -m venv --without-pip "$VENV_DIR"
TMP_GET_PIP="$(mktemp /tmp/get-pip.XXXXXX.py)"
"$VENV_PY" -c "import urllib.request, sys; open(sys.argv[1], 'wb').write(urllib.request.urlopen('https://bootstrap.pypa.io/get-pip.py', timeout=45).read())" "$TMP_GET_PIP"
"$VENV_PY" "$TMP_GET_PIP" --disable-pip-version-check -q
rm -f "$TMP_GET_PIP"
"$VENV_DIR/bin/pip" install --disable-pip-version-check -q -r "$REQ_FILE"
