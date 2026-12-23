import '../anitew-first-run.css'

import { GUIDE_DONE_KEY, GUIDE_PENDING_KEY } from './firstRunGuideState.ts'
import { type FirstRunCopy, firstRunCopyFor, refinementCopyFor } from './firstRunLayerCopy.ts'
import { arrowOffset, cardPlace } from './guideArrow.ts'
import { trapFocus } from './focusTrap.ts'

// Die Schlüssel liegen in firstRunGuideState.ts — eine Quelle für dieses
// Modul und coreRitual.ts, damit eine Versionierung nicht an einer der
// beiden Stellen vorbeiläuft.
const GUIDE_DONE = GUIDE_DONE_KEY
const GUIDE_PENDING = GUIDE_PENDING_KEY
let guideOpen = false
let tourIndex = 0
let focusedTarget: Element | undefined
// Nach „Weiter“ scrollt die Seite weich zum nächsten Ziel, und die Karte
// rückt erst danach an ihren Platz. Ein Tipp in dieser Zeit sollte „Weiter“
// treffen und landet sonst in der App dahinter — die Führung wäre vorbei und
// eine fremde Seite offen. Darum zählt ein Tipp neben die Karte erst, wenn sie
// wieder stillsteht.
const SETTLE_MS = 800
let stepShownAt = 0
let releaseFocus = (): void => undefined

function copy(): FirstRunCopy {
  // Alle übersetzten Sprachen aus einer Quelle (firstRunLayerCopy) — das
  // binäre de/en hinterließ bei fr/es/it/pt englische Einbauten unter
  // richtig markierter Sprache (gemessen 30.08., fr-FR-Erstbesuch).
  return firstRunCopyFor(document.documentElement.lang)
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Die Einführung ist reine Experience. Training und Daten dürfen nie
    // davon abhängen, ob localStorage in diesem Browser verfügbar ist.
  }
}

function node<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)
  if (className !== undefined) element.className = className
  return element
}

/*
 * Hell oder dunkel schon beim allerersten Start (Nutzer 13.12.2026: „rechts oben ganz kleines Symbol zum
 * Switchen in den Hellmodus, wenn man will“). Dieselbe Ablage wie die Wahl unter „Darstellung“
 * (experienceRefinement), damit beide immer dasselbe zeigen.
 */
