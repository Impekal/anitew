import type { Dictionary } from '../i18n/index.ts'

/** Setzt den Namen des KI-Coachs („Atta“ …) in die Coach-Texte ein, die `{name}` tragen. */
export function withCoachName(dictionary: Dictionary, name: string): Dictionary {
  const coach = dictionary.coach
  const put = (text: string) => text.replace('{name}', name)
  return { ...dictionary, coach: { ...coach, heading: put(coach.heading), thinking: put(coach.thinking), askPlaceholder: put(coach.askPlaceholder) } }
}
