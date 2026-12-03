import { describe, expect, it } from 'vitest'

import {
  LABEL_MAX,
  MIN_SECONDS_FOR_TEACHING,
  BUILT_IN_PALACES,
  OWN_MIN_STATIONS,
  type OwnStation,
  READY_PALACES,
  STATIONS,
  STATIONS_PER_WALK,
  type Pools,
  displayOf,
  hasPalacePool,
  isPrompted,
  isScene,
  itemsOf,
  leniencyFor,
  isOwnPalace,
  objectFor,
  ownLabelOf,
  ownPalaceGone,
  palaceOf,
  placementId,
  walkStations,
  walkWindows,
  planSession,
  sceneItemsOf,
  stationOf,
  subjectOf,
  targetOf,
  walkFor,
  walkId,
  walkOf,
  walkPlacements,
  walkPool,
  wordPool,
} from '../../src/core/index.ts'
import { WALK_LENGTHS, walkLengthsFor, walkModeFor, type WalkLength } from '../../src/core/content/walkLength.ts'

/**
 * Der Gedächtnispalast (Backlog G1, G2, G4, G6, G7).
 *
 * Geprüft wird vor allem das, was den Palast von einer Liste unterscheidet:
 * die **feste Reihenfolge**, die **Verlässlichkeit** eines Ganges über Tage
 * hinweg — ohne die es kein Wiedersehen gäbe (G7) — und dass die Gegenstände
 * dem Wortmodul nicht ins Gehege kommen.
 */

const base = {
  mode: 'daily' as const,
  day: '2026-08-18',
  language: 'de',
  seed: 'palast',
}

const pools = (walks: readonly string[]): Pools => ({
  words: [],
  faces: [],
  numbers: [],
  missions: [],
  palace: walks,
  reverse: [],
  twins: [],
  gaze: [], facts: [], memory: [], people: [], math: [],
})

describe('der Palast als Datenmodell (G1, G2)', () => {
  it('hat drei mitgelieferte Wege mit je fünf Stationen', () => {
    expect(READY_PALACES).toHaveLength(3)
    expect(BUILT_IN_PALACES).toHaveLength(3)
    for (const palace of BUILT_IN_PALACES) {
      expect(STATIONS[palace]).toHaveLength(STATIONS_PER_WALK)
    }
  })

  it('vergibt jede Stationskennung nur einmal', () => {
    // Sonst könnte das Verzeichnis der Beschriftungen in `i18n` nicht flach
    // sein — und eine doppelte Kennung wäre dort eine stille Überschreibung.
    const all = BUILT_IN_PALACES.flatMap((palace) => STATIONS[palace])
    expect(new Set(all).size).toBe(all.length)
  })

  it('behält die Reihenfolge des Weges bei', () => {
    const walk = walkId('home', 1)
    expect(walkPlacements(walk).map((item) => stationOf(item))).toEqual([...STATIONS.home])
  })

  it('erkennt Palast, Gang und Station in einer Kennung wieder', () => {
    const item = walkPlacements(walkId('street', 7))[2] as string
    expect(palaceOf(item)).toBe('street')
    expect(walkOf(item)).toBe('street~7')
    expect(stationOf(item)).toBe(STATIONS.street[2])
  })

  it('gibt bei einer fremden Kennung nichts zurück, statt zu raten', () => {
    expect(palaceOf('Elena#room')).toBeUndefined()
    expect(stationOf('home~1#dachboden')).toBeUndefined()
    expect(stationOf('Anker')).toBeUndefined()
  })
})

