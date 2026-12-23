import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type { SettingsStore } from '../../core/ports.ts'
import { offersStop, readPrompt, shouldAsk, shown, SHARE_PROMPT, type PromptLog } from '../../core/share/askShare.ts'
import { MILESTONES, readSent, SHARE_ASKED, SHARE_ON, SHARE_SENT } from '../../core/share/contribution.ts'
import { firstRunGuidePending } from '../firstRunGuideState.ts'
import { SHARE_COPY, shareLanguage } from './shareCopy.ts'
import { trapFocus } from '../focusTrap.ts'
import './share.css'

/** Nur ein Test, der das Fenster prüft, sieht es im Testbrowser – sonst stünde es vor jedem anderen Test. */
const TEST_FLAG = 'anitew.test.share-ask'
const quietForTests = () => {
  try { return navigator.webdriver && window.localStorage.getItem(TEST_FLAG) !== '1' } catch { return true }
}
/** Erst, wenn die Einführung vorbei ist und nichts anderes offen steht. */
const busy = () => firstRunGuidePending() || document.querySelector('.first-run-guide, .search-veil, [aria-modal="true"]') !== null

/**
 * Die Frage nach „Fortschritt anonym teilen“ als Fenster (Nutzer 14.12.2026): nach der Einrichtung,
 * dann alle 15 Tage, ab dem dritten Mal mit „Nicht mehr fragen“. Nur „Ja“ schaltet das Teilen ein.
 */
export function ShareAsk({ settings, now }: { settings: SettingsStore; now: () => number }) {
  const t = SHARE_COPY[shareLanguage()]!
  const [log, setLog] = useState<PromptLog>()
  const [stop, setStop] = useState(false)
  useEffect(() => {
    if (quietForTests()) return
    let alive = true
    let timer = 0
    void Promise.all([settings.read(SHARE_ON), settings.read(SHARE_ASKED), settings.read(SHARE_SENT), settings.read(SHARE_PROMPT)])
      .then(([on, asked, sent, prompt]) => {
        const before = readPrompt(prompt)
        if (!alive || !shouldAsk({ on, asked, allSent: readSent(sent).length === MILESTONES.length, log: before, now: now() })) return
        let calm = 0
        const look = () => {
          if (!alive) return
          calm = busy() ? 0 : calm + 1
          if (calm < 2) { timer = window.setTimeout(look, 800); return }
          setLog(before)
          // Gleich beim Zeigen zählen: Wer neu lädt, wird nicht sofort noch einmal gefragt.
          void settings.write(SHARE_PROMPT, shown(before, now())).catch(() => undefined)
        }
        timer = window.setTimeout(look, 800)
      }, () => undefined)
    return () => { alive = false; window.clearTimeout(timer) }
  }, [settings, now])
  const dialog = useRef<HTMLElement>(null)
  const open = log !== undefined
  useEffect(() => {
    if (!open || dialog.current === null) return
    return trapFocus(dialog.current)
  }, [open])
  useEffect(() => {
    if (log === undefined) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') setLog(undefined) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [log])
  if (log === undefined) return null
  const yes = () => {
    void Promise.all([settings.write(SHARE_ON, true), settings.write(SHARE_ASKED, true)]).catch(() => undefined)
    setLog(undefined)
  }
  const later = () => {
    if (stop) void settings.write(SHARE_ASKED, true).catch(() => undefined)
    setLog(undefined)
  }
  // Direkt an <body>: Die Startseite ist verschoben eingebaut, ein festes Fenster darin säße mitten auf der langen Seite.
  return createPortal(
    <div className="share-ask-veil">
      <section ref={dialog} className="share-ask" role="dialog" aria-modal="true" aria-labelledby="share-ask-title">
        <h2 id="share-ask-title">{t.askTitle}</h2>
        <p>{t.askText}</p>
        <details className="details">
          <summary>{t.why}</summary>
          <ul>{t.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
        </details>
        {offersStop(log) && (
          <label className="share-toggle share-ask-stop">
            <input type="checkbox" checked={stop} onChange={(event) => setStop(event.target.checked)} /> {t.stop}
          </label>
        )}
        <div className="note-actions">
          <button type="button" className="quiet sync-run" onClick={yes}>{t.yes}</button>
          <button type="button" className="quiet" onClick={later}>{t.later}</button>
        </div>
      </section>
    </div>,
    document.body,
  )
}

/** Der Schalter in den Einstellungen: ab Werk an. Aus heißt dasselbe wie „Nicht mehr fragen“. */
export function ShareAskSetting({ settings }: { settings: SettingsStore }) {
  const t = SHARE_COPY[shareLanguage()]!
  const [asking, setAsking] = useState<boolean>()
  useEffect(() => {
    let alive = true
    void settings.read(SHARE_ASKED).then((asked) => { if (alive) setAsking(asked !== true) }, () => undefined)
    return () => { alive = false }
  }, [settings])
  if (asking === undefined) return null
  const change = (next: boolean) => {
    setAsking(next)
    void settings.write(SHARE_ASKED, !next).catch(() => setAsking(!next))
  }
  return (
    <div className="share-ask-setting">
      <label className="share-toggle">
        <input type="checkbox" checked={asking} onChange={(event) => change(event.target.checked)} /> {t.askSetting}
      </label>
      <p className="hint">{t.askSettingNote}</p>
    </div>
  )
}
