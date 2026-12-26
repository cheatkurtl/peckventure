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

## Neu in 3.0

Für **3D und 2D**:
- **Stufen und Talente** (`K`): Erfahrung für Kämpfe, Erze, Entdeckungen und Aufgaben, 17 Talente in drei Zweigen, dazu immer drei offene Aufträge
- **Neue Bewegungen**: Ausweichrolle (`R`, kurz unverwundbar), Sturzflug mit Aufprallwelle (`C` in der Luft), jeder vierte Treffer ist ein Wuchtpick
- **Neue Gebiete**: Leuchtwald, Dünenland, Kirschhain
- **Bauwerke**: Ruinen, Pyramiden, hohle Nestriesen; Trommelsteine rufen per Rechtsklick eine Prüfung in drei Wellen herbei
- **Neue Gegner**: Skorpion, Leuchtmotte, Moorkröte und seltene Alpha-Tiere mit besserer Beute
- **Klang**: neue Melodien je Gebiet, Kampftrommeln, Wind, Regen, Wasser und Raumhall in Höhlen

Zusätzlich in 2D: Seen und Höhlenteiche mit fließendem Wasser, Schwimmen und Angeln mit der Zunge, Mooshöhlen und Kristallgrotten, Türme, Tiere, neue Berge, Wolken und Lichter. Alte 2D-Welten laufen weiter, die neuen Gebiete gibt es nur in neuen Welten.

**Mehrspieler:** Alle Mitspieler und der Server brauchen Version 3.0.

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
| R | Ausweichrolle |
| C in der Luft | Sturzflug |
| K | Talente und Aufträge |
| E | Mit Kuno dem Kleiber handeln |
| Tab / I | Rucksack und Werkbank |
| M | Karte |
| V / F5 | Perspektive: Ich-Sicht, von hinten, von vorn |
| Shift + Mausrad | Kamera-Abstand |
| Strg oder 2x W | Sprinten |
| T / Enter | Chat (auch im Einzelspieler) |
| / | Befehl eingeben (`/help` zeigt alle) |
| F1 | Anzeige aus-/einblenden |
| F2 | Bildschirmfoto (PC: Bilder\Peckventure) |
| F3 | Debug-Anzeige (Position, Chunk, Biom, FPS, Ziel-Block); F3+G Chunkgrenzen, F3+B Hitboxen, F3+Q Hilfe |
| F11 | Vollbild |
| 2x Leertaste | Kreativmodus: fliegen (Leertaste hoch, Shift runter) |
| Esc | Pause |

### Spielmodi und Befehle

Beim Erstellen einer Welt wählst du **Überleben** oder **Kreativ** und optional einen Seed.
Im Kreativmodus bist du unverwundbar, kannst fliegen, baust Blöcke sofort ab, Blöcke werden beim Setzen nicht verbraucht und im Rucksack gibt es alle Gegenstände.

| Befehl | Wirkung |
|---|---|
| `/gamemode survival\|creative` (`/gm 0\|1`) | Spielmodus wechseln |
| `/tp x y z` (`~` = relativ), `/tp spawn` | Teleportieren |
| `/time set day\|noon\|night\|midnight\|<zahl>`, `/time add <zahl>` | Tageszeit (0 = 6 Uhr, 6000 = Mittag) |
| `/weather clear\|rain\|thunder` | Wetter |
| `/give <item> [anzahl]`, `/items [suche]` | Gegenstände |
| `/summon <gegner>` | Gegner erscheinen lassen |
| `/heal`, `/kill`, `/clear`, `/spawnpoint`, `/seed`, `/pos` | Sonstiges |

Im Mehrspieler darf nur der Gastgeber Befehle benutzen, die etwas verändern. Auf einem Dauerserver steuert der Server Zeit, Wetter und Gegner.

## Unendliche Welt (3D)

Seit 2.8 hat die Welt keinen Rand mehr: Wälder, Berge, Moore und Seen entstehen beim Erkunden immer weiter – in jede Richtung, aus dem Samen der Welt. Die Karte (`M`) deckt sich auf, wo du schon warst. Gespeichert werden nur deine Änderungen, deshalb bleiben Spielstände klein. Alte Welten (die Insel bis 2.7) bleiben erhalten; jenseits des alten Meeres wächst neues Land an.

## Grafik (3D)

