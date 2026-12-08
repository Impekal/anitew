/**
 * Wie viel vom eigenen Stoff nach 7 und nach 30 Tagen frei abrufbar ist (Ausbau Schritt 5, Nutzer 4.12.2026).
 *
 * Die Regeln, damit die Zahl ehrlich bleibt (dieselben stehen in `docs/MESSUNG_EIGENER_STOFF.md`):
 *  1. **Ab wann:** gezählt wird ab dem ersten Lernen eines Stücks (`createdAt` seines Wiederholungsplans).
 *  2. **Messfenster:** Die erste Abfrage im Fenster zählt – 7 Tage: Tag 7 bis 13; 30 Tage: Tag 30 bis 44.
 *     Eine verspätete Abfrage innerhalb des Fensters zählt mit; liegt sie außerhalb, gilt das Stück für
 *     diesen Zeitpunkt als „nicht geprüft“, nie als vergessen.
 *  3. **Nur die erste Antwort:** frei erinnert (richtig ohne Hilfe), mit Hinweis, Lösung gezeigt oder
 *     nicht erinnert. Antworten ohne gespeicherte Stufe stammen aus der Zeit vor den Hinweisen – damals gab
 *     es nur den freien Abruf, sie zählen also als frei (richtig) oder nicht erinnert (falsch).
 *  4. **Geübt dazwischen:** Fast alles wird zwischen Lernen und Messpunkt wiederholt – so funktioniert der
 *     Wiederholungsplan. Gezählt wird deshalb, wie viele Stücke dazwischen geübt wurden; die Zahl ist ein
 *     Abruf **nach dem regulären Training**, kein Test ohne Übung.
 *  5. **Stoffarten getrennt:** Namen (Namenskarten) und eigene Karten werden nie zusammengezählt.
 *
 * Lokal gerechnet, aus den vorhandenen Antworten. Nichts wird geschätzt oder hochgerechnet (R-1).
 */
import { isNameCard } from '../memory/nameAnswer.ts'

export type OwnKind = 'names' | 'cards'
export type Checkpoint = 7 | 30
export const WINDOWS: Readonly<Record<Checkpoint, readonly [number, number]>> = { 7: [7, 14], 30: [30, 45] }
const DAY = 24 * 60 * 60 * 1000

export interface AnswerEvent {
  /** Kennung des Wiederholungsplans (`modul:sprache:stück`). */
  readonly itemId: string
  readonly at: number
  readonly correct: boolean
  readonly stage?: 'free' | 'hint' | 'shown'
}

export interface ItemStart {
  readonly itemId: string
  readonly createdAt: number
}

export interface RetentionResult {
  /** Wie viele Stücke den Messpunkt schon erreicht haben (Lernen + Fenster liegt hinter „jetzt“). */
  readonly reached: number
  /** Davon im Fenster geprüft. */
  readonly checked: number
  readonly free: number
  readonly hint: number
  readonly shown: number
  readonly missed: number
  /** Geprüfte, die zwischen Lernen und Messpunkt geübt wurden. */
  readonly practisedBefore: number
  /** Zeitraum der gezählten Abfragen. */
  readonly from?: number
  readonly to?: number
}

export function kindOf(itemId: string): OwnKind | undefined {
  if (itemId.startsWith('facts:')) return 'cards'
  if (itemId.startsWith('memory:') && isNameCard(itemId)) return 'names'
  return undefined
}

export function retentionAt(checkpoint: Checkpoint, kind: OwnKind, starts: readonly ItemStart[], events: readonly AnswerEvent[], now: number): RetentionResult {
  const [first, last] = WINDOWS[checkpoint]
  const byItem = new Map<string, AnswerEvent[]>()
  for (const event of events) {
    if (kindOf(event.itemId) !== kind) continue
    const list = byItem.get(event.itemId) ?? []
    list.push(event)
    byItem.set(event.itemId, list)
  }
  let reached = 0, checked = 0, free = 0, hint = 0, shown = 0, missed = 0, practisedBefore = 0
  let from: number | undefined, to: number | undefined
  for (const start of starts) {
    if (kindOf(start.itemId) !== kind) continue
    if (now < start.createdAt + last * DAY) {
      // Fenster noch offen: Wurde schon geprüft, zählt es; sonst ist es noch nicht so weit.
      if (now < start.createdAt + first * DAY) continue
    }
    const answers = (byItem.get(start.itemId) ?? []).slice().sort((a, b) => a.at - b.at)
    const inWindow = answers.find((answer) => answer.at >= start.createdAt + first * DAY && answer.at < start.createdAt + last * DAY)
    if (inWindow === undefined) {
      if (now >= start.createdAt + last * DAY) reached++
      continue
    }
    reached++
    checked++
    const stage = inWindow.stage ?? 'free'
    if (stage === 'hint') hint++
    else if (stage === 'shown') shown++
    else if (inWindow.correct) free++
    else missed++
    // Erste Antwort am Lerntag zählt nicht als Üben dazwischen – das ist das Lernen selbst.
    if (answers.some((answer) => answer.at >= start.createdAt + DAY && answer.at < inWindow.at)) practisedBefore++
    from = from === undefined ? inWindow.at : Math.min(from, inWindow.at)
    to = to === undefined ? inWindow.at : Math.max(to, inWindow.at)
  }
  return { reached, checked, free, hint, shown, missed, practisedBefore, ...(from === undefined ? {} : { from, to }) }
}

/** Wann der erste Messpunkt frühestens erreichbar ist – für „Noch keine Daten, frühestens am …“. */
export function earliestCheck(checkpoint: Checkpoint, kind: OwnKind, starts: readonly ItemStart[]): number | undefined {
  const own = starts.filter((start) => kindOf(start.itemId) === kind).map((start) => start.createdAt)
  return own.length === 0 ? undefined : Math.min(...own) + WINDOWS[checkpoint][0] * DAY
}

/**
 * Umzüge von Kennungen (8.12.2026): Wird eine eigene Karte berichtigt, bekommt sie eine neue Kennung
 * (`frage ⟂ antwort`), und ihr Wiederholungsplan zieht mit – samt Lerntag. Die Antworten stehen aber unter
 * der alten Kennung. Ohne diese Zuordnung zählte nach einer Berichtigung eine spätere Antwort als „erste“,
 * obwohl die Karte im Fenster schon geprüft war. `moves` bildet alt → neu ab; Ketten werden verfolgt,
 * Kreise abgebrochen.
 */
export function followMoves(itemId: string, moves: Readonly<Record<string, string>>): string {
  let current = itemId
  const seen = new Set<string>([current])
  while (moves[current] !== undefined) {
    const next = moves[current]!
    if (seen.has(next)) break
    seen.add(next)
    current = next
  }
  return current
}

export function withMoves(events: readonly AnswerEvent[], moves: Readonly<Record<string, string>>): AnswerEvent[] {
  return events.map((event) => {
    const itemId = followMoves(event.itemId, moves)
    return itemId === event.itemId ? event : { ...event, itemId }
  })
}
