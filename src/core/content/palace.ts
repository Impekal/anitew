/**
 * Der Gedächtnispalast (Backlog G1, G2, G4, G6, G7).
 *
 * Die älteste Merktechnik, die es gibt, und die einzige mit einer eigenen
 * Untersuchung hinter sich (`core/science.ts`, `mnemonics`): Man legt, was man
 * behalten will, an **Orte**, die man ohnehin auswendig kennt — und geht sie
 * später ab. Der Ort ist der Haken, an dem die Erinnerung hängt.
 *
 * Ein Palast ist eine **feste Reihenfolge von Stationen**. Ein Gang ist eine
 * Szene: je ein Gegenstand hängt an je einer Station. Derselbe Gang ergibt
 * immer dieselben Gegenstände, weil sie aus dem Anker gerechnet werden.
 *
 * Die Gegenstände haben einen eigenen Vorrat, damit das Wortmodul und der
 * Palast sich nicht gegenseitig Antworten schenken (C6).
 */

import { FALLBACK_LANGUAGE, type Language } from '../language.ts'
import { createRng } from '../rng.ts'

export const BUILT_IN_PALACES = ['home', 'street', 'body'] as const
export type BuiltInPalaceId = (typeof BUILT_IN_PALACES)[number]

/** Kennung eines Palastes: eingebaut oder selbst angelegt (`own`, `own2`, …). */
export type PalaceId = string

export const READY_PALACES: readonly PalaceId[] = BUILT_IN_PALACES

export const STATIONS: Readonly<Record<BuiltInPalaceId, readonly string[]>> = {
  home: ['door', 'hall', 'kitchen', 'sofa', 'bed'],
  street: ['gate', 'mailbox', 'bench', 'crossing', 'kiosk'],
  body: ['head', 'shoulder', 'hand', 'knee', 'foot'],
}

/**
 * Ein Gang bleibt bei fünf Stationen — auch in einem langen Palast.
 *
 * Das ist die wichtigste Entscheidung an der ganzen Erweiterung. Ein Gang
 * könnte auch den **ganzen** Palast abgehen; dann hätte ein Weg mit zwölf
 * Orten eine Szene mit zwölf Dingen, und die Sechzig-Sekunden-Einheit wäre
 * stillschweigend eine andere geworden. Stattdessen liefert ein längerer
 * Palast **mehr verschiedene Gänge** — man geht einen Abschnitt seines Weges
 * ab, nicht jedes Mal den ganzen. Das ist näher an der Technik, und für jeden
 * bestehenden Fünf-Stationen-Palast ändert sich dadurch nichts.
 */
export const STATIONS_PER_WALK = 5

/**
 * Ein Palast unter fünf Orten ist keiner. Nach oben gibt es keine Grenze (Nutzer 3.12.2026: „Das sollte so
 * lang sein wie man will. Allein in der Küche kann jemand 20 Referenzpunkte haben“). Ein Gang bleibt bei
 * fünf Orten; ein langer Palast gibt dafür mehr verschiedene Gänge (siehe `walkWindows`).
 */
export const OWN_MIN_STATIONS = 5

/**
 * Wie viele eigene Paläste.
 *
 * Keine technische Grenze, eine Lernwirkung: Der Gang-Vorrat verteilt sich
 * reihum über die verfügbaren Paläste. Bei zwanzig Palästen kommt man in
 * keinem mehr richtig an.
 */
export const OWN_MAX_PALACES = 8

const OWN_ID = /^own([2-9]|[1-9][0-9]+)?$/
const OWN_STATION = /^own([1-9][0-9]*)$/

/** Ist das die Kennung eines selbst angelegten Palastes? */
export function isOwnPalaceId(id: string): boolean {
  return OWN_ID.test(id)
}

export function isPalaceId(id: string): boolean {
  return (BUILT_IN_PALACES as readonly string[]).includes(id) || isOwnPalaceId(id)
}

/** Die Kennung des n-ten eigenen Palastes. Der erste heißt `own` — siehe `data/palace.ts`. */
export function ownPalaceId(ordinal: number): PalaceId {
  return ordinal <= 1 ? 'own' : `own${ordinal}`
}

