/**
 * Abruffragen aus eingefügtem Text, ohne KI (Ausbau Schritt 2, Nutzer 4.12.2026: „Biete aus eingefügtem
 * Text wenige konkrete Abruffragen an, die der Nutzer vor dem Speichern bestätigen oder bearbeiten kann“).
 *
 * Zwei Formen, weil eingefügter Stoff meistens eine von beiden ist:
 *  - **Liste** (Gliederung eines Vortrags, Einkaufsliste, Schritte): Gefragt wird die Reihenfolge – „Was
 *    kommt nach …?“ –, denn bei einer Liste ist die Reihenfolge das, was man vergisst.
 *  - **Fließtext** (Lernstoff, Fakten): Lückensätze. Je Satz fällt ein Schlüsselwort heraus – zuerst eine
 *    Zahl oder Jahreszahl, sonst ein Eigenname, sonst das längste Fachwort.
 *
 * Bescheiden und nachvollziehbar wie der Parser in `own.ts`: Es wird nichts erfunden, jede Antwort steht
 * wörtlich im Text. Was daraus gespeichert wird, entscheidet der Mensch.
 */
import { MAX_SIDE_LENGTH, type OwnFact } from './own.ts'

export type RecallKind = 'list' | 'cloze'

export interface RecallQuestion extends OwnFact {
  readonly kind: RecallKind
}

/** Wenige: mehr will vor dem Speichern niemand durchsehen. */
export const MAX_QUESTIONS = 8
const MIN_LIST_ITEMS = 3
const MAX_ITEM_LENGTH = 70

const BULLET = /^\s*(?:[-–—•*·▪◦]|\d{1,2}[.)]|[a-z][.)])\s+/iu

const LIST_COPY: Record<string, { first: string; next: string; untitled: string }> = {
  de: { first: '{title}: Was ist der erste Punkt?', next: '{title}: Was kommt nach „{item}“?', untitled: 'Liste' },
  en: { first: '{title}: What is the first point?', next: '{title}: What comes after “{item}”?', untitled: 'List' },
  fr: { first: '{title} : quel est le premier point ?', next: '{title} : qu’est-ce qui vient après « {item} » ?', untitled: 'Liste' },
  es: { first: '{title}: ¿cuál es el primer punto?', next: '{title}: ¿qué viene después de «{item}»?', untitled: 'Lista' },
  it: { first: '{title}: qual è il primo punto?', next: '{title}: cosa viene dopo «{item}»?', untitled: 'Elenco' },
  pt: { first: '{title}: qual é o primeiro ponto?', next: '{title}: o que vem depois de «{item}»?', untitled: 'Lista' },
}

/* Wörter, die nie das Gesuchte sind – auch wenn sie im Deutschen groß geschrieben am Satzanfang stehen. */
const STOP = new Set(
  ('der die das ein eine einer eines dem den des und oder aber doch wenn weil dass dann dort hier es er sie wir ihr ich du '
  + 'man sein seine ihre ist sind war waren wird werden wurde hat haben hatte nicht auch noch schon nur mit von zu im in '
  + 'am an auf aus bei für über unter nach vor durch gegen ohne um bis als wie so sehr mehr diese dieser dieses jede jeder '
  + 'the a an and or but if because that then there here it he she we they you is are was were be been has have had not '
  + 'also only with from to in on at by for of as this these those which who what when where '
  + 'le la les un une des et ou mais si que qui est sont était avec pour dans sur par '
  + 'el los las unos unas y o pero si que es son era con para en por del '
  + 'il lo gli uno una e o ma se che è sono era con per nel sul '
  + 'o os as um uma e ou mas se que é são era com para em por do da').split(' '),
)

function clean(text: string, max = MAX_SIDE_LENGTH): string {
  return text.replace(/[\u0000-\u001f\u007f]/gu, ' ').replace(/\s+/gu, ' ').trim().slice(0, max)
}

