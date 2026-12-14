/**
 * Wann die App nach „Fortschritt anonym teilen“ fragt (Nutzer 14.12.2026): gleich nach der Einrichtung,
 * dann alle 15 Tage, ab dem dritten Mal mit „Nicht mehr fragen“. Erst dieses Häkchen – oder der Schalter
 * in den Einstellungen – beendet das Fragen. Das Teilen selbst bleibt ab Werk aus; nur ein Ja schaltet es ein.
 */
export const SHARE_PROMPT = 'share.prompt'
export const ASK_EVERY_DAYS = 15
/** Ab dieser Frage steht „Nicht mehr fragen“ darunter. */
export const STOP_FROM = 3
const DAY = 86_400_000

export interface PromptLog { readonly n: number; readonly at: number }

export function readPrompt(value: unknown): PromptLog {
  const v = value as Partial<PromptLog> | undefined
  const n = typeof v?.n === 'number' && Number.isFinite(v.n) && v.n > 0 ? Math.floor(v.n) : 0
  const at = typeof v?.at === 'number' && Number.isFinite(v.at) ? v.at : 0
  return { n, at }
}

export function shouldAsk(state: { on: unknown; asked: unknown; allSent: boolean; log: PromptLog; now: number }): boolean {
  if (state.on === true || state.asked === true || state.allSent) return false
  // Eine Uhr, die zurückgestellt wurde, fragt nicht sofort wieder.
  return state.log.n === 0 || state.now - state.log.at >= ASK_EVERY_DAYS * DAY
}

/** Die Frage, die jetzt gezeigt wird, ist die (n+1)-te. */
export const offersStop = (log: PromptLog) => log.n + 1 >= STOP_FROM
export const shown = (log: PromptLog, now: number): PromptLog => ({ n: log.n + 1, at: now })