const THEME_KEY = 'anitew.theme.v1'
function shownTheme(): 'light' | 'dark' {
  const theme = document.documentElement.dataset.anitewTheme
  if (theme === 'light' || theme === 'dark') return theme
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
function labelThemeToggle(button: HTMLButtonElement): void {
  const t = refinementCopyFor(document.documentElement.lang)
  const next = shownTheme() === 'light' ? 'dark' : 'light'
  const symbol = next === 'light' ? '☀︎' : '☾'
  const label = `${t.appearance}: ${t.themes[next]}`
  // Nur bei echter Änderung schreiben: Der Beobachter unten ruft hierher zurück, jede Änderung wäre ein neuer Anlass.
  if (button.textContent !== symbol) button.textContent = symbol
  if (button.getAttribute('aria-label') !== label) {
    button.setAttribute('aria-label', label)
    button.title = label
  }
}
function addWelcomeThemeToggle(): void {
  if (document.querySelector('.first-run-theme') !== null) return
  const button = node('button', 'first-run-theme')
  button.type = 'button'
  labelThemeToggle(button)
  button.addEventListener('click', () => {
    const next = shownTheme() === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.anitewTheme = next
    write(THEME_KEY, next)
    labelThemeToggle(button)
  })
  document.querySelector('.onboarding')?.append(button)
}

function enhanceWelcome(): void {
  // Nur auf dem Willkommensbildschirm; danach steht die Wahl unter „Darstellung“.
  const welcomeShown = document.querySelector('.onboarding .arrival-begin') !== null
  if (!welcomeShown) document.querySelector('.first-run-theme')?.remove()
  else {
    addWelcomeThemeToggle()
    const toggle = document.querySelector<HTMLButtonElement>('.first-run-theme')
    if (toggle !== null) labelThemeToggle(toggle)
  }

  const begin = document.querySelector<HTMLButtonElement>('.onboarding .arrival-begin')
  if (begin === null) return
  const arrival = begin.closest<HTMLElement>('.arrival')
  if (arrival === null || arrival.dataset.firstRunRefined === 'true') return
  arrival.dataset.firstRunRefined = 'true'

  if (read(GUIDE_DONE) !== '1') write(GUIDE_PENDING, '1')

  const t = copy()
  const greeting = document.querySelector<HTMLElement>('.onboarding .brand .greeting')
  if (greeting !== null) greeting.textContent = t.slogan

  const brand = document.querySelector<HTMLElement>('.onboarding .brand')
  if (brand !== null && brand.querySelector('.first-run-philosophy') === null) {
    const philosophy = node('p', 'first-run-philosophy')
    philosophy.textContent = t.philosophy
    brand.append(philosophy)
  }

  const note = arrival.querySelector<HTMLElement>('.arrival-note')
  if (note !== null) note.textContent = t.intro

  const adaptive = node('p', 'first-run-adaptive')
  adaptive.textContent = t.adaptive

  const heading = node('p', 'first-run-different')
  heading.textContent = t.different

  const highlights = node('div', 'first-run-highlights')
  t.highlights.forEach((highlight) => {
    const item = node('article', 'first-run-highlight')
    const dot = node('span', 'first-run-highlight-dot')
    dot.setAttribute('aria-hidden', 'true')
    const title = node('strong')
    title.textContent = highlight.title
    const body = node('p')
    body.textContent = highlight.body
    item.append(dot, title, body)
    highlights.append(item)
  })

  const trust = node('p', 'first-run-trust')
  trust.textContent = t.trust

  const questions = node('p', 'first-run-questions')
  questions.textContent = t.questions

  const actions = arrival.querySelector<HTMLElement>('.arrival-actions')
  if (actions !== null) {
    arrival.insertBefore(adaptive, actions)
    arrival.insertBefore(heading, actions)
    arrival.insertBefore(highlights, actions)
    arrival.insertBefore(trust, actions)
    arrival.insertBefore(questions, actions)
  }

  const beginLabel = begin.querySelector<HTMLElement>('.start-label')
  if (beginLabel !== null) beginLabel.textContent = t.begin

  const direct = actions?.querySelector<HTMLButtonElement>('.quiet:not(.arrival-next)')
  if (direct !== null && direct !== undefined) direct.textContent = t.direct
}

function enhanceLesson(): void {
  const lesson = document.querySelector<HTMLElement>('.session .lesson')
  if (lesson === null || lesson.dataset.readingControl === 'true') return
  const card = lesson.querySelector<HTMLButtonElement>('.lesson-card')
  if (card === null) return

  lesson.dataset.readingControl = 'true'
  card.tabIndex = -1
  card.setAttribute('aria-disabled', 'true')

  const button = node('button', 'lesson-continue')
  button.type = 'button'
  button.textContent = copy().lessonContinue
  button.addEventListener('click', () => card.click(), { once: true })
  lesson.append(button)
}

/*
 * Ein Pfeil zeigt auf die genaue Stelle (Nutzer 13.12.2026: „wie bei Ganewa einen Pfeil … der die genaue
 * Stelle zeigt“). Die Karte rückt über oder unter das erklärte Element und richtet ihre Spitze auf dessen
 * Mitte; auf breiten Bildschirmen steht sie neben einem schmalen, hohen Element. Ohne Ziel bleibt sie unten.
 */
function placeCard(): void {
  const card = document.querySelector<HTMLElement>('.first-run-guide-card')
  const arrow = card?.querySelector<HTMLElement>('.first-run-guide-arrow')
  if (card === null || card === undefined || arrow === null || arrow === undefined) return
  const target = focusedTarget instanceof HTMLElement ? focusedTarget.getBoundingClientRect() : undefined
  const guide = card.closest<HTMLElement>('.first-run-guide')
  const frame = guide?.querySelector<HTMLElement>('.first-run-guide-frame')
  if (target === undefined || target.width < 4 || target.height < 4) {
    card.removeAttribute('data-side')
    card.style.cssText = ''
    arrow.hidden = true
    guide?.classList.remove('first-run-guide-framed')
    return
  }
  /*
   * Der Rahmen lässt die gemeinte Stelle klar und hell, alles andere dunkel (wie Ganewa). Vorher lag
   * der Schleier samt Unschärfe auch über dem Ziel: Das Hervorheben kam gegen ihn nicht an.
   */
  if (frame !== null && frame !== undefined) {
    const pad = 6
    const left = Math.max(4, target.left - pad)
    const top = Math.max(4, target.top - pad)
    Object.assign(frame.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${Math.min(window.innerWidth - 4, target.right + pad) - left}px`,
      height: `${Math.min(window.innerHeight - 4, target.bottom + pad) - top}px`,
    })
    guide?.classList.add('first-run-guide-framed')
  }
  const view = { width: window.innerWidth, height: window.innerHeight }
  const place = cardPlace(target, view, { width: 620, height: Math.max(150, Math.round(card.offsetHeight) || 190) })
  card.dataset.side = place.side
  Object.assign(card.style, { left: `${place.left}px`, right: 'auto', width: `${place.width}px`, margin: '0', top: `${place.top}px`, bottom: 'auto' })
  arrow.hidden = false
  const box = card.getBoundingClientRect()
  if (place.side === 'right') {
    arrow.style.left = ''
    arrow.style.top = `${arrowOffset(target.top + target.height / 2, box.top + card.clientTop, card.clientHeight)}px`
  } else {
    arrow.style.top = ''
    arrow.style.left = `${arrowOffset(target.left + target.width / 2, box.left + card.clientLeft, card.clientWidth)}px`
  }
}

let placing = 0
function placeSoon(): void {
  cancelAnimationFrame(placing)
  placing = requestAnimationFrame(() => {
    if (guideOpen) placeCard()
  })
}

function clearFocus(): void {
  focusedTarget?.classList.remove('first-run-focus')
  focusedTarget = undefined
}

function closeGuide(markDone: boolean): void {
  clearFocus()
  document.querySelector('.first-run-guide')?.remove()
  if (guideOpen) releaseFocus()
  releaseFocus = () => undefined
  guideOpen = false
  if (markDone) {
    write(GUIDE_DONE, '1')
    write(GUIDE_PENDING, '0')
  }
}

function showTourStep(guide: HTMLElement): void {
  clearFocus()
  const t = copy()
  const step = t.tour[tourIndex]
  if (step === undefined) {
    closeGuide(true)
    return
  }

  // Nur nach „Weiter“ wandert die Karte; der erste Schritt lässt Tipps sofort durch.
  stepShownAt = tourIndex > 0 ? performance.now() : 0
  const target = document.querySelector(step.selector)
  if (target instanceof HTMLElement) {
    focusedTarget = target
    target.classList.add('first-run-focus')
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
      inline: 'center',
    })
  }

  const title = guide.querySelector<HTMLElement>('.first-run-guide-title')
  const body = guide.querySelector<HTMLElement>('.first-run-guide-body')
  const counter = guide.querySelector<HTMLElement>('.first-run-guide-counter')
  const next = guide.querySelector<HTMLButtonElement>('.first-run-guide-next')
  if (title !== null) title.textContent = step.title
  if (body !== null) body.textContent = step.body
  if (counter !== null) counter.textContent = `${tourIndex + 1} / ${t.tour.length}`
  if (next !== null) next.textContent = tourIndex + 1 === t.tour.length ? t.done : t.next
  placeSoon()
  // Das sanfte Scrollen dauert etwas; danach noch einmal genau ausrichten.
  window.setTimeout(placeSoon, 450)
}

function startGuide(): void {
  if (guideOpen || read(GUIDE_DONE) === '1' || read(GUIDE_PENDING) !== '1') return
  if (document.querySelector('.onboarding, .session, .page') !== null) return
  if (document.querySelector('.hamburger') === null || document.querySelector('.start') === null) return

  guideOpen = true
  tourIndex = 0
  const t = copy()
  const guide = node('section', 'first-run-guide')
  guide.setAttribute('role', 'dialog')
  guide.setAttribute('aria-modal', 'true')
  guide.setAttribute('aria-label', t.guideLabel)

  const veil = node('div', 'first-run-guide-veil')
  veil.setAttribute('aria-hidden', 'true')
  const card = node('div', 'first-run-guide-card')
  const counter = node('p', 'first-run-guide-counter')
  const title = node('h2', 'first-run-guide-title')
  const body = node('p', 'first-run-guide-body')
  const actions = node('div', 'first-run-guide-actions')
  const skip = node('button', 'first-run-guide-skip')
  skip.type = 'button'
  skip.textContent = t.skip
  skip.addEventListener('click', () => closeGuide(true))
  const next = node('button', 'first-run-guide-next')
  next.type = 'button'
  next.addEventListener('click', () => {
    if (tourIndex + 1 >= t.tour.length) {
      closeGuide(true)
      return
    }
    tourIndex += 1
    showTourStep(guide)
  })

  actions.append(skip, next)
  const arrow = node('span', 'first-run-guide-arrow')
  arrow.setAttribute('aria-hidden', 'true')
  card.append(counter, title, body, actions, arrow)
  const frame = node('div', 'first-run-guide-frame')
  frame.setAttribute('aria-hidden', 'true')
  guide.append(veil, frame, card)
  document.body.append(guide)
  showTourStep(guide)
  next.focus({ preventScroll: true })
  releaseFocus = trapFocus(guide, { onEscape: () => closeGuide(true), initial: () => next })
}

window.addEventListener('resize', placeSoon)
window.addEventListener('scroll', placeSoon, { passive: true })

function refresh(): void {
  enhanceWelcome()
  enhanceLesson()
  startGuide()
}

refresh()
const root = document.getElementById('root') ?? document.body
const observer = new MutationObserver(refresh)
observer.observe(root, { childList: true, subtree: true })

// Die Führung ist ein Angebot, kein Modus, der die App sperrt. Wer statt
// „Weiter“ direkt einen echten Teil von ANITEW antippt, hat damit ebenfalls
// entschieden, dass er genug gesehen hat. Der Klick selbst läuft danach ganz
// normal weiter; nur die Erklärung räumt ihren Platz.
document.addEventListener(
  'click',
  (event) => {
    if (!guideOpen) return
    const target = event.target
    if (!(target instanceof Element)) return
    if (target.closest('.first-run-guide-card') !== null) return
    if (performance.now() - stepShownAt < SETTLE_MS) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    closeGuide(true)
  },
  true,
)

window.addEventListener(
  'pagehide',
  () => {
    observer.disconnect()
    closeGuide(false)
  },
  { once: true },
)
