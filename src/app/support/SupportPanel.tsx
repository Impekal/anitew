import { lazy, Suspense } from 'react'

import type { Platform } from '../../core/index.ts'

const Impl = lazy(async () => ({ default: (await import('./SupportPanelImpl.tsx')).SupportPanelImpl }))

/** „ANITEW unterstützen“ — lädt erst, wenn jemand die Seite öffnet (P4). */
export function SupportPanel(props: { platform: Platform }) {
  return <Suspense fallback={null}><Impl {...props} /></Suspense>
}
