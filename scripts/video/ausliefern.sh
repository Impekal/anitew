#!/bin/zsh
# Fertige Fassungen nach public/videos/<film>/ kopieren — nur das, was die App abspielt:
# <film>-<gerät>.mp4 (Bild + englischer Ton), .de/.fr.m4a, .en/.de/.fr.vtt. Keine Zwischenstufen.
# Prüft, dass jede Datei unter 25 MiB liegt (Grenze der Cloudflare-Worker-Assets).
#   zsh scripts/video/ausliefern.sh <film> [<film> …]
set -e
REPO=${0:A:h:h:h}
W=${REPO:h}/anleitungsvideos
for FILM in "$@"; do
  mkdir -p $REPO/public/videos/$FILM
  for g in handy tablet laptop; do
    [[ -f $W/$FILM/out/$FILM-$g.mp4 ]] || continue
    for f in $W/$FILM/out/$FILM-$g.mp4 $W/$FILM/out/$FILM-$g.{de,fr}.m4a $W/$FILM/out/$FILM-$g.{en,de,fr}.vtt; do
      [[ -f $f ]] || { echo "FEHLT: $f"; exit 1 }
      size=$(stat -f %z $f)
      (( size < 26214400 )) || { echo "ZU GROSS (>25 MiB): $f"; exit 1 }
      cp $f $REPO/public/videos/$FILM/
    done
  done
  echo "$FILM: $(du -sh $REPO/public/videos/$FILM | cut -f1)"
done
