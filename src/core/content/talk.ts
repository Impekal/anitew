/**
 * Vortrag und Führung (Ausbau 8.12.2026, Punkt 1).
 *
 * Ein Vortrag ist eine Folge von Stationen. Jede Station hat einen Titel,
 * Kernpunkte, die man sinngemäß sagen will, und wahlweise einen Wortlaut, der
 * wörtlich sitzen soll (Eröffnungssatz, Zitat). Wahlweise liegt jede Station
 * auf einem Ort eines eigenen Palastes (Loci).
 *
 * Bewertet wird ehrlich und lokal:
 *  - **Kernpunkte:** Ob etwas sinngemäß gesagt wurde, kann die App ohne KI
 *    nicht sicher entscheiden. Sie schlägt deshalb nur vor, welche Kernpunkte
 *    in der eigenen Antwort vorkommen (gemeinsame Wortstämme). Entscheiden tut
 *    der Mensch, mit einem Haken je Punkt.
 *  - **Wortlaut:** Wort für Wort, mit ausgelassenen, hinzugefügten und
 *    verschobenen Wörtern (`compareWording`).
 *
 * Nichts davon braucht Netz, Konto oder Schlüssel.
 */
import { compareVerbatim } from '../courses/verbatim.ts'

export const MAX_STATIONS = 30
export const MAX_POINTS = 6
export const MAX_TITLE = 80
export const MAX_POINT = 120
export const MAX_WORDING = 600

export interface TalkStation {
  readonly title: string
  readonly points: readonly string[]
  /** Was wörtlich sitzen soll. Leer heißt: nur sinngemäß. */
  readonly wording?: string
}

export interface TalkResult {
  /** Wie viele Kernpunkte der Mensch als gesagt abgehakt hat. */
  readonly covered: number
  readonly total: number
  /** Wortlaut fehlerfrei? Nur gesetzt, wenn die Station einen hat. */
  readonly exact?: boolean
  readonly at: number
}

export interface Talk {
  readonly id: string
  readonly title: string
  readonly stations: readonly TalkStation[]
  /** Kennung des eigenen Palastes, auf dessen Orten die Stationen liegen. */
  readonly palaceId?: string
  readonly createdAt: number
  readonly updatedAt: number
  /** Letztes Ergebnis je Station (Index), für „wo wieder einsetzen“. */
  readonly results?: Readonly<Record<number, TalkResult>>
  /** Ausbau 8.12.2026, Punkt 3: Tag des Vortrags (JJJJ-MM-TT), optional. Davor bekommt er im Tagestraining mehr Platz. */
  readonly on?: string
  /** Die Fragen der Karten, die dieser Vortrag ins Tagestraining gelegt hat – so findet der Plan sie wieder. */
  readonly cards?: readonly string[]
  /**
   * Weggeworfen am. Der Vortrag bleibt als Grabstein in der Liste, damit ein
   * zweites Gerät ihn beim Drive-Abgleich nicht zurückbringt.
   */
  readonly removedAt?: number
}

/** Abrufstufe: was beim Abruf zu sehen ist. */
export type TalkCue = 'title' | 'place' | 'number'

function clean(text: string, max: number): string {
  return text.replace(/[\u0000-\u001f\u007f]/gu, ' ').replace(/\s+/gu, ' ').trim().slice(0, max)
}

const NUMBERED = /^\s*(?:\d{1,2}[.)]|station\s+\d{1,2}[:.)]?)\s+/iu
const BULLET = /^\s*[-–—•*·▪◦]\s+/u
const INDENTED = /^(?:\s{2,}|\t)\S/u

/**
 * Liest eine eingefügte Gliederung.
 *
 * Erkannt wird, was beim Abtippen entsteht:
 *  - eine Überschrift mit Doppelpunkt in der ersten Zeile (wird zum Titel),
 *  - nummerierte Zeilen als Stationen, darunter eingerückte oder mit Strich
 *    beginnende Zeilen als deren Kernpunkte,
 *  - ohne Nummern: jede nicht eingerückte Zeile eine Station,
 *  - „Station: Punkt; Punkt“ in einer Zeile.
 * Was zu viel ist, fällt sichtbar weg (Zähler im Ergebnis), nichts wird erfunden.
 */
