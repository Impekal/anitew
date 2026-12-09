import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import type { HomeTab } from '../core/homeLayout.ts'
import { homeCopyFor, type HomeCopy } from '../i18n/homeCopy.ts'
import { homeTabsFor } from '../i18n/homeTabsCopy.ts'
import type { Dictionary } from '../i18n/index.ts'
import { brainCareHeading } from './brainCareHeading.ts'
import { habitsHeading } from './habitsHeading.ts'
import { MenuIcon, type MenuIconKind } from './MenuIcon.tsx'

import './anitew-home-views.css'

/* Ansichten der Tabs, nachgeladen (Kaltstart-Budget P4). Aufbau unverändert seit 30.11.2026. */

const ICONS: Record<HomeTab, ReactNode> = {
  today: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></>,
  courses: <><path d="M3.5 5.5h6a2.5 2.5 0 0 1 2.5 2.5v11a2 2 0 0 0-2-2H3.5z" /><path d="M20.5 5.5h-6A2.5 2.5 0 0 0 12 8v11a2 2 0 0 1 2-2h6.5z" /></>,
  practise: <path d="M3 12h3.5l3-7 4.5 14 3-7H21" />,
  me: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6.5 8-6.5s7 2.5 8 6.5" /></>,
}
const ORDER: readonly HomeTab[] = ['today', 'courses', 'practise', 'me']

/**
 * Fester Platz direkt hinter der App, vor der Fußzeile mit Impressum und Datenschutz – genau
 * dort, wo die Leiste stand, als sie noch nicht nachlud. Sonst rutscht sie ans Ende von <body>,
 * und die Tastatur landet nach dem Schließen der Einführung zuerst in ihr statt beim Startknopf.
 */
function tabSlot(): HTMLElement {
  let slot = document.getElementById('home-tabs-slot')
  if (slot === null) {
    slot = document.createElement('div')
    slot.id = 'home-tabs-slot'
    const root = document.getElementById('root')
    if (root !== null) root.after(slot)
    else document.body.append(slot)
  }
  return slot
}

/*
 * Die Leiste ein- und ausklappen (Nutzer 4.12.2026: „wie die Leiste ganz oben in Dokumenten bei AKIYES“).
 * Eingeklappt bleibt unten mittig nur ein kleiner Griff; die Wahl bleibt für dieses Gerät gespeichert.
 */
const COLLAPSED_KEY = 'anitew.tabs.collapsed'
const COLLAPSE_COPY: Record<string, { hide: string; show: string }> = {
  de: { hide: 'Menüleiste einklappen', show: 'Menüleiste ausklappen' },
  en: { hide: 'Hide menu bar', show: 'Show menu bar' },
  fr: { hide: 'Masquer la barre de menu', show: 'Afficher la barre de menu' },
  es: { hide: 'Ocultar la barra de menú', show: 'Mostrar la barra de menú' },
  it: { hide: 'Nascondi la barra dei menu', show: 'Mostra la barra dei menu' },
  pt: { hide: 'Ocultar a barra de menu', show: 'Mostrar a barra de menu' },
}
function readCollapsed(): boolean {
  try { return localStorage.getItem(COLLAPSED_KEY) === '1' } catch { return false }
}

