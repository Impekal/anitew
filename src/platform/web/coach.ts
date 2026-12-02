/**
 * Der Draht des Coaches zu den KI-Anbietern (Backlog M · D-031 · D-034).
 *
 * Die einzige Stelle der App, die das Netz für Inhalte anfasst — und sie
 * tut es nur auf Fingertipp, nur mit dem **eigenen Schlüssel** des
 * Menschen und nur zum gewählten Anbieter. Der Schlüssel liegt in den
 * Einstellungen dieses Geräts und geht in genau einen Header. Einzige
 * Ausnahme ist NVIDIA: Es nimmt keine Browseranfragen an, darum leitet
 * ANITEWs eigener Server sie weiter — nur nach ausdrücklicher Zustimmung
 * und ohne etwas zu speichern (wie in AKIYES).
 *
 * Seit 2.12.2026 nach dem Vorbild von AKIYES (Wunsch des Nutzers): die
 * kostenlosen Anbieter zuerst (Gemini, OpenRouter, Groq, NVIDIA), dann die
 * bezahlten (ChatGPT, Claude); je Schlüssel ein wählbares Modell oder
 * „automatisch“; fällt ein Modell aus, übernimmt selbsttätig ein anderes
 * desselben Schlüssels, erst dann der nächste Schlüssel (`coachModels.ts`).
 *
 * Bewusst rohes `fetch` statt SDKs: Das Kaltstart-Budget (P4) zählt jede
 * Abhängigkeit — und dieses Modul lädt ohnehin erst mit der ersten Frage.
 */

import { COACH_MAX_TOKENS } from '../../core/coach/prompt.ts'
import type { CoachPort, CoachRequest } from '../../core/coach/prompt.ts'
import {
  NVIDIA_CHAT_RELAY, OPENROUTER_FREE, fetchModels, isModelGone, isModelLimit, isOverloaded, modelFor,
  rememberedModels, replacementOrder,
} from './coachModels.ts'

/**
 * Die Anbieter in der Reihenfolge der Auswahl (Nutzer 2.12.2026): kostenlos nutzbar zuerst, dann die
 * bezahlten. Mistral steht nur noch für früher gespeicherte Schlüssel in der Liste und wird nicht mehr
 * angeboten (`OFFERED_COACH_PROVIDERS`).
 */
export const COACH_PROVIDERS = [
  'gemini',
  'openrouter',
  'groq',
  'nvidia',
  'openai',
  'anthropic',
  'mistral',
] as const
export type CoachProvider = (typeof COACH_PROVIDERS)[number]
export const OFFERED_COACH_PROVIDERS: readonly CoachProvider[] = COACH_PROVIDERS.filter((p) => p !== 'mistral')

export const DEFAULT_COACH_PROVIDER: CoachProvider = 'gemini'

/** Wo die Anbieterwahl in den Einstellungen liegt. */
export const COACH_PROVIDER_SETTING = 'coach.provider'

/** Der Schlüssel je Anbieter — wer wechselt, verliert keinen Schlüssel. */
export function coachKeySettingFor(provider: CoachProvider): string {
  return `coach.key.${provider}`
}

/** Die alte Zeile aus D-031-Zeiten: ein Anthropic-Schlüssel ohne Anbieter. */
export const LEGACY_COACH_KEY_SETTING = 'coach.key'

/** Die Anzeigenamen — Eigennamen, keine Übersetzungen. */
export const COACH_PROVIDER_NAMES: Readonly<Record<CoachProvider, string>> = {
  gemini: 'Google Gemini',
  openrouter: 'OpenRouter',
  groq: 'Groq',
  nvidia: 'NVIDIA',
  openai: 'ChatGPT (OpenAI)',
  anthropic: 'Claude (Anthropic)',
  mistral: 'Mistral',
}

