// Kopiert die Spieldateien (index.html, launcher.html, js/) in desktop/game
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..');
const out = path.resolve(__dirname, '..', 'game');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'js'), { recursive: true });
for (const f of ['index.html', 'launcher.html', 'peck3d.html', 'favicon.png']) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const f of fs.readdirSync(path.join(root, 'js'))) fs.copyFileSync(path.join(root, 'js', f), path.join(out, 'js', f));
// 3D-Version: gebündeltes Skript
fs.mkdirSync(path.join(out, '3d', 'dist'), { recursive: true });
fs.copyFileSync(path.join(root, '3d', 'dist', 'peck3d.js'), path.join(out, '3d', 'dist', 'peck3d.js'));
console.log('Spieldateien kopiert nach', out);
