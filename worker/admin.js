/**
 * Die Verwaltung von ANITEW (Nutzer 2.12.2026: „Verwaltung soll es auch in ANITEW geben wie bei
 * AKIYES und CEO kann Links ändern, neue CEOs und Admins designieren“) — übernommen aus AKIYES
 * `worker/verwaltung.ts`.
 *
 * Was hier liegt (ein Durable Object mit SQLite-Ablage):
 *   • die **Kampagne** „ANITEW unterstützen“ (öffentlich lesbar, nur CEOs ändern sie),
 *   • die **Personen** der Verwaltung: Name, Rolle (CEO/Admin) und ihre Google-Adresse.
 *   • der **geteilte Fortschritt** (9.12.2026): nur Summen anonymer Beiträge – nie ein einzelner Beitrag,
 *     keine Kennung, kein Datum, keine IP-Adresse. Nur CEOs sehen und löschen ihn.
 *
 * Erkannt wird man am Google-Konto, mit dem man in ANITEW angemeldet ist. Der Server fragt
 * **selbst** bei Google nach, wem ein Zugang gehört — die App kann ihm keine Adresse unterschieben.
 * Danach gilt eine Sitzung auf dem Gerät; gespeichert wird von ihr nur der Fingerabdruck (SHA-256).
 *
 * Die Regeln (alle hier im Server, nicht nur in der App):
 *   • CEOs legen CEOs und Admins an; Admins legen niemanden an.
 *   • Ein CEO löscht Admins und sich selbst (nur, wenn ein anderer CEO bleibt) — nie einen anderen CEO.
 *   • Admins löschen niemanden. Die Kampagne ändern nur CEOs.
 *   • Der erste CEO ist das Google-Konto aus dem Geheimnis `VERWALTUNG_CEO` — nur solange es noch
 *     keinen CEO gibt. Die Adresse steht damit nirgends im Code und in keinem Bündel.
 */
import {
  CONFIRM_MAX, CONFIRM_PATH, CONFIRM_WINDOW_MS, STARTING_CAMPAIGN, STRIPE_SESSION, readCampaign,
} from '../src/core/support/campaign.ts'
import {
  EMPTY_SUMS, MILESTONES, SHARE_PATH, addTo, readContribution, release, summaryOf,
} from '../src/core/share/contribution.ts'

const PEOPLE = 'personen'
const CAMPAIGN = 'ziel'
/** Die Summen des geteilten Fortschritts: `{ seit, 4: { live, frei }, 12: { live, frei } }`. */
const SHARED = 'fortschritt'
/** So lange gilt eine Sitzung auf einem Gerät. */
export const SESSION_MS = 90 * 24 * 60 * 60 * 1000
/** Höchstens so viele Geräte je Person. */
const DEVICES = 5

export const CAMPAIGN_PATH = '/api/unterstuetzen'
export const ADMIN_PATH = '/api/verwaltung/'
export { CONFIRM_PATH, SHARE_PATH }

/** Eine Google-Adresse, wie sie hier verglichen wird — oder `''`. */
export function address(value) {
  const a = typeof value === 'string' ? value.trim().toLowerCase() : ''
  return a.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) ? a : ''
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().replace(/[\u0000-\u001f]/g, '').slice(0, max) : ''
}

