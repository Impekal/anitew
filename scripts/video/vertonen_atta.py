"""
**Vertonen mit Atta** — die Ansagen eines Anleitungsfilms in Attas bestätigter Stimme.

    work/coach-pilot/qwen-venv/bin/python vertonen_atta.py <arbeitsordner> <film> en|de

Englisch ist die Vorgabe der Videos (Nutzer 3.12.2026); Deutsch ist eine zweite Tonspur.
Englisch nutzt dieselbe Kette wie die ausgelieferten englischen Atta-Kurse (`render-approved-v3-en.py`:
Referenz atta-de.wav, Sprache English, temperature .7); die Tonlage wird gegen Attas englische Kurssätze gemessen.

Dieselbe Kette wie die ausgelieferten Kurse (`coach-pilot/render-heute-satz.py`):
Qwen3-TTS Base mit Attas freigegebener Referenz `approved-coach-voices/atta-de.wav`
(Prüfsumme `da57d8cd…`, die Probe, die der Nutzer bestätigt hat). **Nie Piper.**

Je Ansage drei Würfe (Seeds). Gewählt wird nicht nach Gefühl, sondern gemessen:
1. Wortlaut: Whisper schreibt mit, Übereinstimmung mit dem Text (0–1).
2. Tonlage: Grundton gegen die Spanne der freigegebenen Atta-Sätze desselben Kurses
   (`huelle()`), dieselbe Messung wie beim Satz „Heute geht es um …“.
Ein Wurf außerhalb der Spanne oder unter 0,90 Wortlaut wird nicht genommen; trägt keiner,
bricht der Lauf ab, statt eine fremde oder unverständliche Ansage auszuliefern.

Keine Zeitdehnung, keine Pegelkorrektur an der Stimme (die Lautheit des Films stellt der
Schnitt einheitlich ein). Schreibt `<W>/<film>/ton/de/<key>.wav`, `dauer-de.json`,
`dauer.json`, `texte.json` und `vertonung.json` (Seeds, Messwerte, Prüfsummen).
"""
import difflib, hashlib, importlib.util, json, os, re, subprocess, sys, unicodedata
from pathlib import Path

W, FILM = Path(sys.argv[1]), sys.argv[2]
SPRACHE = sys.argv[3] if len(sys.argv) > 3 else 'de'
HIER = Path(__file__).resolve().parent
PILOT = HIER.parents[2] / 'coach-pilot'
REF = PILOT / 'approved-coach-voices/atta-de.wav'
REF_SHA = 'da57d8cd4e41b636e6e90d63822db8764499a67008e6bcb366f792967788d0de'
REF_TEXT = ('Willkommen. Eine gute Geschichte verbindet einzelne Begriffe. '
            'Stell dir einen Schlüssel, eine Zitrone und ein Fahrrad vor.')
MODELL = 'mlx-community/Qwen3-TTS-12Hz-1.7B-Base-6bit'
SEEDS = (20261203, 20261204, 20261205)
VERGLEICHSKURS = 'interleaved-practice'
assert SPRACHE in ('de', 'en', 'fr'), 'Atta: Deutsch, Englisch, Französisch'
SPRACHCODE = {'de': 'German', 'en': 'English', 'fr': 'French'}[SPRACHE]
if SPRACHE == 'fr':
    # Französisch: Attas eigene Referenz, vom Nutzer am 22.11.2026 gewählt (wie baue-kursanfang-muster.py).
    REF = PILOT.parents[1] / 'outputs/fr-atta-stimme-2026-11-22/atta-fr-tief-ruhig-1.wav'
    REF_SHA = hashlib.sha256(REF.read_bytes()).hexdigest()
    REF_TEXT = ('Vérifie leur sens et leur prononciation avant de les travailler. '
                'Clarifie le sens du mot entier. Repère des éléments connus et explique leur rôle.')
assert hashlib.sha256(REF.read_bytes()).hexdigest() == REF_SHA, 'atta-de.wav verändert — nicht die freigegebene Stimme'

# Messwerkzeuge der Kurse wiederverwenden (gleiches Verfahren, nicht nachgebaut).
spec = importlib.util.spec_from_file_location('heute', PILOT / 'render-heute-satz.py')
heute = importlib.util.module_from_spec(spec); spec.loader.exec_module(heute)

texte = json.loads(subprocess.run(['node', str(HIER / 'texte.cjs'), FILM], capture_output=True, text=True, check=True).stdout)
TON = W / FILM / 'ton'
(TON / SPRACHE).mkdir(parents=True, exist_ok=True)
(TON / 'texte.json').write_text(json.dumps(texte, ensure_ascii=False, indent=1))
BERICHT = TON / ('vertonung.json' if SPRACHE == 'de' else f'vertonung-{SPRACHE}.json')

huelle = heute.huelle(VERGLEICHSKURS, SPRACHE, von=2.0, bis=12.0)
print('Hülle Atta', VERGLEICHSKURS, huelle['untenHz'], '–', huelle['obenHz'], 'Hz,', huelle['anzahl'], 'Sätze', flush=True)

