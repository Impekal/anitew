/**
 * Welche Modelle es bei einem Anbieter gerade gibt — gefragt statt geraten.
 *
 * Übernommen aus AKIYES (`src/lib/aiModels.ts`, `aiKeyCheck.ts`), Wunsch des
 * Nutzers 2.12.2026: „nach den gleichen Logiken, Modellwahl, Automatismen“.
 * Ein fest eingetragener Modellname ist ein Verfallsdatum, das niemand sieht
 * (Google gibt `gemini-2.5-flash` neuen Schlüsseln schon nicht mehr). Darum:
 *
 *  1. **Fragen** — jeder Anbieter zählt seine Modelle unter einer Adresse auf.
 *  2. **Sieben** — Sprache, Bild, Einbettung … taugen nicht fürs Gespräch.
 *  3. **Ordnen** — vorn das schnelle Alltagsmodell der neuesten Reihe.
 *
 * Die Liste (nur Namen, nie ein Schlüssel) liegt 12 Stunden im Gerätespeicher.
 * Dieses Modul lädt erst mit dem Coach (kein Kaltstart-Gewicht).
 */
import type { CoachProvider } from './coach.ts'

/** Was gefragt wird, wenn noch keine Liste bekannt ist — das Sprungbrett, nicht die Wahrheit. */
export const DEFAULT_MODELS: Readonly<Record<CoachProvider, string>> = {
  gemini: 'gemini-3.6-flash',
  openrouter: 'openrouter/free',
  groq: 'llama-3.3-70b-versatile',
  // Im öffentlichen NVIDIA-Katalog verfügbar; dient auch der kurzen Schlüsselprüfung.
  nvidia: 'nvidia/nemotron-3.5-lightning-30b-a3b',
  openai: 'gpt-5.6-luna',
  anthropic: 'claude-opus-5',
  mistral: 'mistral-small-latest',
}

/** Der Router für kostenlose OpenRouter-Modelle — wählt selbst unter den gerade verfügbaren. */
export const OPENROUTER_FREE = 'openrouter/free'

/** Bei OpenRouter nur, was nichts kostet: Name endet auf `:free` oder ist der Gratis-Router. */
export function openRouterFree(model: string): boolean {
  const name = model.trim().toLowerCase()
  return name === OPENROUTER_FREE || name.endsWith(':free')
}

/** NVIDIA antwortet Browsern ohne CORS-Freigabe — darum über ANITEWs eigene Weiterleitung. */
export const NVIDIA_CHAT_RELAY = '/api/nvidia/chat/completions'
const NVIDIA_MODELS_RELAY = '/api/nvidia/models'

const MODEL_URLS: Readonly<Record<CoachProvider, string>> = {
  gemini: 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',
  openrouter: 'https://openrouter.ai/api/v1/models',
  groq: 'https://api.groq.com/openai/v1/models',
  nvidia: NVIDIA_MODELS_RELAY,
  openai: 'https://api.openai.com/v1/models',
  anthropic: 'https://api.anthropic.com/v1/models?limit=100',
  mistral: 'https://api.mistral.ai/v1/models',
}

/** Namensteile, die ein Modell für das Gespräch untauglich machen (am Namen, nicht an einer Liste). */
const UNFIT = ['embed', 'whisper', 'tts', 'audio', 'speech', 'transcribe', 'dall-e', 'imagen', 'image', 'veo',
  'sora', 'moderation', 'rerank', 'guard', 'safety', 'ocr', 'aqa', 'davinci', 'babbage', 'search-', 'live', 'robotics',
  'computer-use', 'learnlm']

export function chatModel(id: string): boolean {
  const name = id.toLowerCase()
  return !UNFIT.some((part) => name.includes(part))
}

