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
# Hochkant (ANITEW_HOCH=1, Nutzer 13.12.2026): 1080×1920, Titel oben; Grafik/Abspann/Ausgabe mit „hoch“.
HOCH = os.environ.get('ANITEW_HOCH') == '1'
VOR = 'hoch-' if HOCH else ''
L = json.load(open(f'{HIER}/{"layout-hoch" if HOCH else "layout"}.json'))[g]
A = json.load(open(f'{F}/aufnahme-{g}{"-hoch" if HOCH else ""}.json'))
TON = f'{F}/ton'
alle_texte = json.load(open(f'{TON}/texte.json'))
# Englisch ist die Vorgabe (Nutzer 3.12.2026: „Videos sind auch per Default in Englisch“), Deutsch die zweite Spur.
SPRACHEN = [l for l in ('en', 'de', 'fr') if os.path.exists(f'{TON}/dauer-{l}.json') and l in alle_texte]
# Nur bestimmte Sprachen (z. B. Musterfilm Deutsch): ANITEW_SPRACHEN=de — die erste ist dann die Tonspur im MP4.
if os.environ.get('ANITEW_SPRACHEN'):
    SPRACHEN = [l for l in os.environ['ANITEW_SPRACHEN'].split(',') if l in SPRACHEN]
ABTON = f'{W}/abspann/ton'
abtexte = json.load(open(f'{ABTON}/texte.json'))
ISO = {'en': 'eng', 'de': 'deu', 'fr': 'fra'}
NAME = {'en': 'English — Atta', 'de': 'Deutsch — Atta', 'fr': 'Français — Atta'}
out = f'{F}/out' + ('-hoch' if HOCH else ''); os.makedirs(out, exist_ok=True)
FPS = 30
z = A['zeiten']; t0 = z[0]
LETZTES = max(z[-1], A.get('ende', 0) - 1.1)
T = LETZTES - t0 + 0.4
keys = A['reihenfolge']
start = {k: A['abschnitte'][k] - t0 for k in keys}
ABSPANN = f'{W}/abspann{"-hoch" if HOCH else ""}/abspann.mp4'
AB_DAUER = json.load(open(f'{W}/abspann{"-hoch" if HOCH else ""}/abspann.json'))['sekunden']


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[-3000:]); sys.exit(1)


# 1) Bildschirm
w, h = L['w'], L['h'] - L['status']
w -= w % 2; h -= h % 2
BILDER = f'{F}/frames-{g}' + ('-hoch' if HOCH else '')
bilder = sorted(os.listdir(BILDER))
with open(f'{out}/{g}-liste.txt', 'w') as f:
    for i, name in enumerate(bilder):
        d = (z[i + 1] - z[i]) if i + 1 < len(z) else LETZTES - z[i] + 0.4
        f.write(f"file '{BILDER}/{name}'\nduration {max(d, 0.001):.4f}\n")
    f.write(f"file '{BILDER}/{bilder[-1]}'\n")
run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{out}/{g}-liste.txt', '-vf',
     f'scale={w}:{h}:flags=lanczos,fps={FPS},format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', f'{out}/{g}-bildschirm.mp4'])

# 2) Hauptteil
abschnitt = []
for i, k in enumerate(keys):
    a = max(0, start[k] - 0.1)
    b = start[keys[i + 1]] - 0.1 if i + 1 < len(keys) else T
    abschnitt.append((a, b))
inp = ['-loop', '1', '-framerate', str(FPS), '-t', f'{T:.3f}', '-i', f'{W}/grafik/{VOR}hintergrund.png', '-i', f'{out}/{g}-bildschirm.mp4',
       '-loop', '1', '-framerate', '1', '-t', f'{T:.3f}', '-i', f'{W}/grafik/{VOR}rahmen-{g}.png']
for i, (a, b) in enumerate(abschnitt):
    inp += ['-loop', '1', '-framerate', str(FPS), '-t', f'{b - a:.3f}', '-i', f'{F}/grafik/text-{VOR}{g}-{i + 1}.png']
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

# 4) Ton je Sprache: jede Ansage an ihrer Stelle; im Abspann Motto (ab 1,0 s) und leiser „Powered by
#    Impekal“ (ab 4,0 s, immer englisch, −8 dB wie bei AKIYES), darunter die Tonsignatur.
zeit = {k: start[k] + 0.25 for k in keys}


def tonkey(l, k):
    """Am Laptop die Klick-Fassung, wo es eine gibt („Click …“ statt „Tap …“)."""
    return f'{k}_laptop' if g == 'laptop' and f'{k}_laptop' in alle_texte[l] else k


