/**
 * Namen behalten (Ausbau Schritt 1, Nutzer 4.12.2026: „Etwas merken → Person → Merkhilfe → später frei
 * abrufen, bei Bedarf Hinweis oder Lösung“).
 *
 * Im Alltag ist die Frage nicht „Was weißt du über Werner?“, sondern „Wie heißt der mit der roten Brille
 * von der Konferenz?“. Eine **Namenskarte** fragt deshalb in dieser Richtung: Merkmal und Ort stehen da,
 * gesucht ist der Name. Sie entsteht aus derselben Person im Gedächtnis-Graph, nur für Personen, die
 * über „Person merken“ angelegt wurden (`learnName`) – bestehende Szenen bleiben, wie sie sind.
 *
 * Kennung einer Namenskarte: `<Hinweis>␞<Name>␝<Person>␝<Person>` – Anker und abgefragter Knoten sind
 * dieselbe Person. Daran erkennt man sie, ohne eine neue Modulart einzuführen: Planer, FSRS, Sicherung
 * und Abgleich laufen über das bestehende Memory-Modul.
 */
import type { MemoryGraph, MemoryNode } from './memoryGraph.ts'
import { MEMORY_ID_SEPARATOR, MEMORY_SCENE_SEPARATOR } from './missionComposer.ts'

/** Wie viele Merkmale höchstens im Hinweis stehen – mehr liest am Telefon niemand. */
const MAX_CUES = 3

/** Der Hinweis zu einer Person: ihre Merkmale und Orte, in der Reihenfolge, in der sie erfasst wurden. */
export function nameCue(graph: MemoryGraph, person: MemoryNode): string {
  const labels: string[] = []
  for (const edge of graph.edges) {
    if (edge.from !== person.id) continue
    const node = graph.nodes.find((entry) => entry.id === edge.to)
    if (node !== undefined && !labels.includes(node.label)) labels.push(node.label)
    if (labels.length >= MAX_CUES) break
  }
  return labels.join(' · ')
}

/** Die Szene einer Namenskarte – oder keine, wenn es nichts gibt, woran man die Person erkennt. */
export function nameCardScene(graph: MemoryGraph, person: MemoryNode): string | undefined {
  if (person.type !== 'person' || person.learnName !== true) return undefined
  const cue = nameCue(graph, person)
  if (cue === '') return undefined
  return [cue, `${person.label}${MEMORY_ID_SEPARATOR}${person.id}${MEMORY_ID_SEPARATOR}${person.id}`].join(MEMORY_SCENE_SEPARATOR)
}
