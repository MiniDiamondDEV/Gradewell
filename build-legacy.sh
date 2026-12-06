#!/bin/sh
# Rebuilds js/legacy.js (ES2015) from the modern scripts, for older browsers.
# Run after changing anything in js/:   sh build-legacy.sh
set -e
cat js/app.js js/v122.js js/boot.js > /tmp/gw-all.js
npx --yes esbuild /tmp/gw-all.js --target=es2015 --charset=utf8 --log-level=warning --outfile=js/legacy.js
echo "js/legacy.js rebuilt"
