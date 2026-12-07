/**
 * Eigener Palast als Grundriss oder auf einem Foto (Ausbau 7.12.2026).
 *
 * Frei wählbar je Palast (Nutzer 7.12.2026): „Nur Orte“ bleibt wie bisher und ist die Vorgabe.
 * Wer „Grundriss“ oder „Foto“ wählt, tippt die Orte auf eine Fläche – nummeriert, als Weg verbunden.
 *
 * - Die Punkte hängen an der **Ortsnummer** (`OwnStation.id`), nicht an der Position in der Liste.
 *   Reihenfolge, Umbenennen und Wiederholungsverlauf bleiben dadurch unberührt.
 * - Koordinaten sind Anteile der Fläche (0 … 1), damit sie auf jeder Bildschirmgröße stimmen.
 * - Das Foto bleibt auf dem Gerät (`palace.photo.<id>`, nicht in Sicherung oder Drive-Abgleich).
 *   Auf einem zweiten Gerät erscheinen die Punkte dann auf dem leeren Grundriss.
 * - Unlesbares wird still verworfen, nie der ganze Palast: Die Ansicht ist eine Zugabe.
 */
import type { OwnPalace, OwnStation } from './palace.ts'

export type PalaceView = 'list' | 'plan' | 'photo'
export interface StationPoint {
  readonly id: number
  readonly x: number
  readonly y: number
}

export const PALACE_PHOTO_PREFIX = 'palace.photo.'
export const palacePhotoKey = (palaceId: string): string => `${PALACE_PHOTO_PREFIX}${palaceId}`

export function palaceViewOf(palace: Pick<OwnPalace, 'view'> | undefined): PalaceView {
  const view = palace?.view
  return view === 'plan' || view === 'photo' ? view : 'list'
}

const unit = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, Math.round(value * 1000) / 1000)) : undefined

/** Gültige Punkte, je Ort höchstens einer, nur zu Orten, die es gibt – in der Reihenfolge des Weges. */
export function pointsOf(stations: readonly OwnStation[], raw: unknown): readonly StationPoint[] {
  if (!Array.isArray(raw)) return []
  const byId = new Map<number, StationPoint>()
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) continue
    const candidate = entry as Record<string, unknown>
    const id = candidate['id']
    const x = unit(candidate['x'])
    const y = unit(candidate['y'])
    if (typeof id !== 'number' || !Number.isInteger(id) || x === undefined || y === undefined) continue
    if (!byId.has(id)) byId.set(id, { id, x, y })
  }
  return stations.flatMap((station) => {
    const point = byId.get(station.id)
    return point === undefined ? [] : [point]
  })
}

/** Setzt (oder versetzt) den Punkt eines Ortes. */
export function placeStation(points: readonly StationPoint[], id: number, x: number, y: number): readonly StationPoint[] {
  const point = { id, x: unit(x) ?? 0, y: unit(y) ?? 0 }
  return points.some((entry) => entry.id === id)
    ? points.map((entry) => (entry.id === id ? point : entry))
    : [...points, point]
}

/** Der nächste Ort ohne Punkt, in der Reihenfolge des Weges – den setzt der nächste Tipp. */
export function nextUnplaced(stations: readonly OwnStation[], points: readonly StationPoint[]): number | undefined {
  const placed = new Set(points.map((point) => point.id))
  return stations.find((station) => !placed.has(station.id))?.id
}

/** Die Felder, die ein Palast für seine Ansicht speichert – leer bei „Nur Orte“ ohne Punkte. */
export function viewFields(view: PalaceView, stations: readonly OwnStation[], points: readonly StationPoint[]): Pick<OwnPalace, 'view' | 'points'> {
  const kept = pointsOf(stations, points)
  return {
    ...(view === 'list' ? {} : { view }),
    ...(kept.length === 0 ? {} : { points: kept }),
  }
}
