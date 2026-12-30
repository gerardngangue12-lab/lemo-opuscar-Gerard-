#!/bin/sh
# Refait le film. LIB=<racine de la bibliothèque> OUT=<dossier de sortie> sh build.sh
set -e
P=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-$(cd "$P/../../.." && pwd)}; OUT=${OUT:-$LIB/films/_usine-du-corps-demo}; PYTHONDONTWRITEBYTECODE=1; export LIB OUT PYTHONDONTWRITEBYTECODE; NOM=${NOM:-voyage-des-graisses}; cd "$LIB"; mkdir -p "$OUT"
[ -s "$P/fonts/bsd900.woff2" ] || sh "$P/tools/fonts.sh"
[ -s "$OUT/voice/v10.wav" ] || .venv/bin/python core/tts/tts.py "$P/voice/lines.json" "$OUT/voice"
.venv/bin/python "$P/tools/timeline.py" >/dev/null; .venv/bin/python "$P/mix.py"
node core/render/video.mjs "$P" --size 1080x1920 --fps 24 --workers "${WORKERS:-3}" --out "$OUT/video.mp4"
sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$OUT/$NOM.mp4" 24 1
ffmpeg -v error -y -i "$OUT/$NOM.mp4" -vf scale=720:1280 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 128k -movflags +faststart "$OUT/$NOM-leger.mp4"
