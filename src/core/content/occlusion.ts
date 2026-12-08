/**
 * Bildabdeckung (Ausbau 8.12.2026, Punkt 5: „ermögliche, auf einem eigenen Bild Bereiche zu markieren
 * und beim Abruf einzeln aufzudecken. Beginne mit einem einfachen Beispiel wie einer Karte, einem
 * Diagramm oder einem Ausstellungsobjekt.“).
 *
 * Ein Bild trägt Felder – Rechtecke in Anteilen der Bildgröße (0…1), damit sie auf jedem Bildschirm
 * gleich sitzen. Jedes Feld hat eine Beschriftung, die verdeckt und abgefragt wird. Fürs Tagestraining
 * wird jedes Feld eine eigene Karte; ihre Frage (`prompt`) wird beim Anlegen festgehalten, damit die
 * Einheit die Karte dem Bild wieder zuordnen kann.
 *
 * Das Bild selbst gehört nicht hierher: Eigene Fotos bleiben auf dem Gerät (wie Palast-Fotos) und
 * reisen weder in die Sicherung noch zu Drive. Das mitgelieferte Beispiel ist eine Zeichnung im Code –
 * es ist nach jeder Wiederherstellung wieder da.
 */
import { MAX_SIDE_LENGTH, type OwnFact } from './own.ts'

export const OCCLUSION_SETS_KEY = 'occlusion.sets.v1'
/** Gerätegebunden: nicht in Sicherung und Abgleich (siehe `isPortableSettingKey`). */
export const OCCLUSION_IMAGE_PREFIX = 'occlusion.image.'
export const MAX_REGIONS = 24
/** Kleinere Felder lassen sich auf dem Handy nicht treffen. */
export const MIN_REGION = 0.03

export function occlusionImageKey(id: string): string {
  return `${OCCLUSION_IMAGE_PREFIX}${id}`
}

export interface OcclusionRegion {
  readonly id: string
  readonly x: number
  readonly y: number
  readonly w: number
  readonly h: number
  readonly label: string
  /** Die Frage der Karte im Tagestraining, festgehalten beim Übernehmen. */
  readonly prompt?: string
}

export interface OcclusionSet {
  readonly id: string
  readonly title: string
  readonly regions: readonly OcclusionRegion[]
  /** Mitgeliefertes Beispielbild statt eines eigenen Fotos. */
  readonly example?: 'solar'
  readonly createdAt: number
  readonly updatedAt: number
}

const unit = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1

export function isOcclusionRegion(value: unknown): value is OcclusionRegion {
  if (typeof value !== 'object' || value === null) return false
  const region = value as OcclusionRegion
  return (
    typeof region.id === 'string' &&
    unit(region.x) &&
    unit(region.y) &&
    unit(region.w) &&
    unit(region.h) &&
    region.x + region.w <= 1.0001 &&
    region.y + region.h <= 1.0001 &&
    typeof region.label === 'string' &&
    (region.prompt === undefined || typeof region.prompt === 'string')
  )
}

export function isOcclusionSet(value: unknown): value is OcclusionSet {
  if (typeof value !== 'object' || value === null) return false
  const set = value as OcclusionSet
  return (
    typeof set.id === 'string' &&
    typeof set.title === 'string' &&
    Array.isArray(set.regions) &&
    set.regions.length <= MAX_REGIONS &&
    set.regions.every(isOcclusionRegion) &&
    (set.example === undefined || set.example === 'solar') &&
    typeof set.createdAt === 'number' &&
    typeof set.updatedAt === 'number'
  )
}

/** Was aus Speicher oder Sicherung kommt: nur gültige Bilder, ohne Doppelte. */
export function cleanOcclusionSets(value: unknown): readonly OcclusionSet[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  return value.filter((set): set is OcclusionSet => {
    if (!isOcclusionSet(set) || seen.has(set.id)) return false
    seen.add(set.id)
    return true
  })
}

/** Ein gezogenes Rechteck (beliebige Ecken, in Anteilen) wird ein Feld – oder nichts, wenn es zu klein ist. */
export function regionFromDrag(
  id: string,
  from: { x: number; y: number },
  to: { x: number; y: number },
): OcclusionRegion | undefined {
  // Auf vier Stellen gerundet: genau genug für jeden Bildschirm, kurz in der Sicherung.
  const clamp = (value: number) => Math.round(Math.min(1, Math.max(0, value)) * 10000) / 10000
  const x = clamp(Math.min(from.x, to.x))
  const y = clamp(Math.min(from.y, to.y))
  const w = Math.round((clamp(Math.max(from.x, to.x)) - x) * 10000) / 10000
  const h = Math.round((clamp(Math.max(from.y, to.y)) - y) * 10000) / 10000
  if (w < MIN_REGION || h < MIN_REGION) return undefined
  return { id, x, y, w, h, label: '' }
}

const cleanLabel = (label: string) =>
  label
    .replace(/[\u0000-\u001f\u007f]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
    .slice(0, MAX_SIDE_LENGTH)

/**
 * Die Karten fürs Tagestraining: je beschriftetem Feld eine. Die Frage nennt Bild und Feldnummer –
 * `template` kommt aus der Oberfläche (z. B. „{title} · Feld {n}“). Felder, die schon eine Frage
 * tragen, behalten sie, damit ihr Wiederholungsverlauf bleibt.
 */
export function occlusionCards(set: OcclusionSet, template: string): { set: OcclusionSet; facts: readonly OwnFact[] } {
  const regions = set.regions.map((region, index) => {
    const label = cleanLabel(region.label)
    if (label === '') return region
    const prompt =
      region.prompt ??
      cleanLabel(template.replace('{title}', cleanLabel(set.title)).replace('{n}', String(index + 1)))
    return { ...region, label, prompt }
  })
  const facts = regions
    .filter((region) => region.prompt !== undefined && region.label !== '')
    .map((region) => ({ prompt: region.prompt as string, answer: region.label }))
  return { set: { ...set, regions }, facts }
}

/** Zu welcher Karte im Tagestraining gehört welches Bild und Feld? */
export function occlusionByPrompt(
  sets: readonly OcclusionSet[],
  prompt: string,
): { set: OcclusionSet; region: OcclusionRegion } | undefined {
  for (const set of sets) {
    const region = set.regions.find((candidate) => candidate.prompt === prompt)
    if (region !== undefined) return { set, region }
  }
  return undefined
}

/**
 * Das mitgelieferte Beispiel: die inneren Planeten. Die Zeichnung liegt in der Oberfläche
 * (`OcclusionImage`); hier stehen nur die Felder über ihren Beschriftungen – in Anteilen der
 * Zeichnung 400 × 240.
 */
export function solarExample(id: string, now: number, labels: readonly string[], title: string): OcclusionSet {
  const boxes = [
    { x: 0.05, y: 0.78, w: 0.2, h: 0.12 },
    { x: 0.27, y: 0.78, w: 0.2, h: 0.12 },
    { x: 0.5, y: 0.78, w: 0.2, h: 0.12 },
    { x: 0.73, y: 0.78, w: 0.2, h: 0.12 },
    { x: 0.03, y: 0.06, w: 0.2, h: 0.12 },
  ]
  return {
    id,
    title,
    example: 'solar',
    createdAt: now,
    updatedAt: now,
    regions: boxes.map((box, index) => ({ id: `${id}-${index}`, ...box, label: labels[index] ?? '' })),
  }
}
