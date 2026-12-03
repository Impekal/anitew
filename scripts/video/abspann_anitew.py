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
import importlib.util, json, math, subprocess, sys
from pathlib import Path

W = Path(sys.argv[1])
PILOT = Path(__file__).resolve().parents[3] / 'coach-pilot'
sys.path.insert(0, str(PILOT))
spec = importlib.util.spec_from_file_location('schluss', PILOT / 'baue-abschlussbild.py')
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
B, KB, TS = S.B, S.KB, S.TS
from PIL import ImageDraw

AUS = W / 'abspann'; AUS.mkdir(parents=True, exist_ok=True)
SIG = AUS / 'signatur.wav'
KURS_SIG = PILOT.parents[1] / 'outputs/tonsignatur-2026-11-25/signatur-schluss.wav'
subprocess.run([str(PILOT / 'venv/bin/python'), str(PILOT / 'erzeuge-tonsignatur.py'), '--ziel', str(SIG)], check=True, capture_output=True)
assert SIG.read_bytes() == KURS_SIG.read_bytes(), 'Tonsignatur weicht von der Kursfassung ab'

sig_s = len(TS.lies_wav(SIG)) / TS.RATE
STAND = 1.4
bilder = math.ceil((sig_s + STAND) * B.FPS)
laenge = bilder / B.FPS
ADRESSE = 'anitew.impekal.com'

stumm = AUS / 'abspann-stumm.mp4'
p = subprocess.Popen([S.FF, '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B.W}x{B.H}', '-r', str(B.FPS),
                      '-i', '-', '-an', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', str(stumm)],
                     stdin=subprocess.PIPE)
for n in range(bilder):
    t = n / B.FPS
    im = S.schlussbild(t, laenge)
    d = ImageDraw.Draw(im)
    # Die Adresse taucht nach dem Zeichen auf (0,9 s) und blendet mit dem Bild aus.
    e = max(0.0, min(1.0, (t - .9) / .6)) * min(1.0, max(0.0, (laenge - t) / .4))
    B.beschriften(d, B.W / 2, B.H / 2 + 225, ADRESSE, 30, B.MESSING, B.LEICHT, sperr=.12, deckkraft=e * .78)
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
           'signaturBitgleichMitKurs': True, 'bild': 'coach-pilot/baue-abschlussbild.py: schlussbild()'},
          open(AUS / 'abspann.json', 'w'), indent=1)
print('Abspann', round(laenge, 2), 's')
