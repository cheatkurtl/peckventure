// Kopiert die Spieldateien (index.html, launcher.html, js/) in desktop/game
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..');
const out = path.resolve(__dirname, '..', 'game');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'js'), { recursive: true });
for (const f of ['index.html', 'launcher.html', 'favicon.png']) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const f of fs.readdirSync(path.join(root, 'js'))) fs.copyFileSync(path.join(root, 'js', f), path.join(out, 'js', f));
console.log('Spieldateien kopiert nach', out);
