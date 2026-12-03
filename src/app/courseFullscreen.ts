/**
 * Kursvideos am Handy wie bei AKIYES (Nutzer 3.12.2026: „zwischen quer und hochformat switchen und
 * bei Querformat sowie Vollbild bitte wirklich vollbild wie bei AKIYES. Erst wenn man erneut darauf
 * drückt, werden Button und Leiste gezeigt“).
 *
 * Vollbild heißt hier: Die Bühne füllt den Bildschirm, alles andere ist unsichtbar (wie AKIYES’
 * Ersatz-Vollbild). Das geht auf jedem Handy gleich – auch auf dem iPhone, das kein Element-Vollbild
 * kennt – und es überlebt den Wechsel zur nächsten Lektion, bei dem der Player neu entsteht: Ein
 * echtes Element-Vollbild bräuchte dafür jedes Mal einen neuen Fingertipp.
 *
 * Quer: Hält man das Handy hochkant, dreht sich die Bühne um 90°. Dreht man das Handy, folgt sie.
 */
import { useEffect, useRef, useState } from 'react'

/** Wie lange Knöpfe und Leiste nach einem Tippen bleiben, solange das Video läuft. */
export const CONTROLS_VISIBLE_MS = 3000
const HTML_CLASS = 'course-fullscreen-active'
const AUTOPLAY_KEY = 'anitew.course.autoplay'

/* Über den Wechsel der Lektion hinweg (der Player entsteht dabei neu). */
let keepFullscreen = false
let keepLandscape = true
let startNext = false
/** Wer das Vollbild selbst verlässt, wird in dieser Sitzung nicht wieder hineingeholt (wie AKIYES). */
let userLeft = false

/** Die nächste Lektion soll gleich spielen (Autoplay oder „Nächste“ während der Wiedergabe). */
export function playNextOnArrival(): void { startNext = true }
export function takePlayNext(): boolean { const value = startNext; startNext = false; return value }

export function readAutoplay(): boolean {
  try { return localStorage.getItem(AUTOPLAY_KEY) === '1' } catch { return false }
}
export function writeAutoplay(on: boolean): void {
  try { localStorage.setItem(AUTOPLAY_KEY, on ? '1' : '0') } catch { /* gilt dann nur jetzt */ }
}

export function isPhone(): boolean {
  if (location.search.includes('handy=1')) return true
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false
  return coarse && Math.min(window.innerWidth, window.innerHeight) < 600
}

const portraitWindow = () => window.innerHeight > window.innerWidth

export function useCourseFullscreen(player: { current: HTMLMediaElement | null }, active: boolean) {
  const [full, setFull] = useState(() => active && keepFullscreen)
  const [landscape, setLandscape] = useState(keepLandscape)
  const [portrait, setPortrait] = useState(portraitWindow)
  const [controls, setControls] = useState(true)
  const timer = useRef<number | null>(null)

  // Der neue Player der nächsten Lektion wird erst „aktiv“, wenn seine Einstellungen gelesen sind –
  // dann geht er wieder ins Vollbild, wenn man darin war. Wechselt man zum Lesen, endet es.
  useEffect(() => {
    if (active && keepFullscreen && !full) setFull(true)
    if (!active && full) { keepFullscreen = false; setFull(false) }
  }, [active, full])
  useEffect(() => {
    /*
     * Eine beendete Öffnungs-Animation mit `forwards` (main.page: living-page-open) hält ihren
     * Transform fest – damit wäre `main` der Rahmen für „fixed“ und die Bühne läge mitten in der
     * Seite (gemessen 3.12.2026: 958 px über dem Bildschirm). Beendete Animationen der Vorfahren
     * werden deshalb aufgehoben; sie sind ohnehin vorbei.
     */
    if (full) for (let node = player.current?.parentElement ?? null; node !== null; node = node.parentElement) {
      for (const animation of node.getAnimations?.() ?? []) if (animation.playState === 'finished') animation.cancel()
    }
    document.documentElement.classList.toggle(HTML_CLASS, full)
    return () => document.documentElement.classList.remove(HTML_CLASS)
  }, [full])
  // Beim Eintritt: nur das Bild. Beim Verlassen: alles wieder da.
  useEffect(() => {
    setControls(!full)
    return () => { if (timer.current !== null) window.clearTimeout(timer.current) }
  }, [full])
  // Dreht jemand das Handy im Vollbild, bekommt das Video diese Lage.
  useEffect(() => {
    let last = portraitWindow()
    const resize = () => {
      const now = portraitWindow()
      setPortrait(now)
      if (now === last) return
      last = now
      if (keepFullscreen) { keepLandscape = !now; setLandscape(!now) }
    }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  function hideLater() {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      timer.current = null
      const media = player.current
      if (media && !media.paused && !media.ended) setControls(false)
    }, CONTROLS_VISIBLE_MS)
  }
  function enter() { keepFullscreen = true; setFull(true) }
  function exit() { keepFullscreen = false; userLeft = true; setFull(false) }
  /** Die Übung beginnt: zurück auf die Seite, ohne dass es als „selbst verlassen“ zählt. */
  function release() { keepFullscreen = false; setFull(false) }
  /** Am Handy beim Abspielen gleich ins Vollbild – außer man hat es selbst verlassen. */
  function enterOnPhone() { if (!userLeft && !full && isPhone()) enter() }
  function toggleOrientation() { keepLandscape = !landscape; setLandscape(!landscape); hideLater() }
  /** Das erste Tippen zeigt nur – die Knöpfe sind bis dahin nicht drückbar. */
  function reveal(event: { type: string; pointerType?: string }) {
    if (!full) return
    if (event.type === 'pointermove' && event.pointerType !== 'mouse') return
    if (!controls) setControls(true)
    hideLater()
  }
  const rotated = full && landscape === portrait
  return { full, landscape, controls, rotated, enter, enterOnPhone, exit, release, toggleOrientation, reveal, hideLater, showControls: () => setControls(true) }
}
