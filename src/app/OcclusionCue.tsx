import { useEffect, useState } from 'react'

import { type OcclusionRegion, type OcclusionSet, occlusionByPrompt } from '../core/content/occlusion.ts'
import { loadOcclusionImage, loadOcclusionSets } from '../data/occlusion.ts'
import { OcclusionImage } from './OcclusionImage.tsx'
import { fillOcclusion, occlusionCopyFor } from './occlusionCopy.ts'

/**
 * Im Tagestraining (Ausbau 8.12.2026, Punkt 5): Gehört die eigene Karte zu einem Bild, steht das Bild
 * darüber – beim Einprägen mit markiertem Feld, beim Abruf mit verdecktem. Andere Karten: nichts.
 */
export function OcclusionCue({ prompt, language, reveal }: { prompt: string; language: string; reveal: boolean }) {
  const [found, setFound] = useState<{ set: OcclusionSet; region: OcclusionRegion; photo?: string } | null>(null)
  useEffect(() => {
    let active = true
    void (async () => {
      const match = occlusionByPrompt(await loadOcclusionSets(), prompt)
      if (match === undefined) return active && setFound(null)
      const photo = match.set.example === undefined ? await loadOcclusionImage(match.set.id) : undefined
      // Ohne Foto auf diesem Gerät (nach einer Wiederherstellung) bleibt die Karte reine Textkarte.
      if (match.set.example === undefined && photo === undefined) return active && setFound(null)
      if (active) setFound({ ...match, ...(photo === undefined ? {} : { photo }) })
    })().catch(() => undefined)
    return () => {
      active = false
    }
  }, [prompt])
  if (found === null) return null
  const copy = occlusionCopyFor(document.documentElement.lang || language)
  return (
    <OcclusionImage
      set={found.set}
      {...(found.photo === undefined ? {} : { photo: found.photo })}
      label={fillOcclusion(copy.figure, { title: found.set.title })}
      look={(region) => (region.id === found.region.id ? (reveal ? 'open' : 'active') : 'plain')}
    />
  )
}
