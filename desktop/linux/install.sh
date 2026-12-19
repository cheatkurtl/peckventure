#!/bin/sh
# ============================================================
#  Peckventure – Installer für Linux
#  Installieren:    ./install.sh
#  Deinstallieren:  ./install.sh --uninstall
# ============================================================
set -e
DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
APP_DIR="$DATA/peckventure"
BIN_DIR="$HOME/.local/bin"
DESK_DIR="$DATA/applications"
ICON_DIR="$DATA/icons/hicolor/512x512/apps"
HERE="$(cd "$(dirname "$0")" && pwd)"

if [ "$1" = "--uninstall" ]; then
  rm -rf "$APP_DIR" "$BIN_DIR/peckventure" "$DESK_DIR/peckventure.desktop" "$ICON_DIR/peckventure.png"
  command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$DESK_DIR" >/dev/null 2>&1 || true
  echo "Peckventure wurde entfernt. Spielstände liegen weiter in ~/.config/Peckventure"
  exit 0
fi

echo ""
echo "  PECKVENTURE  –  Ein Specht-Abenteuer"
echo "  Installiere nach: $APP_DIR"
echo ""
rm -rf "$APP_DIR"
mkdir -p "$APP_DIR" "$BIN_DIR" "$DESK_DIR" "$ICON_DIR"
cp -r "$HERE/app/." "$APP_DIR/"
chmod +x "$APP_DIR/peckventure" "$APP_DIR/peckventure-start.sh" "$APP_DIR/chrome_crashpad_handler" 2>/dev/null || true
ln -sf "$APP_DIR/peckventure-start.sh" "$BIN_DIR/peckventure"
cp "$HERE/icon.png" "$ICON_DIR/peckventure.png"
cat > "$DESK_DIR/peckventure.desktop" <<DESK
[Desktop Entry]
Type=Application
Name=Peckventure
Comment=Ein Specht-Abenteuer
Exec="$APP_DIR/peckventure-start.sh"
Icon=peckventure
Terminal=false
Categories=Game;ActionGame;
StartupWMClass=Peckventure
DESK
chmod +x "$DESK_DIR/peckventure.desktop"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$DESK_DIR" >/dev/null 2>&1 || true
echo "  Fertig! Peckventure findest du jetzt im Anwendungsmenü."
echo "  Im Terminal startest du es mit: peckventure"
echo ""
printf "  Jetzt starten? [J/n] "
read ans || ans="n"
case "$ans" in n|N|nein) ;; *) nohup "$APP_DIR/peckventure-start.sh" >/dev/null 2>&1 & ;; esac
