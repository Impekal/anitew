import './search.css'
import { useEffect, useMemo, useRef, useState } from 'react'

import type { CourseId } from '../../core/courses/progress.ts'
import { loadMemoryGraph } from '../../data/memoryStore.ts'
import type { Dictionary } from '../../i18n/index.ts'
import { readingCourses } from '../../i18n/courses.ts'
import { courseLanguage } from '../../i18n/courseUi.ts'
import { helpCopyFor } from '../../i18n/helpCopy.ts'
import { brainCareHeading } from '../brainCareHeading.ts'
import { habitsHeading } from '../habitsHeading.ts'
import { faqHeading, helpHeading } from '../helpHeadings.ts'
import { MenuIcon, type MenuIconKind } from '../MenuIcon.tsx'
import { supportHeading } from '../support/supportHeading.ts'
import { PAGE_KEYWORDS, search, type SearchEntry, type SearchHit } from './searchModel.ts'
import { searchCopyFor } from './searchCopy.ts'
import { trapFocus } from '../focusTrap.ts'

/**
 * Die Suche (Nutzer 2.12.2026: „jederzeit alles in der App suchen … wie bei AKIYES und Ganewa“).
 *
 * Wie in Ganewa ein Fenster aus der Kopfzeile: tippen, Treffer gruppiert (Seiten, Kurse, Hilfe,
 * Fragen & Antworten, deine Erinnerungen), ohne Eingabe die häufigsten Ziele. Wie in AKIYES führt
 * ein Treffer direkt zur Stelle und rahmt sie kurz ein. Alles ohne Netz.
 */
export function SearchDialog({ language, dictionary, onClose, onPage, onCourse }: {
  language: string
  dictionary: Dictionary
  onClose: () => void
  onPage: (page: MenuIconKind, mark?: string) => void
  onCourse: (course: CourseId) => void
}) {
  const copy = searchCopyFor(language)
  const [query, setQuery] = useState('')
  const [memories, setMemories] = useState<SearchEntry[]>([])
  const input = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLElement>(null)
  useEffect(() => (dialog.current === null ? undefined : trapFocus(dialog.current)), [])

  useEffect(() => {
    input.current?.focus()
    let active = true
    void loadMemoryGraph().then((graph) => {
      if (active) setMemories(graph.nodes.map((node) => ({ kind: 'memory', target: 'memories', label: node.label, detail: node.detail, mark: node.label })))
    }, () => undefined)
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { active = false; window.removeEventListener('keydown', onKey) }
  }, [onClose])

  const pages = useMemo<SearchEntry[]>(() => {
    const labels: [MenuIconKind, string][] = [
      ['learn', dictionary.learn.heading], ['benchmark', dictionary.benchmark.heading], ['coach', dictionary.coach.heading],
      ['memories', dictionary.memory.heading], ['contents', dictionary.own.heading], ['profile', dictionary.profile.heading],
      ['palace', dictionary.palace.heading], ['about', dictionary.onboarding.editHeading], ['brainCare', brainCareHeading(language)],
      ['habits', habitsHeading(language)], ['help', helpHeading(language)], ['faq', faqHeading(language)],
      ['science', dictionary.science.heading], ['reminder', dictionary.reminder.heading], ['install', dictionary.install.app],
      ['privacy', dictionary.privacy.heading], ['backup', dictionary.backup.heading], ['sync', dictionary.sync.heading],
      ['check', dictionary.check.heading], ['settings', dictionary.settings.heading], ['support', supportHeading(language)],
    ]
    return labels.map(([id, label]) => ({ kind: 'page', target: id, label, keywords: PAGE_KEYWORDS[id] }))
  }, [dictionary, language])

  const content = useMemo<SearchEntry[]>(() => {
    const help = helpCopyFor(language)
    const courses = readingCourses[courseLanguage(language)]
    return [
      ...courses.map((course): SearchEntry => ({ kind: 'course', target: course.id, label: course.title, detail: course.purpose, keywords: course.steps.join(' ') })),
      ...help.sections.flatMap((section) => section.items.map((item): SearchEntry => ({ kind: 'help', target: 'help', label: item.title, detail: section.title, keywords: item.body, mark: item.title }))),
      ...help.groups.flatMap((group) => group.entries.map((entry): SearchEntry => ({ kind: 'faq', target: 'faq', label: entry.q, detail: group.title, keywords: entry.a, mark: entry.q }))),
    ]
  }, [language])

  const found = useMemo(() => search(query, [...pages, ...content, ...memories]), [query, pages, content, memories])
  const start = pages.filter((page) => ['learn', 'benchmark', 'coach', 'memories', 'help'].includes(page.target))

  const go = (hit: SearchEntry) => {
    onClose()
    if (hit.kind === 'course') onCourse(hit.target as CourseId)
    else onPage(hit.target as MenuIconKind, hit.mark)
  }
  const row = (hit: SearchEntry, index: number) => <li key={`${hit.kind}-${hit.target}-${index}`}>
    <button type="button" className="search-row" onClick={() => go(hit)}>
      {hit.kind === 'page' ? <MenuIcon kind={hit.target as MenuIconKind} /> : <span className="search-mark" aria-hidden="true">{
        hit.kind === 'course' ? '▸' : hit.kind === 'memory' ? '◆' : '?'}</span>}
      <span className="search-text"><strong>{hit.label}</strong>{hit.detail && <small>{hit.detail}</small>}</span>
    </button>
  </li>

  return <div className="search-veil" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section ref={dialog} className="search-dialog" role="dialog" aria-modal="true" aria-label={copy.open}>
      <form className="search-bar" role="search" onSubmit={(event) => {
        event.preventDefault()
        const first = found.groups[0]?.[1][0]
        if (first) go(first)
      }}>
        <input ref={input} type="search" className="search-input" value={query} placeholder={copy.placeholder} aria-label={copy.open}
          autoComplete="off" enterKeyHint="go" onChange={(event) => setQuery(event.target.value)} />
        <button type="button" className="quiet search-close" onClick={onClose} aria-label={copy.close}>×</button>
      </form>
      <div className="search-results">
        {!found.query && <><h3>{copy.start}</h3><ul>{start.map(row)}</ul></>}
        {found.query && found.groups.length === 0 && <p className="hint">{copy.none}</p>}
        {found.groups.map(([kind, hits]) => <div key={kind} className={`search-group search-group-${kind}`}>
          <h3>{copy[kind]}</h3>
          <ul>{hits.map((hit: SearchHit, index) => row(hit, index))}</ul>
        </div>)}
      </div>
    </section>
  </div>
}

/**
 * Zur Stelle führen und sie kurz rahmen (wie AKIYES): Wartet, bis die Seite den Text zeigt, öffnet
 * ein zugeklapptes `<details>` darum, rollt hin und rahmt sie zweieinhalb Sekunden.
 */
export function markOnPage(text: string): void {
  const wanted = text.replace(/\s+/g, ' ').trim()
  let tries = 0
  const find = () => {
    const candidates = document.querySelectorAll<HTMLElement>('.page-body h2, .page-body h3, .page-body h4, .page-body summary, .page-body dt, .page-body strong, .page-body button, .page-body li, .page-body p')
    const element = [...candidates].find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').trim() === wanted)
    if (!element) {
      if ((tries += 1) < 40) window.setTimeout(find, 75)
      return
    }
    const details = element.closest('details')
    if (details && !details.open) details.open = true
    element.scrollIntoView({ block: 'center' })
    element.classList.add('search-hit')
    window.setTimeout(() => element.classList.remove('search-hit'), 2500)
  }
  find()
}
