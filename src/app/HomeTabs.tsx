import { lazy, Suspense, useEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react'

import type { Platform } from '../core/index.ts'
import { DEFAULT_HOME_LAYOUT, HOME_LAYOUT_KEY, cleanHomeLayout, visibleCards, type HomeCard, type HomeLayout } from '../core/homeLayout.ts'

import './anitew-home-tabs.css'

/*
 * Vier feste Bereiche unten (Nutzer 30.11.2026, Muster outputs/tabs-muster-2026-11-30).
 * Nur die Anordnung ist neu: Farben, Leuchten und Schrift kommen aus den vorhandenen
 * Variablen der App (Nutzer: „ursprüngliches Design und Farben und Glanz nicht ändern“).
 */
const Cards = lazy(async () => ({ default: (await import('./HomeTodayCards.tsx')).HomeTodayCards }))

export function HomeTodayCardsMount(props: ComponentProps<typeof Cards>) {
  return <Suspense fallback={null}><Cards {...props} /></Suspense>
}

/*
 * Erste Schritte, Üben und Ich laden nach (Kaltstart-Budget P4): Ihre Texte in sechs Sprachen
 * und ihre Stile kosteten im Start 7 KB gzip. Sichtbar ist das nicht – die Tableiste steht sofort.
 */
const Views = () => import('./HomeTabViews.tsx')
const Steps = lazy(async () => ({ default: (await Views()).FirstSteps }))
const Practise = lazy(async () => ({ default: (await Views()).PractiseTab }))
const Me = lazy(async () => ({ default: (await Views()).MeTab }))
const Bar4 = lazy(async () => ({ default: (await Views()).TabBar }))
const CoursesHead = lazy(async () => ({ default: (await Views()).CoursesHeading }))

/** Die Tableiste lädt mit den Ansichten – sie steht einen Wimpernschlag nach dem Inhalt (Budget P4). */
export function TabBar(props: ComponentProps<typeof Bar4>) {
  return <Suspense fallback={null}><Bar4 {...props} /></Suspense>
}

export function CoursesHeadingMount(props: ComponentProps<typeof CoursesHead>) {
  return <Suspense fallback={null}><CoursesHead {...props} /></Suspense>
}

export function FirstStepsMount(props: ComponentProps<typeof Steps>) {
  return <Suspense fallback={null}><Steps {...props} /></Suspense>
}

export function PractiseTabMount(props: ComponentProps<typeof Practise>) {
  return <Suspense fallback={null}><Practise {...props} /></Suspense>
}

export function MeTabMount(props: ComponentProps<typeof Me>) {
  return <Suspense fallback={null}><Me {...props} /></Suspense>
}

const Install = lazy(async () => ({ default: (await import('./install/InstallPage.tsx')).InstallPage }))

export function InstallPageMount(props: ComponentProps<typeof Install>) {
  return <Suspense fallback={null}><Install {...props} /></Suspense>
}

const Bar = lazy(async () => ({ default: (await import('./HomeTodayCards.tsx')).MemoryBar }))

export function MemoryBarMount(props: ComponentProps<typeof Bar>) {
  return <Suspense fallback={null}><Bar {...props} /></Suspense>
}

/**
 * Das Layout von „Heute“ — gespeichert, geprüft gelesen. Jede Änderung baut auf dem
 * zuletzt gesetzten Stand auf, damit zwei schnelle Tipps sich nicht überschreiben.
 */
export function useHomeLayout(platform: Platform) {
  const [layout, setLayout] = useState<HomeLayout>(DEFAULT_HOME_LAYOUT)
  const [editing, setEditing] = useState(false)
  const current = useRef<HomeLayout>(DEFAULT_HOME_LAYOUT)
  useEffect(() => {
    let active = true
    void platform.settings.read(HOME_LAYOUT_KEY)
      .then(value => { if (active) { current.current = cleanHomeLayout(value); setLayout(current.current) } })
      .catch(() => undefined)
    return () => { active = false }
  }, [platform])
  const change = (step: (layout: HomeLayout) => HomeLayout) => {
    const next = step(current.current)
    current.current = next
    setLayout(next)
    void platform.settings.write(HOME_LAYOUT_KEY, next).catch(() => undefined)
  }
  /** Steht dieses Element gerade auf „Heute“? Beim Anpassen steht nur die Liste da. */
  const shows = (id: HomeCard) => !editing && !layout.hidden.includes(id)
  /** Nur selbst geordnet bestimmt die Liste die Reihenfolge (CSS-Variablen je Element). */
  const orderStyle = layout.custom
    ? Object.fromEntries(visibleCards(layout).map((id, index) => [`--home-order-${id}`, String(index + 2)])) as CSSProperties
    : undefined
  return { layout, change, editing, setEditing, shows, orderStyle }
}
