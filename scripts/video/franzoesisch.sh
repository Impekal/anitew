#!/bin/zsh
# Französische Tonspur für alle Filme (Attas Referenz vom 22.11.), dann alle Fassungen neu schneiden
# — nur Ton und Untertitel kommen dazu; die Aufnahmen bleiben, wie sie sind.
cd ${0:A:h}
WELT=${0:A:h:h:h:h:h}; P=$WELT/work/coach-pilot; W=$WELT/work/anleitungsvideos
for f in abspann palast gewohnheiten sicherung suche unterstuetzen kurse rundgang messung coach einstellungen installieren; do
  $P/qwen-venv/bin/python vertonen_atta.py $W $f fr 2>&1 | grep -E "fertig|KEIN" | sed "s/^/$f fr /"
done
for f in palast gewohnheiten sicherung suche unterstuetzen kurse rundgang messung coach einstellungen installieren; do
  for g in handy tablet laptop; do
    [[ -f $W/$f/aufnahme-$g.json ]] || continue
    $P/venv/bin/python schnitt_anitew.py $W $f $g 2>&1 | tail -3
    $P/qwen-venv/bin/python hoerprobe_film.py $W $f $g 2>&1 | grep Wortlaut | tr '\n' ' '; echo
    ZIEL=anleitungsvideo-$f; [[ $g != handy ]] && ZIEL=$ZIEL-$g
    cp $W/$f/out/$f-$g.mp4 $WELT/outputs/$ZIEL.mp4
  done
done
