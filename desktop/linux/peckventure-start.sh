#!/bin/sh
# Startet Peckventure. Falls die Chromium-Sandbox auf diesem System nicht verfügbar ist,
# wird ohne Sandbox gestartet (das Spiel lädt nur eigene, lokale Dateien).
DIR="$(cd "$(dirname "$(readlink -f "$0")")" && pwd)"
if [ -u "$DIR/chrome-sandbox" ] || unshare --user --map-root-user true >/dev/null 2>&1; then
  exec "$DIR/peckventure" "$@"
else
  exec "$DIR/peckventure" --no-sandbox "$@"
fi