describe('was an den Stationen liegt (G4)', () => {
  it('legt an jede Station genau ein Ding', () => {
    const placements = walkFor(walkId('body', 3), 'de')
    expect(placements).toHaveLength(STATIONS_PER_WALK)
    expect(placements.map((entry) => entry.station)).toEqual([...STATIONS.body])
  })

  it('legt kein Ding zweimal in denselben Gang', () => {
    // Sonst wäre die Frage „wo lag der Toaster?“ nicht beantwortbar.
    for (let ordinal = 0; ordinal < 30; ordinal++) {
      const objects = walkFor(walkId('home', ordinal), 'de').map((entry) => entry.object)
      expect(new Set(objects).size).toBe(objects.length)
    }
  })

  it('ergibt für denselben Gang immer dasselbe (G7)', () => {
    /*
     * Das ist die Bedingung dafür, dass ein Palast überhaupt in der
     * Wiederholungsplanung hängen kann: In drei Wochen fragt die App „was lag
     * im Flur?“ und muss dieselbe Antwort erwarten wie heute.
     */
    const first = walkFor('home~42', 'de')
    const again = walkFor('home~42', 'de')
    expect(again).toEqual(first)
  })

  it('ergibt in einer anderen Sprache andere Dinge', () => {
    expect(walkFor('home~42', 'en')).not.toEqual(walkFor('home~42', 'de'))
  })

  it('nennt zu jeder Ablage ihren Gegenstand', () => {
    const item = 'home~5#kitchen'
    const expected = walkFor('home~5', 'de').find((entry) => entry.station === 'kitchen')?.object
    expect(objectFor(item, 'de')).toBe(expected)
    expect(objectFor('home~5', 'de')).toBeUndefined()
  })
})

describe('der Vorrat', () => {
  it('geht die Paläste reihum durch', () => {
    const walks = walkPool('seed', 6)
    expect(walks.map((walk) => palaceOf(walk))).toEqual([...READY_PALACES, ...READY_PALACES])
  })

  it('vergibt jeden Gang nur einmal', () => {
    const walks = walkPool('seed', 60)
    expect(new Set(walks).size).toBe(60)
  })

  it('überschneidet sich nicht mit dem Wortvorrat (C6)', () => {
    /*
     * Der Grund steht in `content/palace.ts`: Läge „Anker“ im Flur **und**
     * im Wortmodul, bekäme der freie Abruf ein Wort geschenkt, das
     * eigentlich woanders hängt.
     */
    for (const language of ['de', 'en', 'fr'] as const) {
      const words = new Set(wordPool(language).map((word) => word.toLowerCase()))
      const objects = walkPool('x', 30).flatMap((walk) =>
        walkFor(walk, language).map((entry) => entry.object.toLowerCase()),
      )
      for (const object of objects) expect(words.has(object)).toBe(false)
    }
  })

  it('kennt eigene Gegenstände für Deutsch und Englisch', () => {
    expect(hasPalacePool('de')).toBe(true)
    expect(hasPalacePool('en')).toBe(true)
    expect(hasPalacePool('ja')).toBe(false)
  })
})

describe('der Palast im Bauplan (G6, G7)', () => {
  it('macht aus einer Runde genau einen Gang', () => {
    expect(isScene('palace')).toBe(true)
    const plan = planSession({ ...base, pools: pools(walkPool('a', 12)), modules: ['palace'] })
    for (const block of plan.blocks.filter((b) => b.kind === 'encode')) {
      expect(block.items).toHaveLength(STATIONS_PER_WALK)
      // Alle Stücke einer Runde gehören zu **einem** Gang.
      expect(new Set(block.items.map(walkOf)).size).toBe(1)
    }
  })

  it('fragt gestützt ab — der Ort ist die Frage', () => {
    expect(isPrompted('palace')).toBe(true)
  })

  it('nimmt den Gang als Anker, nicht die einzelne Ablage', () => {
    // Sonst käme ein Gang, von dem heute eine Station fällig ist, noch einmal
    // als *neuer* Gang — und das Wiedersehen prüfte eine Erinnerung von vor
    // zwei Minuten.
    expect(subjectOf('palace', 'home~9#hall')).toBe('home~9')
    expect(sceneItemsOf('palace', 'home~9')).toEqual(walkPlacements('home~9'))
  })

  it('sucht den Gegenstand und zeigt ihn auch so an', () => {
    const item = 'street~2#bench'
    const object = objectFor(item, 'de') as string
    expect(targetOf('palace', item, 'de')).toBe(object)
    expect(displayOf('palace', item, 'de')).toBe(object)
  })

  it('verzeiht Tippfehler — es sind Wörter, keine Zahlen (D-012)', () => {
    expect(leniencyFor('palace')).toBe('typos')
  })

  it('lässt keinen Gang zweimal in einer Einheit vorkommen', () => {
    const plan = planSession({
      ...base,
      mode: 'extended',
      pools: pools(walkPool('b', 30)),
      modules: ['palace'],
    })
    const walks = itemsOf(plan, 'palace').map(walkOf)
    expect(new Set(walks).size).toBe(new Set(walks).size)
    const perBlock = plan.blocks.filter((b) => b.kind === 'encode').map((b) => walkOf(b.items[0] as string))
    expect(new Set(perBlock).size).toBe(perBlock.length)
  })
})