AB = json.load(open(f'{W}/abspann/abspann.json'))['sprechen']
for l in SPRACHEN:
    ain, af = [], []
    spuren = [(f'{TON}/{l}/{tonkey(l, k)}.wav', zeit[k], 1.0) for k in keys]
    spuren += [(f'{ABTON}/{l}/a1.wav', abspann_start + AB['a1'], 1.0), (f'{ABTON}/en/a2.wav', abspann_start + AB['a2'], 0.4)]
    dl = json.load(open(f'{TON}/dauer-{l}.json'))
    for i, (datei, t, vol) in enumerate(spuren):
        ain += ['-i', datei]
        ms = int(t * 1000)
        # Wie AKIYES: Eine Sprache, die erst nach der Aufnahme dazukam und länger braucht als ihr Abschnitt,
        # spricht ihn etwas schneller (höchstens 1,15-fach); sonst liefe sie in die nächste Ansage.
        tempo = ''
        if i < len(keys):
            platz = (zeit[keys[i + 1]] if i + 1 < len(keys) else abspann_start) - t - 0.12
            lang_ = dl.get(tonkey(l, keys[i]), 0)
            if platz > 0 and lang_ > platz:
                tempo = f'atempo={min(1.15, lang_ / platz):.4f},'
                print(f'  {l} {keys[i]}: {lang_:.1f}s in {platz:.1f}s → {min(1.15, lang_ / platz):.3f}x')
        af.append(f'[{i}]aresample=48000,{tempo}volume={vol},adelay={ms}|{ms},apad[a{i}]')
    n = len(spuren)
    ain += ['-i', ABSPANN]
    ms = int(abspann_start * 1000)
    # Abstand Stimme → Signatur wie im bestätigten Kursschluss (gemessen 3.12.: Kurs 11,3 dB).
    af.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=mono,volume=4.3dB,adelay={ms}|{ms},apad[a{n}]')
    af.append(''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,atrim=0:{gesamt:.3f},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[stimme]')
    af.append(f'[stimme][a{n}]amix=inputs=2:normalize=0:duration=first,atrim=0:{gesamt:.3f}[ton]')
    run(['ffmpeg', '-y', '-loglevel', 'error', *ain, '-filter_complex', ';'.join(af), '-map', '[ton]', '-ar', '48000', '-ac', '1', f'{out}/{g}-ton-{l}.wav'])
    run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{out}/{g}-ton-{l}.wav', '-ar', '24000', '-c:a', 'aac', '-b:a', '48k', '-movflags', '+faststart', f'{out}/{FILM}-{g}.{l}.m4a'])


# 5) Untertitel
def ts(t, sep):
    h_, r = divmod(t, 3600); m_, s_ = divmod(r, 60)
    return f'{int(h_):02d}:{int(m_):02d}:{s_:06.3f}'.replace('.', sep)


zeilen = keys + ['a1', 'a2']
zt = dict(zeit, a1=abspann_start + AB['a1'], a2=abspann_start + AB['a2'])
for l in SPRACHEN:
    tx = dict({k: alle_texte[l][tonkey(l, k)] for k in keys}, a1=abtexte[l]['a1'], a2=abtexte['en']['a2'])
    srt, vtt = [], ['WEBVTT', '']
    for i, k in enumerate(zeilen):
        a = zt[k]
        b = min((zt[zeilen[i + 1]] - 0.15) if i + 1 < len(zeilen) else gesamt - 0.2, a + 12)
        srt += [str(i + 1), f'{ts(a, ",")} --> {ts(b, ",")}', tx[k], '']
        vtt += [f'{ts(a, ".")} --> {ts(b, ".")}', tx[k], '']
    open(f'{out}/{FILM}-{g}.{l}.srt', 'w').write('\n'.join(srt))
    open(f'{out}/{FILM}-{g}.{l}.vtt', 'w').write('\n'.join(vtt))

# 6) Zusammen
titel = json.loads(subprocess.run(['node', '-e', f"process.stdout.write(JSON.stringify(require('{HIER}/filme/{FILM}.cjs').titel))"], capture_output=True, text=True).stdout)
ein, karte, meta = ['-i', f'{out}/{g}-bild.mp4'], ['-map', '0:v'], []
for n, l in enumerate(SPRACHEN):
    ein += ['-i', f'{out}/{g}-ton-{l}.wav']; karte += ['-map', f'{1 + n}:a']
    meta += [f'-metadata:s:a:{n}', f'language={ISO[l]}', f'-metadata:s:a:{n}', f'title={NAME[l]}', f'-disposition:a:{n}', 'default' if n == 0 else '0']
for n, l in enumerate(SPRACHEN):
    ein += ['-i', f'{out}/{FILM}-{g}.{l}.srt']; karte += ['-map', f'{1 + len(SPRACHEN) + n}']
    meta += [f'-metadata:s:s:{n}', f'language={ISO[l]}', f'-disposition:s:{n}', '0']
# iPhone/iPad (Befund 3.12.2026: „Ton läuft aber kein Video“): Standardbereich statt Vollbereich (die Bilder
# kommen als PNG im Vollbereich), H.264 High@4.1 und **eine** Tonspur im MP4 – die anderen Sprachen liegen als
# eigene .m4a daneben. So wie AKIYES; `tests/core/guideVideoFormat.test.ts` prüft jede ausgelieferte Datei.
karte = ['-map', '0:v', '-map', '1:a'] + [x for n in range(len(SPRACHEN)) for x in ('-map', str(1 + len(SPRACHEN) + n))]
meta = ['-metadata:s:a:0', f'language={ISO[SPRACHEN[0]]}', '-metadata:s:a:0', f'title={NAME[SPRACHEN[0]]}']
for n, l in enumerate(SPRACHEN):
    meta += [f'-metadata:s:s:{n}', f'language={ISO[l]}', f'-disposition:s:{n}', '0']
run(['ffmpeg', '-y', '-loglevel', 'error', *ein, *karte, '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p',
     '-c:v', 'libx264', '-profile:v', 'high', '-level:v', '4.1', '-crf', '21', '-preset', 'slow',
     '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
     '-c:a', 'aac', '-b:a', '128k', '-c:s', 'mov_text', *meta, '-metadata', f'title={titel}', '-movflags', '+faststart', '-t', f'{gesamt:.3f}', f'{out}/{FILM}-{g}.mp4'])
json.dump({'film': FILM, 'titel': titel, 'geraet': g, 'dauer': round(gesamt, 2), 'ton': SPRACHEN, 'vorgabe': SPRACHEN[0],
           'stimmen': {l: ['Atta'] for l in SPRACHEN}, 'untertitel': SPRACHEN}, open(f'{out}/{FILM}-{g}.json', 'w'), indent=1)
print(FILM, g, 'fertig', round(gesamt, 1), 's', 'Ton:', ','.join(SPRACHEN))
