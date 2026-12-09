import { useEffect, useState } from 'react'

import type { SettingsStore } from '../../core/ports.ts'
import { readSent, SHARE_ASKED, SHARE_ON, SHARE_SENT } from '../../core/share/contribution.ts'
import { loadContributions } from '../../platform/web/share.ts'
import { SHARE_COPY, shareLanguage } from './shareCopy.ts'
import { wantShareJump } from './shareJump.ts'

/**
 * Die Einladung auf der Seite „Messung“ – erst, wenn es etwas beizutragen gibt (dritte fertige Messung,
 * frühestens nach vier Wochen), und nur, bis sie einmal beantwortet ist. Kein Fenster, kein Nachhaken.
 */
export function ShareInvite({ settings, onLook }: { settings: SettingsStore; onLook: () => void }) {
  const t = SHARE_COPY[shareLanguage()]!
  const [step, setStep] = useState<'hidden' | 'ask' | 'declined'>('hidden')
  useEffect(() => {
    let alive = true
    void Promise.all([settings.read(SHARE_ASKED), settings.read(SHARE_ON), settings.read(SHARE_SENT), loadContributions()])
      .then(([asked, on, sent, packets]) => {
        if (alive && asked !== true && on !== true && readSent(sent).length === 0 && packets.length > 0) setStep('ask')
      }, () => undefined)
    return () => { alive = false }
  }, [settings])
  if (step === 'hidden') return null
  if (step === 'declined') return <p className="hint" role="status">{t.never}</p>
  const answer = () => void settings.write(SHARE_ASKED, true).catch(() => undefined)
  return (
    <section className="note share-invite">
      <h2>{t.inviteTitle}</h2>
      <p>{t.inviteText}</p>
      <div className="note-actions">
        <button type="button" className="quiet" onClick={() => { answer(); wantShareJump(); onLook() }}>{t.look}</button>
        <button type="button" className="quiet" onClick={() => { answer(); setStep('declined') }}>{t.no}</button>
      </div>
    </section>
  )
}