/** Die höchste Versionsnummer im Namen: `gemini-3.6-flash` → 3,6; `claude-haiku-4-5` → 4,5. */
export function versionOf(id: string): number {
  const withoutDates = id.replace(/\d{4}-\d{2}-\d{2}/g, ' ').replace(/\b\d{5,}\b/g, ' ')
  const decimals = withoutDates.replace(/(\d)-(\d)(?![\d])/g, '$1.$2')
  let highest = 0
  for (const match of decimals.matchAll(/(?<![\d.])(\d{1,2}(?:\.\d{1,2})?)(?![\d])/g)) {
    const value = Number.parseFloat(match[1]!)
    if (Number.isFinite(value) && value > highest && value < 100) highest = value
  }
  return highest
}

/** Wie gut ein Modell für kurze Coach-Fragen ist: Alltagsreihe, neueste Version, keine Vorschau. */
export function modelRank(id: string): number {
  const name = id.toLowerCase()
  let rank = versionOf(name) * 10
  if (/(flash|mini|small|haiku|lite)/.test(name)) rank += 100
  if (/latest/.test(name)) rank += 8
  if (/(preview|experimental|[-_]exp\b|beta|alpha|nightly)/.test(name)) rank -= 60
  if (/\d{4}-\d{2}-\d{2}|\b\d{6,8}\b/.test(name)) rank -= 20
  if (/free/.test(name)) rank += 5
  return rank
}

export function orderModels(ids: readonly string[]): string[] {
  return [...new Set(ids)].filter(chatModel).sort((a, b) => modelRank(b) - modelRank(a) || a.localeCompare(b))
}

/** Unter 20 Milliarden Parametern (Größe im Namen) schreibt ein Modell keinen guten Rat — kein Ersatz. */
export function tooSmall(id: string): boolean {
  const sizes = [...id.toLowerCase().matchAll(/(?<![a-z])(\d+(?:\.\d+)?)b(?![a-z])/g)].map((m) => Number(m[1]))
  const size = sizes.length ? Math.max(...sizes) : 0
  return size > 0 && size < 20
}

export class ModelListError extends Error {
  constructor(readonly status: number | undefined, message: string) {
    super(message)
  }
}

function authHeaders(provider: CoachProvider, key: string): Record<string, string> {
  if (provider === 'anthropic') {
    return { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }
  }
  if (provider === 'gemini') return { 'x-goog-api-key': key }
  // Der öffentliche NVIDIA-Katalog braucht keinen Schlüssel — er geht dort nicht mit.
  if (provider === 'nvidia') return {}
  return { authorization: `Bearer ${key}` }
}

/** Die Modelle eines Anbieters, frisch gefragt und geordnet. */
export async function listModels(provider: CoachProvider, key: string, signal?: AbortSignal): Promise<string[]> {
  let response: Response
  try {
    response = await fetch(MODEL_URLS[provider], { headers: authHeaders(provider, key.trim()), signal, credentials: 'omit' })
  } catch {
    throw new ModelListError(undefined, 'offline')
  }
  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new ModelListError(response.status, `HTTP ${response.status}${text ? ` — ${text.slice(0, 300)}` : ''}`)
  }
  const body = (await response.json()) as {
    data?: { id?: string; pricing?: Record<string, string | number> }[]
    models?: { name?: string; supportedGenerationMethods?: string[] }[]
  }
  if (provider === 'gemini') {
    return orderModels((body.models ?? [])
      .filter((entry) => (entry.supportedGenerationMethods ?? []).includes('generateContent'))
      .map((entry) => (entry.name ?? '').replace(/^models\//, ''))
      .filter(Boolean))
  }
  if (provider === 'openrouter') {
    // Nur kostenlose Modelle — am Namen und am mitgelieferten Preis. Vorn der Gratis-Router.
    const free = (body.data ?? []).filter((entry) => {
      const id = entry.id ?? ''
      if (!openRouterFree(id)) return false
      const price = entry.pricing
      return !price || (Number(price.prompt ?? 0) === 0 && Number(price.completion ?? 0) === 0)
    }).map((entry) => entry.id ?? '')
    return [OPENROUTER_FREE, ...orderModels(free).filter((id) => id !== OPENROUTER_FREE)]
  }
  return orderModels((body.data ?? []).map((entry) => entry.id ?? '').filter(Boolean))
}

/* ------------------------------------------------------------------ Merken */

const CACHE = 'anitew.coach.models'
/** Modelle kommen und gehen im Wochentakt: einmal am Tag fragen genügt. „Modelle laden“ fragt sofort. */
const FRESH_MS = 12 * 60 * 60 * 1000

function cache(): Record<string, { ids?: unknown; time?: unknown }> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(CACHE) ?? '{}')
    return raw !== null && typeof raw === 'object' ? (raw as Record<string, { ids?: unknown; time?: unknown }>) : {}
  } catch {
    return {}
  }
}

