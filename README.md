# Peckventure

Ein 2D-Open-World-Abenteuer im Pixel-Stil, in dem du einen **Specht** spielst.
Erkunde eine riesige, zufällig erzeugte Welt, klettere an Baumstämmen, picke dich durch Holz und Stein, baue dir eine Schlafhöhle und besiege vier Bosse.

## Download

Die fertigen Dateien liegen unter **[Releases](../../releases/latest)**:

| System | Datei | Hinweis |
|---|---|---|
| Windows | `Peckventure-Setup-<version>.exe` | Installer mit Startmenü- und Desktop-Verknüpfung |
| Windows | `Peckventure-<version>-portable.exe` | Ohne Installation, einfach starten |
| Linux | `Peckventure-Linux-Installer.tar.gz` | Entpacken, dann `./install.sh` |

**Windows:** Die Dateien sind nicht signiert. Wenn SmartScreen warnt: „Weitere Informationen“ → „Trotzdem ausführen“.

**Linux (x64):**
```sh
tar -xzf Peckventure-Linux-Installer.tar.gz
cd Peckventure-Linux-Installer
./install.sh            # installiert nach ~/.local/share/peckventure
./install.sh --uninstall
```
Danach findest du Peckventure im Anwendungsmenü oder startest es mit `peckventure`.

Beim Start öffnet sich zuerst der Launcher (Neuigkeiten, Anzeige, Lautstärke), mit **Spielen** geht es los.

## Im Browser spielen

Das Spiel ist reines HTML5/JavaScript. Einfach `index.html` über einen lokalen Webserver öffnen, z. B.:
```sh
python -m http.server 8765
```
und dann http://localhost:8765 aufrufen.

## Steuerung

| Taste | Aktion |
|---|---|
| A / D | Laufen |
| Leertaste | Springen, in der Luft flattern, halten zum Gleiten |
| W / S | Am Stamm festkrallen, hoch- und runterklettern |
| Linksklick | Picken: Blöcke abbauen und angreifen |
| Rechtsklick | Block setzen, essen, benutzen, in der Schlafhöhle schlafen |
| Q / Mittelklick | Zunge: Beute greifen, Larven und Harz lecken |
| F | Trommelwirbel am Stamm (Schockwelle) |
| E | Mit Kuno dem Kleiber handeln |
| Tab / I | Rucksack und Werkbank |
| M | Karte |
| Esc | Pause |

Gamepads werden ebenfalls unterstützt.

## Inhalte

- 6 Biome, Höhlen, Erze, alte Spechthöhlen, Tag und Nacht, Regen und Gewitter
- 9 Gegnerarten und 4 Bosse: Borkenkäfer-Königin, Nachtschwinge, Erdwurm-Koloss, Habichtkönig
- Werkbank mit Upgrades für Schnabel, Gefieder und Flügel
- 14 Aufgaben als roter Faden, 18 Erfolge
- Händler Kuno, Schlafhöhlen zum Verschlafen der Nacht
- Prozedurale Musik und Soundeffekte (WebAudio)

## Selbst bauen

Voraussetzung: Node.js 20+.
```sh
cd desktop
npm install
npm start                 # Launcher starten
npm run dist:win          # Windows-Installer + portable (unter Windows)
npm run dist:linux        # Linux AppImage + tar.gz (unter Linux)
```
`desktop/scripts/release.sh` baut unter Windows alle Pakete inklusive des Linux-Installer-Archivs.

## Aufbau

- `index.html`, `js/` – das Spiel (Canvas, keine Abhängigkeiten)
- `launcher.html`, `js/launcher.js` – Launcher-Oberfläche
- `desktop/` – Electron-Hülle, Build-Konfiguration, Linux-Installer
