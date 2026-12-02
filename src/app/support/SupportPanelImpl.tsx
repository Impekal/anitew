import './support.css'
import { lazy, Suspense, useEffect, useState } from 'react'

import type { Platform } from '../../core/index.ts'
import {
  type Campaign, type Confirmation, PROVIDERS, RHYTHMS, type Rhythm, type PaymentProvider, asked, hasPaymentLinks, manageLinks, share, stage,
} from '../../core/support/campaign.ts'
import {
  askState, cachedCampaign, confirmReturn, hasReturn, isMember, isTeam, leaveMember, loadCampaign, saveAskState,
} from '../../platform/web/support.ts'
import { PaymentLogos, type PaymentLogo } from './PaymentLogos.tsx'
import { supportCopy, type SupportKey } from './supportCopy.ts'

/**
 * „ANITEW unterstützen“ (Nutzer 2.12.2026: „Unterstützen einbauen wie bei AKIYES“).
 *
 * Wie in AKIYES: ein ruhiger Absatz zum Wozu, das Jahresziel als Balken mit einem Wort (keine
 * Beträge, keine Prozente), je Zahlungsanbieter eine Reihe Kacheln — einmalig, monatlich (in der
 * Mitte, betont), jährlich —, „Einen Kaffee spendieren“ vorn, wenn es ihn gibt. Den Betrag wählt man
 * beim Anbieter. Wer schon unterstützt, wird in dieser Kampagne nicht mehr gefragt.
 *
 * Stripe wie AKIYES (Nutzer 2.12.2026: „alles von AKIYES für Stripe übernehmen“): die Zeichen der
 * Zahlungswege auf den Kacheln; das Abzeichen nur mit Beleg — Stripe schickt nach der Zahlung zurück,
 * der Worker fragt bei Stripe nach („Ich unterstütze schon“ gibt es nicht mehr, darauf drücken
 * könnte jeder); „Abo verwalten oder kündigen“ über das Stripe-Kundenportal bzw. PayPal.
 *
 * Die Verwaltung (Kampagne, Personen) steht darunter — nur für CEOs und Admins; alle anderen
 * sehen davon nichts.
 */
const AdminPanel = lazy(async () => ({ default: (await import('./AdminPanel.tsx')).AdminPanel }))

export function supportText(key: SupportKey): string {
  const lang = document.documentElement.lang.slice(0, 2)
  return (supportCopy as Record<string, Record<SupportKey, string>>)[lang]?.[key] ?? supportCopy.en[key]
}

export function SupportBar({ campaign }: { campaign: Campaign }) {
  if (campaign.ziel <= 0) return null
  const part = share(campaign)
  const word = supportText(`stuetz.stufe_${stage(part)}` as SupportKey)
  return <div className="support-goal">
    <div className="support-bar" role="progressbar" aria-valuetext={word} aria-label={supportText('stuetz.ziel_name')}>
      <span style={{ width: `${Math.round(part * 100)}%` }} />
    </div>
    <p className="hint">{word}</p>
  </div>
}

const LOGOS: Record<PaymentProvider, readonly PaymentLogo[]> = { paypal: ['paypal'], stripe: ['stripe', 'applepay', 'googlepay'] }

/** Das Abzeichen für Unterstützer — nur, wenn Stripe eine Zahlung bezeugt hat. */
export function SupporterBadge() {
  return <span className="support-badge">★ {supportText('stuetz.abzeichen')}</span>
}