function copyFor(language: string) {
  return LIST_COPY[language.slice(0, 2)] ?? LIST_COPY.en!
}

/** Ist der Text eine Liste? Mindestens drei kurze Zeilen; eine Überschrift mit Doppelpunkt darf davor stehen. */
export function readList(text: string): { title?: string; items: string[] } | undefined {
  const lines = text.split(/\r?\n/u).map((line) => line.trim()).filter((line) => line !== '')
  if (lines.length < MIN_LIST_ITEMS) return undefined
  let title: string | undefined
  let body = lines
  const head = lines[0]!
  if (!BULLET.test(head) && (head.endsWith(':') || lines.slice(1).every((line) => BULLET.test(line)))) {
    title = clean(head.replace(/:\s*$/u, ''), 60)
    body = lines.slice(1)
  }
  const items = body.map((line) => clean(line.replace(BULLET, ''), MAX_ITEM_LENGTH))
  if (items.length < MIN_LIST_ITEMS) return undefined
  // Eine Liste besteht aus kurzen Stücken, nicht aus Sätzen.
  if (items.some((item) => item === '' || item.length >= MAX_ITEM_LENGTH || /[.!?]\s+\S/u.test(item))) return undefined
  if (new Set(items.map((item) => item.toLocaleLowerCase())).size !== items.length) return undefined
  return { ...(title === undefined || title === '' ? {} : { title }), items }
}

function listQuestions(list: { title?: string; items: string[] }, language: string): RecallQuestion[] {
  const copy = copyFor(language)
  const title = list.title ?? copy.untitled
  const out: RecallQuestion[] = [
    { kind: 'list', prompt: clean(copy.first.replace('{title}', title)), answer: list.items[0]! },
  ]
  for (let index = 0; index + 1 < list.items.length && out.length < MAX_QUESTIONS; index++) {
    out.push({
      kind: 'list',
      prompt: clean(copy.next.replace('{title}', title).replace('{item}', list.items[index]!)),
      answer: list.items[index + 1]!,
    })
  }
  return out
}

