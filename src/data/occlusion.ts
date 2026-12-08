/**
 * Bildabdeckung speichern (Ausbau 8.12.2026, Punkt 5). Die Felder samt Beschriftungen reisen mit Sicherung
 * und Drive (`occlusion.sets.v1`); eigene Bilder bleiben auf diesem Gerät (`occlusion.image.<id>`,
 * ausgeschlossen in `isPortableSettingKey`). Nach einer Wiederherstellung auf einem anderen Gerät fehlt
 * also das Foto – die Felder und Karten bleiben, und die Oberfläche bittet, das Bild neu zu wählen.
 */
import { OCCLUSION_SETS_KEY, type OcclusionSet, cleanOcclusionSets, occlusionImageKey } from '../core/content/occlusion.ts'
import { db } from './db.ts'

export async function loadOcclusionSets(): Promise<readonly OcclusionSet[]> {
  return cleanOcclusionSets((await db.settings.get(OCCLUSION_SETS_KEY))?.value)
}

export async function saveOcclusionSet(set: OcclusionSet): Promise<void> {
  const sets = await loadOcclusionSets()
  const at = sets.findIndex((entry) => entry.id === set.id)
  const next = at === -1 ? [...sets, set] : sets.map((entry) => (entry.id === set.id ? set : entry))
  await db.settings.put({ key: OCCLUSION_SETS_KEY, value: next })
}

export async function removeOcclusionSet(id: string): Promise<void> {
  const sets = await loadOcclusionSets()
  await db.settings.put({ key: OCCLUSION_SETS_KEY, value: sets.filter((entry) => entry.id !== id) })
  await db.settings.delete(occlusionImageKey(id))
}

export async function loadOcclusionImage(id: string): Promise<string | undefined> {
  const value = (await db.settings.get(occlusionImageKey(id)))?.value
  return typeof value === 'string' && value.startsWith('data:image/') ? value : undefined
}

export async function saveOcclusionImage(id: string, dataUrl: string): Promise<void> {
  await db.settings.put({ key: occlusionImageKey(id), value: dataUrl })
}

export function newOcclusionId(now: number): string {
  return `occ-${now.toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}
