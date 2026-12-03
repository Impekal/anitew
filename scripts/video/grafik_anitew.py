"""
**Bildtexte, Hintergrund und Handyrahmen** der ANITEW-Anleitungsvideos.

    work/coach-pilot/venv/bin/python grafik_anitew.py <arbeitsordner> <film>

Aufbau wie bei AKIYES (Handy links, Bildtext rechts), aber in der Bildsprache von ANITEW:
dieselbe Fläche wie Kurse und Schlussbild (`bildsprache.hintergrund()`), Avenir, Elfenbein und
Messing. Ruhig: Der Hintergrund steht still, keine Kamerafahrt — Bewegung kommt nur aus der App.
Schreibt nach `<W>/grafik/` (gemeinsam) und `<W>/<film>/grafik/text-handy-<n>.png` (durchsichtig).
"""
import json, subprocess, sys
from pathlib import Path

W, FILM = Path(sys.argv[1]), sys.argv[2]
HIER = Path(__file__).resolve().parent
PILOT = HIER.parents[2] / 'coach-pilot'
sys.path.insert(0, str(PILOT))
import bildsprache as B
from PIL import Image, ImageDraw

L = json.loads((HIER / 'layout.json').read_text())['handy']
G = W / 'grafik'; G.mkdir(parents=True, exist_ok=True)

# Hintergrund: die Kursfläche, still.
B.hintergrund().convert('RGB').resize((1920, 1080)).save(G / 'hintergrund.png')

# Handyrahmen mit durchsichtigem Bildschirm, Statusleiste und Kamerainsel.
x, y, w, h, rand, r = L['x'], L['y'], L['w'], L['h'], L['rand'], L['radius']
rahmen = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0))
d = ImageDraw.Draw(rahmen)
d.rounded_rectangle((x - rand, y - rand, x + w + rand, y + h + rand), radius=r + rand, fill=(17, 19, 22, 255), outline=(58, 63, 70, 255), width=2)
d.rounded_rectangle((x, y, x + w, y + h), radius=r, fill=(0, 0, 0, 0))
# Statusleiste in der Farbe der App-Oberkante.
d.rounded_rectangle((x, y, x + w, y + L['status'] + r), radius=r, fill=(12, 17, 16, 255))
d.rectangle((x, y + L['status'], x + w, y + L['status'] + r), fill=(0, 0, 0, 0))
d.rounded_rectangle((x + w / 2 - 50, y + 9, x + w / 2 + 50, y + 37), radius=14, fill=(5, 6, 7, 255))
B.beschriften(d, x + 34, y + 23, '9:41', 15, B.TINTE, B.MITTEL, anker='lm')
rahmen.save(G / 'rahmen-handy.png')

# Bildtexte je Abschnitt.
film = json.loads(subprocess.run(['node', '-e', f"const f=require('{HIER}/filme/{FILM}.cjs');process.stdout.write(JSON.stringify(f.abschnitte.map(a=>a.bild)))"],
                                 capture_output=True, text=True, check=True).stdout)
Z = W / FILM / 'grafik'; Z.mkdir(parents=True, exist_ok=True)
tx = L['textX']
breite = 1920 - tx - 140


def zeilen(d, text, groesse, schnitt, max_breite):
    fnt = B.f(groesse, schnitt)
    worte, aus, akt = text.split(), [], ''
    for wort in worte:
        probe = (akt + ' ' + wort).strip()
        if d.textlength(probe, font=fnt) > max_breite and akt:
            aus.append(akt); akt = wort
        else:
            akt = probe
    return aus + [akt]


for i, t in enumerate(film, 1):
    im = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    titel = zeilen(d, t['titel'], 84, B.LEICHT, breite)
    zeile = zeilen(d, t['zeile'], 38, B.LEICHT, breite)
    hoehe = 40 + 30 + len(titel) * 96 + 70 + len(zeile) * 52
    y0 = 540 - hoehe / 2
    B.beschriften(d, tx, y0 + 24, t['oben'].upper(), 24, B.MESSING, B.MITTEL, sperr=.22, anker='ls')
    yy = y0 + 70
    for z in titel:
        B.beschriften(d, tx, yy + 68, z, 84, B.TINTE, B.LEICHT, anker='ls'); yy += 96
    yy += 26
    d.rounded_rectangle((tx, yy, tx + 90, yy + 4), radius=2, fill=B.rgb(B.MESSING) + (255,))
    yy += 40
    for z in zeile:
        B.beschriften(d, tx, yy + 31, z, 38, B.TINTE, B.LEICHT, deckkraft=.78, anker='ls'); yy += 52
    im.save(Z / f'text-handy-{i}.png')
print('Grafik ok', len(film), 'Bildtexte')
