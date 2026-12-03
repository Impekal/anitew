#!/bin/zsh
# Alle Filme für Tablet und Laptop (Ton liegt schon vor). Filme mit `geraete` nur dort.
cd ${0:A:h}
P=${0:A:h:h:h:h:h}/work/coach-pilot; W=${0:A:h:h:h:h:h}/work/anleitungsvideos
# Erst die Klick-Fassungen fürs Laptop vertonen (unveränderte Ansagen bleiben, wie sie sind).
for f in palast gewohnheiten sicherung suche unterstuetzen kurse rundgang messung coach einstellungen; do
  for l in en de; do $P/qwen-venv/bin/python vertonen_atta.py $W $f $l 2>&1 | grep -E "fertig|KEIN" | sed "s/^/$f $l /"; done
done
for g in tablet laptop; do
  for f in palast gewohnheiten sicherung suche unterstuetzen kurse rundgang messung coach einstellungen installieren; do
    erlaubt=$(node -e "const f=require('./filme/$f.cjs');process.stdout.write(!f.geraete||f.geraete.includes('$g')?'1':'0')")
    [[ $erlaubt == 1 ]] || { echo "$f $g übersprungen"; continue; }
    echo "== $f $g"; zsh produziere.sh $f $g 2>&1 | tail -4 || echo "FEHLER $f $g"
  done
done