export function TabBar({ tab, language, onChange }: { tab: HomeTab; language: string; onChange: (tab: HomeTab) => void }) {
  const copy = homeTabsFor(language)
  const toggle = COLLAPSE_COPY[language.slice(0, 2)] ?? COLLAPSE_COPY.en!
  const [collapsed, setCollapsed] = useState(readCollapsed)
  useEffect(() => {
    document.body.classList.toggle('home-tabs-collapsed', collapsed)
    try { localStorage.setItem(COLLAPSED_KEY, collapsed ? '1' : '0') } catch { /* gilt dann nur jetzt */ }
    return () => document.body.classList.remove('home-tabs-collapsed')
  }, [collapsed])
  /*
   * Direkt in <body>: Die Startseite liegt in einem Rahmen mit eigener Ebene (Leuchten,
   * Neuralfeld) — darin hängt `position: fixed` am Rahmen statt am Bildschirm.
   * Gemessen am 30.11.: die Leiste stand bei y = 4230 statt unten.
   */
  return createPortal(
    <nav className={collapsed ? 'home-tabs home-tabs-folded' : 'home-tabs'} aria-label={copy.label}>
      <button
        type="button"
        className="home-tabs-grip"
        aria-expanded={!collapsed}
        aria-label={collapsed ? toggle.show : toggle.hide}
        title={collapsed ? toggle.show : toggle.hide}
        onClick={() => setCollapsed(!collapsed)}
      >
        {/* Ausgeklappt ein kleiner Pfeil nach unten in der Leiste, eingeklappt eine kleine Kapsel mit Pfeil
            nach oben (Nutzer 9.12.2026: keine Lasche, aber erkennbar einklappbar). */}
        <svg className={collapsed ? 'home-tabs-unfold' : 'home-tabs-fold'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={collapsed ? 'M7 14l5-5 5 5' : 'M7 10l5 5 5-5'} />
        </svg>
      </button>
      {!collapsed && ORDER.map(id => (
        <button
          key={id}
          type="button"
          className={id === tab ? 'home-tab home-tab-active' : 'home-tab'}
          aria-current={id === tab ? 'page' : undefined}
          onClick={() => onChange(id)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[id]}</svg>
          <span>{copy[id]}</span>
        </button>
      ))}
    </nav>,
    tabSlot(),
  )
}

export function CoursesHeading({ language }: { language: string }) {
  return <h2 id="home-courses-heading" className="home-section-title">{homeTabsFor(language).courses}</h2>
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


export interface HomeLink {
  kind: MenuIconKind
  label: string
  onClick: () => void
}

function Links({ links }: { links: readonly HomeLink[] }) {
  return <>{links.map(link => (
    <button key={link.kind} type="button" className="home-link" onClick={link.onClick}>
      <MenuIcon kind={link.kind} />
      <span>{link.label}</span>
    </button>
  ))}</>
}

export function PractiseTab({ language, dictionary, challenge, onMethod, openPage }: {
  language: string
  dictionary: Dictionary
  challenge: ReactNode
  onMethod: (id: 'words' | 'numbers' | 'faces' | 'palace' | 'people' | 'math') => void
  openPage: (page: MenuIconKind) => void
}) {
  const copy = homeCopyFor(language)
  const more: HomeLink[] = [
    { kind: 'palace', label: dictionary.palace.heading, onClick: () => openPage('palace') },
    { kind: 'contents', label: dictionary.own.heading, onClick: () => openPage('contents') },
    { kind: 'brainCare', label: brainCareHeading(language), onClick: () => openPage('brainCare') },
  ]
  return <>
    <h2 className="home-section-title">{copy.tabs.practise}</h2>
    <p className="hint">{copy.practise.note}</p>
    {challenge}
    <section className="note" aria-labelledby="practise-method-heading">
      <h2 id="practise-method-heading">{copy.practise.byMethod}</h2>
      <p className="hint">{copy.practise.byMethodNote}</p>
      <div className="note-actions">
        {(['words', 'numbers', 'faces', 'palace', 'people', 'math'] as const).map(id => (
          <button key={id} type="button" className="quiet" onClick={() => onMethod(id)}>{(dictionary.profile.modules as Record<string, string>)[id]}</button>
        ))}
      </div>
    </section>
    <section className="note home-list" aria-labelledby="practise-more-heading">
      <h2 id="practise-more-heading">{copy.practise.more}</h2>
      <Links links={more} />
    </section>
  </>
}

export function MeTab({ language, dictionary, reached, install, support, openPage }: { language: string; dictionary: Dictionary; reached: boolean; install?: string; support?: string; openPage: (page: MenuIconKind) => void }) {
  const copy = homeCopyFor(language)
  const links: HomeLink[] = [
    { kind: 'memories', label: dictionary.memory.heading, onClick: () => openPage('memories') },
    { kind: 'benchmark', label: dictionary.benchmark.heading, onClick: () => openPage('benchmark') },
    { kind: 'habits', label: habitsHeading(language), onClick: () => openPage('habits') },
    { kind: 'profile', label: dictionary.profile.heading, onClick: () => openPage('profile') },
    ...(reached ? [{ kind: 'reached' as const, label: dictionary.achievements.heading, onClick: () => openPage('reached') }] : []),
    { kind: 'coach', label: dictionary.coach.heading, onClick: () => openPage('coach') },
    { kind: 'about', label: dictionary.onboarding.editHeading, onClick: () => openPage('about') },
    ...(install ? [{ kind: 'install' as const, label: install, onClick: () => openPage('install') }] : []),
    ...(support ? [{ kind: 'support' as const, label: support, onClick: () => openPage('support') }] : []),
  ]
  return <>
    <h2 className="home-section-title">{copy.tabs.me}</h2>
    <p className="hint">{copy.me.note}</p>
    <section className="note home-list" aria-label={copy.tabs.me}>
      <Links links={links} />
    </section>
  </>
}