/** Wo der Schlüssel entsteht — der Direktlink je Anbieter (wie in AKIYES). */
export const COACH_KEY_URLS: Readonly<Record<CoachProvider, string>> = {
  gemini: 'https://aistudio.google.com/app/apikey',
  openrouter: 'https://openrouter.ai/keys',
  groq: 'https://console.groq.com/keys',
  // Die Schlüsselseite liegt hinter dem Profilbild; die Startseite ändert sich nicht.
  nvidia: 'https://build.nvidia.com/',
  openai: 'https://platform.openai.com/api-keys',
  anthropic: 'https://platform.claude.com/settings/keys',
  mistral: 'https://console.mistral.ai/api-keys',
}

/** Kostenlos nutzbar (Gratis-Kontingent) oder nur gegen Guthaben — der eine Satz über Geld. */
export function freeToUse(provider: CoachProvider): boolean {
  return provider === 'gemini' || provider === 'openrouter' || provider === 'groq' || provider === 'nvidia'
}

export type CoachFailure =
  | 'no-key'
  | 'bad-key'
  | 'forbidden'
  | 'limited'
  | 'offline'
  | 'refused'
  | 'failed'

export class CoachError extends Error {
  constructor(readonly reason: CoachFailure) {
    super(reason)
    this.name = 'CoachError'
  }
}

/**
 * Eine HTTP-Antwort der Anbieter in eine ehrliche Diagnose übersetzen
 * (F-09, Runde 2). 401 und 403 sind **nicht** dasselbe: Groq etwa meldet
 * 403 bei fehlender Berechtigung trotz gültigem Schlüssel — wer dann
 * „Schlüssel prüfen“ liest, sucht am falschen Ort. Text- und Fotopfad
 * benutzen dieselbe Tabelle, damit die Diagnosen nie auseinanderlaufen.
 */
export function failureForStatus(status: number): CoachFailure | undefined {
  if (status === 401) return 'bad-key'
  if (status === 403) return 'forbidden'
  if (status === 429) return 'limited'
  return undefined
}

interface ProviderCall {
  url: string
  headers: Record<string, string>
  body: unknown
  /** Zieht den Antworttext heraus — oder wirft den passenden Fehler. */
  parse(payload: unknown): string
}

/** Die OpenAI-kompatible Form, die OpenRouter, Groq, NVIDIA und Mistral sprechen. */
function openAiCall(url: string, key: string, model: string, request: CoachRequest, extra: Record<string, unknown> = {}): ProviderCall {
  return {
    url,
    headers: { authorization: `Bearer ${key}` },
    body: {
      model,
      max_tokens: COACH_MAX_TOKENS,
      messages: [
        { role: 'system', content: request.system },
        { role: 'user', content: request.question },
      ],
      ...extra,
    },
    parse: (payload) => {
      const body = payload as { choices?: { message?: { content?: string } }[] }
      return body.choices?.[0]?.message?.content ?? ''
    },
  }
}

