import { describe, expect, it } from 'vitest'

import {
  composeMemoryPool,
  countsAsRecalled,
  createMemoryGraph,
  isNameCard,
  markAnswer,
  memorySceneItems,
  memorySubjectOf,
  memoryTargetOf,
  nameHint,
  readAnswer,
  readMemoryGraph,
  rememberPerson,
  soundImage,
  soundKey,
  suggestMnemonic,
} from '../../src/core/index.ts'

const T0 = 1_000

/** Ausbau Schritt 1 (Nutzer 4.12.2026): Person merken → Merkhilfe → Name frei abrufen. */
describe('Person merken', () => {
  const { graph, personId } = rememberPerson(createMemoryGraph(), { name: 'Werner', feature: 'rote Brille', place: 'Konferenz in Berlin', mnemonic: 'Werner klingt wie Wärmflasche.' }, T0)

  it('legt Person, Merkmal und Ort verbunden an, mit Merkhilfe', () => {
    const person = graph.nodes.find((node) => node.id === personId)!
    expect(person).toMatchObject({ type: 'person', label: 'Werner', learnName: true, detail: 'Werner klingt wie Wärmflasche.' })
    expect(graph.nodes.map((node) => node.label).sort()).toEqual(['Konferenz in Berlin', 'Werner', 'rote Brille'])
    expect(graph.edges.filter((edge) => edge.from === personId)).toHaveLength(2)
  })

  it('das Training fragt vom Merkmal her nach dem Namen – zuerst', () => {
    const [nameCard] = composeMemoryPool(graph)
    const [item] = memorySceneItems(nameCard!)
    expect(isNameCard(item!)).toBe(true)
    expect(memorySubjectOf(item!)).toBe('rote Brille · Konferenz in Berlin')
    expect(memoryTargetOf(item!)).toBe('Werner')
  })

  it('übersteht Sicherung und Abgleich (Markierung bleibt)', () => {
    const restored = readMemoryGraph(JSON.parse(JSON.stringify(graph)))
    expect(restored.nodes.find((node) => node.id === personId)?.learnName).toBe(true)
  })

  it('ändert nichts an Personen, die nicht zum Namenlernen angelegt wurden', () => {
    const plain = { ...graph, nodes: graph.nodes.map(({ learnName: _l, ...node }) => node) }
    expect(composeMemoryPool(plain).some((scene) => memorySceneItems(scene).some(isNameCard))).toBe(false)
  })

  it('eine Person ohne Merkmal und Ort hat keine Namenskarte (es gäbe nichts, woran man sie erkennt)', () => {
    const { graph: bare } = rememberPerson(createMemoryGraph(), { name: 'Anna', feature: '', place: '', mnemonic: '' }, T0)
    expect(composeMemoryPool(bare)).toEqual([])
  })
})

describe('Abruf in Stufen', () => {
  it('die erste Antwort behält ihre Stufe', () => {
    expect(readAnswer(markAnswer('Werner', 'free'))).toEqual({ stage: 'free', answer: 'Werner' })
    expect(readAnswer(markAnswer('Werner', 'hint'))).toEqual({ stage: 'hint', answer: 'Werner' })
    expect(readAnswer(markAnswer('', 'shown'))).toEqual({ stage: 'shown', answer: '' })
  })

  it('nur frei gilt für den Wiederholungsplan als gewusst', () => {
    expect(countsAsRecalled('free', true)).toBe(true)
    expect(countsAsRecalled('hint', true)).toBe(false)
    expect(countsAsRecalled('shown', true)).toBe(false)
  })

  it('der Hinweis ist die Merkhilfe, sonst der erste Buchstabe', () => {
    expect(nameHint({ id: 'p', type: 'person', label: 'Werner', createdAt: 0, strength: 0, detail: 'Wärmflasche!' }, 'Werner')).toBe('Wärmflasche!')
    expect(nameHint(undefined, 'werner')).toBe('W…')
  })

  it('der Hinweis verrät den Namen nicht, auch wenn er in der Merkhilfe steht', () => {
    const person = { id: 'p', type: 'person' as const, label: 'Werner', createdAt: 0, strength: 0, detail: '„Werner“ klingt wie Wärmflasche. WERNER!' }
    expect(nameHint(person, 'Werner')).toBe('„W…“ klingt wie Wärmflasche. W…!')
  })
})

describe('Merkhilfe ohne KI', () => {
  it('findet ein ähnlich klingendes Bild (Lautangleichung)', () => {
    expect(soundKey('Philipp')).toBe('filip')
    expect(soundImage('Werner', 'de')?.image).toBe('Wärmflasche')
    expect(soundImage('Werner', 'de')!.match).toBeGreaterThanOrEqual(3)
  })

  it('verbindet das Bild mit dem Merkmal zu einem Satz', () => {
    expect(suggestMnemonic('Werner', 'rote Brille', 'de')?.sentence).toBe('„Werner“ klingt wie Wärmflasche. Dein Bild: Wärmflasche + rote Brille – groß und unübersehbar.')
  })

  it('schlägt nie den Namen selbst vor', () => {
    expect(soundImage('Daniel', 'de')?.image).not.toBe('Daniel')
  })

  it('gibt es keinen guten Klang, dann ein Bild zum Anfangslaut', () => {
    const tip = suggestMnemonic('Xaver', 'Bart', 'de')
    expect(tip === undefined || tip.match < 3).toBe(true)
  })

  it('spricht jede Sprache der App', () => {
    for (const lang of ['de', 'en', 'fr', 'es', 'it', 'pt']) expect(suggestMnemonic('Marco', 'glasses', lang)?.sentence).toContain('Marco')
  })
})
