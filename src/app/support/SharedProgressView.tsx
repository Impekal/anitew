import { useEffect, useRef, useState } from 'react'

import { MILESTONES, type Milestone, type SharedProgress } from '../../core/share/contribution.ts'
import { resetSharedProgress, sharedProgress } from '../../platform/web/support.ts'
import { errorText, text } from './AdminPanel.tsx'
import type { AdminKey } from './adminCopy.ts'

/**
 * „Geteilter Fortschritt“ in der Verwaltung (Nutzer 9.12.2026: „CEO kann das natürlich
 * zurücksetzen/löschen“). Der Server gibt nur freigegebene Summen heraus; hier wird nichts gerechnet,
 * nur gezeigt – samt dem Satz, dass es kein Nachweis ist.
 */
export function SharedProgressView() {
  const [data, setData] = useState<SharedProgress>()
  const [weeks, setWeeks] = useState<Milestone>(4)
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const cancel = useRef<HTMLButtonElement>(null)
  useEffect(() => { void sharedProgress().then(setData, (error) => setFailure(errorText(error))) }, [])
  useEffect(() => { if (asking) cancel.current?.focus() }, [asking])

  const lang = document.documentElement.lang || 'de'
  const one = (value: number) => value.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const signed = (value: number) => value.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' })
  const fill = (key: AdminKey, values: Record<string, string>) => text(key).replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? '')
  const reset = async () => {
    setBusy(true)
    setFailure('')
    try {
      setData(await resetSharedProgress())
      setAsking(false)
    } catch (error) { setFailure(errorText(error)) } finally { setBusy(false) }
  }

  const s = data?.[weeks]
  return <div className="admin-progress">
    <h3>{text('verw.fs_titel')}</h3>
    {failure && <p className="coach-failure" role="alert">{failure}</p>}
    {data !== undefined && <>
      <div className="admin-tabs">
        {MILESTONES.map((n) => <button key={n} type="button" className="quiet" aria-pressed={weeks === n} onClick={() => setWeeks(n)}>
          {fill('verw.fs_wochen', { n: String(n) })}
        </button>)}
      </div>
      {s ? <>
        <p className="admin-progress-big">{fill('verw.fs_woerter', { n: signed(s.diff) })}</p>
        <p className="hint">{fill('verw.fs_zeile', { a: one(s.anfang), b: one(s.jetzt), von: signed(s.von), bis: signed(s.bis), n: String(s.n) })}</p>
        <h4>{text('verw.fs_verteilung')}</h4>
        <div className="admin-progress-stack" aria-hidden="true">
          {(['mehr', 'gleich', 'weniger'] as const).map((part) => <i key={part} data-part={part} style={{ flex: s[part] }} />)}
        </div>
        <ul className="admin-progress-key">
          {(['mehr', 'gleich', 'weniger'] as const).map((part) => <li key={part}><i data-part={part} aria-hidden="true" />{text(`verw.fs_${part}`)}: {Math.round(s[part] * 100)} %</li>)}
        </ul>
        <h4>{text('verw.fs_training')}</h4>
        {s.gruppen ? <dl className="admin-progress-groups">
          {s.gruppen.map((group, index) => <div key={index}>
            <dt>{text(`verw.fs_gruppe${index as 0 | 1 | 2}`)}</dt>
            <dd>{fill('verw.fs_gruppe', { d: signed(group.diff), n: String(group.n) })}</dd>
          </div>)}
        </dl> : <p className="hint">{text('verw.fs_gruppen_fehlen')}</p>}
        <p className="hint">{text('verw.fs_kein_nachweis')}</p>
      </> : <>
        <p>{text('verw.fs_wenige')}</p>
        <p className="hint">{text('verw.fs_wenige_hinweis')}</p>
      </>}
      {data.seit > 0 && <p className="hint" role="status">{fill('verw.fs_seit', { tag: new Date(data.seit).toLocaleDateString(lang) })}</p>}
      {asking ? <div role="alertdialog" aria-labelledby="admin-reset-title" className="admin-progress-reset"
        onKeyDown={(event) => { if (event.key === 'Escape') setAsking(false) }}>
        <h4 id="admin-reset-title">{text('verw.fs_frage')}</h4>
        <p className="hint">{text('verw.fs_frage_hinweis')}</p>
        <div className="admin-actions">
          <button ref={cancel} type="button" className="quiet" onClick={() => setAsking(false)}>{text('verw.fs_abbrechen')}</button>
          <button type="button" className="quiet admin-progress-wipe" disabled={busy} onClick={() => void reset()}>{text('verw.fs_endgueltig')}</button>
        </div>
      </div> : <div className="admin-progress-reset">
        <button type="button" className="quiet" onClick={() => { setFailure(''); setAsking(true) }}>{text('verw.fs_loeschen')}</button>
      </div>}
    </>}
  </div>
}