export function randomId(bytes = 16) {
  const b = crypto.getRandomValues(new Uint8Array(bytes))
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export async function fingerprint(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('')
}

/** Was die App über eine Person erfährt — nie die Sitzungen. */
function visible(p) {
  return { id: p.id, name: p.name, rolle: p.rolle, email: p.email, angelegt: p.angelegt, von: p.von }
}

function reply(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8' } })
}

export class Verwaltung {
  constructor(state) {
    this.storage = state.storage
    this.now = () => Date.now()
  }

  async people() {
    return (await this.storage.get(PEOPLE)) ?? []
  }

  async who(hash) {
    if (typeof hash !== 'string' || hash.length !== 64) return null
    const now = this.now()
    return (await this.people()).find((p) => (p.sitzungen ?? []).some((s) => s.h === hash && s.bis > now)) ?? null
  }

  async fetch(request) {
    let d
    try {
      d = await request.json()
    } catch {
      return reply({ fehler: 'json' }, 400)
    }
    if (d === null || typeof d !== 'object') return reply({ fehler: 'json' }, 400)
    switch (d.aktion) {
      case 'ziel':
        return reply({ ziel: (await this.storage.get(CAMPAIGN)) ?? null })
      case 'anmelden':
        return this.signIn(d)
      case 'pruefen':
        return this.check(d)
      case 'einloesen':
        return this.redeem(d)
      case 'beitragen':
        return this.contribute(d)
    }
    const me = await this.who(d.hash)
    if (!me) return reply({ fehler: 'sitzung' }, 401)
    switch (d.aktion) {
      case 'ich':
        return reply({ ich: visible(me) })
      case 'abmelden': {
        const people = await this.people()
        await this.storage.put(PEOPLE, people.map((p) => (p.id === me.id ? { ...p, sitzungen: p.sitzungen.filter((s) => s.h !== d.hash) } : p)))
        return reply({ ok: true })
      }
      case 'personen':
        if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
        return reply({ personen: (await this.people()).map(visible) })
      case 'anlegen':
        return this.create(me, d)
      case 'loeschen':
        return this.remove(me, d)
      case 'zielSetzen': {
        if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
        const ziel = { ...readCampaign(d.ziel), geaendert: this.now() }
        await this.storage.put(CAMPAIGN, ziel)
        return reply({ ziel })
      }
      case 'fortschritt':
        if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
        return reply(await this.shared())
      case 'fortschrittLoeschen':
        if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
        // Überschreiben statt ergänzen: Von den alten Summen bleibt nichts, nur der Tag des Zurücksetzens.
        await this.storage.put(SHARED, { seit: this.now() })
        return reply(await this.shared())
      default:
        return reply({ fehler: 'aktion' }, 404)
    }
  }

  /**
   * Anmelden mit dem Google-Konto (die Adresse hat der Weg bei Google selbst erfragt).
   * Steht sie in der Verwaltung: neue Sitzung für dieses Gerät. Sonst wird sie der erste CEO —
   * nur, solange es keinen CEO gibt, und nur, wenn sie im Geheimnis `VERWALTUNG_CEO` steht.
   */
  async signIn(d) {
    const email = address(d.email)
    if (!email || typeof d.neuHash !== 'string' || d.neuHash.length !== 64) return reply({ fehler: 'angaben' }, 400)
    const now = this.now()
    const people = await this.people()
    let me = people.find((p) => p.email === email) ?? null
    let list = people
    if (!me) {
      const first = (Array.isArray(d.ceo) ? d.ceo : []).map(address).filter(Boolean)
      if (people.some((p) => p.rolle === 'ceo') || !first.includes(email)) return reply({ fehler: 'kein-zugang', email }, 403)
      me = { id: randomId(9), name: text(d.name, 60) || email.split('@')[0], rolle: 'ceo', email, angelegt: now, von: '', sitzungen: [] }
      list = [...people, me]
    }
    const sitzungen = [...(me.sitzungen ?? []).filter((s) => s.bis > now), { h: d.neuHash, bis: now + SESSION_MS }].slice(-DEVICES)
    const updated = { ...me, sitzungen }
    await this.storage.put(PEOPLE, list.map((p) => (p.id === updated.id ? updated : p)))
    return reply({ ich: visible(updated) })
  }

  /**
   * Eine bestätigte Unterstützung einlösen (wie AKIYES). Der Weg hat bei Stripe schon nachgesehen,
   * dass die Zahlung bezahlt ist; hier wird nur gezählt, wie oft derselbe Rücksprung eingelöst
   * wurde — gemerkt wird der Fingerabdruck der Zahlungs-Kennung, nichts über die Person. Ein paar
   * Mal (eigene Geräte), dann nicht mehr: Ein weitergegebener Link verteilt keine Abzeichen.
   */
  async redeem(d) {
    if (typeof d.h !== 'string' || !/^[0-9a-f]{64}$/.test(d.h)) return reply({ fehler: 'kennung' }, 400)
    const key = `einloesung:${d.h}`
    const before = (await this.storage.get(key)) ?? 0
    if (before >= CONFIRM_MAX) return reply({ fehler: 'verbraucht' }, 409)
    await this.storage.put(key, before + 1)
    const campaign = await this.storage.get(CAMPAIGN)
    return reply({ ok: true, kampagne: campaign?.kampagne ?? readCampaign(STARTING_CAMPAIGN).kampagne })
  }

  /** Ein anonymer Beitrag: vier Zahlen in die Summen, der Beitrag selbst wird nicht behalten. */
  async contribute(d) {
    const packet = readContribution(d.beitrag)
    if (!packet) return reply({ fehler: 'angaben' }, 400)
    const all = (await this.storage.get(SHARED)) ?? { seit: 0 }
    const before = all[packet.wochen]
    const live = addTo(before?.live ?? EMPTY_SUMS, packet)
    await this.storage.put(SHARED, { ...all, [packet.wochen]: { live, frei: release(live, before?.frei ?? null) } })
    return reply({ ok: true })
  }

  /** Nur der freigegebene Stand – der laufende verlässt den Server nie, auch nicht seine Anzahl. */
  async shared() {
    const all = (await this.storage.get(SHARED)) ?? { seit: 0 }
    return { seit: all.seit, ...Object.fromEntries(MILESTONES.map((m) => [m, summaryOf(all[m]?.frei ?? null)])) }
  }

  /** Gehört dieses Konto zum Team? Gefragt wird mit dem SHA-256 der Adresse. Gespeichert wird nichts. */
  async check(d) {
    if (typeof d.h !== 'string' || !/^[0-9a-f]{64}$/.test(d.h)) return reply({ fehler: 'angaben' }, 400)
    const people = await this.people()
    const candidates = people.map((p) => p.email)
    if (!people.some((p) => p.rolle === 'ceo')) candidates.push(...(Array.isArray(d.ceo) ? d.ceo : []).map(address).filter(Boolean))
    for (const candidate of candidates) if ((await fingerprint(candidate)) === d.h) return reply({ team: true })
    return reply({ team: false })
  }

  async create(me, d) {
    if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
    const email = address(d.email)
    const name = text(d.name, 60) || email.split('@')[0]
    const rolle = d.rolle === 'ceo' || d.rolle === 'admin' ? d.rolle : null
    if (!email || !rolle) return reply({ fehler: 'angaben' }, 400)
    const people = await this.people()
    if (people.some((p) => p.email === email)) return reply({ fehler: 'schon-da' }, 409)
    if (people.length >= 50) return reply({ fehler: 'zu-viele' }, 400)
    const person = { id: randomId(9), name, rolle, email, angelegt: this.now(), von: me.id, sitzungen: [] }
    await this.storage.put(PEOPLE, [...people, person])
    return reply({ person: visible(person) })
  }

  /** Ein CEO löscht Admins und sich selbst — sich selbst nur, wenn ein anderer CEO bleibt; nie einen anderen CEO. */
  async remove(me, d) {
    const people = await this.people()
    const target = people.find((p) => p.id === d.id)
    if (!target) return reply({ fehler: 'unbekannt' }, 404)
    if (me.rolle !== 'ceo') return reply({ fehler: 'rolle' }, 403)
    if (target.rolle === 'ceo' && target.id !== me.id) return reply({ fehler: 'anderer-ceo' }, 403)
    if (target.id === me.id && !people.some((p) => p.rolle === 'ceo' && p.id !== me.id)) return reply({ fehler: 'letzter-ceo' }, 409)
    await this.storage.put(PEOPLE, people.filter((p) => p.id !== target.id))
    return reply({ geloescht: target.id })
  }
}

/** Wem gehört dieser Google-Zugang? Google sagt es — nur für ANITEWs eigene Client-ID. */
export async function googleAccount(accessToken, clientId, send = fetch) {
  if (!accessToken || !clientId) return null
  try {
    const info = await send(`https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`)
    if (!info.ok) return null
    const token = await info.json()
    if (token.aud !== clientId || Number(token.expires_in ?? 0) <= 0) return null
    const user = await send('https://openidconnect.googleapis.com/v1/userinfo', { headers: { authorization: `Bearer ${accessToken}` } })
    if (!user.ok) return null
    const u = await user.json()
    const email = u.email_verified === false ? '' : address(u.email)
    return email ? { email, name: text(u.name, 60) } : null
  } catch {
    return null
  }
}

/**
 * Bei Stripe nachsehen, ob eine Checkout-Sitzung bezahlt ist — nur lesen, mit einem
 * **eingeschränkten** Schlüssel (nur „Checkout Sessions: Lesen“), dem Geheimnis `STRIPE_SCHLUESSEL`.
 * Ohne Antwort: `null`.
 */
export async function stripeSession(id, key, send = fetch) {
  try {
    const response = await send(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
      headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) return null
    const d = await response.json()
    return { status: String(d.status ?? ''), payment_status: String(d.payment_status ?? ''), created: Number(d.created) || 0 }
  } catch {
    return null
  }
}

async function limited(limit, request) {
  if (!limit) return false
  try {
    const { success } = await limit.limit({ key: request.headers.get('cf-connecting-ip') ?? 'ohne-adresse' })
    return !success
  } catch {
    return false
  }
}

const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
}

