#!/bin/sh
cd "$(dirname "$0")" && npx esbuild src/main.js --bundle --format=iife --outfile=dist/peck3d.js --loader:.webp=dataurl --loader:.jpg=dataurl --log-level=warning "$@"
