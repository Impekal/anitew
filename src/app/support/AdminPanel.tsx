import { useEffect, useRef, useState } from 'react'

import { type Campaign, PROVIDERS, type Rhythm, readCampaign, returnAddress, share, stage } from '../../core/support/campaign.ts'
import {
  AdminError, type Person, type Role, addPerson, cachedCampaign, hasAdminSession, loadCampaign, me, people, removePerson,
  saveCampaign, signInAdmin, signOutAdmin,
} from '../../platform/web/support.ts'
import { adminCopy, type AdminKey } from './adminCopy.ts'
import { SharedProgressView } from './SharedProgressView.tsx'
import { supportText } from './SupportPanelImpl.tsx'
import type { SupportKey } from './supportCopy.ts'

/**
 * Die Verwaltung (Nutzer 2.12.2026: „Verwaltung soll es auch in ANITEW geben wie bei AKIYES und
 * CEO kann Links ändern, neue CEOs und Admins designieren“). Nur für CEOs und Admins sichtbar —
 * erkannt am Google-Konto der App. Was wer darf, entscheidet der Server (`worker/admin.js`); die
 * App zeigt nur, was die eigene Rolle tun kann.
 */
export function text(key: AdminKey): string {
  const lang = document.documentElement.lang.slice(0, 2)
  return (adminCopy as Record<string, Record<AdminKey, string>>)[lang]?.[key] ?? adminCopy.en[key]
}

const ERRORS: Record<string, AdminKey> = {
  sitzung: 'verw.f_sitzung', google: 'verw.f_google', rolle: 'verw.f_rolle', 'anderer-ceo': 'verw.f_rolle',
  'schon-da': 'verw.f_schon_da', 'letzter-ceo': 'verw.f_letzter_ceo', angaben: 'verw.f_angaben',
  'nicht-eingerichtet': 'verw.f_nicht_eingerichtet', zu_oft: 'verw.f_zu_oft',
}
export const errorText = (error: unknown) => text(ERRORS[error instanceof AdminError ? error.reason : ''] ?? 'verw.f_netz')

export function AdminPanel({ onCampaign }: { onCampaign: (campaign: Campaign) => void }) {
  const [self, setSelf] = useState<Person>()
  const [tab, setTab] = useState<'kampagne' | 'personen' | 'fortschritt'>('kampagne')
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!hasAdminSession()) return
    void me().then(setSelf, () => undefined)
  }, [])

  const signIn = async () => {
    setBusy(true)
    setFailure('')
    try { setSelf(await signInAdmin()) } catch (error) { setFailure(errorText(error)) } finally { setBusy(false) }
  }

  return <section className="admin" aria-label={text('verw.titel')}>
    <h2 className="coach-source">{text('verw.titel')}</h2>
    {self === undefined ? <>
      <button type="button" className="quiet admin-open" disabled={busy} onClick={() => void signIn()}>{text('verw.oeffnen')}</button>
      {failure && <p className="coach-failure" role="alert">{failure}</p>}
    </> : <>
      <p className="hint">
        {text('verw.angemeldet_als').replace('{name}', `${self.name} · ${text(self.rolle === 'ceo' ? 'verw.rolle_ceo' : 'verw.rolle_admin')}`)}{' '}
        <button type="button" className="quiet" onClick={() => void signOutAdmin().then(() => setSelf(undefined))}>✕</button>
      </p>
      {self.rolle === 'ceo' && <div className="admin-tabs" role="tablist">
        {(['kampagne', 'personen', 'fortschritt'] as const).map((id) => <button key={id} type="button" role="tab" className="quiet"
          aria-selected={tab === id} aria-pressed={tab === id} onClick={() => setTab(id)}>
          {text(`verw.reiter_${id}`)}
        </button>)}
      </div>}
      {self.rolle === 'ceo' && tab === 'kampagne' && <CampaignForm onSaved={onCampaign} />}
      {self.rolle === 'ceo' && tab === 'personen' && <People self={self} onGone={() => setSelf(undefined)} />}
      {self.rolle === 'ceo' && tab === 'fortschritt' && <SharedProgressView />}
      {self.rolle !== 'ceo' && <p className="hint">{text('verw.f_rolle')}</p>}
    </>}
  </section>
}