/** Die Wege der Verwaltung und der öffentlichen Kampagne. */
export async function adminRoute(request, env, clientId, google = googleAccount, stripe = stripeSession, now = Date.now) {
  const url = new URL(request.url)
  const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: HEADERS })
  const store = env.VERWALTUNG ? env.VERWALTUNG.get(env.VERWALTUNG.idFromName('anitew')) : null
  const ask = async (data) => {
    const response = await store.fetch('https://verwaltung/', { method: 'POST', body: JSON.stringify(data) })
    return { status: response.status, data: await response.json() }
  }

  // Die Kampagne lesen — öffentlich. Ohne Ablage oder ohne gespeicherte Kampagne: der Start.
  if (url.pathname === CAMPAIGN_PATH) {
    if (request.method !== 'GET') return json({ fehler: 'methode' }, 405)
    if (store) {
      try {
        const { data } = await ask({ aktion: 'ziel' })
        if (data.ziel) return json(readCampaign(data.ziel))
      } catch { /* dann der Start */ }
    }
    return json(readCampaign(STARTING_CAMPAIGN))
  }

  const origin = request.headers.get('origin')
  if (origin !== null && origin !== url.origin) return json({ fehler: 'herkunft' }, 403)
  if (!store) return json({ fehler: 'nicht-eingerichtet' }, 503)
  const body = async () => {
    const raw = await request.text().catch(() => null)
    if (raw === null || raw.length > 16 * 1024) return null
    try {
      const d = JSON.parse(raw || '{}')
      return d !== null && typeof d === 'object' ? d : {}
    } catch {
      return null
    }
  }
  // Eine Unterstützung bestätigen — ohne Anmeldung, aber begrenzt und nur mit Stripes Wort.
  if (url.pathname === CONFIRM_PATH) {
    if (request.method !== 'POST') return json({ fehler: 'methode' }, 405)
    if (await limited(env.BESTAETIGEN_GRENZE, request)) return json({ fehler: 'zu_oft' }, 429)
    const key = (env.STRIPE_SCHLUESSEL ?? '').trim()
    if (!key) return json({ fehler: 'nicht-eingerichtet' }, 503)
    const d = await body()
    const id = typeof d?.sitzung === 'string' ? d.sitzung.trim() : ''
    if (!STRIPE_SESSION.test(id)) return json({ fehler: 'kennung' }, 400)
    const payment = await stripe(id, key)
    if (!payment) return json({ fehler: 'unbekannt' }, 404)
    if (payment.status !== 'complete' || payment.payment_status !== 'paid') return json({ fehler: 'nicht-bezahlt' }, 402)
    if (now() - payment.created * 1000 > CONFIRM_WINDOW_MS) return json({ fehler: 'zu-alt' }, 410)
    const r = await ask({ aktion: 'einloesen', h: await fingerprint(`stripe:${id}`) })
    return json(r.data, r.status)
  }

  // „Fortschritt anonym teilen“ – ohne Anmeldung und ohne jede Kennung. GET sagt nur „erreichbar“.
  if (url.pathname === SHARE_PATH) {
    if (request.method === 'GET') return json({ ok: true })
    if (request.method !== 'POST') return json({ fehler: 'methode' }, 405)
    // Die IP-Adresse dient nur der Begrenzung; sie geht nicht an die Ablage weiter.
    if (await limited(env.FORTSCHRITT_GRENZE, request)) return json({ fehler: 'zu_oft' }, 429)
    const beitrag = readContribution(await body())
    if (!beitrag) return json({ fehler: 'angaben' }, 400)
    const r = await ask({ aktion: 'beitragen', beitrag })
    return json(r.data, r.status)
  }

  const path = url.pathname.slice(ADMIN_PATH.length).split('/')
  const ceo = (env.VERWALTUNG_CEO ?? '').split(',')

  if (path[0] === 'pruefen' && request.method === 'POST') {
    const d = await body()
    const r = await ask({ aktion: 'pruefen', h: d?.h, ceo })
    return json(r.data, r.status)
  }
  if (path[0] === 'anmelden' && request.method === 'POST') {
    const d = await body()
    const token = typeof d?.google === 'string' ? d.google.trim() : ''
    if (!token || token.length > 4096) return json({ fehler: 'google' }, 401)
    const account = await google(token, clientId)
    if (!account) return json({ fehler: 'google' }, 401)
    const session = randomId(24)
    const r = await ask({ aktion: 'anmelden', email: account.email, name: account.name, ceo, neuHash: await fingerprint(session) })
    // Die Sitzung geht genau einmal hinaus — gespeichert wird nur ihr Fingerabdruck.
    return json(r.status === 200 ? { ...r.data, sitzung: session } : r.data, r.status)
  }

  const session = (request.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim()
  if (!session || session.length > 200) return json({ fehler: 'sitzung' }, 401)
  const hash = await fingerprint(session)
  const as = async (data) => {
    const r = await ask({ ...data, hash })
    return json(r.data, r.status)
  }
  if (path[0] === 'ich' && request.method === 'GET') return as({ aktion: 'ich' })
  if (path[0] === 'abmelden' && request.method === 'POST') return as({ aktion: 'abmelden' })
  if (path[0] === 'kampagne' && request.method === 'POST') {
    const d = await body()
    if (!d) return json({ fehler: 'json' }, 400)
    return as({ aktion: 'zielSetzen', ziel: d })
  }
  if (path[0] === 'fortschritt' && path.length === 1) {
    if (request.method === 'GET') return as({ aktion: 'fortschritt' })
    if (request.method === 'DELETE') return as({ aktion: 'fortschrittLoeschen' })
  }
  if (path[0] === 'personen') {
    if (request.method === 'GET' && path.length === 1) return as({ aktion: 'personen' })
    if (request.method === 'POST' && path.length === 1) {
      const d = (await body()) ?? {}
      return as({ aktion: 'anlegen', name: d.name, email: d.email, rolle: d.rolle })
    }
    if (request.method === 'DELETE' && path[1]) return as({ aktion: 'loeschen', id: path[1] })
  }
  return json({ fehler: 'weg' }, 404)
}
