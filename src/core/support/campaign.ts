/**
 * „ANITEW unterstützen“ — die Kampagne in sicherer Form (übernommen aus AKIYES
 * `src/lib/unterstuetzenDaten.ts`, Wunsch des Nutzers 2.12.2026).
 *
 * Derselbe Code in der App und im Worker: Was die App liest und was der Worker
 * speichert, geht durch genau diese Prüfung. Ohne Fenster, ohne Speicher, ohne Netz.
 *
 * Keine Beträge für Nutzer: Der Balken zeigt den Stand mit einem Wort, den Betrag
 * wählt man beim Zahlungsanbieter. Ziel und Stand sind netto (was ankommen muss).
 */

export type PaymentProvider = 'paypal' | 'stripe'
export type Rhythm = 'monatlich' | 'jaehrlich' | 'einmalig' | 'kaffee'
export const RHYTHMS: readonly Rhythm[] = ['einmalig', 'monatlich', 'jaehrlich']
export const PROVIDERS: readonly PaymentProvider[] = ['paypal', 'stripe']

export type PaymentLinks = Record<Rhythm, string>

export interface Campaign {
  /** Das Jahr, für das gesammelt wird. */
  jahr: number
  /** Wer in dieser Kampagne gegeben hat, wird nicht mehr gefragt; eine neue fängt von vorn an. */
  kampagne: string
  /** Ziel in Euro, netto. */
  ziel: number
  /** Bisher erreicht in Euro, netto. */
  erreicht: number
  paypal: PaymentLinks
  stripe: PaymentLinks
  /** Wie oft gefragt wird: alle `abstandTage` Tage … */
  abstandTage: number
  /** … höchstens so oft je Kampagne; 0 = ohne Ende. */
  fragenMax: number
  /** Wann zuletzt in der Verwaltung gespeichert (ms); 0 = nie. */
  geaendert: number
  /**
   * Abo verwalten oder kündigen — Stripe (wie AKIYES, Nutzer 2.12.2026: „alles von AKIYES für
   * Stripe übernehmen“): der Login-Link des Stripe-Kundenportals (`https://billing.stripe.com/p/login/…`).
   * Kein Geheimnis: Wer ihn öffnet, bekommt von Stripe einen Anmeldelink an die eigene E-Mail. Leer: nicht angeboten.
   */
  stripePortal: string
}

export const DEFAULT_ASK_INTERVAL_DAYS = 30
export const DEFAULT_ASK_MAX = 6

const EMPTY: PaymentLinks = { monatlich: '', jaehrlich: '', einmalig: '', kaffee: '' }

/**
 * Der Start (Nutzer 2.12.2026: „kannst du die gleichen Links nehmen. Aber ich ändere das später in
 * der App“): dieselben PayPal-Spendenknöpfe, Stripe-Zahlungslinks und dasselbe Stripe-Kundenportal
 * wie AKIYES, bis ein CEO sie in der Verwaltung ändert.
 */
export const STARTING_CAMPAIGN = {
  jahr: 2026,
  kampagne: '2026',
  paypal: {
    monatlich: 'https://www.paypal.com/donate/?hosted_button_id=ERW6T4LEZE56G',
    jaehrlich: 'https://www.paypal.com/donate/?hosted_button_id=RKC7VX86FZS9G',
    einmalig: 'https://www.paypal.com/donate/?hosted_button_id=MBQ823F9UDJN6',
    kaffee: '',
  },
  /** Dieselben Stripe-Zahlungslinks und dasselbe Kundenportal wie AKIYES (Nutzer 2.12.2026: „bitte übernehmen“). */
  stripe: {
    monatlich: 'https://buy.stripe.com/00waEZ4CEfRO8X457I8AE01',
    jaehrlich: 'https://buy.stripe.com/4gMeVf7OQ0WUddkfMm8AE02',
    einmalig: 'https://buy.stripe.com/9B67sN1qs4961uC0Rs8AE00',
    kaffee: '',
  },
  stripePortal: 'https://billing.stripe.com/p/login/9B67sN1qs4961uC0Rs8AE00',
} as const

/** Nur `https:`-Links — eine kaputte oder fremde Angabe soll nichts öffnen können. */
export function safeLink(value: unknown): string {
  if (typeof value !== 'string' || !value.trim() || value.length > 500) return ''
  // Der Kern kennt kein `URL` (ohne Browser-Bibliothek): https, ein Rechnername, keine Leerzeichen.
  const link = value.trim()
  return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/?#][^\s]*)?$/i.test(link) ? link : ''
}

