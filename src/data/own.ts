/**
 * Eigene Inhalte im Speicher (Backlog I · D-032).
 *
 * Eine Zeile in den Einstellungen je Trainingssprache — bewusst dort und
 * nicht in einer eigenen Tabelle: So wandern die Paare mit der Sicherung
 * (N2) mit, ohne dass jemand daran denken muss (dasselbe Muster wie der
 * Lehr-Stand der Merktechnik). Und sie bleiben lokal (I6): Es gibt keinen
 * Weg von hier ins Netz.
 */

import {
  type OwnFact,
  activeOwnFacts,
  editOwnFactList,
  encodeFact,
  factPrompt,
} from '../core/index.ts'

import { db } from './db.ts'
import { MOVES_KEY } from './ownRetention.ts'
import { itemIdOf, wordOf } from './items.ts'

const keyFor = (language: string): string => `own.facts.${language}`
/**
 * Was weggeworfen wurde, mit Zeitpunkt — je Trainingssprache.
 *
 * Nötig, seit die Paare über Drive vereinigt werden (`core/sync/ownContent.ts`):
 * Eine reine Vereinigung kann nichts löschen, das andere Gerät brächte jedes
 * gelöschte Paar zurück. Eine eigene Zeile, damit die Paarliste ein Feld
 * bleibt, das eine ältere App unverändert liest.
 */
const removedKeyFor = (language: string): string => `own.facts.removed.${language}`

async function removedMarks(language: string): Promise<Record<string, number>> {
  const stored = (await db.settings.get(removedKeyFor(language)))?.value
  if (typeof stored !== 'object' || stored === null || Array.isArray(stored)) return {}
  return stored as Record<string, number>
}

/**
 * Die gespeicherten Paare, aufgeräumt. Fremde Werte fliegen raus — die
 * Einstellungen können aus einer Sicherung kommen, und eine Sicherung kann
 * alles enthalten.
 */
export async function loadOwnFacts(language: string): Promise<OwnFact[]> {
  const stored = (await db.settings.get(keyFor(language)))?.value
  if (!Array.isArray(stored)) return []
  const facts = stored.filter(
    (entry): entry is OwnFact =>
      typeof entry === 'object' &&
      entry !== null &&
      typeof (entry as OwnFact).prompt === 'string' &&
      typeof (entry as OwnFact).answer === 'string' &&
      (entry as OwnFact).prompt !== '' &&
      (entry as OwnFact).answer !== '',
  )
  return [...activeOwnFacts(facts, await removedMarks(language))]
}

/**
 * Nimmt neue Paare auf. Eine Frage gibt es nur einmal je Sprache — wer sie
 * erneut einfügt, behält die **bestehende** Karte samt ihrer Termine; still
 * eine neue daneben zu legen hieße, dieselbe Frage zweimal zu prüfen.
 */
export async function addOwnFacts(language: string, facts: readonly OwnFact[]): Promise<void> {
  const existing = await loadOwnFacts(language)
  const known = new Set(existing.map((fact) => fact.prompt))
  const fresh = facts.filter((fact) => {
    if (known.has(fact.prompt)) return false
    known.add(fact.prompt)
    return true
  })
  if (fresh.length === 0) return

  /*
   * Wer eine weggeworfene Frage erneut einträgt, will sie wiederhaben. Der
   * Merkzettel muss sie dann loslassen — sonst filterte er sie beim nächsten
   * Laden gleich wieder weg, und das Eintragen sähe folgenlos aus.
   */
  const marks = await removedMarks(language)
  const revived = fresh.filter((fact) => marks[fact.prompt] !== undefined)
  if (revived.length > 0) {
    const kept = { ...marks }
    for (const fact of revived) delete kept[fact.prompt]
    await db.settings.put({ key: removedKeyFor(language), value: kept })
  }

  await db.settings.put({ key: keyFor(language), value: [...existing, ...fresh] })
}

