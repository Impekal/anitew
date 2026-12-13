"""
**Bildtexte, Hintergrund und Handyrahmen** der ANITEW-Anleitungsvideos.

    work/coach-pilot/venv/bin/python grafik_anitew.py <arbeitsordner> <film>

Aufbau wie bei AKIYES (Handy links, Bildtext rechts), aber in der Bildsprache von ANITEW:
dieselbe Fläche wie Kurse und Schlussbild (`bildsprache.hintergrund()`), Avenir, Elfenbein und
Messing. Ruhig: Der Hintergrund steht still, keine Kamerafahrt — Bewegung kommt nur aus der App.
Schreibt nach `<W>/grafik/` (gemeinsam) und `<W>/<film>/grafik/text-handy-<n>.png` (durchsichtig).
"""
import json, os, re, subprocess, sys
from pathlib import Path

W, FILM = Path(sys.argv[1]), sys.argv[2]
HIER = Path(__file__).resolve().parent
PILOT = HIER.parents[2] / 'coach-pilot'
sys.path.insert(0, str(PILOT))
import bildsprache as B
from PIL import Image, ImageDraw

# Hochkant (ANITEW_HOCH=1, Nutzer 13.12.2026): 1080×1920, Titel oben, Gerät groß; Dateien mit „hoch-“ davor.
HOCH = os.environ.get('ANITEW_HOCH') == '1'
LAYOUT = {k: v for k, v in json.loads((HIER / ('layout-hoch.json' if HOCH else 'layout.json')).read_text()).items() if not k.startswith('_')}
BW, BH = (1080, 1920) if HOCH else (1920, 1080)
VOR = 'hoch-' if HOCH else ''
G = W / 'grafik'; G.mkdir(parents=True, exist_ok=True)

# Hintergrund: die Kursfläche, still. Hochkant: die Mitte der Fläche, in die Höhe gezogen (ein Verlauf, kein Motiv).
if HOCH:
    # Hochkant: die Mitte der Fläche (1080×1080), oben und unten gespiegelt angesetzt — nahtlos, nichts verzerrt.
    from PIL import ImageOps
    mitte = B.hintergrund().convert('RGB').resize((1920, 1080)).crop((420, 0, 1500, 1080))
    turm = Image.new('RGB', (1080, 3240)); turm.paste(ImageOps.flip(mitte), (0, 0)); turm.paste(mitte, (0, 1080)); turm.paste(ImageOps.flip(mitte), (0, 2160))
    turm.crop((0, 660, 1080, 2580)).save(G / 'hoch-hintergrund.png')
else:
    B.hintergrund().convert('RGB').resize((1920, 1080)).save(G / 'hintergrund.png')

# Gerätrahmen mit durchsichtigem Bildschirm: Handy (Statusleiste, Kamerainsel), Tablet (Statusleiste),
# Laptop (Unterteil). Wie die AKIYES-Rahmen, in den Farben der Kursbilder.
for g, L in LAYOUT.items():
    x, y, w, h, rand, r = L['x'], L['y'], L['w'], L['h'], L['rand'], L['radius']
    rahmen = Image.new('RGBA', (BW, BH), (0, 0, 0, 0))
    d = ImageDraw.Draw(rahmen)
    d.rounded_rectangle((x - rand, y - rand, x + w + rand, y + h + rand), radius=r + rand, fill=(17, 19, 22, 255), outline=(58, 63, 70, 255), width=2)
    d.rounded_rectangle((x, y, x + w, y + h), radius=r, fill=(0, 0, 0, 0))
    st = L.get('status', 0)
    if st:
        d.rounded_rectangle((x, y, x + w, y + st + r), radius=r, fill=(12, 17, 16, 255))
        d.rectangle((x, y + st, x + w, y + st + r), fill=(0, 0, 0, 0))
        k = w / 412 if g == 'handy' else w / 620   # Hochkant ist das Gerät größer: Uhr und Kamerainsel wachsen mit.
        B.beschriften(d, x + (34 if g == 'handy' else 26) * k, y + st / 2 + 1, '9:41', round((15 if g == 'handy' else 13) * k), B.TINTE, B.MITTEL, anker='lm')
    if g == 'handy':
        k = w / 412
        d.rounded_rectangle((x + w / 2 - 50 * k, y + 9 * k, x + w / 2 + 50 * k, y + 37 * k), radius=14 * k, fill=(5, 6, 7, 255))
    if g == 'laptop':
        ueber = min(120, (BW - w - 2 * rand) / 2 - 12)   # hochkant ist kein Platz für das breite Unterteil
        d.rounded_rectangle((x - rand - ueber, y + h + rand, x + w + rand + ueber, y + h + rand + 26), radius=18, fill=(160, 163, 169, 255))
        d.rounded_rectangle((x + w / 2 - 110, y + h + rand, x + w / 2 + 110, y + h + rand + 10), radius=8, fill=(122, 125, 131, 255))
    rahmen.save(G / f'{VOR}rahmen-{g}.png')

