"""Hörprobe am fertigen Film: Whisper schreibt mit, Vergleich mit den Ansagen; Lautheit wird separat gemessen.
    qwen-venv/bin/python hoerprobe_film.py <arbeitsordner> <film>"""
import json, difflib, os, re, sys, unicodedata
from pathlib import Path
W, FILM = Path(sys.argv[1]), sys.argv[2]
PILOT = Path(__file__).resolve().parents[3] / 'coach-pilot'
os.environ['HF_HOME'] = str(PILOT / 'whisper-hf-cache'); os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
m = WhisperModel('small', device='cpu', compute_type='int8', download_root=str(PILOT / 'whisper-models'), cpu_threads=4)
M = W / FILM / 'out' / f'{FILM}-handy.mp4'
# Nur bis zum Abspann: Über der Tonsignatur erfindet Whisper sonst Sätze („Untertitel im Auftrag des ZDF“).
dauer = json.loads((W / FILM / 'out' / f'{FILM}-handy.json').read_text())['dauer']
ende = dauer - json.loads((W / 'abspann/abspann.json').read_text())['sekunden'] + 0.3
ist = ' '.join(t.text for t in m.transcribe(str(M), language='de', beam_size=5, clip_timestamps=[0, ende])[0])
texte = json.loads((W / FILM / 'ton/texte.json').read_text())['de']
n = lambda s: re.sub(r'[^\w]+', ' ', unicodedata.normalize('NFKC', s.lower())).strip()
q = round(difflib.SequenceMatcher(None, n(' '.join(texte.values())), n(ist)).ratio(), 3)
(W / FILM / 'out/hoerprobe.json').write_text(json.dumps({'wortlautGesamt': q, 'gehoert': ist}, ensure_ascii=False))
print('Wortlaut', q)