/**
 * Berichtigt ein Paar, ohne seinen Wiederholungsverlauf wegzuwerfen
 * (Nutzerwunsch 02.09.).
 *
 * Die Kennung eines Paares ist `frage ⟂ antwort`. Jede Änderung — auch nur
 * an der Antwort — ergibt also eine **andere** Kennung, und an der alten
 * hängen Wiederholungen, Stabilität und Termin. Bisher gab es nur „löschen
 * und neu eintippen", und damit war der Verlauf weg: Ein Tippfehler kostete
 * die Wochen dahinter. Genau das war gemeldet.
 *
 * Deshalb ist Berichtigen hier ein **Umzug**: Der Termin wird unter der neuen
 * Kennung abgelegt und unter der alten entfernt. Ändert sich die Frage,
 * bekommt die alte einen Grabstein — sonst brächte das zweite Gerät sie beim
 * nächsten Abgleich zurück (dieselbe Mechanik wie beim Wegwerfen) — und ein
 * Grabstein auf der **neuen** Frage muss weichen, genau wie in `addOwnFacts`:
 * Wer auf eine früher weggeworfene Frage berichtigt, will sie wiederhaben.
 * Ohne das verschwände die Karte im selben Moment, in dem sie gespeichert
 * wird — der Ausgang, der wie Datenverlust aussieht.
 *
 * Alle Schreibvorgänge liegen in **einer** Transaktion. Sie hängen
 * voneinander ab: eine halb geschriebene Berichtigung — neue Liste ohne
 * gelösten Grabstein, oder Grabstein ohne neue Liste — kostet die Karte.
 *
 * Meldet `false`, wenn die Änderung nicht trägt; was gültig ist, entscheidet
 * `editOwnFactList` im browserfreien Kern.
 */
export async function editOwnFact(
  language: string,
  oldPrompt: string,
  next: OwnFact,
  now: number,
): Promise<boolean> {
  const existing = await loadOwnFacts(language)
  const geaendert = editOwnFactList(existing, oldPrompt, next, now)
  if (geaendert === undefined) return false

  const alt = existing.find((fact) => fact.prompt === oldPrompt)
  const neu = geaendert.find((fact) => fact.prompt === next.prompt.trim())
  if (alt === undefined || neu === undefined) return false

  const alteKennung = itemIdOf('facts', language, encodeFact(alt))
  const neueKennung = itemIdOf('facts', language, encodeFact(neu))

  await db.transaction('rw', db.settings, db.itemStates, async () => {
    if (neu.prompt !== alt.prompt) {
      const marks = { ...(await removedMarks(language)), [alt.prompt]: now }
      delete marks[neu.prompt]
      await db.settings.put({ key: removedKeyFor(language), value: marks })
    }
    await db.settings.put({ key: keyFor(language), value: [...geaendert] })

    /*
     * Der Umzug des Termins. Gibt es noch keinen — das Paar war nie dran —,
     * gibt es auch nichts zu bewegen, und das ist kein Fehler.
     */
    if (alteKennung !== neueKennung) {
      const termin = await db.itemStates.get(alteKennung)
      if (termin !== undefined) {
        await db.itemStates.put({ ...termin, itemId: neueKennung })
        await db.itemStates.delete(alteKennung)
        // Die Antworten ziehen für die 7-/30-Tage-Messung mit (8.12.2026, `followMoves`).
        const moves = (await db.settings.get(MOVES_KEY))?.value
        await db.settings.put({ key: MOVES_KEY, value: { ...(typeof moves === 'object' && moves !== null ? moves : {}), [alteKennung]: neueKennung } })
      }
    }
  })
  return true
}

/**
 * Entfernt ein Paar — und seinen Termin gleich mit. Eine gelöschte Karte,
 * die nach Tagen als Frage wiederkäme, wäre die unangenehmste Sorte
 * Überraschung.
 */
export async function removeOwnFact(language: string, prompt: string, now: number): Promise<void> {
  const existing = await loadOwnFacts(language)
  await db.settings.put({
    key: removedKeyFor(language),
    value: { ...(await removedMarks(language)), [prompt]: now },
  })
  await db.settings.put({
    key: keyFor(language),
    value: existing.filter((fact) => fact.prompt !== prompt),
  })
  const gone = existing.find((fact) => fact.prompt === prompt)
  if (gone !== undefined) {
    await db.itemStates.delete(itemIdOf('facts', language, encodeFact(gone)))
  }
}

/**
 * Der Vorrat des Moduls: alle Paare, die **noch keinen Termin** haben —
 * kodiert als Kennungen, wie der Planer sie erwartet. Terminierte Paare
 * kommen über das Wiedersehen zurück, nicht über den Vorrat (D-004).
 */
export async function loadOwnPool(language: string): Promise<string[]> {
  const facts = await loadOwnFacts(language)
  const rows = await db.itemStates.where('language').equals(language).toArray()
  const tracked = new Set(
    rows.filter((row) => row.moduleId === 'facts').map((row) => factPrompt(wordOf(row.itemId))),
  )
  return facts.filter((fact) => !tracked.has(fact.prompt)).map(encodeFact)
}
