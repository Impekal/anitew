/**
 * Zahl-Reim und Person–Aktion–Objekt (Ausbau 8.12.2026, Punkt 5: „Ergänze bei Bedarf einen einfachen
 * Einstieg mit Zahl-Reimen und festen Bildern. Für Fortgeschrittene soll PAO als optionale Übung
 * verfügbar sein … Nutzer sollen eigene Zuordnungen anlegen und bearbeiten, unsichere Zuordnungen
 * separat üben und anschließend längere Zahlenfolgen codieren und abrufen können.“).
 *
 * Bestand vorher: Major-System (Ziffer → Konsonant, `major.ts`) und der Kurs „Zahlbilder“. Es fehlten
 * ein Einstieg ohne Lautregeln und ein Ablauf für lange Folgen.
 *
 * - **Zahl-Reim** (0–10): Jede Zahl hat ein festes Bild, das sich auf sie reimt („drei – Brei“). Das ist
 *   die einfachste Brücke – man muss keine Regel lernen, nur zuhören. Die Vorgaben sind änderbar.
 * - **PAO** (00–99): Jede zweistellige Zahl bekommt eine Person, eine Handlung und einen Gegenstand.
 *   Sechs Ziffern werden ein Bild: Person der ersten, Handlung der zweiten, Gegenstand der dritten Zahl.
 *   Eine Vorgabeliste gibt es bewusst nicht – wie beim Major-System sitzt ein selbst gebautes Bild
 *   besser als ein vorgesetztes. Als Brücke zeigt die App die Major-Buchstaben der Zahl.
 */
import { MAX_SIDE_LENGTH } from '../content/own.ts'
import { lettersFor } from './major.ts'

export const PEGS_KEY = 'numbers.pegs.v1'
export const MAX_PEG_LENGTH = 60

export type PegLanguage = 'de' | 'en' | 'fr' | 'es' | 'it' | 'pt'

/** Reim-Bilder für 0 bis 10. */
export const RHYME_DEFAULTS: Record<PegLanguage, readonly string[]> = {
  de: ['Wolle', 'Heinz', 'Ei', 'Brei', 'Stier', 'Strümpfe', 'Hexe', 'Rüben', 'Yacht', 'Scheune', 'Zeh'],
  en: ['hero', 'sun', 'shoe', 'tree', 'door', 'hive', 'sticks', 'heaven', 'gate', 'wine', 'hen'],
  fr: ['héros', 'pain', 'feu', 'roi', 'théâtre', 'zinc', 'saucisse', 'assiette', 'truite', 'œuf', 'radis'],
  es: ['sombrero', 'desayuno', 'arroz', 'ciempiés', 'teatro', 'brinco', 'rey', 'cohete', 'bizcocho', 'nieve', 'nuez'],
  it: ['veliero', 'pruno', 'bue', 're', 'teatro', 'lince', 'musei', 'forchette', 'biscotto', 'piove', 'ceci'],
  pt: ['bolero', 'atum', 'bois', 'xadrez', 'teatro', 'brinco', 'reis', 'foguete', 'biscoito', 'chove', 'pés'],
}

export interface PaoEntry {
  readonly person: string
  readonly action: string
  readonly object: string
}

export interface PegStat {
  readonly right: number
  readonly wrong: number
  readonly last?: 'right' | 'wrong'
}

export interface PegStore {
  /** Eigene Reim-Bilder, Schlüssel „0“ bis „10“; fehlt einer, gilt die Vorgabe. */
  readonly rhymes: Readonly<Record<string, string>>
  /** Schlüssel „00“ bis „99“. */
  readonly pao: Readonly<Record<string, PaoEntry>>
  /** Schlüssel „r:3“ (Reim) oder „p:47“ (PAO). */
  readonly stats: Readonly<Record<string, PegStat>>
}

export const EMPTY_PEGS: PegStore = { rhymes: {}, pao: {}, stats: {} }

export function pegLanguage(language: string): PegLanguage {
  const tag = language.slice(0, 2)
  return tag === 'de' || tag === 'fr' || tag === 'es' || tag === 'it' || tag === 'pt' ? tag : 'en'
}

