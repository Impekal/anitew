/**
 * „ANITEW unterstützen“ und die Verwaltung — der Draht der App zum Worker (`worker/admin.js`),
 * nach AKIYES `src/lib/unterstuetzen.ts` und `src/lib/verwaltung.ts`. Lädt erst mit der Seite.
 *
 * Gemerkt wird nur auf diesem Gerät: die zuletzt geladene Kampagne (für ohne Netz), wann und wie
 * oft höflich gefragt wurde, und — nur für CEOs/Admins — die Sitzung der Verwaltung.
 */
import {
  type AskState, type Campaign, CONFIRM_PATH, type Confirmation, joined, readCampaign, RETURN_PARAM, STARTING_CAMPAIGN,
} from '../../core/support/campaign.ts'
import type { SharedProgress } from '../../core/share/contribution.ts'

const CAMPAIGN_CACHE = 'anitew.support.campaign'
const ASK_STATE = 'anitew.support.ask'
const ADMIN_SESSION = 'anitew.admin.session'
/** Bestätigte Unterstützung: die Kampagne, in der Stripe sie bezeugt hat. */
const MEMBER = 'anitew.support.member'

function read<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? undefined : (JSON.parse(raw) as T)
  } catch {
    return undefined
  }
}
function write(key: string, value: unknown): void {
  try {
    if (value === undefined) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch { /* ohne Gerätespeicher gilt es eben nur jetzt */ }
}

/** Die zuletzt bekannte Kampagne — sofort, ohne Netz. */
export function cachedCampaign(): Campaign {
  return readCampaign(read(CAMPAIGN_CACHE) ?? STARTING_CAMPAIGN)
}

/** Die Kampagne frisch vom Server; ohne Netz bleibt die gemerkte. */
export async function loadCampaign(): Promise<Campaign> {
  try {
    const response = await fetch('/api/unterstuetzen', { cache: 'no-cache' })
    if (!response.ok) return cachedCampaign()
    const campaign = readCampaign(await response.json())
    write(CAMPAIGN_CACHE, campaign)
    return campaign
  } catch {
    return cachedCampaign()
  }
}

export function askState(): AskState | undefined {
  return read<AskState>(ASK_STATE)
}
export function saveAskState(state: AskState): void {
  write(ASK_STATE, state)
}

/* ------------------------------------------------- Bestätigt statt behauptet */

/** Hat Stripe je eine Unterstützung von diesem Gerät bezeugt? Dann trägt man das Abzeichen. */
export function isMember(): boolean {
  return typeof read<string>(MEMBER) === 'string'
}
export function leaveMember(): void {
  write(MEMBER, undefined)
}

/** Kommt die App gerade von einer Stripe-Zahlung zurück? */
export function hasReturn(): boolean {
  return new URLSearchParams(location.search).has(RETURN_PARAM)
}

/**
 * Nach einer Stripe-Zahlung (wie AKIYES): die Kennung sofort aus der Adresse nehmen (nicht im
 * Verlauf, nicht in einem Lesezeichen, nicht beim Teilen) und beim Worker bestätigen lassen.
 * Bestätigt: Abzeichen und in dieser Kampagne nicht mehr fragen.
 */
export async function confirmReturn(): Promise<Confirmation | null> {
  const params = new URLSearchParams(location.search)
  const id = params.get(RETURN_PARAM)
  if (!id) return null
  params.delete(RETURN_PARAM)
  const rest = params.toString()
  try {
    history.replaceState(history.state, '', `${location.pathname}${rest ? `?${rest}` : ''}${location.hash}`)
  } catch { /* egal */ }
  try {
    const response = await fetch(CONFIRM_PATH, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sitzung: id }),
    })
    const d = (await response.json().catch(() => ({}))) as { ok?: boolean; kampagne?: string; fehler?: string }
    if (response.ok && d.ok) {
      const kampagne = typeof d.kampagne === 'string' && d.kampagne ? d.kampagne : cachedCampaign().kampagne
      write(MEMBER, kampagne)
      saveAskState(joined({ ...cachedCampaign(), kampagne }, true, askState()))
      return 'ok'
    }
    if (d.fehler === 'nicht-bezahlt' || d.fehler === 'nicht-eingerichtet' || d.fehler === 'verbraucht') return d.fehler
    return 'fehler'
  } catch {
    return 'fehler'
  }
}

