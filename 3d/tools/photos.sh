#!/bin/sh
# Baut 3d/assets/ aus den CC0-Fotos neu (braucht ffmpeg): sh 3d/tools/photos.sh <Poly-Haven-Ordner> <ambientCG-Ordner>
cd "$(dirname "$0")/.." || exit 1
# Hilfsfunktionen des Spiels (Zufall, Farben) ohne den Rest von core.js bereitstellen
npx esbuild tools/photos.js --bundle --platform=node --format=esm --outfile=tools/.photos.mjs --log-level=warning \
  --banner:js="import{readFileSync as _r}from'node:fs';const _c=_r('../js/core.js','utf8');for(const n of ['mulberry32','hex2rgb']){const a=_c.indexOf('function '+n+'(');const b=n==='hex2rgb'?_c.indexOf('\n',a):_c.indexOf('\n}',a)+2;globalThis[n]=(0,eval)('('+_c.slice(a,b)+')');}" && node tools/.photos.mjs "$1" "$2" assets
rm -f tools/.photos.mjs
