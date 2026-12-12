"""
**Abspann der Anleitungsvideos** — dasselbe Schlussbild wie am Ende jedes Kurses
(animiertes Zeichen, Wortmarke ANITEW, bestätigte Tonsignatur; `coach-pilot/baue-abschlussbild.py`),
darunter die Adresse `anitew.impekal.com` (Plan zur Freigabe vom 2.12.2026).

    work/coach-pilot/venv/bin/python abspann_anitew.py <arbeitsordner>

Das Bild kommt aus derselben Funktion wie bei den Kursen (`schlussbild(t, laenge)`), nicht
nachgebaut. Nur die Adresse kommt dazu, in der Schrift und Farbe des Schlussbilds. Die Tonsignatur
wird aus dem Produktcode erzeugt (`erzeuge-tonsignatur.py`) und muss bitgleich mit der Kursfassung sein.
Länge: die Signatur plus 1,4 s Stand, damit die Adresse lesbar bleibt.
Schreibt `<W>/abspann/abspann.mp4` (1920×1080, 30 fps, Ton 48 kHz) und `abspann.json`.
"""
import importlib.util, json, math, os, subprocess, sys
from pathlib import Path

W = Path(sys.argv[1])
PILOT = Path(__file__).resolve().parents[3] / 'coach-pilot'
sys.path.insert(0, str(PILOT))
spec = importlib.util.spec_from_file_location('schluss', PILOT / 'baue-abschlussbild.py')
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
B, KB, TS = S.B, S.KB, S.TS
from PIL import Image, ImageDraw

# Hochkant (ANITEW_HOCH=1, Nutzer 13.12.2026): dasselbe Schlussbild, die Mitte (Zeichen, Wortmarke) aus dem
# Querbild geschnitten und auf die gespiegelte Kursfläche gesetzt; Motto, Adresse, Plaketten darunter, größer.
HOCH = os.environ.get('ANITEW_HOCH') == '1'
AUS = W / ('abspann-hoch' if HOCH else 'abspann'); AUS.mkdir(parents=True, exist_ok=True)
SIG = AUS / 'signatur.wav'
KURS_SIG = PILOT.parents[1] / 'outputs/tonsignatur-2026-11-25/signatur-schluss.wav'
subprocess.run([str(PILOT / 'venv/bin/python'), str(PILOT / 'erzeuge-tonsignatur.py'), '--ziel', str(SIG)], check=True, capture_output=True)
assert SIG.read_bytes() == KURS_SIG.read_bytes(), 'Tonsignatur weicht von der Kursfassung ab'

sig_s = len(TS.lies_wav(SIG)) / TS.RATE
STAND = 4.1   # Signatur + Stand: Motto (ab 1,0 s) und „Powered by Impekal“ (ab 4,0 s) werden gesprochen
bilder = math.ceil((sig_s + STAND) * B.FPS)
laenge = bilder / B.FPS
ADRESSE = 'anitew.impekal.com'
MOTTO = 'Memory is a skill, not a gift.'   # Tagline der App, englisch wie das Bild
POWERED = 'powered by Impekal'
# Nutzer 4.12.2026 („3. bald“): solange ANITEW nicht in den Stores ist, steht über den Plaketten „Coming soon“.
BALD = 'Coming soon'
# Store-Plaketten unter dem Logo (Nutzer 3.12.2026), aus `plaketten.cjs`.
PLAK = AUS / 'plaketten.png'
subprocess.run(['node', str(Path(__file__).with_name('plaketten.cjs')), str(PLAK)], check=True, capture_output=True)
plak = Image.open(PLAK).convert('RGBA')

from PIL import ImageOps
_grund = None


def hochkant(quer, t):
    """Querbild → 1080×1920: Mitte 1080×1080 mit Zeichen und Wortmarke, oben und unten gespiegelt fortgesetzt
    (wie `grafik_anitew.py`), damit der Übergang vom Film ins Schlussbild ohne Naht bleibt."""
    mitte = quer.convert('RGB').crop((420, 0, 1500, 1080))
    # Oben und unten nur die Fläche desselben Augenblicks (ohne Zeichen und Wortmarke), gespiegelt angesetzt.
    from PIL import ImageChops
    flaeche = B.kamera(ImageChops.add(B.hintergrund().copy(), B.aurora(t)), t).convert('RGB').crop((420, 0, 1500, 1080))
    turm = Image.new('RGB', (1080, 3240)); turm.paste(ImageOps.flip(flaeche), (0, 0)); turm.paste(mitte, (0, 1080)); turm.paste(ImageOps.flip(flaeche), (0, 2160))
    # Zeichen bei y = B.H/2 - 60 = 480 im Querbild → im Hochbild bei M = 760: Ausschnitt ab 1080 + 480 - 760.
    bild = turm.crop((0, 800, 1080, 2720))
    return bild