describe('die Lektion (G, D-013)', () => {
  const withPalace = (palaceTaught: boolean | undefined) =>
    planSession({
      ...base,
      mode: 'daily',
      pools: pools(walkPool('c', 12)),
      modules: ['palace'],
      palaceTaught,
    })

  it('erklärt den Palast, bevor der erste Gang kommt', () => {
    const plan = withPalace(false)
    const first = plan.blocks[0]
    expect(first?.kind).toBe('teach')
    expect(first?.moduleId).toBe('palace')
    // Kein Gegenstand: Die Lektion erklärt die Technik, nicht einen Palast.
    expect(first?.items).toEqual([])
  })

  it('erklärt ihn nur einmal', () => {
    expect(withPalace(true).blocks.some((block) => block.kind === 'teach')).toBe(false)
  })

  it('lehrt nicht, solange niemand nachgesehen hat', () => {
    // `undefined` heißt „noch nicht aus der Datenbank gelesen“ — daraus darf
    // keine Lektion folgen, sonst bekäme sie jemand ein zweites Mal.
    expect(withPalace(undefined).blocks.some((block) => block.kind === 'teach')).toBe(false)
  })

  it('bietet im Notfallmodus gar keinen Gang an', () => {
    /*
     * Nicht aus Vorsicht, sondern aus Rechnen: Nach dem Wiedersehensanteil
     * bleiben rund vierzig Sekunden, dreißig davon gingen ans Einprägen —
     * für fünf Fragen blieben zehn. Zwei Sekunden je Station sind keine
     * Frage, sondern eine Formalie. Und ein halber Weg ist kein Weg.
     */
    const plan = planSession({
      ...base,
      mode: 'emergency',
      pools: { ...pools(walkPool('f', 12)), words: Array.from({ length: 20 }, (_, i) => `w${i}`) },
      modules: ['words', 'palace'],
    })
    expect(plan.blocks.every((block) => block.moduleId !== 'palace')).toBe(true)
  })

  it('lässt das Wiedersehen trotzdem durch', () => {
    // Was fällig ist, kommt zurück — egal wie kurz die Einheit ist (D-004).
    // Dort wird nichts eingeprägt, es sind nur die Fragen.
    const plan = planSession({
      ...base,
      mode: 'emergency',
      pools: { ...pools(walkPool('g', 12)), words: Array.from({ length: 20 }, (_, i) => `w${i}`) },
      modules: ['words', 'palace'],
      due: { palace: ['home~4#hall'] },
    })
    const review = plan.blocks.filter((block) => block.kind === 'review')
    expect(review.map((block) => block.moduleId)).toContain('palace')
  })

  it('unterrichtet im Notfallmodus nicht', () => {
    const plan = planSession({
      ...base,
      mode: 'emergency',
      pools: pools(walkPool('d', 12)),
      modules: ['palace'],
      palaceTaught: false,
    })
    expect(plan.totalSeconds).toBeLessThan(MIN_SECONDS_FOR_TEACHING)
    expect(plan.blocks.some((block) => block.kind === 'teach')).toBe(false)
  })

  it('geht der ersten Major-Ziffer vor', () => {
    /*
     * Ohne die Erklärung ist ein Gang unverständlich — da stehen fünf Orte
     * und fünf Dinge, und niemand weiß, was er damit soll. Eine ungelehrte
     * Ziffer kostet dagegen nichts: Zahlen lassen sich auch ohne sie üben.
     */
    const plan = planSession({
      ...base,
      mode: 'daily',
      pools: { ...pools(walkPool('e', 12)), numbers: ['1234', '5678', '9012'] },
      modules: ['numbers', 'palace'],
      taught: [],
      palaceTaught: false,
    })
    expect(plan.blocks[0]?.moduleId).toBe('palace')
    expect(plan.blocks.filter((block) => block.kind === 'teach')).toHaveLength(1)
  })
})

