#!/bin/zsh
# Fertige Fassungen nach public/videos/<film>/ kopieren — nur das, was die App abspielt:
# <film>-<gerät>.mp4 (Bild + englischer Ton), .de/.fr.m4a, .en/.de/.fr.vtt. Keine Zwischenstufen.
# Prüft, dass jede Datei unter 25 MiB liegt (Grenze der Cloudflare-Worker-Assets).
#   zsh scripts/video/ausliefern.sh <film> [<film> …]
set -e
REPO=${0:A:h:h:h}
W=${REPO:h}/anleitungsvideos
# Seit 13.12.2026 (Nutzer: „länglich und alle Titel sind oben“, „Eigene je Gerät“) die Hochkant-Fassungen.
OUT=${ANLEITUNG_OUT:-out-hoch}
for FILM in "$@"; do
  mkdir -p $REPO/public/videos/$FILM
  for g in handy tablet laptop; do
    [[ -f $W/$FILM/$OUT/$FILM-$g.mp4 ]] || continue
    for f in $W/$FILM/$OUT/$FILM-$g.mp4 $W/$FILM/$OUT/$FILM-$g.{de,fr}.m4a $W/$FILM/$OUT/$FILM-$g.{en,de,fr}.vtt; do
      # Eine Sprache, die es (noch) nicht gibt, fehlt einfach — das Verzeichnis lässt sie dann weg.
      [[ -f $f ]] || { echo "  (nicht da: ${f:t})"; continue }
      size=$(stat -f %z $f)
      (( size < 26214400 )) || { echo "ZU GROSS (>25 MiB): $f"; exit 1 }
      cp $f $REPO/public/videos/$FILM/
    done
  done
  echo "$FILM: $(du -sh $REPO/public/videos/$FILM | cut -f1)"
done
# Verzeichnis für die App: je ausgelieferter Film die Geräte und Tonsprachen (en steckt im MP4).
python3 - $REPO/public/videos <<'PY'
import json, os, sys
root = sys.argv[1]; index = {}
for film in sorted(os.listdir(root)):
    d = os.path.join(root, film)
    if not os.path.isdir(d): continue
    devices = [g for g in ('handy', 'tablet', 'laptop') if os.path.exists(f'{d}/{film}-{g}.mp4')]
    # Eine Sprache zählt nur, wenn sie auf jedem Gerät da ist (Ton und Untertitel).
    audio = ['en'] + [l for l in ('de', 'fr') if devices and all(os.path.exists(f'{d}/{film}-{g}.{l}.m4a') and os.path.exists(f'{d}/{film}-{g}.{l}.vtt') for g in devices)]
    if devices: index[film] = {'devices': devices, 'audio': audio}
json.dump(index, open(f'{root}/index.json', 'w'), indent=1)
print('index.json:', {k: (v['devices'], v['audio']) for k, v in index.items()})
PY
# iPhone-Streams (HLS wie AKIYES, 4.12.2026) zu jeder ausgelieferten MP4 neu erzeugen.
node $REPO/scripts/video/iphone-streams.mjs $REPO/public/videos