/**
 * Was abgelegt wird: konkret, bildhaft, untereinander verschieden und
 * handlich genug, dass man es an einer Station liegen sehen kann.
 */
const OBJECTS: Partial<Record<Language, readonly string[]>> = {
  de: [
    'Akkordeon', 'Bowlingkugel', 'Bratpfanne', 'Cellokasten', 'Dartscheibe',
    'Elchgeweih', 'Fahrradklingel', 'Feuerlöscher', 'Gartenzwerg', 'Gießkanne',
    'Globus', 'Grammofon', 'Handschellen', 'Harfe', 'Kaugummiautomat',
    'Kettensäge', 'Kronleuchter', 'Kuckucksuhr', 'Lupe', 'Melone',
    'Mikroskop', 'Motorradhelm', 'Nähmaschine', 'Nilpferd', 'Notenständer',
    'Ölfass', 'Panzerschrank', 'Perücke', 'Pinguin', 'Plattenspieler',
    'Rasenmäher', 'Ritterrüstung', 'Röntgenbild', 'Sarg', 'Schaufensterpuppe',
    'Schneekugel', 'Schreibmaschine', 'Skelett', 'Stachelschwein', 'Staubsauger',
    'Strohballen', 'Taucherbrille', 'Teleskop', 'Toaster', 'Trampolin',
    'Truhe', 'Wackelpudding', 'Waschbär', 'Zahnbürste', 'Zylinderhut',
  ],
  en: [
    'accordion', 'anvilcase', 'armchair', 'banjo', 'birdcage',
    'bowlingball', 'bulldozer', 'cauldron', 'chandelier', 'chessboard',
    'cuckooclock', 'dartboard', 'dentures', 'dumbbell', 'fireextinguisher',
    'gardengnome', 'globe', 'gramophone', 'handcuffs', 'harp',
    'jukebox', 'jellyfish', 'lawnmower', 'magnifier', 'mannequin',
    'microscope', 'motorcyclehelmet', 'oildrum', 'penguin', 'periscope',
    'pinball', 'popcornmachine', 'raccoon', 'rockinghorse', 'sarcophagus',
    'sewingmachine', 'skeleton', 'snowglobe', 'suitofarmour', 'tuba',
    'toaster', 'toothbrush', 'trampoline', 'treasurechest', 'trombone',
    'turntable', 'typewriter', 'vacuumcleaner', 'watermelon', 'wigstand',
  ],
  fr: [
    'accordéon', 'aquarium', 'armure', 'banjo', 'bilboquet', 'bocal', 'xylophone', 'cage',
    'casque', 'chandelier', 'cocotte', 'dentier', 'échiquier', 'trottinette', 'épouvantail', 'girouette',
    'globe', 'gramophone', 'grille-pain', 'hérisson', 'horloge', 'jumelles', 'lampadaire', 'lampe',
    'mannequin', 'manivelle', 'microscope', 'mobylette', 'télescope', 'trampoline', 'tourne-disque', 'aspirateur',
    'balai', 'baignoire', 'brasero', 'cactus-géant', 'cerceau', 'coffre', 'crâne', 'diapason',
    'échasses', 'fanfare', 'guéridon', 'harpon', 'lustre', 'maracas', 'paravent', 'pendule',
    'squelette', 'trombone',
  ],
  es: [
    'acordeón', 'acuario', 'armadura', 'banjo', 'bolera', 'caldero', 'xilófono', 'jaulón',
    'casco', 'candelabro', 'dentadura', 'tablero', 'patinete', 'espantapájaros', 'veleta', 'globo terráqueo',
    'gramófono', 'tostadora', 'erizo', 'reloj de cuco', 'prismáticos', 'farola', 'maniquí', 'microscopio',
    'motocicleta', 'telescopio', 'trampolín', 'tocadiscos', 'aspiradora', 'bañera', 'brasero', 'cofre',
    'cráneo', 'diapasón', 'zancos', 'arpa', 'lámpara', 'maracas', 'biombo', 'esqueleto',
    'trombón', 'peluca', 'pingüino', 'sarcófago', 'máquina de escribir', 'caja fuerte', 'caballito',
    'extintor', 'mancuerna', 'parabólica',
  ],
  it: [
    'acquario', 'armatura', 'baule', 'biliardo', 'binocolo', 'boa di piume', 'busto', 'calderone',
    'candelabro', 'carrozzina', 'cassaforte', 'cavallo a dondolo', 'clavicembalo', 'cranio', 'dentiera',
    'distributore', 'estintore', 'giradischi', 'globo terrestre', 'grammofono', 'jukebox', 'lampadario',
    'macchina da cucire', 'manichino', 'microscopio', 'monopattino', 'motoscafo', 'organetto', 'paracadute',
    'paravento', 'periscopio', 'pianoforte', 'pinguino', 'proiettore', 'sarcofago', 'scheletro',
    'sfera di vetro', 'snowboard', 'telescopio', 'tostapane', 'trampolino', 'trombone', 'tuba',
    'aspirapolvere', 'xilofono', 'yo-yo', 'manubrio', 'cannone giocattolo', 'maschera subacquea', 'sveglia',
  ],
  pt: [
    'acordeão', 'aquário', 'armadura', 'banjo', 'bola de boliche', 'caldeirão', 'xilofone', 'gaiolão',
    'capacete espacial', 'candelabro', 'dentadura', 'tabuleiro de xadrez', 'patinete', 'espantalho', 'catavento', 'globo terrestre',
    'gramofone', 'torradeira', 'ouriço', 'relógio cuco', 'binóculo', 'poste de luz', 'manequim', 'microscópio',
    'motocicleta', 'periscópio', 'trampolim', 'toca-discos', 'aspirador', 'banheira', 'braseiro', 'baú',
    'crânio', 'diapasão', 'pernas de pau', 'harpa', 'luminária', 'maracas', 'biombo', 'esqueleto',
    'trombone', 'peruca gigante', 'pinguim', 'sarcófago', 'máquina de escrever', 'cofre', 'cavalo de balanço',
    'extintor', 'halter', 'paraquedas',
  ],
}

