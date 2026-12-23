/**
 * Stapelimport aus Tabellen (Ausbau 8.12.2026, Punkt 5: „Prüfe den bestehenden Import und erweitere ihn
 * bei Bedarf um CSV, TSV oder eingefügte Zeilen. Zeige vor dem Speichern eine Vorschau, schlage die
 * Zuordnung von Frage und Antwort vor und mache Duplikate sichtbar.“).
 *
 * Verstanden werden:
 * - CSV mit Komma oder Semikolon (Excel in Deutschland schreibt Semikolon), Felder in Anführungszeichen
 *   samt verdoppelter Anführungszeichen und Zeilenumbrüchen im Feld,
 * - TSV (Tabulator),
 * - der Text-Export von Anki („Notizen als Klartext“): Kopfzeilen `#separator:…`, `#html:…`,
 *   `#columns:…`; HTML in den Feldern wird zu Text.
 *
 * Wie beim eingefügten Text gilt: Der Parser schlägt vor, der Mensch bestätigt. Nichts wird gespeichert,
 * bevor jemand die Vorschau gesehen hat – und Karten, die es schon gibt, werden nicht überschrieben
 * (ihr Wiederholungsverlauf bleibt).
 */
import { MAX_SIDE_LENGTH, type OwnFact } from './own.ts'

export type TableDelimiter = '\t' | ';' | ','

export interface ParsedTable {
  readonly rows: readonly (readonly string[])[]
  readonly delimiter: TableDelimiter
  /** Spaltennamen aus `#columns:` (Anki) oder einer erkannten Kopfzeile. */
  readonly header?: readonly string[]
  /** Ob die erste Zeile von `rows` die Kopfzeile ist (dann gehört sie nicht in die Karten). */
  readonly headerRow: boolean
  readonly anki: boolean
  /** Ankis Verwaltungsspalten (`#guid column:1` …), 0-basiert: nie Frage oder Antwort. */
  readonly metaColumns?: readonly number[]
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

/** HTML aus Anki-Feldern zu Text: Umbrüche werden Leerzeichen, Tags fallen weg, Entitäten werden Zeichen. */
export function htmlToText(value: string): string {
  return value
    .replace(/<br\s*\/?>/giu, ' ')
    .replace(/<\/(div|p|li)>/giu, ' ')
    .replace(/<[^>]*>/gu, '')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/giu, (match, code: string) => {
      if (code.startsWith('#x') || code.startsWith('#X')) return String.fromCodePoint(Number.parseInt(code.slice(2), 16))
      if (code.startsWith('#')) return String.fromCodePoint(Number.parseInt(code.slice(1), 10))
      return ENTITIES[code.toLowerCase()] ?? match
    })
}

function cleanCell(raw: string): string {
  return raw
    .replace(/[\u0000-\u001f\u007f]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
    .slice(0, MAX_SIDE_LENGTH)
}

/** Teilt Text in Zeilen und Felder; Anführungszeichen schützen Trenner und Umbrüche. */
export function splitDelimited(text: string, delimiter: TableDelimiter): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  let atStart = true
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index] as string
    if (quoted) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          cell += '"'
          index += 1
        } else quoted = false
      } else cell += char
      continue
    }
    if (char === '"' && atStart) {
      quoted = true
      atStart = false
      continue
    }
    if (char === delimiter) {
      row.push(cell)
      cell = ''
      atStart = true
      continue
    }
    if (char === '\n' || char === '\r') {
      if (char === '\r' && text[index + 1] === '\n') index += 1
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
      atStart = true
      continue
    }
    cell += char
    if (char !== ' ') atStart = false
  }
  if (cell !== '' || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }
  return rows
}

const ANKI_SEPARATORS: Record<string, TableDelimiter> = {
  tab: '\t',
  semicolon: ';',
  comma: ',',
  '\t': '\t',
  ';': ';',
  ',': ',',
}

/** Der Trenner, der in den ersten Zeilen am gleichmäßigsten vorkommt – Tabulator vor Semikolon vor Komma. */
function guessDelimiter(lines: readonly string[]): TableDelimiter {
  const sample = lines.filter((line) => line.trim() !== '').slice(0, 20)
  let best: TableDelimiter = '\t'
  let bestScore = 0
  for (const delimiter of ['\t', ';', ','] as const) {
    const counts = sample.map((line) => splitDelimited(line, delimiter)[0]?.length ?? 1)
    const withSplit = counts.filter((count) => count >= 2).length
    // Ein Trenner zählt, wenn er in (fast) jeder Zeile trennt; bei Gleichstand gewinnt der frühere.
    const score = withSplit / Math.max(1, sample.length)
    if (score > bestScore) {
      best = delimiter
      bestScore = score
    }
  }
  return best
}

const PROMPT_NAMES = /^(frage|vorderseite|begriff|stichwort|question|front|term|prompt|recto|question \/ recto|pregunta|anverso|domanda|fronte|pergunta|frente)$/iu
const ANSWER_NAMES = /^(antwort|rückseite|ruckseite|bedeutung|definition|answer|back|meaning|réponse|reponse|verso|respuesta|reverso|risposta|retro|resposta)$/iu

function looksLikeHeader(row: readonly string[]): boolean {
  const cells = row.map((cell) => cleanCell(cell))
  return cells.some((cell) => PROMPT_NAMES.test(cell)) || cells.some((cell) => ANSWER_NAMES.test(cell))
}

