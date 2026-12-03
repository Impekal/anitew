#!/bin/zsh
# Ein Film fürs Handy, Deutsch: Grafik → Aufnahme → Schnitt → Hörprobe → outputs.
#   zsh produziere.sh <film>     (Ton muss mit vertonen_atta.py schon da sein; Dev-Server auf :4292)
set -e
FILM=$1
HIER=${0:A:h}
WELT=${HIER:h:h:h:h}            # …/anitew (Repo liegt in work/anitew)
W=$WELT/work/anleitungsvideos
P=$WELT/work/coach-pilot
cd $HIER
$P/venv/bin/python grafik_anitew.py $W $FILM
node aufnahme_anitew.cjs $W handy $FILM
$P/venv/bin/python schnitt_anitew.py $W $FILM handy
ffmpeg -nostats -i $W/$FILM/out/$FILM-handy.mp4 -map 0:a:0 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1
$P/qwen-venv/bin/python hoerprobe_film.py $W $FILM 2>&1 | grep -v Warning
cp $W/$FILM/out/$FILM-handy.mp4 $WELT/outputs/anleitungsvideo-$FILM.mp4
echo "abgelegt: outputs/anleitungsvideo-$FILM.mp4"