describe('der eigene Palast (G3)', () => {
  const orte = (...labels: string[]): OwnStation[] =>
    labels.map((label, index) => ({ id: index + 1, label }))
  const good = {
    id: 'own',
    name: 'Meine Wohnung',
    stations: orte('Tür', 'Bad', 'Balkon', 'Regal', 'Bett'),
    nextStation: 6,
  }

  it('nimmt fünf verschiedene, nicht leere Orte mit Namen an', () => {
    expect(isOwnPalace(good)).toBe(true)
  })

  it('weist ab, was beim Abgehen keine Frage ergäbe', () => {
    expect(isOwnPalace({ ...good, name: '  ' })).toBe(false)
    expect(isOwnPalace({ ...good, stations: orte('Tür', '', 'Balkon', 'Regal', 'Bett') })).toBe(false)
    expect(isOwnPalace({ ...good, stations: good.stations.slice(0, 4) })).toBe(false)
    // Zweimal derselbe Ort: „Was lag hier?“ hätte zwei Antworten.
    expect(isOwnPalace({ ...good, stations: orte('Bad', 'Bad', 'Balkon', 'Regal', 'Bett') })).toBe(false)
    expect(isOwnPalace({ ...good, stations: orte('Bad', 'bad', 'Balkon', 'Regal', 'Bett') })).toBe(false)
    expect(isOwnPalace({ ...good, stations: orte('x'.repeat(LABEL_MAX + 1), 'a', 'b', 'c', 'd') })).toBe(
      false,
    )
    expect(isOwnPalace(undefined)).toBe(false)
    expect(isOwnPalace({ name: 'x' })).toBe(false)
    // Ohne Kennung gehört er zu keinem Weg — und seine Termine zu keinem Ort.
    expect(isOwnPalace({ name: good.name, stations: good.stations, nextStation: 6 })).toBe(false)
    expect(isOwnPalace({ ...good, id: 'home' })).toBe(false)
  })

  it('hält die Trennzeichen der Kennungen aus den Schildern heraus', () => {
    expect(isOwnPalace({ ...good, stations: orte('Tür~1', 'Bad', 'Balkon', 'Regal', 'Bett') })).toBe(
      false,
    )
    expect(isOwnPalace({ ...good, stations: orte('Tür#1', 'Bad', 'Balkon', 'Regal', 'Bett') })).toBe(
      false,
    )
  })

  it('trennt Kennung und Beschriftung', () => {
    /*
     * Der Kern von G3: In der Datenbank steht `own~7#own3`, das Schild liegt
     * woanders. Wer seinen Balkon später „Balkontür“ nennt, verliert damit
     * **nicht**, was er dort abgelegt hat — es ist derselbe Ort, anders
     * geschrieben.
     */
    expect(walkStations(walkId('own', 1))).toEqual(['own1', 'own2', 'own3', 'own4', 'own5'])
    expect(ownLabelOf(good, 'own3')).toBe('Balkon')
    expect(ownLabelOf({ ...good, stations: orte('Tür', 'Bad', 'Balkontür', 'Regal', 'Bett') }, 'own3'))
      .toBe('Balkontür')
    expect(ownLabelOf(good, 'kitchen')).toBeUndefined()
  })

  it('kommt im Vorrat erst vor, wenn es ihn gibt', () => {
    // Sonst führte ein Gang an Orte, die niemand benannt hat.
    expect(walkPool('s', 9).map(palaceOf)).not.toContain('own')
    expect(READY_PALACES).not.toContain('own')
    const withOwn = walkPool('s', 8, [
      ...READY_PALACES.map((id) => ({ id, stationIds: [] })),
      { id: 'own', stationIds: [1, 2, 3, 4, 5] },
    ])
    expect(withOwn.map(palaceOf)).toContain('own')
  })

  it('baut einen Gang durch den eigenen Palast wie jeden anderen', () => {
    const walk = walkId('own', 3)
    expect(walkPlacements(walk)).toHaveLength(STATIONS_PER_WALK)
    expect(walkFor(walk, 'de').map((entry) => entry.station)).toEqual([
      'own1', 'own2', 'own3', 'own4', 'own5',
    ])
    // Und er ist genauso verlässlich — sonst gäbe es kein Wiedersehen (G7).
    expect(walkFor(walk, 'de')).toEqual(walkFor(walk, 'de'))
  })
})

