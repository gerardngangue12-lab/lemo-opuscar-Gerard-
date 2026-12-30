#!/bin/sh
# Big Shoulders Display et Archivo (SIL OFL 1.1), sous-ensembles latins avec accents français
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
T=$(python3 -c "import urllib.parse;print(urllib.parse.quote(\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:;!?·-'()&/%ÀÂÇÉÈÊËÎÏÔŒÙÛàâçéèêëîïôœùû\"))")
font(){ url=$(curl -fsS -A "$UA" "https://fonts.googleapis.com/css2?$1&text=$T" | grep -o 'https://[^)]*' | head -1); curl -fsS -o "$D/$2" "$url"; }
for w in 900 800; do font "family=Big+Shoulders+Display:wght@$w" bsd$w.woff2; done
for w in 800 600; do font "family=Archivo:wght@$w" arc$w.woff2; done
ls -la "$D"