os.environ['HF_HOME'] = str(PILOT / 'qwen-model-cache')
os.environ['HF_HUB_OFFLINE'] = '1'
import mlx.core as mx
import numpy as np
from scipy.io.wavfile import write
from mlx_audio.tts.utils import load_model
mx.set_cache_limit(512 * 1024 * 1024)
modell = load_model(MODELL)

os.environ['HF_HOME'] = str(PILOT / 'whisper-hf-cache')
from faster_whisper import WhisperModel
ohr = WhisperModel('small', device='cpu', compute_type='int8', download_root=str(PILOT / 'whisper-models'), cpu_threads=4)


def norm(s):
    s = unicodedata.normalize('NFKC', s.lower())
    return re.sub(r'[^\w]+', ' ', s).strip()


def sprich(text, seed, ziel):
    mx.random.seed(seed)
    stuecke = list(modell.generate(text=text, lang_code=SPRACHCODE, ref_audio=str(REF), ref_text=REF_TEXT,
                                   max_tokens=1200, temperature=.7))
    a = np.concatenate([np.asarray(c.audio).reshape(-1) for c in stuecke])
    assert stuecke[0].sample_rate == 24000 and np.isfinite(a).all()
    write(ziel, 24000, (a.clip(-1, 1) * 32767).astype(np.int16))
    mx.clear_cache()
    return len(a) / 24000


bericht, dauer = {}, {}
# Schon geprüfte Ansagen mit gleichem Text bleiben (abgenommenes Muster nicht neu würfeln).
alt_bericht = json.loads(BERICHT.read_text())['ansagen'] if BERICHT.exists() else {}
for key, text in texte[SPRACHE].items():
    vorher = alt_bericht.get(key)
    if vorher and vorher['text'] == text and (TON / SPRACHE / f'{key}.wav').exists() \
            and hashlib.sha256((TON / SPRACHE / f'{key}.wav').read_bytes()).hexdigest() == vorher['sha256']:
        bericht[key] = vorher; dauer[key] = vorher['gewaehlt']['sekunden']
        print(f'  {key}: unverändert, bleibt', flush=True)
        continue
    wuerfe = []
    for seed in SEEDS:
        ziel = TON / SPRACHE / f'{key}.seed{seed}.wav'
        sek = sprich(text, seed, ziel)
        hz, _ = heute.f0(heute.pcm(ziel))
        teile, _ = ohr.transcribe(str(ziel), language=SPRACHE, beam_size=5)
        gehoert = ' '.join(t.text.strip() for t in teile).strip()
        q = difflib.SequenceMatcher(None, norm(text), norm(gehoert), autojunk=False).ratio()
        in_huelle = hz is not None and huelle['untenHz'] <= hz <= huelle['obenHz']
        wuerfe.append(dict(seed=seed, sekunden=round(sek, 2), hz=hz, inHuelle=in_huelle, wortlaut=round(q, 3), gehoert=gehoert))
        print(f'  {key} seed {seed}: {sek:.1f}s {hz} Hz {"✓" if in_huelle else "✗"} Wortlaut {q:.2f}', flush=True)
    tragend = [w for w in wuerfe if w['inHuelle'] and w['wortlaut'] >= 0.9]
    if not tragend:
        print(f'KEIN Wurf trägt für {key}: {text}', flush=True)
        sys.exit(2)
    # Unter den tragenden: bester Wortlaut, bei Gleichstand näher am Median der Hülle.
    best = max(tragend, key=lambda w: (w['wortlaut'], -abs(w['hz'] - huelle['medianHz'])))
    os.replace(TON / SPRACHE / f'{key}.seed{best["seed"]}.wav', TON / SPRACHE / f'{key}.wav')
    for w in wuerfe:
        p = TON / SPRACHE / f'{key}.seed{w["seed"]}.wav'
        if p.exists(): p.unlink()
    dauer[key] = best['sekunden']
    bericht[key] = dict(text=text, gewaehlt=best, wuerfe=wuerfe,
                        sha256=hashlib.sha256((TON / SPRACHE / f'{key}.wav').read_bytes()).hexdigest())

(TON / f'dauer-{SPRACHE}.json').write_text(json.dumps(dauer | {'name': 'Atta'}, ensure_ascii=False, indent=1))
# Die Aufnahme wartet je Abschnitt auf die längste Sprache — so passt jede Tonspur in ihren Abschnitt.
alle = {}
for d in TON.glob('dauer-*.json'):
    for k, v in json.loads(d.read_text()).items():
        if k != 'name': alle[k] = max(alle.get(k, 0), v)
(TON / 'dauer.json').write_text(json.dumps(alle, indent=1))
BERICHT.write_text(json.dumps(dict(
    coach='atta', sprache=SPRACHE, modell=MODELL, referenz=str(REF), referenzSHA256=REF_SHA,
    huelle={k: huelle[k] for k in ('untenHz', 'obenHz', 'medianHz', 'anzahl')}, vergleichskurs=VERGLEICHSKURS,
    zeitdehnung=False, pegelkorrektur=False, piper=False, ansagen=bericht), ensure_ascii=False, indent=1))
print('fertig', {k: v for k, v in dauer.items()}, flush=True)
