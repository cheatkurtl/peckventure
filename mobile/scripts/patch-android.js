// Passt das von Capacitor erzeugte Android-Projekt an: Querformat, Vollbild, Versionsnummer
const fs = require('fs');
const path = require('path');
const A = path.join(__dirname, '..', 'android', 'app');
const arg = process.argv[2] || '';
const ver = /^\d+\.\d+\.\d+$/.test(arg) ? arg : require('../package.json').version;  // Branch-Builds: Version aus package.json
const [ma, mi, pa] = ver.split('.').map(n => parseInt(n, 10) || 0);
const code = ma * 10000 + mi * 100 + pa;

const man = path.join(A, 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(man, 'utf8');
m = m.replace(/<activity\b/, '<activity android:screenOrientation="sensorLandscape" android:keepScreenOn="true"');
if (!m.includes('usesCleartextTraffic')) m = m.replace(/<application\b/, '<application android:usesCleartextTraffic="true"');
fs.writeFileSync(man, m);

const sty = path.join(A, 'src', 'main', 'res', 'values', 'styles.xml');
let s = fs.readFileSync(sty, 'utf8');
s = s.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
fs.writeFileSync(sty, s);

const gr = path.join(A, 'build.gradle');
let g = fs.readFileSync(gr, 'utf8');
g = g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, 'versionName "' + ver + '"');
fs.writeFileSync(gr, g);
// eigene Java-Klassen (Server + Plugin) ins Projekt kopieren
const JAVA = path.join(A, 'src', 'main', 'java', 'de', 'peckventure', 'game');
fs.mkdirSync(JAVA, { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, '..', 'native'))) fs.copyFileSync(path.join(__dirname, '..', 'native', f), path.join(JAVA, f));

console.log('Android-Projekt angepasst: ' + ver + ' (' + code + ')');