function listFor(language: Language): readonly string[] {
  return OBJECTS[language] ?? (OBJECTS[FALLBACK_LANGUAGE] as readonly string[])
}

export function hasPalacePool(language: Language): boolean {
  return OBJECTS[language] !== undefined
}

export const WALK_SEPARATOR = '~'
export const STATION_SEPARATOR = '#'

/** Trennt die Stationsnummern in einer Gang-Kennung: `own~7~1.2.4.5.6`. */
export const STATION_LIST_SEPARATOR = '.'

/**
 * Die Kennung eines Gangs: Palast, laufende Nummer und — nur wenn nötig — die
 * Stationen, die er abgeht.
 *
 * Bei den ersten fünf Stationen sieht sie aus wie eh und je (`own~7`), und das
 * ist kein Zufall: Jeder Gang, der heute in einer Datenbank steht, behält damit
 * genau seine Kennung. An Kennungen hängt der Wiederholungsverlauf — sie
 * umzunummerieren hieße, Geschichte wegzuwerfen.
 *
 * Warum die Stationen **aufgezählt** werden statt als Abschnitt-Nummer: Seit
 * man jeden Ort entfernen kann, sind die Nummern eines Palastes nicht mehr
 * lückenlos. `1.2.4.5.6` ist ein Weg, dem der dritte Ort fehlt — mit einer
 * Abschnitt-Nummer ließe sich das nicht ausdrücken, ohne die dahinter neu zu
 * nummerieren, und genau das darf nie passieren.
 */
export function walkId(
  palace: PalaceId,
  ordinal: number,
  stations: readonly number[] = [],
): string {
  const base = `${palace}${WALK_SEPARATOR}${ordinal}`
  const plain = stations.length === 0
    || stations.every((id, index) => id === index + 1) && stations.length === STATIONS_PER_WALK
  if (plain) return base
  return `${base}${WALK_SEPARATOR}${stations.join(STATION_LIST_SEPARATOR)}`
}

export function palaceOf(item: string): PalaceId | undefined {
  const cut = item.indexOf(WALK_SEPARATOR)
  const name = cut === -1 ? item : item.slice(0, cut)
  return isPalaceId(name) ? name : undefined
}