function callFor(provider: CoachProvider, key: string, model: string, request: CoachRequest): ProviderCall | Promise<ProviderCall> {
  switch (provider) {
    case 'gemini':
      return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        headers: { 'x-goog-api-key': key },
        body: {
          system_instruction: { parts: [{ text: request.system }] },
          contents: [{ role: 'user', parts: [{ text: request.question }] }],
          generationConfig: { maxOutputTokens: COACH_MAX_TOKENS },
        },
        parse: (payload: unknown) => {
          const body = payload as {
            promptFeedback?: { blockReason?: string }
            candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[]
          }
          if (body.promptFeedback?.blockReason !== undefined) throw new CoachError('refused')
          return (body.candidates?.[0]?.content?.parts ?? [])
            .filter((part) => part.thought !== true)
            .map((part) => part.text ?? '')
            .join('')
        },
      }
    case 'anthropic':
      return {
        url: 'https://api.anthropic.com/v1/messages',
        headers: {
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: {
          model,
          max_tokens: COACH_MAX_TOKENS,
          system: request.system,
          messages: [{ role: 'user', content: request.question }],
        },
        parse: (payload: unknown) => {
          const body = payload as {
            stop_reason?: string
            content?: readonly { type: string; text?: string }[]
          }
          if (body.stop_reason === 'refusal') throw new CoachError('refused')
          return (body.content ?? [])
            .filter((block) => block.type === 'text')
            .map((block) => block.text ?? '')
            .join('')
        },
      }
    case 'openai':
      return import('./openaiCoach.ts').then(({ openAiResponsesCall }) =>
        openAiResponsesCall(key, model, request),
      )
    case 'groq':
      return openAiCall('https://api.groq.com/openai/v1/chat/completions', key, model, request)
    case 'openrouter':
      // Fällt ein Gratis-Modell aus, springt OpenRouter selbst auf den Gratis-Router — nie auf ein bezahltes.
      return openAiCall('https://openrouter.ai/api/v1/chat/completions', key, model, request,
        model === OPENROUTER_FREE ? {} : { models: [model, OPENROUTER_FREE] })
    case 'nvidia':
      return openAiCall(NVIDIA_CHAT_RELAY, key, model, request)
    case 'mistral':
      return openAiCall('https://api.mistral.ai/v1/chat/completions', key, model, request)
  }
}

export interface CoachConfig {
  provider: CoachProvider
  key: string | undefined
  label?: string
  /** Ausdrücklich gewähltes Modell; leer = automatisch das beste der Liste. */
  model?: string
}

export const COACH_ATTEMPT_TIMEOUT_MS = 15_000
/** Wie lange ein ausgefallenes Modell gemieden wird, bevor es wieder an der Reihe ist. */
export const MODEL_AVOID_MS = 30 * 60 * 1000

/** Ein gescheiterter Versuch mit Status und Wortlaut — daraus entscheidet die Automatik. */
class AttemptFailure extends Error {
  constructor(readonly failure: CoachError, readonly status: number, readonly detail: string) {
    super(failure.reason)
  }
}

/**
 * Jeder Schlüssel wird in der eingestellten Reihenfolge versucht. Innerhalb eines Schlüssels übernimmt
 * bei einem Modellproblem (abgeschaltet, überlastet, Kontingent je Modell, leere Antwort) erst ein
 * anderes Modell desselben Schlüssels — bei OpenRouter bis zu drei, sonst zwei. Abkühlzeiten liegen
 * nur im Arbeitsspeicher.
 */