function CampaignForm({ onSaved }: { onSaved: (campaign: Campaign) => void }) {
  const [campaign, setCampaign] = useState<Campaign>(cachedCampaign)
  const [message, setMessage] = useState('')
  const [failure, setFailure] = useState('')
  /*
   * Der geladene Stand ersetzt nur den zwischengespeicherten, nie eine Eingabe (Fund 9.12.2026: Wer
   * tippte, bevor die Antwort kam, verlor seine Eingabe, und gespeichert wurde ein leerer Link).
   */
  const edited = useRef(false)
  useEffect(() => { void loadCampaign().then((loaded) => { if (!edited.current) setCampaign(loaded) }) }, [])
  const set = (part: Partial<Campaign>) => { edited.current = true; setCampaign({ ...campaign, ...part }); setMessage('') }
  const number = (field: 'ziel' | 'erreicht' | 'abstandTage' | 'fragenMax' | 'jahr', label: AdminKey, min = 0) =>
    <label className="admin-field">{text(label)}
      <input className={`admin-${field}`} type="number" inputMode="decimal" min={min} value={campaign[field]}
        onChange={(event) => set({ [field]: Number(event.target.value) } as Partial<Campaign>)} />
    </label>
  const link = (provider: 'paypal' | 'stripe', rhythm: Rhythm, label: AdminKey) =>
    <label className="admin-field">{text(label)}
      <input className={`admin-${provider}-${rhythm}`} type="url" inputMode="url" placeholder="https://…" value={campaign[provider][rhythm]}
        onChange={(event) => set({ [provider]: { ...campaign[provider], [rhythm]: event.target.value } } as Partial<Campaign>)} />
    </label>
  const save = async (next: Campaign) => {
    setFailure('')
    try {
      const saved = await saveCampaign(readCampaign(next))
      setCampaign(saved)
      onSaved(saved)
      setMessage(text('verw.gespeichert'))
    } catch (error) {
      setFailure(errorText(error))
    }
  }
  const part = share(campaign)
  return <form className="admin-campaign" onSubmit={(event) => { event.preventDefault(); void save(campaign) }}>
    <label className="admin-field">{text('verw.kampagne_name')}
      <input className="admin-kampagne" value={campaign.kampagne} maxLength={40} onChange={(event) => set({ kampagne: event.target.value })} />
    </label>
    <div className="admin-row">{number('ziel', 'verw.ziel_netto')}{number('erreicht', 'verw.erreicht_netto')}</div>
    <div className="support-goal" aria-hidden="true"><div className="support-bar"><span style={{ width: `${Math.round(part * 100)}%` }} /></div>
      <p className="hint">{text('verw.vorschau').replace('{wort}', supportText(`stuetz.stufe_${stage(part)}` as SupportKey))} · {Math.round(part * 100)} %</p>
    </div>
    <fieldset className="admin-group"><legend>{text('verw.rhythmus')}</legend>
      <div className="admin-row">{number('abstandTage', 'verw.abstand', 1)}{number('fragenMax', 'verw.fragen_max')}</div>
      <p className="hint">{text('verw.rhythmus_hinweis')}</p>
    </fieldset>
    <p className="hint">{text('verw.wege_immer')}</p>
    {PROVIDERS.map((provider) => <fieldset key={provider} className="admin-group"><legend>{provider === 'paypal' ? 'PayPal' : 'Stripe'}</legend>
      {link(provider, 'monatlich', 'verw.monatlich_link')}
      {link(provider, 'jaehrlich', 'verw.jaehrlich_link')}
      {link(provider, 'einmalig', 'verw.einmalig_link')}
      {link(provider, 'kaffee', 'verw.kaffee_link')}
      {/* Stripe wie AKIYES (2.12.2026): Rücksprung fürs Abzeichen und das Kundenportal zum Kündigen. */}
      {provider === 'stripe' && <>
        <p className="hint">{text('verw.stripe_rueck')}</p>
        <code className="admin-stripe-return">{returnAddress(location.origin)}</code>
        <label className="admin-field">{text('verw.stripe_portal')}
          <input className="admin-stripe-portal" type="url" inputMode="url" placeholder="https://billing.stripe.com/p/login/…" value={campaign.stripePortal}
            onChange={(event) => set({ stripePortal: event.target.value })} />
        </label>
        <p className="hint">{text('verw.stripe_portal_hinweis')}</p>
      </>}
    </fieldset>)}
    {number('jahr', 'verw.jahr', 2000)}
    {failure && <p className="coach-failure" role="alert">{failure}</p>}
    {message && <p className="hint" role="status">{message}</p>}
    <div className="admin-actions">
      <button type="submit" className="quiet admin-save">{text('verw.speichern')}</button>
      <button type="button" className="quiet admin-new" onClick={() => {
        const name = window.prompt(text('verw.neue_kampagne_frage'), String(new Date().getFullYear()))
        if (name?.trim()) void save({ ...campaign, kampagne: name.trim(), erreicht: 0 })
      }}>{text('verw.neue_kampagne')}</button>
    </div>
    <p className="hint">{text('verw.neue_kampagne_hinweis')}</p>
  </form>
}

