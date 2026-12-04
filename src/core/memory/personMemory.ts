/** „Person merken“ in den Gedächtnis-Graph schreiben (Ausbau Schritt 1). Lädt nur mit der Eingabe. */
import { type MemoryGraph, addMemoryNode, connectMemoryNodes, memoryNodeId } from './memoryGraph.ts'

export interface PersonToRemember {
  readonly name: string
  /** Was an der Person auffällt (z. B. „rote Brille“). */
  readonly feature: string
  /** Wo man sich begegnet ist (z. B. „Konferenz in Berlin“). */
  readonly place: string
  /** Die übernommene oder selbst geschriebene Merkhilfe; leer = übersprungen. */
  readonly mnemonic: string
}

/**
 * Legt eine Person zum Namenlernen an: die Person (mit Merkhilfe), ihr Merkmal und der Ort, verbunden.
 * Gibt es die Person schon, bekommt sie die Markierung und die Merkhilfe dazu – nichts wird doppelt.
 */
export function rememberPerson(graph: MemoryGraph, input: PersonToRemember, now: number): { graph: MemoryGraph; personId: string } {
  const name = input.name.trim()
  const personId = memoryNodeId('person', name)
  let next = addMemoryNode(graph, { id: personId, type: 'person', label: name }, now)
  const mnemonic = input.mnemonic.trim()
  next = {
    ...next,
    nodes: next.nodes.map((node) =>
      node.id === personId
        ? { ...node, learnName: true as const, ...(mnemonic === '' ? {} : { detail: mnemonic, editedAt: now }) }
        : node,
    ),
  }
  const cues: { type: 'custom' | 'place'; label: string; relation: 'association' | 'context' }[] = [
    { type: 'custom', label: input.feature.trim(), relation: 'association' },
    { type: 'place', label: input.place.trim(), relation: 'context' },
  ]
  for (const cue of cues) {
    if (cue.label === '') continue
    const id = memoryNodeId(cue.type, cue.label)
    next = addMemoryNode(next, { id, type: cue.type, label: cue.label }, now)
    next = connectMemoryNodes(next, { from: personId, to: id, relation: cue.relation }, now)
  }
  return { graph: next, personId }
}