export function parseTable(text: string): ParsedTable {
  const lines = text.replace(/^﻿/u, '').split(/\r\n|\n|\r/u)
  let delimiter: TableDelimiter | undefined
  let html = false
  let anki = false
  let columns: string[] | undefined
  const metaColumns: number[] = []
  let body = 0
  // Ankis Kopfzeilen stehen ganz oben und beginnen mit „#Schlüssel:“.
  for (; body < lines.length; body += 1) {
    const match = /^#([a-z ]+):(.*)$/iu.exec(lines[body] ?? '')
    if (match === null) break
    anki = true
    const key = (match[1] ?? '').trim().toLowerCase()
    const value = (match[2] ?? '').trim()
    if (key === 'separator') delimiter = ANKI_SEPARATORS[value.toLowerCase()] ?? delimiter
    if (key === 'html') html = value.toLowerCase() === 'true'
    if (key === 'columns') columns = value.split(/\t|;|,/u)
    // Anki zählt ab 1. Diese Spalten tragen Kennung, Notiztyp, Stapel, Schlagwörter.
    if (/^(guid|notetype|deck|tags) column$/u.test(key) && /^\d+$/u.test(value) && Number(value) >= 1) metaColumns.push(Number(value) - 1)
  }
  const rest = lines.slice(body).join('\n')
  const chosen = delimiter ?? guessDelimiter(lines.slice(body))
  const rows = splitDelimited(rest, chosen)
    .map((row) => row.map((cell) => cleanCell(html || /<[a-z/][^>]*>/iu.test(cell) ? htmlToText(cell) : cell)))
    .filter((row) => row.some((cell) => cell !== ''))
  const meta = metaColumns.length > 0 ? { metaColumns } : {}
  if (columns !== undefined) return { rows, delimiter: chosen, header: columns.map(cleanCell), headerRow: false, anki, ...meta }
  const first = rows[0]
  if (first !== undefined && looksLikeHeader(first)) return { rows, delimiter: chosen, header: first, headerRow: true, anki, ...meta }
  return { rows, delimiter: chosen, headerRow: false, anki, ...meta }
}

export interface ColumnChoice {
  readonly prompt: number
  readonly answer: number
}

/** Vorschlag: benannte Spalten zuerst, sonst die ersten beiden Spalten mit Inhalt. */
export function suggestColumns(table: ParsedTable): ColumnChoice {
  const header = table.header ?? []
  const named = (pattern: RegExp) => header.findIndex((name) => pattern.test(name.trim()))
  const prompt = named(PROMPT_NAMES)
  const answer = named(ANSWER_NAMES)
  const data = table.headerRow ? table.rows.slice(1) : table.rows
  const width = Math.max(0, ...data.map((row) => row.length))
  const skip = new Set(table.metaColumns ?? [])
  const filled = Array.from({ length: width }, (_, column) => column).filter((column) =>
    !skip.has(column) && data.some((row) => (row[column] ?? '') !== ''),
  )
  const firstPrompt = prompt >= 0 ? prompt : (filled.find((column) => column !== answer) ?? 0)
  const firstAnswer = answer >= 0 && answer !== firstPrompt ? answer : (filled.find((column) => column !== firstPrompt) ?? 1)
  return { prompt: firstPrompt, answer: firstAnswer }
}

export function tableWidth(table: ParsedTable): number {
  return Math.max(0, ...table.rows.map((row) => row.length))
}

/**
 * Wie eine Zeile zum Bestand steht:
 * - `new`: kommt dazu,
 * - `same`: die Karte gibt es schon genau so,
 * - `other`: dieselbe Frage gibt es schon mit anderer Antwort (die vorhandene bleibt; berichtigen geht in der Liste),
 * - `repeat`: die Frage stand weiter oben in derselben Einfügung schon,
 * - `empty`: Frage oder Antwort fehlt.
 */
export type ImportStatus = 'new' | 'same' | 'other' | 'repeat' | 'empty'

export interface ImportRow {
  readonly prompt: string
  readonly answer: string
  readonly status: ImportStatus
  /** Die vorhandene Antwort bei `other`. */
  readonly existing?: string
}

export function classifyRows(rows: readonly OwnFact[], stored: readonly OwnFact[]): readonly ImportRow[] {
  const known = new Map(stored.map((fact) => [fact.prompt, fact.answer]))
  const seen = new Set<string>()
  return rows.map(({ prompt: rawPrompt, answer: rawAnswer }) => {
    const prompt = cleanCell(rawPrompt)
    const answer = cleanCell(rawAnswer)
    if (prompt === '' || answer === '') return { prompt, answer, status: 'empty' as const }
    const existing = known.get(prompt)
    if (existing !== undefined) {
      return existing === answer ? { prompt, answer, status: 'same' as const } : { prompt, answer, status: 'other' as const, existing }
    }
    if (seen.has(prompt)) return { prompt, answer, status: 'repeat' as const }
    seen.add(prompt)
    return { prompt, answer, status: 'new' as const }
  })
}

/** Die Zeilen einer Tabelle als Paare nach der gewählten Zuordnung. */
export function tablePairs(table: ParsedTable, choice: ColumnChoice): readonly OwnFact[] {
  const data = table.headerRow ? table.rows.slice(1) : table.rows
  return data.map((row) => ({ prompt: row[choice.prompt] ?? '', answer: row[choice.answer] ?? '' }))
}

/** Standardmäßig angehakt: nur, was neu ist. */
export function selectedByDefault(status: ImportStatus): boolean {
  return status === 'new'
}
