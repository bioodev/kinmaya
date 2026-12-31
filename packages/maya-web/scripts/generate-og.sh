#!/usr/bin/env bash
# Genera public/og.png (1200x630) renderizando scripts/og.html con Chrome/Chromium headless.
# Uso: pnpm --filter @kinmaya/maya-web og   (requiere google-chrome o chromium en el PATH)
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
"$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html"
echo "public/og.png generado"