# Bildtexte je Abschnitt.
film = json.loads(subprocess.run(['node', '-e', f"const f=require('{HIER}/filme/{FILM}.cjs');process.stdout.write(JSON.stringify(f.abschnitte.map(a=>a.bild)))"],
                                 capture_output=True, text=True, check=True).stdout)
Z = W / FILM / 'grafik'; Z.mkdir(parents=True, exist_ok=True)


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


for g, L in LAYOUT.items():
  for i, t in enumerate(film, 1):
    im = Image.new('RGBA', (BW, BH), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if L['text'] == 'hoch':
        if g == 'laptop':   # am Laptop heißt „tap“ „click“ (wie die Laptop-Ansagen)
            t = {k: re.sub(r'\btap\b', 'click', re.sub(r'\bTap\b', 'Click', v)) for k, v in t.items()}
        # Wie PRODIGENIO: oben mittig die Kapitälchenzeile, darunter groß der Titel, dann die Unterzeile.
        B.beschriften(d, BW / 2, 150, t['oben'].upper(), 30, B.MESSING, B.MITTEL, sperr=.22)
        titel = zeilen(d, t['titel'], 78, B.LEICHT, BW - 120)
        if len(titel) == 2:   # ausgewogen umbrechen statt ein Wort allein in der zweiten Zeile
            w_ = t['titel'].split(); fnt = B.f(78, B.LEICHT)
            titel = min(([' '.join(w_[:n]), ' '.join(w_[n:])] for n in range(1, len(w_))),
                        key=lambda zz: max(d.textlength(z, font=fnt) for z in zz))
        yy = 240
        for z in titel:
            B.beschriften(d, BW / 2, yy, z, 78, B.TINTE, B.LEICHT); yy += 90
        for z in zeilen(d, t['zeile'], 40, B.LEICHT, BW - 160):
            B.beschriften(d, BW / 2, yy - 4, z, 40, B.TINTE, B.LEICHT, deckkraft=.78); yy += 50
        assert yy < L['y'] - L['rand'] + 40, f'Bildtext {i} zu lang für hochkant: {t}'
        im.save(Z / f'text-{VOR}{g}-{i}.png')
        continue
    if L['text'] == 'oben':
        # Laptop: eine Zeile über dem Bildschirm, mittig; „tap“ heißt hier „click“ (wie die Laptop-Ansagen).
        t = {k: re.sub(r'\btap\b', 'click', re.sub(r'\bTap\b', 'Click', v)) for k, v in t.items()}
        B.beschriften(d, 960, 58, t['oben'].upper(), 20, B.MESSING, B.MITTEL, sperr=.22)
        B.beschriften(d, 960, 118, f"{t['titel']}  —  {t['zeile']}", 44, B.TINTE, B.LEICHT)
        im.save(Z / f'text-{g}-{i}.png')
        continue
    tx = L['textX']
    breite = 1920 - tx - 140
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
    im.save(Z / f'text-{g}-{i}.png')
print('Grafik ok', len(film), 'Bildtexte je Gerät')