/**
 * Die Stationsnummern eines Gangs durch einen eigenen Palast.
 *
 * Drei Formen, weil zwei davon schon in Datenbanken stehen:
 *
 * - `own~7` — die ersten fünf. So hieß jeder Gang vor den mehreren Wegen.
 * - `own~7~10` — eine Zahl: der alte Abschnitt-Anfang, also 11 bis 15. Diese
 *   Form gab es nur wenige Stunden lang, aber „nur wenige Stunden" ist keine
 *   Begründung, jemandem seine Termine wegzuwerfen.
 * - `own~7~1.2.4.5.6` — die Stationen selbst, mit Lücken.
 */
export function walkStationNumbers(walk: string): readonly number[] {
  const parts = walkOf(walk).split(WALK_SEPARATOR)
  const tail = parts[2]
  if (tail === undefined || tail === '') {
    return Array.from({ length: STATIONS_PER_WALK }, (_, index) => index + 1)
  }
  if (tail.includes(STATION_LIST_SEPARATOR)) {
    const ids = tail.split(STATION_LIST_SEPARATOR).map(Number)
    return ids.every((id) => Number.isInteger(id) && id > 0) ? ids : []
  }
  const offset = Number(tail)
  if (!Number.isInteger(offset) || offset < 0) return []
  return Array.from({ length: STATIONS_PER_WALK }, (_, index) => offset + index + 1)
}

/**
 * Die fünf Stationen dieses Gangs.
 *
 * Sie stehen **vollständig in der Kennung** — der Palast selbst muss dafür
 * nicht bekannt sein. Das ist der Grund für den Abschnitt in der Kennung:
 * `core/session/planBase.ts` löst Gänge auf, ohne die Einstellungen des
 * Nutzers zu kennen, und soll das auch weiterhin nicht müssen (D-010).
 */
export function walkStations(walk: string): readonly string[] {
  const palace = palaceOf(walk)
  if (palace === undefined) return []
  if (!isOwnPalaceId(palace)) return STATIONS[palace as BuiltInPalaceId] ?? []
  return walkStationNumbers(walk).map((id) => `own${id}`)
}

/**
 * Die Abschnitte eines Palastes, als Listen seiner Stationskennungen.
 *
 * Fünf Orte ergeben einen Gang. Zwölf ergeben drei: die Orte 1–5, 6–10 und
 * 8–12 — der letzte rückt zurück, statt über das Ende hinauszulaufen. Lieber
 * eine Überlappung als ein Abschnitt, der ins Leere zeigt.
 *
 * Gearbeitet wird auf den **Kennungen**, nicht auf Positionen: Ein Palast, aus
 * dem der dritte Ort entfernt wurde, hat die Kennungen 1, 2, 4, 5, 6 — und
 * sein erster Gang geht genau diese ab.
 */
export function walkWindows(
  stationIds: readonly number[],
  size: number = STATIONS_PER_WALK,
): readonly (readonly number[])[] {
  if (stationIds.length < STATIONS_PER_WALK) return []
  // Länger als der Palast geht nicht: Dann ist der Gang der ganze Palast.
  const length = Math.min(Math.max(STATIONS_PER_WALK, size), stationIds.length)
  const windows: number[][] = []
  const last = stationIds.length - length
  for (let start = 0; start < last; start += length) {
    windows.push(stationIds.slice(start, start + length))
  }
  windows.push(stationIds.slice(last, last + length))
  return windows
}

/**
 * Wie viele Orte ein Gang durch diesen Palast abgeht (Nutzer 3.12.2026: „Selbst wählen, je Palast“).
 * Ab Werk fünf; `'all'` heißt der ganze Palast. Die Zeit der Einheit begrenzt es weiter (Planer).
 */
export type WalkLength = 5 | 10 | 15 | 20 | 'all'
export const WALK_LENGTHS: readonly WalkLength[] = [5, 10, 15, 20, 'all']

export function isWalkLength(value: unknown): value is WalkLength {
  return value === 'all' || (typeof value === 'number' && (WALK_LENGTHS as readonly unknown[]).includes(value))
}

/** Die Gang-Längen, die ein Palast mit so vielen Orten hergibt — „alle“ nur, wenn es mehr als fünf sind. */
export function walkLengthsFor(stationCount: number): readonly WalkLength[] {
  return WALK_LENGTHS.filter((length) => length === 'all' ? stationCount > STATIONS_PER_WALK : length < stationCount || length === STATIONS_PER_WALK)
}

