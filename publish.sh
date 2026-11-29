#!/bin/bash
# Oyunu derler, sürüm dosyasını yazar ve kabuk + GitHub klasörlerine kopyalar
set -e
cd "$(dirname "$0")"
VER=$(grep -oP "GAME_VERSION = '\K[^']+" src/data.js)
NOTES="${1:-}"
npx esbuild src/main.js --bundle --minify --format=iife --outfile=game.js --log-level=warning
for D in shell/game ../mm-repo/game; do
  mkdir -p "$D"; cp index.html game.js "$D/"
  printf '{"version":"%s","files":["index.html","game.js"],"notes":"%s"}\n' "$VER" "$NOTES" > "$D/version.json"
done
echo "v$VER hazır"