export function rememberedModels(provider: CoachProvider, now = Date.now()): string[] | null {
  const entry = cache()[provider]
  if (!entry || !Array.isArray(entry.ids) || !entry.ids.length || typeof entry.time !== 'number') return null
  if (now - entry.time > FRESH_MS) return null
  return entry.ids.filter((id): id is string => typeof id === 'string')
}

export function rememberModels(provider: CoachProvider, ids: readonly string[], now = Date.now()): void {
  try {
    const all = cache()
    all[provider] = { ids: [...ids], time: now }
    localStorage.setItem(CACHE, JSON.stringify(all))
  } catch {
    // Ohne Gerätespeicher gilt die Liste eben nur für diesen Besuch.
  }
}

/** Die Liste — gemerkt, sonst gefragt. `fresh` übergeht das Merken („Modelle laden“). */
export async function fetchModels(provider: CoachProvider, key: string, fresh = false, signal?: AbortSignal): Promise<string[]> {
  if (!fresh) {
    const remembered = rememberedModels(provider)
    if (remembered) return remembered
  }
  const ids = await listModels(provider, key, signal)
  if (ids.length) rememberModels(provider, ids)
  return ids
}

/**
 * Was gefragt wird: 1. die ausdrückliche Wahl, 2. das bestplatzierte Modell der gemerkten Liste,
 * 3. der eingetragene Name. Bei OpenRouter gilt eine Wahl nur, wenn sie kostenlos ist.
 */
export function modelFor(provider: CoachProvider, chosen: string | undefined): string {
  const valid = (id: string | undefined) => !!id && (provider !== 'openrouter' || openRouterFree(id))
  if (valid(chosen?.trim())) return chosen!.trim()
  return rememberedModels(provider)?.find(valid) ?? DEFAULT_MODELS[provider]
}

/* -------------------------------------------------------- Automatik bei Fehlern */

/** Spricht die Absage von einem Modell, das es nicht (mehr) gibt? Nur dann hilft ein anderes. */
export function isModelGone(message: string): boolean {
  const text = message.toLowerCase()
  if (/(invalid[_ ]api[_ ]key|unauthorized|authentication|permission|quota|rate.?limit|insufficient)/.test(text)) return false
  return /model/.test(text) &&
    /(not found|no longer available|does not exist|not exist|decommissioned|deprecated|unsupported|invalid|unknown|404)/.test(text)
}

/** Vorübergehend überlastet — 503, 529, „high demand“, „overloaded“. */
export function isOverloaded(status: number, message: string): boolean {
  if (status === 503 || status === 529) return true
  return /high demand|overloaded|temporarily unavailable|service unavailable|try again later/.test(message.toLowerCase())
}

/**
 * Eine Grenze, die nur dieses Modell betrifft: Gemini zählt das Kontingent je Modell, OpenRouter meldet
 * „rate-limited upstream“. Tages- und Minutengrenzen des ganzen Kontos betreffen jedes Modell gleich.
 */
export function isModelLimit(provider: CoachProvider, status: number, message: string): boolean {
  const text = message.toLowerCase()
  if (provider === 'gemini') return status === 429 && /quota|resource_exhausted|rate.?limit/.test(text)
  if (provider !== 'openrouter') return false
  if (/free-models-per-day|free-models-per-min|per-day|daily|credits|insufficient/.test(text)) return false
  return status === 429 || /rate-limited upstream|rate limited upstream|temporarily rate-limited/.test(text)
}