stumm = AUS / 'abspann-stumm.mp4'
BW, BH = (1080, 1920) if HOCH else (B.W, B.H)
p = subprocess.Popen([S.FF, '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{BW}x{BH}', '-r', str(B.FPS),
                      '-i', '-', '-an', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', str(stumm)],
                     stdin=subprocess.PIPE)
for n in range(bilder):
    t = n / B.FPS
    im = S.schlussbild(t, laenge)
    aus = min(1.0, max(0.0, (laenge - t) / .4))
    ein = lambda ab: max(0.0, min(1.0, (t - ab) / .6)) * aus
    if HOCH:
        im = hochkant(im, t)
        d = ImageDraw.Draw(im)
        M = 760   # Mitte des Zeichens im Hochbild (Querbild: B.H/2 - 60 → hier M)
        B.beschriften(d, BW / 2, M + 60 + 262, MOTTO, 52, B.TINTE, B.LEICHT, deckkraft=ein(1.0) * .92)
        B.beschriften(d, BW / 2, M + 60 + 340, ADRESSE, 36, B.MESSING, B.LEICHT, sperr=.12, deckkraft=ein(1.6) * .78)
        ep = ein(2.0)
        B.beschriften(d, BW / 2, M + 60 + 430, BALD.upper(), 22, B.MESSING, B.MITTEL, sperr=.24, deckkraft=ep * .9)
        if ep > 0:
            schicht = plak.resize((round(plak.width * 1.4), round(plak.height * 1.4)), Image.LANCZOS)
            schicht.putalpha(schicht.getchannel('A').point(lambda a: int(a * ep)))
            im.paste(schicht, (int(BW / 2 - schicht.width / 2), int(M + 60 + 458 + (1 - ep) * 14)), schicht)
        B.beschriften(d, BW / 2, BH - 70, POWERED, 26, B.TINTE, B.LEICHT, sperr=.08, deckkraft=ein(3.9) * .5)
        p.stdin.write(im.convert('RGB').tobytes())
        continue
    d = ImageDraw.Draw(im)
    # Motto unter der Wortmarke (ab 1,0 s, zugleich gesprochen), dann Adresse, Plaketten, ganz unten „powered by“.
    B.beschriften(d, B.W / 2, B.H / 2 + 212, MOTTO, 40, B.TINTE, B.LEICHT, deckkraft=ein(1.0) * .92)
    B.beschriften(d, B.W / 2, B.H / 2 + 270, ADRESSE, 28, B.MESSING, B.LEICHT, sperr=.12, deckkraft=ein(1.6) * .78)
    ep = ein(2.0)
    if ep > 0:
        schicht = plak.copy()
        schicht.putalpha(schicht.getchannel('A').point(lambda a: int(a * ep)))
        im.paste(schicht, (int(B.W / 2 - plak.width / 2), int(B.H / 2 + 322 + (1 - ep) * 14)), schicht)
    B.beschriften(d, B.W / 2, B.H / 2 + 312, BALD.upper(), 17, B.MESSING, B.MITTEL, sperr=.24, deckkraft=ep * .9)
    B.beschriften(d, B.W / 2, B.H - 42, POWERED, 20, B.TINTE, B.LEICHT, sperr=.08, deckkraft=ein(3.9) * .5)
    p.stdin.write(im.tobytes())
p.stdin.close()
assert p.wait() == 0
ziel = AUS / 'abspann.mp4'
subprocess.run([S.FF, '-v', 'error', '-y', '-i', str(stumm), '-i', str(SIG), '-filter_complex',
                f'[1:a]aresample=48000,aformat=channel_layouts=mono,apad,atrim=0:{laenge}[a]',
                '-map', '0:v:0', '-map', '[a]', '-c:v', 'copy', '-c:a', 'pcm_s16le', str(ziel.with_suffix('.mov'))], check=True)
subprocess.run([S.FF, '-v', 'error', '-y', '-i', str(ziel.with_suffix('.mov')), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', str(ziel)], check=True)
stumm.unlink()
json.dump({'sekunden': round(laenge, 3), 'signaturSekunden': round(sig_s, 3), 'adresse': ADRESSE,
           'signaturBitgleichMitKurs': True, 'plaketten': ['App Store', 'Google Play'], 'bald': BALD, 'motto': MOTTO, 'powered': POWERED, 'sprechen': {'a1': 1.0, 'a2': 4.0}, 'bild': 'coach-pilot/baue-abschlussbild.py: schlussbild()'},
          open(AUS / 'abspann.json', 'w'), indent=1)
print('Abspann', round(laenge, 2), 's')