export function cleanPeg(value: unknown): string {
  return typeof value === 'string'
    ? value
        .replace(/[\u0000-\u001f\u007f]/gu, ' ')
        .replace(/\s+/gu, ' ')
        .trim()
        .slice(0, MAX_PEG_LENGTH)
    : ''
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Was aus Speicher oder Sicherung kommt: nur gültige Schlüssel, nur Text, gekürzt. */
export function cleanPegStore(value: unknown): PegStore {
  if (!isRecord(value)) return EMPTY_PEGS
  const rhymes: Record<string, string> = {}
  if (isRecord(value.rhymes)) {
    for (const [key, text] of Object.entries(value.rhymes)) {
      const clean = cleanPeg(text)
      if (/^(10|[0-9])$/u.test(key) && clean !== '') rhymes[key] = clean
    }
  }
  const pao: Record<string, PaoEntry> = {}
  if (isRecord(value.pao)) {
    for (const [key, entry] of Object.entries(value.pao)) {
      if (!/^\d{2}$/u.test(key) || !isRecord(entry)) continue
      const person = cleanPeg(entry.person)
      const action = cleanPeg(entry.action)
      const object = cleanPeg(entry.object)
      if (person !== '' || action !== '' || object !== '') pao[key] = { person, action, object }
    }
  }
  const stats: Record<string, PegStat> = {}
  if (isRecord(value.stats)) {
    for (const [key, stat] of Object.entries(value.stats)) {
      if (!/^(r:(10|[0-9])|p:\d{2})$/u.test(key) || !isRecord(stat)) continue
      const right = typeof stat.right === 'number' && stat.right >= 0 ? Math.floor(stat.right) : 0
      const wrong = typeof stat.wrong === 'number' && stat.wrong >= 0 ? Math.floor(stat.wrong) : 0
      const last = stat.last === 'right' || stat.last === 'wrong' ? stat.last : undefined
      stats[key] = last === undefined ? { right, wrong } : { right, wrong, last }
    }
  }
  return { rhymes, pao, stats }
}

/** Die Reim-Bilder 0–10: eigene, sonst die Vorgabe der Trainingssprache. */
export function rhymesOf(store: PegStore, language: string): readonly string[] {
  const defaults = RHYME_DEFAULTS[pegLanguage(language)]
  return defaults.map((fallback, digit) => store.rhymes[String(digit)] ?? fallback)
}

export function isCompletePao(entry: PaoEntry | undefined): entry is PaoEntry {
  return entry !== undefined && entry.person !== '' && entry.action !== '' && entry.object !== ''
}

/** Die vollständigen PAO-Zahlen, aufsteigend. */
export function paoNumbers(store: PegStore): readonly string[] {
  return Object.keys(store.pao)
    .filter((key) => isCompletePao(store.pao[key]))
    .sort()
}

/**
 * Unsicher ist eine Zuordnung, die noch nie gewusst wurde, zuletzt falsch war oder öfter falsch als
 * richtig – sie kommt in die getrennte Übung.
 */
export function isUnsure(stat: PegStat | undefined): boolean {
  if (stat === undefined || stat.right === 0) return true
  return stat.last === 'wrong' || stat.wrong >= stat.right
}

export function recordPeg(store: PegStore, key: string, right: boolean): PegStore {
  const before = store.stats[key] ?? { right: 0, wrong: 0 }
  return {
    ...store,
    stats: {
      ...store.stats,
      [key]: { right: before.right + (right ? 1 : 0), wrong: before.wrong + (right ? 0 : 1), last: right ? 'right' : 'wrong' },
    },
  }
}

/** Die Major-Buchstaben einer zweistelligen Zahl als Brücke zum eigenen PAO-Bild, z. B. „r · k“. */
export function paoHint(number: string): string {
  return number
    .split('')
    .map((digit) => lettersFor(Number(digit)))
    .join(' + ')
}

/** Eine Folge aus Reim-Bildern: jede Ziffer ihr Bild. */
export function rhymeChain(digits: string, rhymes: readonly string[]): readonly string[] {
  return digits.split('').map((digit) => rhymes[Number(digit)] ?? digit)
}

export interface PaoScene {
  readonly digits: string
  readonly person: string
  readonly action: string
  readonly object: string
}

/**
 * Ziffern in PAO-Bilder: je sechs Ziffern ein Bild (Person der ersten, Handlung der zweiten, Gegenstand
 * der dritten Zweiergruppe). `undefined`, wenn eine der Zahlen noch keine vollständige Zuordnung hat.
 */
export function paoScenes(digits: string, store: PegStore): readonly PaoScene[] | undefined {
  if (!/^\d+$/u.test(digits) || digits.length % 6 !== 0) return undefined
  const scenes: PaoScene[] = []
  for (let at = 0; at < digits.length; at += 6) {
    const [a, b, c] = [digits.slice(at, at + 2), digits.slice(at + 2, at + 4), digits.slice(at + 4, at + 6)]
    const [ea, eb, ec] = [store.pao[a], store.pao[b], store.pao[c]]
    if (!isCompletePao(ea) || !isCompletePao(eb) || !isCompletePao(ec)) return undefined
    scenes.push({ digits: digits.slice(at, at + 6), person: ea.person, action: eb.action, object: ec.object })
  }
  return scenes
}

/** Eine Übungsfolge aus den eigenen PAO-Zahlen (mit Wiederholung, wenn es wenige sind). */
export function paoDigits(store: PegStore, scenes: number, random: () => number): string | undefined {
  const numbers = paoNumbers(store)
  if (numbers.length === 0) return undefined
  return Array.from({ length: scenes * 3 }, () => numbers[Math.floor(random() * numbers.length)] ?? numbers[0]).join('')
}

export function randomDigits(length: number, random: () => number): string {
  return Array.from({ length }, () => String(Math.floor(random() * 10))).join('')
}

/** Ziffernfolgen vergleichen: wie viele Stellen von vorn stimmen. */
export function digitsRight(expected: string, given: string): number {
  const clean = given.replace(/\D/gu, '')
  let right = 0
  for (let index = 0; index < expected.length; index += 1) if (clean[index] === expected[index]) right += 1
  return right
}

/**
 * Karten fürs Tagestraining: je Reim-Bild und je vollständiger PAO-Zahl eine. Die Vorlagen kommen aus der
 * Oberfläche, z. B. „Zahl-Reim · {n}“ und „PAO · {n}“.
 */
export function pegCards(
  store: PegStore,
  language: string,
  templates: { rhyme: string; pao: string },
): readonly { prompt: string; answer: string }[] {
  const rhymes = rhymesOf(store, language).map((answer, digit) => ({ prompt: templates.rhyme.replace('{n}', String(digit)), answer }))
  const pao = paoNumbers(store).map((number) => {
    const entry = store.pao[number] as PaoEntry
    return { prompt: templates.pao.replace('{n}', number), answer: `${entry.person} · ${entry.action} · ${entry.object}`.slice(0, MAX_SIDE_LENGTH) }
  })
  return [...rhymes, ...pao]
}