export function SupportPanelImpl({ platform }: { platform: Platform }) {
  const t = supportText
  const [campaign, setCampaign] = useState<Campaign>(cachedCampaign)
  const [member, setMember] = useState(isMember)
  const [thanks, setThanks] = useState(false)
  /** Was die Rückkehr von einer Stripe-Zahlung ergab, wenn sie nicht geklappt hat. */
  const [notice, setNotice] = useState<Exclude<Confirmation, 'ok'> | null>(null)
  const [team, setTeam] = useState(false)

  useEffect(() => {
    let active = true
    if (hasReturn()) void confirmReturn().then((result) => {
      if (!active || !result) return
      if (result === 'ok') { setMember(true); setThanks(true) } else setNotice(result)
    })
    void loadCampaign().then((fresh) => { if (active) setCampaign(fresh) })
    void platform.settings.read<unknown>('sync.account')
      .then((email) => isTeam(typeof email === 'string' ? email : undefined))
      .then((yes) => { if (active) setTeam(yes) }, () => undefined)
    return () => { active = false }
  }, [platform])

  const open = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer')
    // Wer zum Bezahlen geht, wird in dieser Runde nicht noch einmal gefragt — bestätigt ist damit nichts.
    saveAskState(asked(campaign, askState(), Date.now()))
    setThanks(true)
  }
  const manage = manageLinks(campaign)
  const rows = PROVIDERS.filter((provider) => RHYTHMS.some((rhythm) => campaign[provider][rhythm]))
  const coffee = PROVIDERS.filter((provider) => campaign[provider].kaffee)
  const recurring = PROVIDERS.some((provider) => campaign[provider].monatlich || campaign[provider].jaehrlich)
  const label = (rhythm: Rhythm) => t(`stuetz.art_${rhythm}` as SupportKey)

  return <div className="support">
    <p>{t('stuetz.text')}</p>
    <SupportBar campaign={campaign} />
    {thanks && <p className="support-thanks" role="status">{t('stuetz.danke')}</p>}
    {notice && <p className="hint support-notice" role="status">{t(`stuetz.best_${notice.replace('-', '_')}` as SupportKey)}</p>}
    {hasPaymentLinks(campaign) ? <div className="support-ways">
      {coffee.length > 0 && <>
        <p className="support-way-title">{t('stuetz.kaffee_titel')}</p>
        {coffee.map((provider) => <button key={provider} type="button" className="quiet support-coffee"
          onClick={() => open(campaign[provider].kaffee)}><PaymentLogos which={LOGOS[provider]} /> {t(provider === 'paypal' ? 'stuetz.mit_paypal' : 'stuetz.mit_stripe')}</button>)}
      </>}
      {rows.map((provider) => <div key={provider} className={`support-provider support-${provider}`}>
        <p className="support-way-title"><PaymentLogos which={LOGOS[provider]} /> {t(provider === 'paypal' ? 'stuetz.mit_paypal' : 'stuetz.mit_stripe')}</p>
        <div className="support-row" role="group" aria-label={t(provider === 'paypal' ? 'stuetz.mit_paypal' : 'stuetz.mit_stripe')}>
          {RHYTHMS.filter((rhythm) => campaign[provider][rhythm]).map((rhythm) => <button key={rhythm} type="button"
            className={`quiet support-tile support-${rhythm}`}
            aria-label={`${label(rhythm)} – ${t(provider === 'paypal' ? 'stuetz.mit_paypal' : 'stuetz.mit_stripe')}`}
            onClick={() => open(campaign[provider][rhythm])}><PaymentLogos which={LOGOS[provider]} />{label(rhythm)}</button>)}
        </div>
      </div>)}
      {recurring && <p className="hint">{t('stuetz.kuendbar')}</p>}
      {(manage.stripe || manage.paypal) && <p className="hint support-manage">{t('stuetz.abo_verwalten')}{' '}
        {manage.stripe && <a className="support-manage-stripe" href={manage.stripe} target="_blank" rel="noopener noreferrer">{t('stuetz.abo_stripe')}</a>}
        {manage.stripe && manage.paypal && ' · '}
        {manage.paypal && <a className="support-manage-paypal" href={manage.paypal} target="_blank" rel="noopener noreferrer">{t('stuetz.abo_paypal')}</a>}
      </p>}
    </div> : <p className="hint">{t('stuetz.bald')}</p>}
    {member && <div className="support-foot">
      <SupporterBadge />
      <button type="button" className="quiet support-leave" onClick={() => { leaveMember(); setMember(false) }}>{t('stuetz.nicht_mehr')}</button>
    </div>}
    <p className="hint">{t('stuetz.hinweis_web')}</p>
    {!member && hasPaymentLinks(campaign) && <p className="hint support-badge-how">{t('stuetz.abzeichen_wie')}</p>}
    {team && <Suspense fallback={null}><AdminPanel onCampaign={setCampaign} /></Suspense>}
  </div>
}