/* ---------------------------------------------------------------- Verwaltung */

export type Role = 'ceo' | 'admin'
export interface Person { id: string; name: string; rolle: Role; email: string; angelegt: number; von: string }

export class AdminError extends Error {
  constructor(readonly reason: string) {
    super(reason)
  }
}

async function call<T>(path: string, init: RequestInit = {}, withSession = true): Promise<T> {
  const session = withSession ? read<string>(ADMIN_SESSION) : undefined
  let response: Response
  try {
    response = await fetch(`/api/verwaltung/${path}`, {
      ...init,
      headers: { 'content-type': 'application/json', ...(session ? { authorization: `Bearer ${session}` } : {}) },
    })
  } catch {
    throw new AdminError('netz')
  }
  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>
  if (!response.ok) {
    if (response.status === 401 && withSession) write(ADMIN_SESSION, undefined)
    throw new AdminError(typeof body.fehler === 'string' ? body.fehler : 'netz')
  }
  return body as T
}

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text.trim().toLowerCase()))
  return Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('')
}

/**
 * Gehört das in ANITEW angemeldete Google-Konto zur Verwaltung? Gefragt wird nur mit dem SHA-256
 * der Adresse; wer nicht dazugehört, sieht von der Verwaltung nichts.
 */
export async function isTeam(email: string | undefined): Promise<boolean> {
  if (!email) return false
  try {
    const result = await call<{ team?: boolean }>('pruefen', { method: 'POST', body: JSON.stringify({ h: await sha256(email) }) }, false)
    return result.team === true
  } catch {
    return false
  }
}

export function hasAdminSession(): boolean {
  return typeof read<string>(ADMIN_SESSION) === 'string'
}

/** Anmelden mit dem Google-Zugang der App — der Server fragt Google selbst, wem er gehört. */
export async function signInAdmin(): Promise<Person> {
  const { requestDriveToken } = await import('./drive.ts')
  let token: string
  try {
    token = await requestDriveToken('', true)
  } catch {
    throw new AdminError('google')
  }
  const result = await call<{ sitzung?: string; ich?: Person }>('anmelden', { method: 'POST', body: JSON.stringify({ google: token }) }, false)
  if (!result.sitzung || !result.ich) throw new AdminError('google')
  write(ADMIN_SESSION, result.sitzung)
  return result.ich
}

export async function me(): Promise<Person> {
  return (await call<{ ich: Person }>('ich', { method: 'GET' })).ich
}

export async function signOutAdmin(): Promise<void> {
  await call('abmelden', { method: 'POST', body: '{}' }).catch(() => undefined)
  write(ADMIN_SESSION, undefined)
}

export async function people(): Promise<Person[]> {
  return (await call<{ personen: Person[] }>('personen', { method: 'GET' })).personen
}

export async function addPerson(name: string, email: string, rolle: Role): Promise<Person> {
  return (await call<{ person: Person }>('personen', { method: 'POST', body: JSON.stringify({ name, email, rolle }) })).person
}

export async function removePerson(id: string): Promise<void> {
  await call(`personen/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function saveCampaign(campaign: Campaign): Promise<Campaign> {
  const result = await call<{ ziel: unknown }>('kampagne', { method: 'POST', body: JSON.stringify(campaign) })
  const saved = readCampaign(result.ziel)
  write(CAMPAIGN_CACHE, saved)
  return saved
}

/* -------------------------------------------- Geteilter Fortschritt (nur CEOs) */

export async function sharedProgress(): Promise<SharedProgress> {
  return call<SharedProgress>('fortschritt', { method: 'GET' })
}

/** Löscht alle Summen auf dem Server – nicht rückgängig zu machen. */
export async function resetSharedProgress(): Promise<SharedProgress> {
  return call<SharedProgress>('fortschritt', { method: 'DELETE' })
}
