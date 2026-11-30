/**
 * Nur die Überschrift von „Gewohnheiten fürs Gedächtnis“ — für Menü und
 * Seitenkopf im Kaltstart. Alles andere steht in `i18n/habitsCopy.ts` und lädt
 * erst mit der Seite (P4), wie bei `brainCareHeading.ts`.
 */
const HEADING: Record<string, string> = {
  de: 'Gewohnheiten fürs Gedächtnis',
  en: 'Habits for memory',
  fr: 'Habitudes pour la mémoire',
  es: 'Hábitos para la memoria',
  it: 'Abitudini per la memoria',
  pt: 'Hábitos para a memória',
}

export function habitsHeading(language: string): string {
  return HEADING[(language || 'en').slice(0, 2).toLowerCase()] ?? (HEADING.en as string)
}
