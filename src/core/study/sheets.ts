/**
 * Druckbögen für die Pilot-Tests (docs/pilot/README.md, Schritt 3): je Set ein Lernbogen für die
 * Testleitung und ein Abrufbogen für die Teilnehmenden.
 *
 * Gesichter: Die Bögen erwarten die Fotos als `bilder/<Set>-<Nummer>.jpg` neben der HTML-Datei. Sie
 * liegen in docs/pilot/bilder (Pexels-Lizenz, Liste in manifest.json), nie aus der App; `boegen` kopiert
 * sie mit. Fehlt ein Bild, steht dort ein Rahmen mit der Nummer.
 * Beim Abruf stehen die Gesichter in fester gemischter Reihenfolge, die Antwort wird nach Bildnummer
 * übertragen.
 */
import { createRng } from '../rng.ts'
import type { TestSet } from './scoring.ts'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const number = (set: TestSet, index: number) => `${set.id}-${String(index + 1).padStart(2, '0')}`
const face = (set: TestSet, index: number) => `<figure class="face"><img src="bilder/${number(set, index)}.jpg" alt="Gesicht ${number(set, index)}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'missing',textContent:'Foto ${number(set, index)} (${index % 2 === 0 ? 'Frau' : 'Mann'})'}))"><figcaption>${number(set, index)}</figcaption>`

const STYLE = `body{font:14px/1.4 system-ui,sans-serif;margin:1.5cm;color:#111}h1{font-size:20px}h2{font-size:16px;margin-top:1.2em;break-after:avoid}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.face{margin:0;text-align:center}.face img,.missing{width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid #888;display:flex;align-items:center;justify-content:center;font-size:11px;color:#555}
.line{border-bottom:1px solid #555;height:22px;margin-top:4px}.cols{columns:2;column-gap:2em}.note{font-size:12px;color:#444}section{break-after:page}
@media print{body{margin:1cm}}`

function page(title: string, body: string) {
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${escape(title)}</title><style>${STYLE}</style></head><body>${body}</body></html>\n`
}

export function renderSheets(sets: readonly TestSet[]): Record<string, string> {
  const files: Record<string, string> = {}
  for (const set of sets) {
    const learn = [
      `<h1>ANITEW-Pilot · Set ${set.id} · Lernbogen (nur Testleitung)</h1>`,
      `<p class="note">Ablauf nach docs/pilot/README.md: jedes Gesicht mit Name 6 Sekunden, jedes Wort 3 Sekunden, jeder Fakt einmal vorlesen (10 Sekunden). Danach 3 Minuten Ablenkung (Rückwärtszählen in Dreierschritten), dann Abrufbogen.</p>`,
      '<section><h2>Namen zu Gesichtern</h2><div class="grid">',
      ...set.names.map((name, i) => `${face(set, i)}<strong>${escape(name)}</strong></figure>`),
      '</div></section><section><h2>Wörter</h2><ol class="cols">',
      ...set.words.map((word) => `<li>${escape(word)}</li>`),
      '</ol><h2>Fakten</h2><ol>',
      ...set.facts.map((fact) => `<li>${escape(fact.question.replace(/\?$/, ''))}: <strong>${escape(fact.answers[0] ?? '')}</strong></li>`),
      '</ol></section>',
    ].join('\n')
    const order = createRng(`abruf:${set.id}`).shuffle(set.names.map((_, i) => i))
    const recall = [
      `<h1>ANITEW-Pilot · Set ${set.id} · Abrufbogen</h1>`,
      '<p>Kennung: ______________ &nbsp; Zeitpunkt: T___ &nbsp; Datum der Testleitung: ______________</p>',
      '<p class="note">Schreib auf, was dir einfällt. Raten ist erlaubt. Es gibt keine Auswahl und keine Hinweise.</p>',
      '<section><h2>1. Wie heißt diese Person?</h2><div class="grid">',
      ...order.map((i) => `${face(set, i)}<div class="line"></div></figure>`),
      '</div></section><section><h2>2. Welche Wörter waren auf der Liste? (Reihenfolge egal)</h2><div class="cols">',
      ...set.words.map(() => '<div class="line"></div>'),
      '</div><h2>3. Fragen</h2><ol>',
      ...set.facts.map((fact) => `<li>${escape(fact.question)}<div class="line"></div></li>`),
      '</ol></section>',
    ].join('\n')
    files[`set-${set.id}-lernbogen.html`] = page(`Set ${set.id} Lernbogen`, learn)
    files[`set-${set.id}-abrufbogen.html`] = page(`Set ${set.id} Abrufbogen`, recall)
  }
  return files
}