export function parseTalk(text: string): { title?: string; stations: TalkStation[]; dropped: number } {
  const lines = text.split(/\r?\n/u).filter((line) => line.trim() !== '')
  let title: string | undefined
  if (lines.length > 1) {
    const head = lines[0]!
    if (!NUMBERED.test(head) && !BULLET.test(head) && !INDENTED.test(head) && head.trim().endsWith(':')) {
      title = clean(head.trim().replace(/:\s*$/u, ''), MAX_TITLE)
      lines.shift()
    }
  }
  const numbered = lines.some((line) => NUMBERED.test(line))
  const stations: { title: string; points: string[] }[] = []
  let dropped = 0
  for (const line of lines) {
    const isStation = numbered ? NUMBERED.test(line) : !INDENTED.test(line)
    if (isStation) {
      const body = line.replace(NUMBERED, '').replace(BULLET, '')
      const colon = body.indexOf(':')
      const head = colon > 0 && colon < body.length - 1 ? body.slice(0, colon) : body.replace(/:\s*$/u, '')
      const inline = colon > 0 && colon < body.length - 1 ? body.slice(colon + 1).split(/;\s*/u) : []
      if (stations.length >= MAX_STATIONS) { dropped++; continue }
      stations.push({ title: clean(head, MAX_TITLE), points: inline.map((point) => clean(point, MAX_POINT)).filter((point) => point !== '') })
    } else {
      const point = clean(line.replace(BULLET, ''), MAX_POINT)
      const last = stations[stations.length - 1]
      if (last === undefined || point === '') { dropped++; continue }
      if (last.points.length >= MAX_POINTS) { dropped++; continue }
      last.points.push(point)
    }
  }
  return {
    ...(title === undefined || title === '' ? {} : { title }),
    stations: stations.filter((station) => station.title !== '').map((station) => ({ title: station.title, points: station.points.slice(0, MAX_POINTS) })),
    dropped,
  }
}

/** Ein Vortrag, der gespeichert werden darf: Titel, 2–30 Stationen, jede mit Titel. */
export function isValidTalk(talk: Talk): boolean {
  return (
    typeof talk.id === 'string' && talk.id !== '' &&
    typeof talk.title === 'string' && talk.title.trim() !== '' &&
    Array.isArray(talk.stations) && talk.stations.length >= 2 && talk.stations.length <= MAX_STATIONS &&
    talk.stations.every((station) =>
      typeof station.title === 'string' && station.title.trim() !== '' &&
      Array.isArray(station.points) && station.points.length <= MAX_POINTS &&
      station.points.every((point: unknown) => typeof point === 'string') &&
      (station.wording === undefined || typeof station.wording === 'string')) &&
    (talk.on === undefined || isTalkDay(talk.on)) &&
    (talk.cards === undefined || (Array.isArray(talk.cards) && talk.cards.every((card: unknown) => typeof card === 'string'))) &&
    Number.isFinite(talk.createdAt) && Number.isFinite(talk.updatedAt)
  )
}

