import { useEffect, useRef, useState } from 'react'

import type { SettingsStore } from '../../core/ports.ts'
import { type Contribution, MILESTONES, readSent, SHARE_ASKED, SHARE_ON, SHARE_SENT } from '../../core/share/contribution.ts'
import { loadContributions } from '../../platform/web/share.ts'
import { SHARE_COPY, shareLanguage } from './shareCopy.ts'
import { takeShareJump } from './shareJump.ts'
import './share.css'

/**
 * Der Schalter „Fortschritt anonym teilen“ unter „Sicherung“ (Nutzer 9.12.2026, Muster freigegeben).
 * Ab Werk aus. Gezeigt wird immer genau das Paket, das hinausginge – berechnet mit derselben Funktion.
 */
export function ShareProgress({ settings, onChange }: { settings: SettingsStore; onChange: () => void }) {
  const lang = shareLanguage()
  const t = SHARE_COPY[lang]!
  const [state, setState] = useState<{ on: boolean; sent: readonly number[]; packets: readonly Contribution[] }>()
  const [touched, setTouched] = useState(false)
  const [failed, setFailed] = useState(false)
  const box = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let alive = true
    void Promise.all([
      settings.read(SHARE_ON).catch(() => undefined), settings.read(SHARE_SENT).catch(() => undefined), loadContributions().catch(() => []),
    ]).then(([on, sent, packets]) => { if (alive) setState({ on: on === true, sent: readSent(sent), packets }) })
    return () => { alive = false }
  }, [settings])

  // Von der Einladung hierher: Der Schalter steht weit unten auf der Seite.
  const ready = state !== undefined
  useEffect(() => {
    if (!ready || !takeShareJump()) return
    box.current?.focus({ preventScroll: true })
    box.current?.closest('.share-progress')?.scrollIntoView({ block: 'start' })
  }, [ready])

  if (state === undefined) return null
  const change = (on: boolean) => {
    setFailed(false)
    // Sofort umschalten – und zurück, falls es sich nicht speichern ließ.
    setState({ ...state, on })
    void Promise.all([settings.write(SHARE_ON, on), settings.write(SHARE_ASKED, true)]).then(() => {
      setTouched(true)
      onChange()
    }, () => {
      setState(state)
      setFailed(true)
    })
  }
  const due = state.packets.filter((packet) => !state.sent.includes(packet.wochen))
  const all = state.sent.length === MILESTONES.length
  const status = all ? t.allSent : state.on ? (due.length > 0 ? t.onDue : t.onWaiting) : touched ? t.offAfter : t.off
  const number = (value: number) => t.of(value.toLocaleString(lang))
  return (
    <div className="wipe share-progress">
      <h2>{t.heading}</h2>
      <p className="hint">{t.note}</p>
      <label className="share-toggle">
        <input ref={box} type="checkbox" checked={state.on} onChange={(event) => change(event.target.checked)} /> {t.toggle}
      </label>
      <p className="hint share-state" role="status">{status}</p>
      {failed && <p className="hint" role="alert">{t.failed}</p>}
      {state.sent.length > 0 && !all && <p className="hint">{t.sent(state.sent.map(t.weeks).join(', '))}</p>}
      {!all && <h3>{t.preview}</h3>}
      {!all && due.length === 0 && <p className="hint">{t.nothing}</p>}
      {due.map((packet) => (
        <dl className="share-values" key={packet.wochen}>
          <div><dt>{t.when}</dt><dd>{t.weeks(packet.wochen)}</dd></div>
          <div><dt>{t.baseline}</dt><dd>{number(packet.anfang)}</dd></div>
          <div><dt>{t.now}</dt><dd>{number(packet.jetzt)}</dd></div>
          <div><dt>{t.training}</dt><dd>{t.groups[packet.training]}</dd></div>
        </dl>
      ))}
      <details className="details">
        <summary>{t.why}</summary>
        <ul>{t.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
      </details>
    </div>
  )
}
