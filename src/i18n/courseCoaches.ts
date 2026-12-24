import { courseTextEs } from './courseTextEs.ts'
import { courseTextIt } from './courseTextIt.ts'
import { courseTextPt } from './courseTextPt.ts'
import type { CourseLanguage } from './courseUi.ts'
const names = { noah: 'Noah', lin: 'Lin', atta: 'Atta' } as const
export const courseCoachCopy = {
  de: {
    title: 'Deine Kurs-Coaches', mode: 'Coach-Zuordnung', standard: 'Standard je Kurs', global: 'Ein Coach für alle Kurse', custom: 'Selbst je Kurs auswählen',
    all: 'Coach für alle Kurse', inherit: 'Kursstandard', names: { noah: 'Noah', lin: 'Lin', atta: 'Atta' },
    note: 'KI-Coaches. Jeder Coach hat eine eigene Stimme und eigene Kursvideos. Deine Zuordnung gilt in allen Kurssprachen.',
    saved: 'Coach-Auswahl gespeichert.', failed: 'Die Auswahl gilt für diesen Besuch, konnte aber nicht gespeichert werden. Bitte erneut speichern.',
    loadFailed: 'Die gespeicherte Auswahl ist nicht verfügbar. Du kannst für diesen Besuch einen Coach wählen.', retry: 'Erneut speichern', portrait: 'KI-Coach',
  },
  en: {
    title: 'Your course coaches', mode: 'Coach assignment', standard: 'Default for each course', global: 'One coach for all courses', custom: 'Choose for each course',
    all: 'Coach for all courses', inherit: 'Course default', names: { noah: 'Noah', lin: 'Lin', atta: 'Atta' },
    note: 'AI coaches. Each coach has their own voice and their own course videos. Your assignment applies in every course language.',
    saved: 'Coach selection saved.', failed: 'This selection applies to this visit but could not be saved. Please try saving again.',
    loadFailed: 'Your saved selection is unavailable. You can choose a coach for this visit.', retry: 'Save again', portrait: 'AI coach',
  },
  fr: {
    title: 'Tes coachs de cours', mode: 'Choix des coachs', standard: 'Coach par défaut pour chaque cours', global: 'Un coach pour tous les cours', custom: 'Choisir pour chaque cours',
    all: 'Coach pour tous les cours', inherit: 'Choix par défaut du cours', names: { noah: 'Noah', lin: 'Lin', atta: 'Atta' },
    note: 'Coachs IA. Chaque coach a sa propre voix et ses propres vidéos de cours. Ton choix vaut pour toutes les langues des cours.',
    saved: 'Choix du coach enregistré.', failed: 'Ce choix s’applique à cette visite, mais n’a pas pu être enregistré. Réessaie de l’enregistrer.',
    loadFailed: 'Ton choix enregistré est indisponible. Tu peux choisir un coach pour cette visite.', retry: 'Réessayer l’enregistrement', portrait: 'Coach IA',
  },
  es: { ...courseTextEs.coaches, names },
  it: { ...courseTextIt.coaches, names },
  pt: { ...courseTextPt.coaches, names },
} satisfies Record<CourseLanguage, unknown>
