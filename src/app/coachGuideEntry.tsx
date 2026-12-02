import { StrictMode } from 'react'
import type { Root } from 'react-dom/client'

import { CoachKeyGuidePage } from './CoachKeyGuide.tsx'
import { coachGuideCopy } from './coachGuideCopy.ts'

/** „KI“ heißt in den sechs Sprachen der App so — für „Atta KI“ in der Anleitung. */
const AI_WORD: Readonly<Record<string, string>> = { de: 'KI', en: 'AI', fr: 'IA', es: 'IA', it: 'IA', pt: 'IA' }

/** Die Anleitung mit Bildern als eigene Seite (`/?anleitung=ki-schluessel&anbieter=…&sprache=…&coach=…`). */
export function renderCoachKeyGuide(root: Root): void {
  const params = new URLSearchParams(location.search)
  const asked = (params.get('sprache') ?? navigator.language).slice(0, 2)
  const language = asked in coachGuideCopy ? asked : 'en'
  document.documentElement.lang = language
  const coach = /^(Atta|Lin|Noah)$/.test(params.get('coach') ?? '') ? params.get('coach')! : 'Atta'
  root.render(<StrictMode><CoachKeyGuidePage coach={`${coach} ${AI_WORD[language]}`} /></StrictMode>)
}
