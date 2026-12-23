#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

TS_FILES="$(find . \( -name '*.ts' -o -name '*.tsx' \) \
  -not -path './node_modules/*' \
  -not -path './frontend/node_modules/*' \
  -not -path './backend/.venv/*' \
  -not -path './frontend/.next/*' \
  -not -path './frontend/.next-dev/*' \
  -not -path './.next/*' \
  -not -path './.next-dev/*')"

if [ -n "$TS_FILES" ]; then
  echo "ERROR: Forbidden TypeScript files remain:" >&2
  echo "$TS_FILES" >&2
  exit 1
fi

if [ -d "$ROOT_DIR/src/app/api" ] || [ -f "$ROOT_DIR/server.ts" ] || [ -f "$ROOT_DIR/server.js" ]; then
  echo "ERROR: Legacy Node.js/Express server code must not exist." >&2
  exit 1
fi

for js_file in \
  frontend/next.config.js \
  frontend/postcss.config.mjs \
  frontend/src/data/webinarData.js \
  frontend/src/utils/webinarLogic.js \
  frontend/src/utils/webinarLogic.test.js \
  frontend/src/services/apiClient.js \
  frontend/src/lib/serverBootstrap.js
do
  node --check "$js_file"
done

PYTHON_BIN="$ROOT_DIR/backend/.venv/bin/python"
if [ -x "$PYTHON_BIN" ]; then
  "$PYTHON_BIN" "$ROOT_DIR/backend/manage.py" check
fi

echo "JS + Django verification passed (0 TypeScript files, 0 Node backend files)."
