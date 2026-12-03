"""
**Schnitt eines ANITEW-Anleitungsvideos** — übernommen aus AKIYES `scripts/video/schnitt.py`
(nur gelesen), für ANITEW: Ton ist Attas Stimme (nicht Englisch), Abspann mit eigener Tonsignatur.

    python3 schnitt_anitew.py <arbeitsordner> <film> handy

1. Bildschirm: die Screencast-Bilder mit ihren echten Abständen → 30 fps.
2. Hauptteil: stiller Hintergrund, Bildschirm im Rahmen, je Abschnitt sein Bildtext (Überblendung).
3. Abspann (`abspann_anitew.py`): Zeichen, Wortmarke, Adresse; Überblendung 0,6 s.
4. Ton: jede Ansage an ihrer Stelle, darunter nichts; im Abspann die Tonsignatur.
   Lautheit −16 LUFS für den ganzen Film (die Stimme selbst bleibt ungedehnt).
5. Untertitel Deutsch als Spur und als `.vtt`.
Ergebnis: `<W>/<film>/out/<film>-handy.mp4` (+ `.de.vtt`, `.json`).
"""
import json, os, subprocess, sys
W, FILM, g = sys.argv[1], sys.argv[2], sys.argv[3]
HIER = os.path.dirname(os.path.abspath(__file__))
F = f'{W}/{FILM}'
L = json.load(open(f'{HIER}/layout.json'))[g]
A = json.load(open(f'{F}/aufnahme-{g}.json'))
TON = f'{F}/ton'
texte = json.load(open(f'{TON}/texte.json'))['de']
out = f'{F}/out'; os.makedirs(out, exist_ok=True)
FPS = 30
z = A['zeiten']; t0 = z[0]
LETZTES = max(z[-1], A.get('ende', 0) - 1.1)
T = LETZTES - t0 + 0.4
keys = A['reihenfolge']
start = {k: A['abschnitte'][k] - t0 for k in keys}
ABSPANN = f'{W}/abspann/abspann.mp4'
AB_DAUER = json.load(open(f'{W}/abspann/abspann.json'))['sekunden']


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[-3000:]); sys.exit(1)


# 1) Bildschirm
w, h = L['w'], L['h'] - L['status']
w -= w % 2; h -= h % 2
bilder = sorted(os.listdir(f'{F}/frames-{g}'))
with open(f'{out}/{g}-liste.txt', 'w') as f:
    for i, name in enumerate(bilder):
        d = (z[i + 1] - z[i]) if i + 1 < len(z) else LETZTES - z[i] + 0.4
        f.write(f"file '{F}/frames-{g}/{name}'\nduration {max(d, 0.001):.4f}\n")
    f.write(f"file '{F}/frames-{g}/{bilder[-1]}'\n")
run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{out}/{g}-liste.txt', '-vf',
     f'scale={w}:{h}:flags=lanczos,fps={FPS},format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', f'{out}/{g}-bildschirm.mp4'])

# 2) Hauptteil
abschnitt = []
for i, k in enumerate(keys):
    a = max(0, start[k] - 0.1)
    b = start[keys[i + 1]] - 0.1 if i + 1 < len(keys) else T
    abschnitt.append((a, b))
inp = ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', f'{W}/grafik/hintergrund.png', '-i', f'{out}/{g}-bildschirm.mp4',
       '-loop', '1', '-framerate', '1', '-t', f'{T:.3f}', '-i', f'{W}/grafik/rahmen-{g}.png']
for i, (a, b) in enumerate(abschnitt):
    inp += ['-loop', '1', '-framerate', str(FPS), '-t', f'{b - a:.3f}', '-i', f'{F}/grafik/text-{g}-{i + 1}.png']
fil = [f"[2]fps={FPS}[rahmen]", f"[0][1]overlay={L['x']}:{L['y'] + L['status']}:shortest=0[a0]", "[a0][rahmen]overlay=0:0[b0]"]
last = 'b0'
for i, (a, b) in enumerate(abschnitt):
    d = b - a
    fil.append(f"[{3 + i}]format=rgba,fade=in:st=0:d=0.4:alpha=1,fade=out:st={max(0.4, d - 0.35):.3f}:d=0.35:alpha=1,setpts=PTS+{a:.3f}/TB[t{i}]")
    fil.append(f"[{last}][t{i}]overlay=0:0:eof_action=pass[c{i}]")
    last = f'c{i}'
