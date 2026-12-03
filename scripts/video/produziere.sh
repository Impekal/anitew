#!/bin/zsh
# Ein Film: Grafik → Aufnahme → Schnitt → Hörprobe → outputs.
#   zsh produziere.sh <film> [handy|tablet|laptop]
# (Ton vorher mit vertonen_atta.py en und de; Dev-Server auf :4292)
set -e
FILM=$1
G=${2:-handy}
HIER=${0:A:h}
WELT=${HIER:h:h:h:h}            # …/anitew (Repo liegt in work/anitew)
W=$WELT/work/anleitungsvideos
P=$WELT/work/coach-pilot
cd $HIER
$P/venv/bin/python grafik_anitew.py $W $FILM
node aufnahme_anitew.cjs $W $G $FILM
$P/venv/bin/python schnitt_anitew.py $W $FILM $G
ffmpeg -nostats -i $W/$FILM/out/$FILM-$G.mp4 -map 0:a:0 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1
$P/qwen-venv/bin/python hoerprobe_film.py $W $FILM $G 2>&1 | grep -v Warning
ZIEL=anleitungsvideo-$FILM; [[ $G != handy ]] && ZIEL=$ZIEL-$G
cp $W/$FILM/out/$FILM-$G.mp4 $WELT/outputs/$ZIEL.mp4
echo "abgelegt: outputs/$ZIEL.mp4"