/** Nur ein Link zu Stripe selbst — nichts anderes darf als „Abo verwalten“ erscheinen. */
export function stripePortalLink(value: unknown): string {
  const link = safeLink(value)
  return /^https:\/\/(?:[a-z0-9-]+\.)*stripe\.com(?:[/?#]|$)/i.test(link) ? link : ''
}

/**
 * PayPal hat kein Portal je Händler: Gekündigt wird im eigenen PayPal-Konto unter
 * „Automatische Zahlungen“ (wie AKIYES).
 */
export const PAYPAL_SUBSCRIPTIONS = 'https://www.paypal.com/myaccount/autopay/'

/** Wo man ein laufendes Abo verwaltet — nur, wo es überhaupt Abos gibt. */
export function manageLinks(campaign: Campaign): { stripe?: string; paypal?: string } {
  const out: { stripe?: string; paypal?: string } = {}
  if (campaign.stripePortal && (campaign.stripe.monatlich || campaign.stripe.jaehrlich)) out.stripe = campaign.stripePortal
  if (campaign.paypal.monatlich || campaign.paypal.jaehrlich) out.paypal = PAYPAL_SUBSCRIPTIONS
  return out
}

/**
 * Das Abzeichen nur mit Beleg (AKIYES, 16.11.2026: „‚Ich unterstütze schon' … jeder kann einfach
 * darauf drücken“). Ein Stripe-Zahlungslink schickt nach der Zahlung zurück in die App, mit der
 * Kennung der Zahlung in der Adresse (`?unterstuetzt={CHECKOUT_SESSION_ID}`); der Worker fragt bei
 * Stripe nach, ob sie bezahlt ist.
 */
export const RETURN_PARAM = 'unterstuetzt'
export const CONFIRM_PATH = '/api/unterstuetzen/bestaetigen'
/** So sieht die Kennung einer Stripe-Checkout-Sitzung aus. */
export const STRIPE_SESSION = /^cs_(?:test|live)_[A-Za-z0-9]{10,200}$/
/** So oft lässt sich derselbe Rücksprung einlösen (eigene Geräte). */
export const CONFIRM_MAX = 3
/** Nur frische Zahlungen zählen. */
export const CONFIRM_WINDOW_MS = 14 * 24 * 60 * 60 * 1000
export type Confirmation = 'ok' | 'nicht-bezahlt' | 'nicht-eingerichtet' | 'verbraucht' | 'fehler'

/** Die Rücksprung-Adresse für Stripe-Zahlungslinks („Nach der Zahlung → Zu deiner Website weiterleiten“). */
export function returnAddress(origin: string): string {
  return `${origin}/?${RETURN_PARAM}={CHECKOUT_SESSION_ID}`
}

/** Was auch immer kommt — heraus kommt eine gültige Kampagne; was nicht passt, fällt auf „gibt es nicht“ zurück. */
export function readCampaign(raw: unknown, now = new Date()): Campaign {
  const r = (raw !== null && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const amount = (value: unknown, fallback: number, max = 10_000_000) =>
    typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max ? value : fallback
  const whole = (value: unknown, fallback: number, from: number, to: number) => {
    const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : NaN
    return n >= from && n <= to ? n : fallback
  }
  const links = (value: unknown): PaymentLinks => {
    const o = (value !== null && typeof value === 'object' ? value : {}) as Record<string, unknown>
    return { monatlich: safeLink(o.monatlich), jaehrlich: safeLink(o.jaehrlich), einmalig: safeLink(o.einmalig), kaffee: safeLink(o.kaffee) }
  }
  const jahr = whole(r.jahr, now.getFullYear(), 2000, 2200)
  const kampagne = typeof r.kampagne === 'string' && r.kampagne.trim()
    ? r.kampagne.trim().replace(/[\u0000-\u001f]/g, '').slice(0, 40)
    : String(jahr)
  return {
    jahr,
    kampagne,
    ziel: amount(r.ziel, 0),
    erreicht: amount(r.erreicht, 0),
    paypal: r.paypal ? links(r.paypal) : EMPTY,
    stripe: r.stripe ? links(r.stripe) : EMPTY,
    abstandTage: whole(r.abstandTage, DEFAULT_ASK_INTERVAL_DAYS, 1, 365),
    fragenMax: whole(r.fragenMax, DEFAULT_ASK_MAX, 0, 120),
    geaendert: amount(r.geaendert, 0, 1e15),
    stripePortal: stripePortalLink(r.stripePortal),
  }
}

/** Anteil am Ziel, 0…1. */
export function share(campaign: Campaign): number {
  return campaign.ziel > 0 ? Math.min(1, campaign.erreicht / campaign.ziel) : 0
}

/** Ein Wort statt Betrag oder Prozent. */
export type Stage = 'anfang' | 'weg' | 'fast' | 'geschafft'
export function stage(part: number): Stage {
  if (part >= 1) return 'geschafft'
  if (part >= 0.6) return 'fast'
  if (part >= 0.25) return 'weg'
  return 'anfang'
}

/** Gibt es überhaupt einen Weg zu unterstützen? */
export function hasPaymentLinks(campaign: Campaign): boolean {
  return PROVIDERS.some((provider) => (['monatlich', 'jaehrlich', 'einmalig', 'kaffee'] as const).some((rhythm) => campaign[provider][rhythm]))
}

/**
 * Soll ANITEW jetzt höflich fragen? Nur, wenn es Wege gibt, man in dieser Kampagne nicht schon
 * dabei ist, seit dem letzten Fragen `abstandTage` vergangen sind und noch nicht `fragenMax`-mal
 * gefragt wurde (AKIYES: einmal im Monat, höchstens sechsmal, bis zu einer neuen Kampagne).
 */
export interface AskState { kampagne: string; count: number; last: number; joined: boolean }

export function shouldAsk(campaign: Campaign, state: AskState | undefined, now: number): boolean {
  if (!hasPaymentLinks(campaign)) return false
  const current = state?.kampagne === campaign.kampagne ? state : undefined
  if (current?.joined) return false
  const count = current?.count ?? 0
  if (campaign.fragenMax > 0 && count >= campaign.fragenMax) return false
  return now - (current?.last ?? 0) >= campaign.abstandTage * 86_400_000
}

export function asked(campaign: Campaign, state: AskState | undefined, now: number): AskState {
  const current = state?.kampagne === campaign.kampagne ? state : undefined
  return { kampagne: campaign.kampagne, count: (current?.count ?? 0) + 1, last: now, joined: current?.joined ?? false }
}

export function joined(campaign: Campaign, value: boolean, state: AskState | undefined): AskState {
  const current = state?.kampagne === campaign.kampagne ? state : undefined
  return { kampagne: campaign.kampagne, count: current?.count ?? 0, last: current?.last ?? 0, joined: value }
}