run(['ffmpeg', '-y', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(fil), '-map', f'[{last}]', '-t', f'{T:.3f}', '-r', str(FPS),
     '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{out}/{g}-haupt.mp4'])

# 3) Abspann mit Überblendung
X = 0.6
run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{out}/{g}-haupt.mp4', '-i', ABSPANN, '-filter_complex',
     f'[0:v]fps={FPS},settb=AVTB,setsar=1,format=yuv420p[hp];[1:v]fps={FPS},settb=AVTB,setsar=1,format=yuv420p[ab];[hp][ab]xfade=transition=fade:duration={X}:offset={T - X:.3f},format=yuv420p[v]',
     '-map', '[v]', '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', f'{out}/{g}-bild.mp4'])
abspann_start = T - X
gesamt = abspann_start + AB_DAUER

# 4) Ton
zeit = {k: start[k] + 0.25 for k in keys}
ain, af = [], []
for i, k in enumerate(keys):
    ain += ['-i', f'{TON}/de/{k}.wav']
    ms = int(zeit[k] * 1000)
    af.append(f'[{i}]aresample=48000,adelay={ms}|{ms},apad[a{i}]')
ain += ['-i', ABSPANN]
ms = int(abspann_start * 1000)
# Abstand Stimme → Signatur wie im bestätigten Kursschluss (gemessen 3.12.: Kurs 11,3 dB, Film ohne Ausgleich 15,6 dB).
af.append(f'[{len(keys)}:a]aresample=48000,aformat=channel_layouts=mono,volume=4.3dB,adelay={ms}|{ms},apad[a{len(keys)}]')
# Die Stimme auf −16 LUFS; die Tonsignatur behält ihren eigenen, bestätigten Pegel relativ zur Stimme wie im Kurs.
af.append(''.join(f'[a{i}]' for i in range(len(keys))) + f'amix=inputs={len(keys)}:normalize=0:duration=longest,atrim=0:{gesamt:.3f},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[stimme]')
af.append(f'[stimme][a{len(keys)}]amix=inputs=2:normalize=0:duration=first,atrim=0:{gesamt:.3f}[ton]')
run(['ffmpeg', '-y', '-loglevel', 'error', *ain, '-filter_complex', ';'.join(af), '-map', '[ton]', '-ar', '48000', '-ac', '1', f'{out}/{g}-ton-de.wav'])


# 5) Untertitel
def ts(t, sep):
    h_, r = divmod(t, 3600); m_, s_ = divmod(r, 60)
    return f'{int(h_):02d}:{int(m_):02d}:{s_:06.3f}'.replace('.', sep)


srt, vtt = [], ['WEBVTT', '']
for i, k in enumerate(keys):
    a = zeit[k]
    b = min((zeit[keys[i + 1]] - 0.15) if i + 1 < len(keys) else abspann_start, a + 12)
    srt += [str(i + 1), f'{ts(a, ",")} --> {ts(b, ",")}', texte[k], '']
    vtt += [f'{ts(a, ".")} --> {ts(b, ".")}', texte[k], '']
open(f'{out}/{FILM}-{g}.de.srt', 'w').write('\n'.join(srt))
open(f'{out}/{FILM}-{g}.de.vtt', 'w').write('\n'.join(vtt))

# 6) Zusammen
titel = json.loads(subprocess.run(['node', '-e', f"process.stdout.write(JSON.stringify(require('{HIER}/filme/{FILM}.cjs').titel))"], capture_output=True, text=True).stdout)
run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{out}/{g}-bild.mp4', '-i', f'{out}/{g}-ton-de.wav', '-i', f'{out}/{FILM}-{g}.de.srt',
     '-map', '0:v', '-map', '1:a', '-map', '2', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
     '-c:s', 'mov_text', '-metadata:s:a:0', 'language=deu', '-metadata:s:s:0', 'language=deu', '-metadata', f'title={titel}',
     '-movflags', '+faststart', '-t', f'{gesamt:.3f}', f'{out}/{FILM}-{g}.mp4'])
json.dump({'film': FILM, 'titel': titel, 'geraet': g, 'dauer': round(gesamt, 2), 'ton': ['de'], 'stimmen': {'de': ['Atta']}, 'untertitel': ['de']},
          open(f'{out}/{FILM}-{g}.json', 'w'), indent=1)
print(FILM, g, 'fertig', round(gesamt, 1), 's')