/** Ersatzmodelle in Rangfolge: Gemini Flash vor Flash-Lite vor Pro vor Gemma; OpenRouter der Gratis-Router zuletzt. */
export function replacementOrder(provider: CoachProvider, ids: readonly string[], rejected: string): string[] {
  let order = ids.filter((id) => id !== rejected && !tooSmall(id))
  if (provider === 'gemini') {
    const rank = (id: string) => (/gemma/i.test(id) ? 3 : /flash-lite/i.test(id) ? 1 : /flash/i.test(id) ? 0 : /pro/i.test(id) ? 2 : 4)
    order = order.map((id, index) => ({ id, index })).sort((a, b) => rank(a.id) - rank(b.id) || a.index - b.index).map((x) => x.id)
  }
  if (provider === 'openrouter') {
    order = order.filter(openRouterFree)
    order = [...order.filter((id) => id !== OPENROUTER_FREE), ...order.filter((id) => id === OPENROUTER_FREE)]
  }
  return order
}

/* ------------------------------------------------------------ Schlüssel prüfen */

/**
 * Einen Schlüssel prüfen, bevor die App ihn als fertig meldet. Drei Ausgänge: `ok`, `rejected`
 * (401/403 — dieser Schlüssel ist es nicht) und `unchecked` (kein Netz, Anbieter gestört): Dann
 * entscheidet der Mensch, ob er ihn trotzdem ablegt. 429 heißt: erkannt, nur gerade gebremst — gut.
 */
export type KeyVerdict = 'ok' | 'rejected' | 'unchecked'

export function verdictFor(status: number | undefined): KeyVerdict {
  if (status === undefined) return 'unchecked'
  if (status === 401 || status === 403) return 'rejected'
  if (status === 429) return 'ok'
  if (status >= 500 || status === 404) return 'unchecked'
  return 'rejected'
}

export async function checkKey(provider: CoachProvider, key: string): Promise<{ verdict: KeyVerdict; models: string[] }> {
  const trimmed = key.trim()
  if (!trimmed) return { verdict: 'rejected', models: [] }
  try {
    if (provider === 'nvidia') {
      // Der öffentliche Katalog nimmt auch erfundene Schlüssel — darum eine Ein-Token-Anfrage.
      const response = await fetch(NVIDIA_CHAT_RELAY, {
        method: 'POST', credentials: 'omit', signal: AbortSignal.timeout(45_000),
        headers: { 'content-type': 'application/json', authorization: `Bearer ${trimmed}` },
        body: JSON.stringify({ model: DEFAULT_MODELS.nvidia, messages: [{ role: 'user', content: 'Reply with OK.' }], max_tokens: 1 }),
      }).catch(() => undefined)
      if (response === undefined) return { verdict: 'unchecked', models: [] }
      await response.body?.cancel().catch(() => undefined)
      if (!response.ok) {
        return { verdict: response.status === 401 || response.status === 403 ? 'rejected' : 'unchecked', models: [] }
      }
    }
    if (provider === 'openrouter') {
      // `GET /models` ist öffentlich; erst `GET /key` beschreibt genau diesen Schlüssel.
      const response = await fetch('https://openrouter.ai/api/v1/key', { headers: { authorization: `Bearer ${trimmed}` }, credentials: 'omit' })
        .catch(() => undefined)
      if (response === undefined) return { verdict: 'unchecked', models: [] }
      if (!response.ok) return { verdict: verdictFor(response.status), models: [] }
    }
    const models = await listModels(provider, trimmed)
    if (models.length) rememberModels(provider, models)
    return { verdict: 'ok', models }
  } catch (error) {
    return { verdict: error instanceof ModelListError ? verdictFor(error.status) : 'unchecked', models: [] }
  }
}
