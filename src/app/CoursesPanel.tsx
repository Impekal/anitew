import { lazy, Suspense } from 'react'
import type { Language, ModuleId, Platform, TrainingMode } from '../core/index.ts'
import type { Dictionary } from '../i18n/index.ts'
import type { CourseId } from '../core/courses/progress.ts'
const Content = lazy(async () => ({ default: (await import('./CoursesPanelImpl.tsx')).CoursesPanelImpl }))
export function CoursesPanel(props: { language: Language; platform: Platform; dictionary: Dictionary; onPractise: (module: ModuleId, mode: TrainingMode) => void; onOpenPalace: () => void; onOpenCoach?: () => void; initialCourse?: CourseId }) {
  return <Suspense fallback={null}><Content {...props} /></Suspense>
}
