// Kopiert die 3D-Version des Spiels in den Web-Ordner der Android-App
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const WWW = path.join(__dirname, '..', 'www');
fs.rmSync(WWW, { recursive: true, force: true });
const copy = (from, to) => { const d = path.join(WWW, to || from); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(path.join(ROOT, from), d); };
copy('js/core.js'); copy('js/audio.js'); copy('js/data.js'); copy('3d/dist/peck3d.js');
let html = fs.readFileSync(path.join(ROOT, 'peck3d.html'), 'utf8');
// Handy: kein Zoomen, Vollbild, kein Markieren
html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">');
html = html.replace('</style>', '  html, body { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: none; }\n</style>');
fs.writeFileSync(path.join(WWW, 'index.html'), html);
console.log('www bereit');
