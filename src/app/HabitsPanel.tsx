import { lazy, Suspense } from 'react'

import type { DayKey, Platform } from '../core/index.ts'

/*
 * Wie „Geistig aktiv bleiben“: kein Kaltstart-Bestandteil (P4). Karten,
 * Quellen, Texte und die Vergleichsrechnung laden erst beim Öffnen.
 */
const HabitsPanelImpl = lazy(async () => {
  const module = await import('./HabitsPanelImpl.tsx')
  return { default: module.HabitsPanelImpl }
})

export function HabitsPanel(props: {
  platform: Platform
  today: DayKey
  onOpenBrainCare: () => void
  onOpenLearn: () => void
}) {
  return (
    <Suspense fallback={null}>
      <HabitsPanelImpl {...props} />
    </Suspense>
  )
}