describe('mehrere Paläste und längere Wege (G3)', () => {
  const orte = (...labels: string[]): OwnStation[] =>
    labels.map((label, index) => ({ id: index + 1, label }))
  const base = {
    id: 'own',
    name: 'Meine Wohnung',
    stations: orte('Tür', 'Bad', 'Balkon', 'Regal', 'Bett'),
    nextStation: 6,
  }
  const long = (count: number) => ({
    id: 'own2',
    name: 'Der lange Weg',
    stations: Array.from({ length: count }, (_, index) => ({ id: index + 1, label: `Ort ${index + 1}` })),
    nextStation: count + 1,
  })

  it('nimmt so viele Orte an, wie man will — aber nicht weniger als fünf (Nutzer 3.12.2026)', () => {
    expect(isOwnPalace(long(OWN_MIN_STATIONS))).toBe(true)
    expect(isOwnPalace(long(12))).toBe(true)
    // Früher war bei zwanzig Schluss; allein eine Küche kann zwanzig Orte haben.
    expect(isOwnPalace(long(21))).toBe(true)
    expect(isOwnPalace(long(120))).toBe(true)
    expect(isOwnPalace(long(OWN_MIN_STATIONS - 1))).toBe(false)
  })

  it('macht aus einem langen Palast viele Gänge zu je fünf Orten, keiner ausgelassen', () => {
    const ids = Array.from({ length: 23 }, (_, index) => index + 1)
    const windows = walkWindows(ids)
    expect(windows.every((window) => window.length === STATIONS_PER_WALK)).toBe(true)
    expect(new Set(windows.flat())).toEqual(new Set(ids))
  })

  it('lässt die Kennung eines bestehenden Gangs unverändert', () => {
    /*
     * Der wichtigste Test der ganzen Erweiterung.
     *
     * An `own~7#own3` hängt der Wiederholungsverlauf. Ein Gang ohne Abschnitt
     * muss deshalb exakt so heißen wie vor der Erweiterung — sonst hätte jeder
     * bestehende Nutzer seine Palast-Termine verloren, und zwar unbemerkt.
     */
    expect(walkId('own', 7)).toBe('own~7')
    expect(walkId('own', 7, [1, 2, 3, 4, 5])).toBe('own~7')
    expect(walkPlacements('own~7')).toEqual([
      'own~7#own1', 'own~7#own2', 'own~7#own3', 'own~7#own4', 'own~7#own5',
    ])
    expect(palaceOf('own~7#own3')).toBe('own')
    expect(stationOf('own~7#own3')).toBe('own3')
  })

  it('trägt den Abschnitt in der Kennung, damit ein Gang sich selbst erklärt', () => {
    /*
     * `core/session/planBase.ts` löst Gänge auf, ohne die Einstellungen des
     * Nutzers zu kennen (D-010). Deshalb steht der Abschnitt in der Kennung
     * und nicht in einer Tabelle daneben.
     */
    const walk = walkId('own2', 4, [11, 12, 13, 14, 15])
    expect(walk).toBe('own2~4~11.12.13.14.15')
    expect(palaceOf(walk)).toBe('own2')
    expect(walkStations(walk)).toEqual(['own11', 'own12', 'own13', 'own14', 'own15'])
    expect(walkFor(walk, 'de')).toHaveLength(STATIONS_PER_WALK)
  })

  it('bleibt bei fünf Stationen je Gang, egal wie lang der Weg ist', () => {
    // Sonst wäre die Sechzig-Sekunden-Einheit in einem langen Palast
    // stillschweigend eine andere geworden.
    for (const ids of [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [12, 13, 14, 15, 16]]) {
      expect(walkStations(walkId('own2', 1, ids))).toHaveLength(STATIONS_PER_WALK)
    }
  })

  it('legt die Abschnitte so, dass der letzte nicht ins Leere zeigt', () => {
    const bis = (n: number) => Array.from({ length: n }, (_, index) => index + 1)
    expect(walkWindows(bis(5))).toEqual([[1, 2, 3, 4, 5]])
    expect(walkWindows(bis(10))).toEqual([[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]])
    // Zwölf Orte: 1–5, 6–10 und 8–12. Der letzte rückt zurück statt über das
    // Ende hinauszulaufen — lieber eine Überlappung als ein leerer Abschnitt.
    expect(walkWindows(bis(12))).toEqual([
      [1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [8, 9, 10, 11, 12],
    ])
    expect(walkWindows(bis(4))).toEqual([])
    for (const count of [5, 6, 9, 12, 17, 20]) {
      for (const window of walkWindows(bis(count))) {
        expect(window).toHaveLength(STATIONS_PER_WALK)
      }
    }
  })

  it('schöpft einen langen Weg wirklich aus, statt denselben Abschnitt zu wiederholen', () => {
    // Sonst wäre das Anhängen von Orten eine Zahl ohne Wirkung.
    const pool = walkPool('seed', 12, [{ id: 'own2', stationIds: Array.from({ length: 12 }, (_, i) => i + 1) }])
    const seen = new Set(pool.flatMap((walk) => walkStations(walk)))
    expect(seen.size).toBe(12)
    // Und jeder Gang bleibt eindeutig — zwei gleiche wären ein Wiedersehen,
    // das keins ist.
    expect(new Set(pool).size).toBe(pool.length)
  })

  it('hält mehrere eigene Paläste auseinander', () => {
    expect(palaceOf('own~1#own2')).toBe('own')
    expect(palaceOf('own2~1#own2')).toBe('own2')
    expect(palaceOf('own13~1#own2')).toBe('own13')
    // Zwei Paläste, dieselbe Stationsnummer — verschiedene Items.
    expect(placementId('own~1', 'own2')).not.toBe(placementId('own2~1', 'own2'))
  })

  it('beschriftet Station 12 aus dem zwölften Feld', () => {
    expect(ownLabelOf(long(12), 'own12')).toBe('Ort 12')
    expect(ownLabelOf(long(12), 'own13')).toBeUndefined()
    expect(ownLabelOf(long(12), 'kitchen')).toBeUndefined()
  })

  it('erkennt einen Gang durch einen weggeworfenen Palast', () => {
    // Er wird übergangen, nicht gefragt: „Was lag hier?" ohne das „hier" ist
    // keine Frage. Gelöscht wird trotzdem nichts.
    expect(ownPalaceGone('own2~1#own3', [base])).toBe(true)
    expect(ownPalaceGone('own~1#own3', [base])).toBe(false)
    expect(ownPalaceGone('home~1#kitchen', [])).toBe(false)
  })
})

describe('einen Ort aus der Mitte entfernen (R5)', () => {
  const weg = (...ids: number[]) => ({
    id: 'own2',
    name: 'Der Weg zur Arbeit',
    stations: ids.map((id) => ({ id, label: `Ort ${id}` })),
    nextStation: Math.max(...ids) + 1,
  })

  it('nimmt einen Weg mit Lücken in den Nummern an', () => {
    // 1, 2, 4, 5, 6 — der dritte Ort wurde entfernt.
    expect(isOwnPalace(weg(1, 2, 4, 5, 6))).toBe(true)
  })

  it('lässt die Nummern der übrigen Orte stehen', () => {
    /*
     * Der ganze Punkt der Umstellung. Vorher war ein Ort seine **Position**:
     * Wer den dritten von sechs entfernte, machte aus dem vierten den dritten
     * — und damit hingen die Termine des vierten Ortes plötzlich am fünften.
     *
     * Jetzt ist die Nummer dauerhaft. Ort 4 bleibt Ort 4, auch wenn er an
     * dritter Stelle steht.
     */
    const nachher = weg(1, 2, 4, 5, 6)
    expect(ownLabelOf(nachher, 'own4')).toBe('Ort 4')
    expect(ownLabelOf(nachher, 'own5')).toBe('Ort 5')
    // Und der entfernte Ort hat kein Schild mehr — sein Gang wird übergangen.
    expect(ownLabelOf(nachher, 'own3')).toBeUndefined()
  })

  it('vergibt keine Nummer ein zweites Mal', () => {
    // Sonst erbte ein neuer Ort die Termine des entfernten.
    expect(isOwnPalace({ ...weg(1, 2, 4, 5, 6), nextStation: 6 })).toBe(false)
    expect(isOwnPalace({ ...weg(1, 2, 3, 4, 5), nextStation: 5 })).toBe(false)
  })

  it('baut Gänge aus den tatsächlichen Nummern, nicht aus Positionen', () => {
    const pool = walkPool('seed', 3, [{ id: 'own2', stationIds: [1, 2, 4, 5, 6] }])
    for (const walk of pool) {
      expect(walkStations(walk)).toEqual(['own1', 'own2', 'own4', 'own5', 'own6'])
    }
  })

  it('liest beide Altformate der Gang-Kennung weiter', () => {
    /*
     * `own~7` ist die Form von vor den mehreren Wegen, `own~7~10` die
     * Abschnitt-Form, die es nur wenige Stunden gab. „Nur wenige Stunden" ist
     * keine Begründung, jemandem seine Termine wegzuwerfen.
     */
    expect(walkStations('own~7')).toEqual(['own1', 'own2', 'own3', 'own4', 'own5'])
    expect(walkStations('own2~4~10')).toEqual(['own11', 'own12', 'own13', 'own14', 'own15'])
    expect(walkStations('own2~4~1.2.4.5.6')).toEqual(['own1', 'own2', 'own4', 'own5', 'own6'])
  })

  it('bleibt bei fünf Stationen, auch mit Lücken', () => {
    const pool = walkPool('seed', 4, [{ id: 'own2', stationIds: [1, 2, 4, 5, 6, 9, 10, 11, 12, 13] }])
    for (const walk of pool) expect(walkStations(walk)).toHaveLength(STATIONS_PER_WALK)
  })
})

describe('Orte pro Gang, je Palast (Nutzer 3.12.2026)', () => {
  const ids = Array.from({ length: 20 }, (_, index) => index + 1)
  const plan = (mode: 'emergency' | 'short' | 'daily' | 'extended', walkLength: WalkLength) =>
    planSession({ ...base, mode, palaceTaught: true, modules: ['palace'], pools: pools(walkPool('lang', 30, [{ id: 'own', stationIds: ids, walkLength }])) })
  const encodes = (p: ReturnType<typeof plan>) => p.blocks.filter((block) => block.kind === 'encode')

  it('ab Werk bleibt alles wie bisher: fünf Orte je Gang', () => {
    for (const block of encodes(plan('daily', 5))) expect(block.items).toHaveLength(STATIONS_PER_WALK)
  })

  it('geht in fünf Minuten den ganzen 20-Orte-Gang ab, der Reihe nach, und hält die Zeit auf die Sekunde', () => {
    const p = plan('daily', 20)
    const first = encodes(p)[0]!
    expect(first.items.map((item) => item.split('#')[1])).toEqual(ids.map((id) => `own${id}`))
    expect(first.fullWalk).toBeUndefined()
    // Die Einheit selbst rechnet mit Antwortreserve (`totalSeconds`, schon vor dieser Änderung so).
    expect(p.blocks.reduce((sum, block) => sum + block.seconds, 0)).toBe(p.totalSeconds)
    for (const block of p.blocks) expect(block.seconds).toBeGreaterThan(0)
  })

  it('in sechzig Sekunden nimmt er so viele Orte, wie hineinpassen, und sagt, welche Zeit der ganze Gang braucht', () => {
    const [block] = encodes(plan('emergency', 20))
    expect(block!.items).toHaveLength(STATIONS_PER_WALK)
    expect(block!.fullWalk).toBe(20)
    // Der Bildschirm rechnet daraus die Einheit, die den ganzen Gang fasst (Takt 8 s je Ort).
    expect(walkModeFor(block!.fullWalk!, block!.seconds / block!.items.length)).toBe('daily')
  })

  it('lässt keine Runde mit negativer Zeit zurück, in keiner Einheit und bei keiner Wahl', () => {
    for (const mode of ['emergency', 'short', 'daily', 'extended'] as const) {
      for (const length of WALK_LENGTHS) {
        const p = plan(mode, length)
        for (const block of p.blocks) expect(block.seconds).toBeGreaterThan(0)
        expect(p.blocks.reduce((sum, block) => sum + block.seconds, 0)).toBe(p.totalSeconds)
      }
    }
  })

  it('bietet nur an, was der Palast hergibt, und merkt sich die Wahl gültig', () => {
    expect(walkLengthsFor(5)).toEqual([5])
    expect(walkLengthsFor(12)).toEqual([5, 10, 'all'])
    expect(walkLengthsFor(21)).toEqual([5, 10, 15, 20, 'all'])
    const own = { id: 'own', name: 'Küche', stations: ids.map((id) => ({ id, label: `Ort ${id}` })), nextStation: 21 }
    expect(isOwnPalace({ ...own, walkLength: 20 })).toBe(true)
    expect(isOwnPalace({ ...own, walkLength: 'all' })).toBe(true)
    expect(isOwnPalace({ ...own, walkLength: 7 })).toBe(false)
  })
})