Peckventure sieht in 3D standardmäßig aus wie aus echten Fotos gebaut:
- **Foto-Texturen** (512 px, aus 3D-Scans echter Oberflächen) für Rinde, Erde, Gras, Fels, Sand, Schnee, Holz, Ziegel und Laub, mit Relief (Normal-Maps) und Glanz aus denselben Aufnahmen. Sie laufen über Blockgrenzen hinweg, damit kein Kachelmuster entsteht
- **Echte Tiefe:** Steine, Rinde und Erde ragen in der Nähe sichtbar heraus und werfen kleine Schatten (Texturstufe *Foto mit Tiefe*)
- **Specht und Tiere** mit runden Körpern, Federn, Fell und Stacheln
- **Nachschärfen:** Sinkt die Auflösung automatisch, bleibt das Bild trotzdem klar
- **Buschige Baumkronen** mit abstehenden Blättern und **kurzes Gras** auf Wiesen
- Der frühere Look bleibt als Texturpaket *Gemalt* wählbar
- **Sonnenlicht** mit weichen Schatten (auch von Tieren und Figuren), Glanzlichtern und Mondlicht in der Nacht
- **Lichtstrahlen**, wenn du zur Sonne schaust und sie durch Bäume scheint
- **Wasser** mit Wellen, Himmelsspiegelung und Sonnenglitzern
- **Himmel** mit weichen Wolken, Dunst und Lichthof um die Sonne
- Natürliche Böden werden je Block gedreht, damit kein Kachelmuster entsteht

Unter *Optionen → Grafikstufe* gibt es *Niedrig* (kleine Texturen, schnell), *Mittel* (halbe Auflösung), *Hoch* und *Ultra*. *Texturen* lässt sich auch einzeln umstellen. Auf dem Handy startet das Spiel mit halber Auflösung ohne Schatten.

### Quellen der Foto-Texturen