/** Ein Kalendertag in der Form JJJJ-MM-TT, den es wirklich gibt. */
export function isTalkDay(day: unknown): day is string {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/u.test(day)) return false
  const date = new Date(`${day}T12:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day
}

/**
 * Welche Karten bis zu welchem Tag gebraucht werden: Frage → Vortragstag. Nur Vorträge mit Datum, das
 * noch kommt (am Tag selbst und danach sind die Karten wieder ganz gewöhnliche Karten). Liegen zwei
 * Vorträge auf derselben Karte, zählt der frühere.
 */
export function talkDeadlines(talks: readonly Talk[], today: string): Map<string, string> {
  const out = new Map<string, string>()
  for (const talk of talks) {
    if (talk.removedAt !== undefined || talk.on === undefined || !isTalkDay(talk.on) || talk.on <= today) continue
    for (const prompt of talk.cards ?? []) {
      const known = out.get(prompt)
      if (known === undefined || talk.on < known) out.set(prompt, talk.on)
    }
  }
  return out
}

/** Säubert einen Vortrag vor dem Speichern: Längen, leere Punkte, leerer Wortlaut, ungültiges Datum. */
export function cleanTalk(talk: Talk): Talk {
  const { on, ...rest } = talk
  return {
    ...rest,
    ...(isTalkDay(on) ? { on } : {}),
    title: clean(talk.title, MAX_TITLE),
    stations: talk.stations.slice(0, MAX_STATIONS).map((station) => {
      const wording = station.wording === undefined ? '' : station.wording.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/gu, ' ').trim().slice(0, MAX_WORDING)
      return {
        title: clean(station.title, MAX_TITLE),
        points: station.points.map((point) => clean(point, MAX_POINT)).filter((point) => point !== '').slice(0, MAX_POINTS),
        ...(wording === '' ? {} : { wording }),
      }
    }),
  }
}

/* Wörter, die nichts über den Inhalt sagen. Klein, damit Fachwörter zählen. */
const FILLER = new Set(
  ('der die das ein eine einer eines dem den des und oder aber auch noch schon nur mit von zu im in am an auf aus bei für '
  + 'über nach vor durch wie als ist sind war waren wird werden hat haben hier dort dann sehr mehr sich nicht kein keine '
  + 'the and with from that this these those there here have has was were are will would very more also into than then '
  + 'les des une est sont avec pour dans sur par que qui très plus aussi mais').split(' '),
)

/** Inhaltswörter als Stämme: klein, ohne Akzente, Zahlen ganz, Wörter auf 5 Zeichen gekürzt. */
export function stems(text: string): string[] {
  const words = text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().match(/[\p{L}]+|\d+/gu) ?? []
  return words
    .filter((word) => /^\d+$/u.test(word) || (word.length >= 4 && !FILLER.has(word)))
    .map((word) => (/^\d+$/u.test(word) ? word : word.slice(0, 5)))
}

/**
 * Vorschlag, welche Kernpunkte in einer Antwort vorkommen. Ein Punkt gilt als
 * vorgeschlagen, wenn mindestens die Hälfte seiner Inhaltswörter (aufgerundet,
 * mindestens eins) in der Antwort steht. Nur ein Vorschlag: Der Mensch hakt ab.
 */
export function suggestCovered(points: readonly string[], answer: string): boolean[] {
  const said = new Set(stems(answer))
  return points.map((point) => {
    const needed = [...new Set(stems(point))]
    if (needed.length === 0) return false
    const hits = needed.filter((stem) => said.has(stem)).length
    return hits >= Math.max(1, Math.ceil(needed.length / 2))
  })
}

export interface WordingDifference {
  readonly text: string
  readonly kind: 'same' | 'missing' | 'extra' | 'moved'
}

/**
 * Wortlaut mit ausgelassenen, hinzugefügten und verschobenen Wörtern. Ein Wort,
 * das in der Antwort an anderer Stelle steht als in der Vorlage, ist nicht
 * vergessen, sondern vertauscht: Es erscheint einmal als „verschoben“ statt
 * einmal fehlend und einmal zusätzlich. `null` bei sehr langen Texten.
 */
export function compareWording(expected: string, answer: string): WordingDifference[] | null {
  const differences = compareVerbatim(expected, answer)
  if (differences === null) return null
  const extra = new Map<string, number>()
  for (const item of differences) if (item.kind === 'extra') extra.set(item.text, (extra.get(item.text) ?? 0) + 1)
  const moved = new Map<string, number>()
  const out: WordingDifference[] = []
  for (const item of differences) {
    if (item.kind === 'missing' && (extra.get(item.text) ?? 0) > 0) {
      extra.set(item.text, extra.get(item.text)! - 1)
      moved.set(item.text, (moved.get(item.text) ?? 0) + 1)
      out.push({ text: item.text, kind: 'moved' })
    } else out.push(item)
  }
  // Das zusätzliche Gegenstück eines verschobenen Worts fällt weg – es ist dasselbe Wort.
  return out.filter((item) => {
    if (item.kind !== 'extra') return true
    const left = moved.get(item.text) ?? 0
    if (left === 0) return true
    moved.set(item.text, left - 1)
    return false
  })
}

/** Die Station, an der man wieder einsetzen sollte: die erste ohne volles Ergebnis, sonst die schwächste. */
export function resumeStation(talk: Talk): number {
  const results = talk.results ?? {}
  const open = talk.stations.findIndex((_, index) => results[index] === undefined)
  if (open >= 0) return open
  let weakest = 0
  let worst = Infinity
  talk.stations.forEach((_, index) => {
    const result = results[index]!
    const share = result.total === 0 ? (result.exact === false ? 0 : 1) : result.covered / result.total
    const score = share - (result.exact === false ? 0.5 : 0)
    if (score < worst) { worst = score; weakest = index }
  })
  return worst >= 1 ? 0 : weakest
}

/** Vereinigt zwei Vortragslisten (Drive): je Kennung gewinnt die jüngste Änderung. */
export function mergeTalks(local: readonly Talk[], remote: readonly Talk[]): Talk[] {
  const byId = new Map<string, Talk>()
  for (const talk of [...local, ...remote]) {
    if (!isValidTalk(talk)) continue
    const known = byId.get(talk.id)
    if (known === undefined || talk.updatedAt > known.updatedAt) byId.set(talk.id, talk)
  }
  return [...byId.values()].sort((a, b) => a.createdAt - b.createdAt)
}
