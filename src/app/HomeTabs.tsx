import { lazy, Suspense, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import type { Platform } from '../core/index.ts'
import { DEFAULT_HOME_LAYOUT, HOME_LAYOUT_KEY, cleanHomeLayout, visibleCards, type HomeCard, type HomeLayout, type HomeTab } from '../core/homeLayout.ts'
import { homeCopyFor, type HomeCopy } from '../i18n/homeCopy.ts'

import './anitew-home-tabs.css'

/*
 * Vier feste Bereiche unten (Nutzer 30.11.2026, Muster outputs/tabs-muster-2026-11-30).
 * Nur die Anordnung ist neu: Farben, Leuchten und Schrift kommen aus den vorhandenen
 * Variablen der App (Nutzer: „ursprüngliches Design und Farben und Glanz nicht ändern“).
 */
const ICONS: Record<HomeTab, ReactNode> = {
  today: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></>,
  courses: <><path d="M3.5 5.5h6a2.5 2.5 0 0 1 2.5 2.5v11a2 2 0 0 0-2-2H3.5z" /><path d="M20.5 5.5h-6A2.5 2.5 0 0 0 12 8v11a2 2 0 0 1 2-2h6.5z" /></>,
  practise: <path d="M3 12h3.5l3-7 4.5 14 3-7H21" />,
  me: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6.5 8-6.5s7 2.5 8 6.5" /></>,
}
const ORDER: readonly HomeTab[] = ['today', 'courses', 'practise', 'me']

export function TabBar({ tab, language, onChange }: { tab: HomeTab; language: string; onChange: (tab: HomeTab) => void }) {
  const copy = homeCopyFor(language)
  /*
   * Direkt in <body>: Die Startseite liegt in einem Rahmen mit eigener Ebene (Leuchten,
   * Neuralfeld) — darin hängt `position: fixed` am Rahmen statt am Bildschirm.
   * Gemessen am 30.11.: die Leiste stand bei y = 4230 statt unten.
   */
  return createPortal(
    <nav className="home-tabs" aria-label={copy.tabs.label}>
      {ORDER.map(id => (
        <button
          key={id}
          type="button"
          className={id === tab ? 'home-tab home-tab-active' : 'home-tab'}
          aria-current={id === tab ? 'page' : undefined}
          onClick={() => onChange(id)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[id]}</svg>
          <span>{copy.tabs[id]}</span>
        </button>
      ))}
    </nav>,
    document.body,
  )
}

/**
 * „Erste Schritte“: erst messen, dann Einführung, dann der erste Kurs — damit die
 * Ausgangsmessung nicht schon vom Kurs beeinflusst ist. Nichts davon ist gesperrt:
 * Wer gleich üben will, kann es.
 */
export function FirstSteps({
  language,
  measureTitle,
  measureWhy,
  measureDone,
  measureAction,
  introDone,
  courseDone,
  onTab,
}: {
  language: string
  measureTitle: string
  /** Der Satz aus der bisherigen Einladung, warum die Messung zählt — er bleibt. */
  measureWhy: string
  measureDone: boolean
  measureAction: ReactNode
  introDone: boolean
  courseDone: boolean
  onTab: (tab: HomeTab) => void
}) {
  const copy: HomeCopy = homeCopyFor(language)
  const current = !measureDone ? 1 : !introDone ? 2 : 3
  const step = (n: number, done: boolean, title: string, note: string, action: ReactNode) => (
    <li className={done ? 'first-step first-step-done' : n === current ? 'first-step first-step-now' : 'first-step'}>
      <span className="first-step-number" aria-hidden="true">{done ? '✓' : n}</span>
      <div>
        <h3>{title}{done && <span className="hint"> · {copy.steps.done}</span>}</h3>
        {!done && <p className="hint">{note}</p>}
        {!done && n === 1 && <p className="hint">{measureWhy}</p>}
        {!done && n === current && action}
      </div>
    </li>
  )
  return (
    <section className="note first-steps" aria-labelledby="first-steps-heading">
      <h2 id="first-steps-heading">{copy.steps.heading}</h2>
      <p className="hint">{copy.steps.note}</p>
      <ol>
        {step(1, measureDone, measureTitle, copy.steps.measureNote, measureAction)}
        {step(2, introDone, copy.steps.introTitle, copy.steps.introNote,
          <div className="note-actions"><button type="button" className="quiet" onClick={() => onTab('courses')}>{copy.steps.introButton}</button></div>)}
        {step(3, courseDone, copy.steps.courseTitle, copy.steps.courseNote,
          <div className="note-actions"><button type="button" className="quiet" onClick={() => onTab('courses')}>{copy.steps.courseButton}</button></div>)}
      </ol>
      <p className="hint">{copy.steps.practiseNow}</p>
    </section>
  )
}

const Cards = lazy(async () => ({ default: (await import('./HomeTodayCards.tsx')).HomeTodayCards }))

export function HomeTodayCardsMount(props: ComponentProps<typeof Cards>) {
  return <Suspense fallback={null}><Cards {...props} /></Suspense>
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