export function walkSize(length: WalkLength | undefined, stationCount: number): number {
  if (length === undefined) return STATIONS_PER_WALK
  return length === 'all' ? stationCount : Math.min(length, stationCount)
}

export function walkOf(item: string): string {
  const cut = item.indexOf(STATION_SEPARATOR)
  return cut === -1 ? item : item.slice(0, cut)
}

export function stationOf(item: string): string | undefined {
  const cut = item.indexOf(STATION_SEPARATOR)
  if (cut === -1) return undefined
  const station = item.slice(cut + STATION_SEPARATOR.length)
  const palace = palaceOf(item)
  if (palace === undefined) return undefined
  if (isOwnPalaceId(palace)) return OWN_STATION.test(station) ? station : undefined
  return STATIONS[palace as BuiltInPalaceId]?.includes(station) === true ? station : undefined
}

export function placementId(walk: string, station: string): string {
  return `${walk}${STATION_SEPARATOR}${station}`
}

export interface Placement {
  station: string
  object: string
}

/** Ein Gang, aus seinem Anker gerechnet (G4). */
export function walkFor(walk: string, language: Language): readonly Placement[] {
  const palace = palaceOf(walk)
  if (palace === undefined) return []

  const rng = createRng(`palace:${language}:${walk}`)
  const objects = rng.shuffle(listFor(language))
  return walkStations(walk).map((station, index) => ({
    station,
    object: objects[index] as string,
  }))
}

export function walkPlacements(walk: string): readonly string[] {
  return walkStations(walk).map((station) => placementId(walk, station))
}

export function objectFor(item: string, language: Language): string | undefined {
  const station = stationOf(item)
  if (station === undefined) return undefined
  return walkFor(walkOf(item), language).find((entry) => entry.station === station)?.object
}

/** Ein Palast, so weit der Vorrat ihn kennen muss: Kennung und seine Stationen. */
export interface PalaceSpec {
  id: PalaceId
  /** Bei eingebauten Wegen leer — deren Stationen stehen in `STATIONS`. */
  stationIds: readonly number[]
  /** Orte je Gang; fehlt es, sind es fünf. */
  walkLength?: WalkLength
}

const READY_SPECS: readonly PalaceSpec[] = BUILT_IN_PALACES.map((id) => ({
  id,
  stationIds: [],
}))

/**
 * Vorrat an eindeutigen Gängen, reihum durch die verfügbaren Paläste.
 *
 * Reihum **und** durch die Abschnitte: Ein Palast mit zwölf Orten steuert drei
 * verschiedene Gänge bei, keine drei Kopien desselben. Sonst wäre das
 * Hinzufügen von Orten eine Zahl ohne Wirkung.
 */
export function walkPool(
  seed: string,
  count: number,
  palaces: readonly PalaceSpec[] = READY_SPECS,
): readonly string[] {
  const rng = createRng(`palace-pool:${seed}`)
  const base = rng.int(1_000_000)
  const wheel = palaces.length === 0 ? READY_SPECS : palaces
  return Array.from({ length: count }, (_, index) => {
    const spec = wheel[index % wheel.length] as PalaceSpec
    const windows = walkWindows(spec.stationIds, walkSize(spec.walkLength, spec.stationIds.length))
    if (windows.length === 0) return walkId(spec.id, base + index)
    const round = Math.floor(index / wheel.length)
    return walkId(spec.id, base + index, windows[round % windows.length] as readonly number[])
  })
}

/**
 * Ein Ort auf einem selbst angelegten Weg.
 *
 * Die Nummer ist **dauerhaft** und wird nie wiederverwendet — sie steht in der
 * Item-Kennung (`own~7#own3`), an der der Wiederholungsverlauf hängt. Genau
 * deshalb darf man jeden Ort entfernen und nicht nur den letzten: Wer den
 * dritten von sechs herausnimmt, hinterlässt die Nummern 1, 2, 4, 5, 6, und
 * die vier bleibt die vier. Würden die Nummern nachrücken, hingen die Termine
 * des vierten Ortes plötzlich am fünften.
 *
 * Das Schild darf jederzeit wechseln. Es ist keine Kennung.
 */
