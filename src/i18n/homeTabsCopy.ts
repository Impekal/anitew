/**
 * Nur die vier Tab-Wörter und die Bezeichnung der Leiste – das Einzige von „Heute/Kurse/Üben/Ich“,
 * das beim Kaltstart gebraucht wird (Budget P4). Alles Übrige steht in homeCopy.ts und lädt nach.
 */
export interface HomeTabsCopy { today: string; courses: string; practise: string; me: string; label: string }

export const HOME_TABS_COPY: Record<'de' | 'en' | 'fr' | 'es' | 'it' | 'pt', HomeTabsCopy> = {
  de: { today: 'Heute', courses: 'Kurse', practise: 'Üben', me: 'Ich', label: 'Bereiche' },
  en: { today: 'Today', courses: 'Courses', practise: 'Practise', me: 'Me', label: 'Sections' },
  fr: { today: 'Aujourd’hui', courses: 'Cours', practise: 'S’entraîner', me: 'Moi', label: 'Sections' },
  es: { today: 'Hoy', courses: 'Cursos', practise: 'Practicar', me: 'Yo', label: 'Secciones' },
  it: { today: 'Oggi', courses: 'Corsi', practise: 'Allenarsi', me: 'Io', label: 'Sezioni' },
  pt: { today: 'Hoje', courses: 'Cursos', practise: 'Praticar', me: 'Eu', label: 'Secções' },
}

export function homeTabsFor(language: string): HomeTabsCopy {
  return HOME_TABS_COPY[(language || 'en').slice(0, 2).toLowerCase() as keyof typeof HOME_TABS_COPY] ?? HOME_TABS_COPY.en
}
