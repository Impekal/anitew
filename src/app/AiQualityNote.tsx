import { useEffect, useState } from 'react'

import type { SettingsStore } from '../core/ports.ts'

/**
 * Ein kleiner, ehrlicher Hinweis an den KI-Funktionen (Nutzer 2.12.2026): Die beste Qualität liefern
 * meist Claude oder ChatGPT, beide kostenpflichtig; für den persönlichen Gebrauch reichen die
 * kostenlosen Anbieter meist. Wer schon Claude oder ChatGPT nutzt, sieht ihn nicht. Beide Namen
 * verlinken auf die Schlüsselseite des Anbieters.
 */
const NOTE = {
  de: 'Die beste Qualität liefern meist {claude} oder {chatgpt} – beide kostenpflichtig. Für den persönlichen Gebrauch reichen die kostenlosen Anbieter in der Regel gut aus.',
  en: '{claude} or {chatgpt} usually give the best quality – both are paid. For personal use, the free providers are generally fine.',
  fr: '{claude} ou {chatgpt} offrent en général la meilleure qualité – tous deux payants. Pour un usage personnel, les fournisseurs gratuits suffisent généralement.',
  es: '{claude} o {chatgpt} suelen dar la mejor calidad, ambos de pago. Para un uso personal, los proveedores gratuitos suelen bastar.',
  it: '{claude} o {chatgpt} di solito offrono la qualità migliore – entrambi a pagamento. Per un uso personale, i fornitori gratuiti in genere bastano.',
  pt: '{claude} ou {chatgpt} costumam dar a melhor qualidade – ambos pagos. Para uso pessoal, os fornecedores gratuitos geralmente chegam.',
} as const

export function aiQualityNote(): string {
  const lang = document.documentElement.lang.slice(0, 2)
  return lang in NOTE ? NOTE[lang as keyof typeof NOTE] : NOTE.en
}

/** Nutzt jemand schon einen der beiden bezahlten Anbieter? */
export function usesPaidProvider(providers: readonly string[]): boolean {
  return providers.some((provider) => provider === 'anthropic' || provider === 'openai')
}

/** Der Hinweis — mit bekannten Anbietern sofort, sonst liest er die gespeicherten Schlüssel selbst. */
export function AiQualityNote({ providers, settings }: { providers?: readonly string[]; settings?: SettingsStore }) {
  const [loaded, setLoaded] = useState<readonly string[] | undefined>(undefined)
  useEffect(() => {
    if (providers !== undefined || settings === undefined) return
    let active = true
    void import('../platform/web/coachKeys.ts')
      .then(({ loadCoachKeys }) => loadCoachKeys(settings))
      .then((keys) => { if (active) setLoaded(keys.map((key) => key.provider)) }, () => { if (active) setLoaded([]) })
    return () => { active = false }
  }, [providers, settings])
  const known = providers ?? loaded
  if (known === undefined || usesPaidProvider(known)) return null
  // Immer mit Link zu den beiden KIs (Nutzer 2.12.2026): direkt auf ihre Schlüsselseiten, wie im Coach.
  const parts = aiQualityNote().split(/(\{claude\}|\{chatgpt\})/)
  return <p className="hint ai-quality-note">
    {parts.map((part, index) => part === '{claude}'
      ? <a key={index} href="https://platform.claude.com/settings/keys" target="_blank" rel="noreferrer noopener" className="coach-key-link">Claude</a>
      : part === '{chatgpt}'
        ? <a key={index} href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer noopener" className="coach-key-link">ChatGPT</a>
        : part)}
  </p>
}
