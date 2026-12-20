# Peckventure

Ein Open-World-Abenteuer, in dem du einen **Specht** spielst – seit Version 2.0 **in 3D**.
Erkunde eine riesige, zufällig erzeugte Blockwelt, klettere rund um Baumstämme, picke dich durch Holz und Stein, fälle Bäume an der Wurzel, baue dir eine Schlafhöhle und besiege vier Bosse.
Die ursprüngliche 2D-Version ist weiterhin enthalten und im Launcher auswählbar.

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

Beim Start öffnet sich zuerst der Launcher (Neuigkeiten, Anzeige, Lautstärke, Wahl zwischen **3D** und **2D**), mit **Spielen** geht es los.

## Im Browser spielen

Das Spiel ist reines HTML5/JavaScript. Über einen lokalen Webserver öffnen, z. B.:
```sh
python -m http.server 8765
```
- 3D-Version: http://localhost:8765/peck3d.html (braucht WebGL 2)
- 2D-Version: http://localhost:8765/index.html

## Steuerung (3D)

| Taste | Aktion |
|---|---|
| W A S D | Laufen (relativ zur Kamera) |
| Maus | Umschauen (ins Spiel klicken fängt die Maus) |
| Leertaste | Springen, in der Luft flattern, halten zum Gleiten |
| W am Stamm | Festkrallen, W/S klettern, A/D rund um den Stamm |
| Linksklick | Picken: Blöcke abbauen und angreifen |
| Rechtsklick | Block setzen, essen, benutzen, schlafen |
| Q / Mittelklick | Zunge: Beute greifen, Larven und Harz lecken |
| F | Trommelwirbel am Stamm (Schockwelle) |
| E | Mit Kuno dem Kleiber handeln |
| Tab / I | Rucksack und Werkbank |
| M | Karte |
| V | Ich-Perspektive |
| Shift + Mausrad | Kamera-Abstand |
| Esc | Pause |

## Steuerung (2D)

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
- 3D: Voxel-Welt 384×384×96 mit Himmels- und Fackellicht, weichen Schatten (Ambient Occlusion), Wind in Laub und Gras, Wasser, Wolken, Leuchteffekt (Bloom)

## Selbst bauen

Voraussetzung: Node.js 20+.
```sh
cd 3d && npm install && sh build.sh --minify && cd ..   # 3D-Bündel bauen
cd desktop
npm install
npm start                 # Launcher starten
npm run dist:win          # Windows-Installer + portable (unter Windows)
npm run dist:linux        # Linux AppImage + tar.gz (unter Linux)
```
`desktop/scripts/release.sh` baut unter Windows alle Pakete inklusive des Linux-Installer-Archivs.

## Aufbau

- `peck3d.html`, `3d/src/` – die 3D-Version (Three.js, gebündelt mit esbuild nach `3d/dist/peck3d.js`)
- `index.html`, `js/` – die 2D-Version (Canvas, keine Abhängigkeiten); Schrift, Ton und Spieldaten nutzt auch die 3D-Version
- `launcher.html`, `js/launcher.js` – Launcher-Oberfläche
- `desktop/` – Electron-Hülle, Build-Konfiguration, Linux-Installer