Alle Fotos stehen unter [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (frei nutzbar). Danke an die Fotografen!
- [Poly Haven](https://polyhaven.com/textures): weathered_brown_planks, rock_boulder_dry, forest_ground_04, brown_mud_leaves_01, leafy_grass, bark_willow_02, rock_face_03, ganges_river_pebbles, brown_mud_02, pine_bark, sakura_bark, raw_plank_wall, brown_mud_dry, castle_brick_02_red, stone_brick_wall_001, mossy_cobblestone, sandstone_blocks_05, sand_01
- [ambientCG](https://ambientcg.com): Bark009, Bark014, Bark016, Foliage001, Foliage006, Foliage008, Ground037, Ground080, Ice003, LeafSet014, LeafSet016, LeafSet019, LeafSet022, LeafSet027, Rock050, Rock063, Snow014

Daraus baut `3d/tools/photos.sh` die fertigen Kacheln in `3d/assets/`. Blumen, Pilze, Truhen, Erze und Ähnliches werden dort passend dazu berechnet.

## Tiere, Hunger und Kochen (3D)

**Tiere** leben friedlich an der Oberfläche und laufen weg, wenn du ihnen zu nahe kommst oder sie pickst:
- **Wachtel** – legt ab und zu ein Ei, lässt Wachteleier fallen
- **Eichhörnchen** – sehr scheu, lässt Haselnüsse fallen
- **Igel** – rollt sich ein, wenn du nah kommst; Stacheln, manchmal eine Schnecke
- **Schnecke** – langsam, vor allem in der Moorsenke und nachts

Haselnüsse fallen auch manchmal aus Eichenlaub. Jedes Tier hat eigene Laute.

Im **Mehrspieler** sehen alle dieselben Tiere: Jeder Spieler kümmert sich um die Tiere in seiner Nähe und schickt ihre Positionen an die anderen. Pickt ein Mitspieler ein Tier, bekommt er die Beute.

**Hunger:** Die zehn Nüsse neben der Ausdauer zeigen deine Sättigung. Sie sinkt langsam, schneller beim Sprinten, Fliegen und Picken. Bist du satt (mehr als 7 Nüsse), heilst du von selbst. Bei leerem Magen verlierst du Leben, aber nie unter 10. Essen: Rechtsklick mit dem Essen in der Hand. Im Kreativmodus gibt es keinen Hunger.

**Kochen:** Baue eine **Feuerstelle** (3 Holz, 3 Stein, 1 Fackel). Rezepte mit Flamme gehen nur, wenn eine Feuerstelle höchstens 4 Blöcke entfernt ist.

| Gericht | Rezept | Sättigung | Leben |
|---|---|---|---|
| Spiegelei | 1 Wachtelei | 6 | 10 |
| Röstnüsse | 3 Haselnüsse | 6 | 6 |
| Schneckenragout | 2 Schnecken, 1 Waldpilz | 8 | 14 |
| Pilzsuppe | 3 Waldpilze | 8 | 16 |
| Nusskuchen | 4 Haselnüsse, 1 Wachtelei, 2 Beeren | 16 | 30 |

Roh essbar: Beere, Larve, Waldpilz, Haselnuss, Wachtelei, Schnecke.

## Bauen und Truhen (3D)

An der Werkbank (Tab) gibt es Baublöcke:

| Block | Rezept |
|---|---|
| Truhe | 8 Bretter |
| Glas (4) | 4 Sand, 1 Fackel |
| Ziegel (4) | 4 Lehm, 1 Fackel |
| Steinziegel (4) | 4 Stein |
| Moosziegel (2) | 2 Steinziegel, 2 Laub |
| Glatter Stein (4) | 4 Stein, 1 Sand |
| Sandstein (2) | 4 Sand |
| Laterne (2) | 1 Eisen, 1 Glas, 1 Fackel |
| Dunkle Bretter (4) | 4 Bretter, 1 Schlamm |
| Helle Bretter (4) | 4 Bretter, 1 Sand |

**Truhen** öffnest du mit Rechtsklick. Sie haben 27 Fächer. Shift-Klick verschiebt einen Stapel zwischen Rucksack und Truhe. *Alles einlagern* lässt die Schnellleiste (1–0) liegen. Wird eine Truhe abgebaut, fällt ihr Inhalt heraus. Im Mehrspieler sehen alle denselben Inhalt; der Dauerserver speichert ihn mit. Mit Shift + Rechtsklick setzt du einen Block an eine Truhe, statt sie zu öffnen.

## Texturpakete und Shader (3D)

Im Hauptmenü und im Pausenmenü unter **Texturen & Shader**. Ein Klick wendet ein Paket sofort an, auch mitten im Spiel.

- **26 Texturpakete:** Standard (Fotos), Gemalt, Klassisch 16, Retro 8, Mini 4, Glatt, Comic, Pastell, Lebendig, Dunkelwald, Herbstzauber, Winterwelt, Wüstensand, Kirschblüte, Fremder Planet, Neon, Schwarz-Weiß, Sepia, Taschenkonsole, 8-Bit-Palette, Aquarell, Mosaik, Bauplan, Rau, Goldschmied, Mitternacht.
- **25 Shader:** Standard, Schlicht (am schnellsten), Ultra (mit Schatten), Lebendig, Kino, Goldene Stunde, Mondlicht, Schwarz-Weiß, Film noir, Sepia-Foto, Alter Film, Videokassette, Retro-Pixel, Comic, Traumwelt, Neonnacht, Nebelwald, Hochkontrast, Pastell, Ölgemälde, Wärmebild, Nachtsichtgerät, Tiefsee, Sturm, Gestochen scharf. Die Punkte neben dem Namen zeigen, wie viel Leistung ein Shader braucht.

### Eigene Texturpakete

1. Unter *Texturen & Shader → Vorlage speichern* die Datei `Peckventure-Texturvorlage.png` speichern (PC: Ordner *Bilder\Peckventure*). Sie enthält alle Texturen in einem Raster aus 8 Spalten.
2. Das Bild in einem Malprogramm bemalen. Es darf auch größer sein (z. B. 64 statt 32 Pixel pro Textur), solange das Raster aus 8 Spalten bleibt.
3. Mit *Eigenes laden* einlesen. Der Dateiname wird zum Namen des Pakets.

Alternativ lassen sich einzelne PNG-Dateien laden, die wie die Textur heißen (z. B. `grass_top.png`, `stone.png`). Fehlende Texturen bleiben wie im Paket *Gemalt*. Eigene Pakete bleiben gespeichert und lassen sich mit dem x wieder löschen.

## Mehrspieler (3D)

PC und Handy spielen zusammen, im selben Netzwerk (LAN/WLAN):

1. **Welt öffnen** (PC oder Handy): Welt starten, Pause, **„Für Freunde öffnen“**. Beim ersten Mal fragt die Windows-Firewall nach – Zugriff im privaten Netzwerk erlauben.
2. **Beitreten:** Hauptmenü → **Mehrspieler**. Offene Welten und Server im WLAN werden automatisch gesucht und angezeigt – antippen genügt. Alternativ die IP von Hand eingeben.
3. **Chat:** `T` oder `Enter`.

Geteilt werden die Welt mit allen Blockänderungen (auch gefällte Bäume), Positionen und Ausrüstung der Spechte, Tageszeit und Wetter. Gegner greifen den nächsten Specht an und sind für alle dieselben; Lebensbalken stehen über den Namen. Bosse laufen bei jedem Spieler für sich. Alle Spieler brauchen dieselbe Version (ab 2.8 neues Mehrspieler-Protokoll).

### Eigener Server (läuft dauerhaft)

In der PC-App: **Mehrspieler → Server erstellen**. Der Server bekommt eine neue Welt oder deinen Spielstand und läuft als eigener Hintergrund-Prozess weiter, auch wenn du Peckventure schließt. Er speichert die Welt und den Fortschritt jedes Spielers (Rucksack, Ausrüstung, Bosse) – wer wiederkommt, macht dort weiter. Tag und Wetter laufen auf dem Server weiter.
Im selben Menü lässt er sich stoppen, neu starten und (Windows/macOS) beim Start des Computers mitstarten.

Für einen Server auf einem anderen Rechner (z. B. Linux): den Ordner `server` aus dem Spielstand-Ordner (`world.json`) kopieren und mit Node starten:

```sh
cd desktop && npm install && node src/dedicated.js /pfad/zum/server-ordner 24680
```

Über das Internet geht es, wenn Port `24680` (TCP) im Router freigegeben ist.

## Android

Im Release liegt `Peckventure-<Version>.apk`. Auf dem Handy herunterladen und öffnen (dafür muss die Installation aus unbekannten Quellen erlaubt sein).
Steuerung: linker Daumen bewegt (Stick), rechte Bildschirmhälfte wischen schaut sich um, Knöpfe rechts für Flug, Picken, Setzen, Zunge (Q) und Trommeln (F); oben Tasche, Karte und Pause. Die Schnellleiste lässt sich antippen.
Am Handy kann man einer Welt im selben WLAN beitreten oder selbst eine öffnen, der PC-Spieler können beitreten.
Die APK wird bei jedem Release automatisch von GitHub Actions gebaut (`.github/workflows/android.yml`, Projekt in `mobile/`).

## Code signing policy

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org)

- Committers and reviewers: [cheatkurtl](https://github.com/cheatkurtl) (Maintainer)
- Approvers: [cheatkurtl](https://github.com/cheatkurtl) (Maintainer)
- Signiert werden nur Windows-Dateien, die GitHub Actions direkt aus diesem Repository baut (`.github/workflows/desktop.yml`); jede Signatur wird einzeln freigegeben.

Privacy policy: siehe [PRIVACY.md](PRIVACY.md). Peckventure überträgt keine Daten an andere Systeme, außer für die abschaltbare Update-Prüfung bei GitHub und für Mehrspieler, wenn du es selbst nutzt.

## Lizenz

[MIT](LICENSE). Verwendete Bibliotheken: three.js, Electron, ws, Capacitor (alle MIT).

## Signaturen

Siehe [SIGNIEREN.md](SIGNIEREN.md): Die APK ist fest signiert, für Windows ist der Build auf ein Code-Signing-Zertifikat vorbereitet.

## Updates

Der Launcher prüft beim Start, ob es auf GitHub eine neuere Version gibt. Ein Klick auf *Jetzt aktualisieren* erledigt alles im Launcher: Er lädt das Update herunter, prüft die Prüfsumme, installiert es ohne Installer-Fenster und startet Peckventure neu. Das gilt für die installierte Windows-Version, die portable EXE (sie wird im selben Ordner ersetzt) und die Linux-Version. Ein laufender Dauerserver wird vorher gespeichert und danach wieder gestartet. Spielstände und Einstellungen bleiben erhalten.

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
- 3D: unendliche Voxel-Welt (96 Blöcke hoch) mit Himmels- und Fackellicht, weichen Schatten (Ambient Occlusion), Wind in Laub und Gras, Wasser, Wolken, Leuchteffekt (Bloom)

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
