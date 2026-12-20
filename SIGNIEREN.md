# Signaturen für Peckventure

## Android (erledigt)

Die APK wird bei jedem Release mit einem **festen Schlüssel** signiert (GitHub-Secrets `ANDROID_KEYSTORE_B64` und `ANDROID_KEYSTORE_PASS`).
Dadurch lassen sich neue Versionen direkt über die installierte App installieren, ohne Deinstallieren und ohne Verlust der Spielstände.

SHA-256-Fingerabdruck des Schlüssels:
`29:F7:C9:53:8F:A8:74:50:A6:2D:B8:74:06:B4:0A:3C:B2:6C:C2:5F:BB:A6:A4:0C:99:5D:C2:45:73:BA:F8:40`

### Damit Play Protect nicht mehr zum Scan auffordert

Play Protect fragt bei Apps nach, die es noch nicht kennt. Das lässt sich nicht im Code abschalten, sondern nur über Google:

- **Google Play** (einmalig 25 US-Dollar, Identitätsprüfung): Die App über Play verteilen. Danach gibt es keine Scan-Abfrage mehr, und Updates kommen automatisch.
- **Android-Entwickler-Verifizierung** in der Android Developer Console: Konto verifizieren und den Paketnamen `de.peckventure.game` mit dem Fingerabdruck oben registrieren.
  Ab 30.09.2026 ist das in Brasilien, Indonesien, Singapur und Thailand Pflicht, ab 2027 weltweit. Sonst lassen sich APKs auf zertifizierten Geräten nur noch über einen erweiterten Ablauf oder ADB installieren.

## Windows: kostenlose Signatur über SignPath (Open Source)

Peckventure steht unter der MIT-Lizenz. Die Windows-Dateien baut GitHub Actions direkt aus dem Repository (`.github/workflows/desktop.yml`).
Solange SignPath nicht eingerichtet ist, kommen sie unsigniert ins Release. Sobald es eingerichtet ist, werden sie automatisch signiert.

### Was du einmalig tun musst

1. **Zwei-Faktor-Anmeldung bei GitHub einschalten** (Settings → Password and authentication). SignPath verlangt das für alle im Team.
2. **Bei SignPath bewerben:** https://signpath.org/apply. Das Projekt muss dafür veröffentlicht, gepflegt und beschrieben sein (README und Releases sind da).
   SignPath prüft jedes Projekt selbst und kann ablehnen. Eine feste Mindestzahl an Sternen oder ein Mindestalter gibt es laut den Bedingungen nicht.
3. Nach der Zusage im SignPath-Konto:
   - ein **Projekt** anlegen (Slug z. B. `peckventure`) und das GitHub-Repository als „Trusted Build System“ verbinden,
   - eine **Signing Policy** anlegen (z. B. `release-signing`, mit Freigabe durch dich),
   - als **Artefakt-Konfiguration** den Inhalt von [`.signpath/artifact-configuration.xml`](.signpath/artifact-configuration.xml) einfügen,
   - einen **API-Token** mit Submitter-Rechten erzeugen.
4. Im GitHub-Repo unter *Settings → Secrets and variables → Actions* eintragen:
   - Secret `SIGNPATH_API_TOKEN`: der API-Token
   - Variablen `SIGNPATH_ORGANIZATION_ID`, `SIGNPATH_PROJECT_SLUG`, `SIGNPATH_SIGNING_POLICY_SLUG` und optional `SIGNPATH_ARTIFACT_CONFIGURATION_SLUG`

### Neue Version veröffentlichen

Release auf GitHub erstellen (Tag z. B. `v2.3.0`). Dann bauen die Workflows automatisch:
- Windows (`desktop.yml`): bauen, bei SignPath einreichen. Du gibst die Signatur bei SignPath frei, dann wird sie an das Release gehängt.
- Linux (`desktop.yml`) und Android (`android.yml`).

### Alternativ: gekauftes Zertifikat

Das lokale Build-Skript signiert auch mit einem eigenen Zertifikat:

```sh
export CSC_LINK=/pfad/zum/zertifikat.pfx
export CSC_KEY_PASSWORD=...
sh desktop/scripts/release.sh
```

Hinweis: Auch signierte Programme bekommen das SmartScreen-Vertrauen erst nach und nach, wenn viele Leute sie herunterladen.
