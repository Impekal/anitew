"""Hörprobe am fertigen Film: Whisper schreibt mit, Vergleich mit den Ansagen; Lautheit wird separat gemessen.
    qwen-venv/bin/python hoerprobe_film.py <arbeitsordner> <film>"""
import json, difflib, os, re, sys, unicodedata
from pathlib import Path
W, FILM = Path(sys.argv[1]), sys.argv[2]
G = sys.argv[3] if len(sys.argv) > 3 else 'handy'
OUT = 'out-hoch' if os.environ.get('ANITEW_HOCH') == '1' else 'out'
PILOT = Path(__file__).resolve().parents[3] / 'coach-pilot'
os.environ['HF_HOME'] = str(PILOT / 'whisper-hf-cache'); os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
m = WhisperModel('small', device='cpu', compute_type='int8', download_root=str(PILOT / 'whisper-models'), cpu_threads=4)
dauer = json.loads((W / FILM / OUT / f'{FILM}-{G}.json').read_text())
ende = dauer['dauer'] - json.loads((W / 'abspann/abspann.json').read_text())['sekunden'] + 0.3
texte = json.loads((W / FILM / 'ton/texte.json').read_text())
n = lambda s: re.sub(r'[^\w]+', ' ', unicodedata.normalize('NFKC', s.lower())).strip()
erg = {}
for l in dauer['ton']:
    # Nur bis zum Abspann: Über der Tonsignatur erfindet Whisper sonst Sätze.
    wav = W / FILM / OUT / f'{G}-ton-{l}.wav'
    ist = ' '.join(t.text for t in m.transcribe(str(wav), language=l, beam_size=5, clip_timestamps=[0, ende])[0])
    # In Filmreihenfolge, am Laptop die Klick-Fassung an ihrer Stelle.
    soll = [texte[l][f'{k}_laptop'] if G == 'laptop' and f'{k}_laptop' in texte[l] else v
            for k, v in texte[l].items() if not k.endswith('_laptop')]
    q = round(difflib.SequenceMatcher(None, n(' '.join(soll)), n(ist), autojunk=False).ratio(), 3)
    erg[l] = {'wortlaut': q, 'gehoert': ist}
    print('Wortlaut', l, q)
(W / FILM / OUT / f'hoerprobe-{G}.json').write_text(json.dumps(erg, ensure_ascii=False))
