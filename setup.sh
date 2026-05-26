#!/bin/bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INDEX_FILE="$SCRIPT_DIR/index.html"
FILE_URL="file://$INDEX_FILE"

echo "Launching AD&D 2e (file-first mode)..."
open "$FILE_URL" 2>/dev/null || xdg-open "$FILE_URL" 2>/dev/null || echo "Please open $INDEX_FILE manually"

if [ "$1" != "--serve" ]; then
	echo "Tip: run ./setup.sh --serve to start optional HTTP mode (useful for service worker/PWA checks)."
	exit 0
fi

echo "Starting optional HTTP server on http://localhost:8080/index.html ..."
if command -v python3 >/dev/null 2>&1; then
	PY_CMD="python3"
elif command -v python >/dev/null 2>&1; then
	PY_CMD="python"
else
	echo "Python was not found. Install Python 3 or run setup.sh without --serve for file:// mode."
	exit 1
fi

cd "$SCRIPT_DIR" || exit 1
$PY_CMD -m http.server 8080 &
sleep 2
open http://localhost:8080/index.html 2>/dev/null || xdg-open http://localhost:8080/index.html 2>/dev/null || echo "Please open http://localhost:8080/index.html manually"
wait