function People({ self, onGone }: { self: Person; onGone: () => void }) {
  const [list, setList] = useState<Person[]>([])
  const [failure, setFailure] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('admin')
  const reload = () => void people().then(setList, (error) => setFailure(errorText(error)))
  useEffect(reload, [])
  const remove = async (person: Person) => {
    const question = person.id === self.id ? text('verw.selbst_loeschen_frage') : text('verw.loeschen_frage').replace('{name}', person.name)
    if (!window.confirm(question)) return
    setFailure('')
    try {
      await removePerson(person.id)
      if (person.id === self.id) { await signOutAdmin(); onGone(); return }
      reload()
    } catch (error) { setFailure(errorText(error)) }
  }
  const add = async () => {
    setFailure('')
    try {
      await addPerson(name.trim(), email.trim(), role)
      setName(''); setEmail('')
      reload()
    } catch (error) { setFailure(errorText(error)) }
  }
  return <div className="admin-people">
    <ul className="admin-list">
      {list.map((person) => <li key={person.id}>
        <strong>{person.name}{person.id === self.id ? ` (${text('verw.du')})` : ''}</strong>
        <span>{person.email} · {text(person.rolle === 'ceo' ? 'verw.rolle_ceo' : 'verw.rolle_admin')}</span>
        {(person.rolle === 'admin' || person.id === self.id) && <button type="button" className="quiet" onClick={() => void remove(person)}>
          {person.id === self.id ? text('verw.selbst_loeschen') : text('verw.loeschen')}
        </button>}
      </li>)}
    </ul>
    <form className="admin-add" onSubmit={(event) => { event.preventDefault(); void add() }}>
      <h3>{text('verw.anlegen_titel')}</h3>
      <label className="admin-field">{text('verw.name')}<input value={name} maxLength={60} onChange={(event) => setName(event.target.value)} /></label>
      <label className="admin-field">{text('verw.google_adresse')}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label className="admin-field">{text('verw.rolle')}
        <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
          <option value="admin">{text('verw.rolle_admin')}</option>
          <option value="ceo">{text('verw.rolle_ceo')}</option>
        </select>
      </label>
      <button type="submit" className="quiet" disabled={!email.trim()}>{text('verw.anlegen')}</button>
    </form>
    {failure && <p className="coach-failure" role="alert">{failure}</p>}
  </div>
}
