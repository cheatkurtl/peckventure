#!/bin/sh
# Baut alle Pakete: Windows-Installer, portable EXE und Linux-Installer
# (Electron-Builder läuft in einem kurzen Pfad, weil NSIS lange Pfade nicht mag)
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
B="${PECK_BUILD_DIR:-$TEMP/pvb}"
node "$ROOT/desktop/scripts/copy-game.js"
mkdir -p "$B"
cp "$ROOT/desktop/package.json" "$ROOT/desktop/package-lock.json" "$B/"
rm -rf "$B/game" "$B/src" "$B/build" "$B/dist"
cp -r "$ROOT/desktop/game" "$ROOT/desktop/src" "$ROOT/desktop/build" "$B/"
cd "$B"
# immer abgleichen, damit neue Abhängigkeiten (z. B. ws) mitkommen
npm install --no-audit --no-fund
# Windows-Signatur: ist ein Code-Signing-Zertifikat hinterlegt (CSC_LINK + CSC_KEY_PASSWORD,
# z. B. die .pfx-Datei), signiert electron-builder Installer und Programm automatisch.
if [ -n "$CSC_LINK$WIN_CSC_LINK" ]; then echo "Windows: wird signiert"; else export CSC_IDENTITY_AUTO_DISCOVERY=false; echo "Windows: kein Zertifikat hinterlegt - unsigniert"; fi
npx electron-builder --win nsis portable --x64
npx electron-builder --linux dir --x64
python "$ROOT/desktop/scripts/pack-linux.py" "$B/dist/linux-unpacked" "$ROOT/Downloads-Release/Peckventure-Linux-Installer.tar.gz" "$ROOT/desktop"
rm -f "$ROOT"/Downloads-Release/*.exe
cp "$B"/dist/*.exe "$ROOT/Downloads-Release/"
ls -la "$ROOT/Downloads-Release"
