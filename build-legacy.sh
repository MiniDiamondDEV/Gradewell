#!/bin/sh
# Rebuilds js/legacy.js (ES2015, for older browsers) and extension.zip.
# Run after changing anything in js/:   sh build-legacy.sh
set -e
cat js/app.js js/v122.js js/boot.js > /tmp/gw-all.js
rm -f extension.zip && (cd extension && zip -qr ../extension.zip .)
npx --yes esbuild /tmp/gw-all.js --target=es2015 --charset=utf8 --log-level=warning --outfile=js/legacy.js
echo "js/legacy.js and extension.zip rebuilt"