export function createWebCoach(readConfig: () => Promise<CoachConfig | readonly CoachConfig[]>): CoachPort {
  const unavailable = new Map<string, { until: number; reason: CoachFailure }>()
  const avoided = new Map<string, number>()
  const isAvoided = (identity: string, model: string) => (avoided.get(`${identity}|${model}`) ?? 0) > Date.now()

  async function attempt(provider: CoachProvider, key: string, model: string, request: CoachRequest, identity: string): Promise<string> {
    const controller = new AbortController()
    let timeout: ReturnType<typeof setTimeout> | undefined
    const run = async () => {
      const call = await callFor(provider, key, model, request)
      let response: Response
      try {
        response = await fetch(call.url, {
          method: 'POST', redirect: 'error', signal: controller.signal,
          headers: { 'content-type': 'application/json', ...call.headers },
          body: JSON.stringify(call.body),
        })
      } catch { throw new AttemptFailure(new CoachError('offline'), 0, '') }
      if (!response.ok) {
        const detail = await response.text().catch(() => '')
        if (response.status === 429 && !isModelLimit(provider, 429, detail)) {
          const retry = response.headers.get('retry-after')
          const seconds = retry === null ? NaN : Number(retry)
          const date = retry === null ? NaN : Date.parse(retry)
          const until = Number.isFinite(seconds) ? Date.now() + seconds * 1000 : date
          unavailable.set(identity, { until: Math.max(Date.now() + 30_000,
            Number.isFinite(until) ? until : Date.now() + 300_000), reason: 'limited' })
        }
        const classified = failureForStatus(response.status)
        if (classified === 'bad-key' || classified === 'forbidden') {
          unavailable.set(identity, { until: Date.now() + 300_000, reason: classified })
        }
        throw new AttemptFailure(new CoachError(classified ?? 'failed'), response.status, detail)
      }
      const text = call.parse(await response.json()).trim()
      if (text === '' || (request.accepts !== undefined && !request.accepts(text))) {
        throw new AttemptFailure(new CoachError('failed'), 200, 'empty')
      }
      return text
    }
    const deadline = new Promise<never>((_, reject) => {
      timeout = setTimeout(() => {
        controller.abort()
        reject(new AttemptFailure(new CoachError('failed'), 0, 'timeout'))
      }, COACH_ATTEMPT_TIMEOUT_MS)
    })
    try {
      return await Promise.race([run(), deadline])
    } catch (error) {
      if (error instanceof AttemptFailure) throw error
      throw new AttemptFailure(error instanceof CoachError ? error : new CoachError('failed'), 0, '')
    } finally {
      clearTimeout(timeout)
      controller.abort()
    }
  }

  return {
    async ask(request: CoachRequest): Promise<string> {
      const loaded = await readConfig()
      const entries: readonly CoachConfig[] = Array.isArray(loaded) ? loaded : [loaded as CoachConfig]
      let last = new CoachError('no-key')
      const tried = new Set<string>()
      for (const [index, entry] of entries.entries()) {
        const { provider, key } = entry
        if (typeof key !== 'string' || !key.trim() || !COACH_PROVIDERS.includes(provider)) continue
        const identity = `${provider}:${key.trim()}`
        if (tried.has(identity)) continue
        tried.add(identity)
        const cooldown = unavailable.get(identity)
        if (cooldown !== undefined && cooldown.until > Date.now()) {
          last = new CoachError(cooldown.reason)
          continue
        }
        request.onAttempt?.({ provider, label: entry.label ?? '', position: index + 1 })
        let model = modelFor(provider, entry.model)
        // Ein eben ausgefallenes Modell nicht gleich wieder fragen — außer es wurde ausdrücklich gewählt.
        if (!entry.model && isAvoided(identity, model)) {
          model = replacementOrder(provider, rememberedModels(provider) ?? [], model)
            .find((id) => !isAvoided(identity, id)) ?? model
        }
        let extra = provider === 'openrouter' ? 3 : 2
        const used = new Set<string>()
        for (;;) {
          used.add(model)
          try {
            const answer = await attempt(provider, key.trim(), model, request, identity)
            unavailable.delete(identity)
            return answer
          } catch (error) {
            const failed = error as AttemptFailure
            last = failed.failure
            const gone = failed.status >= 400 && isModelGone(failed.detail)
            const weak = gone || isOverloaded(failed.status, failed.detail) ||
              isModelLimit(provider, failed.status, failed.detail) ||
              (failed.status === 200 && failed.detail === 'empty' && request.accepts === undefined) ||
              failed.detail === 'timeout'
            if (!weak || extra <= 0 || failed.failure.reason === 'bad-key' || failed.failure.reason === 'forbidden') break
            avoided.set(`${identity}|${model}`, Date.now() + MODEL_AVOID_MS)
            // Ein abgeschaltetes Modell: frisch nachfragen. Sonst genügt die gemerkte Liste (kein Extra-Netz).
            const ids = gone
              ? await fetchModels(provider, key.trim(), true).catch(() => [] as string[])
              : rememberedModels(provider) ?? []
            const next = replacementOrder(provider, ids, model).find((id) => !used.has(id) && !isAvoided(identity, id))
            if (next === undefined) break
            request.onModelSwitch?.({ from: model, to: next })
            model = next
            extra -= 1
          }
        }
      }
      throw last
    },
  }
}
