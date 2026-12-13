#!/bin/zsh
# Hochkant-Fassung eines Films (Nutzer 13.12.2026: „länglich und alle Titel sind oben“; je Gerät ein eigener Film).
# Grafik → Aufnahme → Schnitt (alle Sprachen) → Lautheit → Hörprobe → outputs/hochkant/.
#   zsh produziere_hoch.sh <film> [handy|tablet|laptop]
# (Ton liegt schon vor — derselbe wie im Querformat; Dev-Server auf :4292)
set -e
export ANITEW_HOCH=1
FILM=$1
G=${2:-handy}
HIER=${0:A:h}
WELT=${HIER:h:h:h:h}
W=$WELT/work/anleitungsvideos
P=$WELT/work/coach-pilot
cd $HIER
[[ -f $W/abspann-hoch/abspann.mp4 ]] || $P/venv/bin/python abspann_anitew.py $W
$P/venv/bin/python grafik_anitew.py $W $FILM
node aufnahme_anitew.cjs $W $G $FILM
$P/venv/bin/python schnitt_anitew.py $W $FILM $G
ffmpeg -nostats -i $W/$FILM/out-hoch/$FILM-$G.mp4 -map 0:a:0 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1
$P/qwen-venv/bin/python hoerprobe_film.py $W $FILM $G 2>&1 | grep -v Warning
mkdir -p $WELT/outputs/hochkant
cp $W/$FILM/out-hoch/$FILM-$G.mp4 $WELT/outputs/hochkant/anleitungsvideo-$FILM-$G.mp4
echo "abgelegt: outputs/hochkant/anleitungsvideo-$FILM-$G.mp4"