function sentences(text: string): string[] {
  return text
    .replace(/\s+/gu, ' ')
    // Ein Punkt nach einer ein- oder zweistelligen Zahl ist ein Datum („9. November“), kein Satzende.
    .split(/(?<!(?:^|\s)\d{1,2}\.)(?<=[.!?])\s+(?=[A-ZÄÖÜÀ-Ý0-9„“"«])/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.split(' ').length >= 5)
}

/** Das Schlüsselwort eines Satzes: Zahl, sonst Eigenname, sonst das längste Fachwort. */
export function keyOf(sentence: string, language: string): string | undefined {
  const words = sentence.split(/\s+/u).map((word) => word.replace(/^[„“"«(]+|[”"»),.;:!?]+$/gu, ''))
  const number = words.find((word) => /^\d[\d.,:]*%?$/u.test(word) && word.length >= 2)
  if (number !== undefined) return number
  const german = language.slice(0, 2) === 'de'
  const candidates = words.map((word, index) => ({ word, index })).filter(({ word, index }) => {
    if (word.length < 4 || STOP.has(word.toLocaleLowerCase())) return false
    if (!/^\p{L}[\p{L}-]*$/u.test(word)) return false
    // Am Satzanfang ist groß geschrieben kein Hinweis auf einen Namen.
    return german ? index > 0 && /^\p{Lu}/u.test(word) : (index > 0 && /^\p{Lu}/u.test(word)) || word.length >= 8
  })
  if (candidates.length === 0) return undefined
  // Länge zählt, und was weiter hinten steht, ist eher die Aussage des Satzes („… ist Paris“).
  const score = ({ word, index }: { word: string; index: number }) => word.length + (3 * index) / words.length
  return [...candidates].sort((a, b) => score(b) - score(a))[0]!.word
}

function clozeQuestions(text: string, language: string): RecallQuestion[] {
  const out: RecallQuestion[] = []
  const seen = new Set<string>()
  for (const sentence of sentences(text)) {
    if (out.length >= MAX_QUESTIONS) break
    const key = keyOf(sentence, language)
    if (key === undefined || seen.has(key.toLocaleLowerCase())) continue
    const at = sentence.indexOf(key)
    if (at < 0) continue
    const rest = sentence.slice(at + key.length)
    // Steht die Lücke am Satzende, ersetzt „…“ den Schlusspunkt („… 1989.“ → „…“, nicht „….“).
    let prompt = `${sentence.slice(0, at)}…${rest === '.' ? '' : rest}`
    // Zu lang für eine Karte: ein Ausschnitt um die Lücke.
    if (prompt.length > MAX_SIDE_LENGTH) {
      const gap = prompt.indexOf('…')
      const from = Math.max(0, Math.min(gap - 50, prompt.length - MAX_SIDE_LENGTH + 2))
      prompt = `${from > 0 ? '…' : ''}${prompt.slice(from, from + MAX_SIDE_LENGTH - 2).trim()}…`
    }
    seen.add(key.toLocaleLowerCase())
    out.push({ kind: 'cloze', prompt: clean(prompt), answer: clean(key) })
  }
  return out
}

/** Die Vorschläge zu einem Text: Liste, wenn es eine ist, sonst Lückensätze. */
export function suggestRecallQuestions(text: string, language: string): RecallQuestion[] {
  const list = readList(text)
  const questions = list !== undefined ? listQuestions(list, language) : clozeQuestions(text, language)
  const prompts = new Set<string>()
  return questions.filter((question) => {
    if (question.prompt === '' || question.answer === '' || prompts.has(question.prompt)) return false
    prompts.add(question.prompt)
    return true
  })
}

/**
 * Ausbau Schritt 3 (Nutzer 4.12.2026): die passende Technik im richtigen Moment. Eine Liste (Vortrag,
 * Gliederung) → Loci-Methode; Zahlen → Zahlbilder; sonst eine Geschichte. Die Kennungen sind die der Kurse.
 */
export type TechniqueCourse = 'method-of-loci' | 'number-images' | 'story-method'

export function techniqueFor(questions: readonly RecallQuestion[]): TechniqueCourse {
  if (questions.some((question) => question.kind === 'list')) return 'method-of-loci'
  const numbers = questions.filter((question) => /^\d[\d.,:]*%?$/u.test(question.answer)).length
  return numbers > 0 && numbers * 2 >= questions.length ? 'number-images' : 'story-method'
}

const LOCI_COPY: Record<string, string> = {
  de: '{title} · Ort {n}: {station} – was liegt hier?',
  en: '{title} · place {n}: {station} – what is here?',
  fr: '{title} · lieu {n} : {station} – qu’y a-t-il ici ?',
  es: '{title} · lugar {n}: {station} – ¿qué hay aquí?',
  it: '{title} · luogo {n}: {station} – cosa c’è qui?',
  pt: '{title} · lugar {n}: {station} – o que está aqui?',
}

/**
 * Loci-Methode mit eigenem Stoff: Jeder Abschnitt der Liste kommt der Reihe nach auf eine Station des
 * Palastes. Abgefragt wird am Ort („Ort 3: Sofa – was liegt hier?“) – so geht man den Vortrag ab. Gibt es
 * mehr Abschnitte als Stationen, bleibt der Rest draußen; die Oberfläche sagt, wie viele fehlen.
 */
export function lociCards(text: string, stations: readonly string[], language: string): RecallQuestion[] {
  const list = readList(text)
  if (list === undefined) return []
  const template = LOCI_COPY[language.slice(0, 2)] ?? LOCI_COPY.en!
  const title = list.title ?? copyFor(language).untitled
  return list.items.slice(0, stations.length).map((item, index) => ({
    kind: 'list' as const,
    prompt: clean(template.replace('{title}', title).replace('{n}', String(index + 1)).replace('{station}', stations[index]!)),
    answer: item,
  }))
}
