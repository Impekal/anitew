import { useEffect, useState } from 'react'

import { type Campaign, asked, shouldAsk } from '../../core/support/campaign.ts'
import { askState, loadCampaign, saveAskState } from '../../platform/web/support.ts'
import { SupportBar, supportText } from './SupportPanelImpl.tsx'

/**
 * Das höfliche Nachfragen auf „Heute“ (wie AKIYES: alle 30 Tage, höchstens sechsmal je Kampagne,
 * nie wieder in dieser Kampagne, wer schon unterstützt). Nie beim allerersten Öffnen: Der erste
 * Besuch startet nur die Uhr — gefragt wird frühestens nach dem eingestellten Abstand.
 */
export function SupportAsk({ onOpen }: { onOpen: () => void }) {
  const [campaign, setCampaign] = useState<Campaign>()
  useEffect(() => {
    let active = true
    void loadCampaign().then((fresh) => {
      if (!active) return
      const now = Date.now()
      const state = askState()
      if (state === undefined) {
        saveAskState({ kampagne: fresh.kampagne, count: 0, last: now, joined: false })
        return
      }
      if (!shouldAsk(fresh, state, now)) return
      saveAskState(asked(fresh, state, now))
      setCampaign(fresh)
    })
    return () => { active = false }
  }, [])
  if (campaign === undefined) return null
  return <section className="note home-card support-ask" aria-label={supportText('stuetz.titel')}>
    <h2>{supportText('stuetz.titel')}</h2>
    <p className="hint">{supportText('stuetz.text')}</p>
    <SupportBar campaign={campaign} />
    <div className="note-actions">
      <button type="button" className="quiet" onClick={onOpen}>{supportText('stuetz.oeffnen')}</button>
      <button type="button" className="quiet" onClick={() => setCampaign(undefined)}>{supportText('stuetz.spaeter')}</button>
    </div>
  </section>
}
