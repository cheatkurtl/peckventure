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

## Windows

Ohne Signatur zeigt Windows „Der Computer wurde durch Windows geschützt“ (SmartScreen) und „Unbekannter Herausgeber“.
Das Build-Skript signiert automatisch, sobald ein Zertifikat hinterlegt ist:

```sh
export CSC_LINK=/pfad/zum/zertifikat.pfx
export CSC_KEY_PASSWORD=...
sh desktop/scripts/release.sh
```

Woher das Zertifikat kommt (alle Wege brauchen eine Identitätsprüfung):

- **OV-Code-Signing-Zertifikat** einer Zertifizierungsstelle (z. B. SSL.com, Sectigo, DigiCert): etwa 130–300 US-Dollar im Jahr, auch für Privatpersonen.
- **Azure Artifact Signing** (früher Trusted Signing): etwa 10 US-Dollar im Monat. Für Privatpersonen bisher nur in den USA und Kanada, für Firmen auch in der EU.
  electron-builder unterstützt das über `win.azureSignOptions`.
- **SignPath Foundation**: kostenlos für Open-Source-Projekte. Voraussetzungen sind eine OSI-Lizenz im Repo, Builds direkt in GitHub Actions und ein Abschnitt zur Code-Signing-Richtlinie im README.

Hinweis: Auch signierte Programme bekommen das SmartScreen-Vertrauen erst nach und nach, wenn viele Leute sie herunterladen. Ein EV-Zertifikat überspringt das seit 2024 nicht mehr.