export interface OwnStation {
  id: number
  label: string
}

/** Ein selbst angelegter Palast (G3). */
export interface OwnPalace {
  /**
   * Die Kennung. Sie steht in jeder Item-Kennung dieses Palastes und wird
   * deshalb **nie wiederverwendet**: Wer einen Palast wegwirft und einen neuen
   * anlegt, bekommt eine neue Nummer, sonst erbte der neue den
   * Wiederholungsverlauf des alten.
   */
  id: PalaceId
  name: string
  stations: readonly OwnStation[]
  /** Die nächste zu vergebende Ortsnummer. Sie geht nur nach vorn. */
  nextStation: number
  /** Orte je Gang (3.12.2026). Fehlt es, sind es fünf wie bisher. */
  walkLength?: WalkLength
}

export const LABEL_MAX = 24

/**
 * Vollständig, mindestens fünf verschiedene Stationen, kurz und ohne die
 * Kennungs-Trennzeichen. Die Kennungen bleiben stabil, auch wenn
 * Beschriftungen sich später ändern — Umbenennen ist deshalb gefahrlos.
 */
export function isOwnPalace(value: unknown): value is OwnPalace {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  if (typeof candidate['id'] !== 'string' || !isOwnPalaceId(candidate['id'])) return false
  if (typeof candidate['name'] !== 'string' || candidate['name'].trim() === '') return false
  const stations = candidate['stations']
  if (!Array.isArray(stations)) return false
  if (stations.length < OWN_MIN_STATIONS) return false

  if (candidate['walkLength'] !== undefined && !isWalkLength(candidate['walkLength'])) return false

  const next = candidate['nextStation']
  if (typeof next !== 'number' || !Number.isInteger(next) || next < 2) return false

  const seenLabel = new Set<string>()
  const seenId = new Set<number>()
  for (const station of stations) {
    if (typeof station !== 'object' || station === null) return false
    const entry = station as Record<string, unknown>
    const id = entry['id']
    if (typeof id !== 'number' || !Number.isInteger(id) || id < 1) return false
    // Keine Nummer darf je wieder vergeben werden — der Zähler steht darüber.
    if (id >= next) return false
    if (seenId.has(id)) return false
    seenId.add(id)

    if (typeof entry['label'] !== 'string') return false
    const label = entry['label'].trim()
    if (label === '' || label.length > LABEL_MAX) return false
    if (label.includes(WALK_SEPARATOR) || label.includes(STATION_SEPARATOR)) return false
    if (label.includes(STATION_LIST_SEPARATOR)) return false
    const key = label.toLocaleLowerCase()
    if (seenLabel.has(key)) return false
    seenLabel.add(key)
  }
  return true
}

/**
 * Das Schild einer Station. `own7` ist die siebte des Palastes — die Nummer
 * ist die Stelle im Weg und ändert sich nie, das Schild darf jederzeit.
 */
export function ownLabelOf(own: OwnPalace, station: string): string | undefined {
  const match = OWN_STATION.exec(station)
  if (match === null) return undefined
  const id = Number(match[1])
  return own.stations.find((entry) => entry.id === id)?.label.trim()
}

/**
 * Zeigt diese Kennung auf einen eigenen Palast, den es nicht mehr gibt?
 *
 * Dann wird der Gang übergangen statt gefragt: Die Kennung `own~7#own3` bleibt
 * gültig, nur steht auf dem Schild nichts mehr — und „Was lag hier?" ohne das
 * „hier" ist keine Frage. Gelöscht wird deshalb nichts.
 */
export function ownPalaceGone(item: string, palaces: readonly OwnPalace[]): boolean {
  const palace = palaceOf(item)
  if (palace === undefined || !isOwnPalaceId(palace)) return false
  return !palaces.some((entry) => entry.id === palace)
}

/** Der Palast zu einer Gang- oder Item-Kennung, aus der Liste des Nutzers. */
export function ownPalaceFor(
  item: string,
  palaces: readonly OwnPalace[],
): OwnPalace | undefined {
  const palace = palaceOf(item)
  if (palace === undefined || !isOwnPalaceId(palace)) return undefined
  return palaces.find((entry) => entry.id === palace)
}
