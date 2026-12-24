import type { CourseText } from './courseTextType.ts'
import { courseTextEs } from './courseTextEs.ts'
import { courseTextIt } from './courseTextIt.ts'
import { courseTextPt } from './courseTextPt.ts'
export type CourseLanguage = 'de' | 'en' | 'fr' | 'es' | 'it' | 'pt'
/** Sprachen mit übersetzten Kurstexten, aber ohne eigene Kursaufnahme (Ton und Video bleiben de/en/fr). */
export type TranslatedCourseLanguage = 'es' | 'it' | 'pt'
export const courseTexts: Record<TranslatedCourseLanguage, CourseText> = { es: courseTextEs, it: courseTextIt, pt: courseTextPt }
export const isTranslatedCourseLanguage = (language: string): language is TranslatedCourseLanguage => language === 'es' || language === 'it' || language === 'pt'
// Seit 24.12.2026 auch es/it/pt; alle übrigen Sprachen lesen die Kurse weiter auf Englisch.
export const courseLanguage = (language: string): CourseLanguage => language === 'de' || language === 'fr' || isTranslatedCourseLanguage(language) ? language : 'en'
const french = {
  "Saved progress is unavailable.": "La progression enregistrée est indisponible.",
  "Practise in training": "S’entraîner",
  "How long should the round be? It contains only this method and counts like any training.": "Combien de temps doit durer la séance ? Elle ne contient que cette méthode et compte comme tout entraînement.",
  "Build your own palace": "Construire ton propre palais",
  "Read, recall and compare. These exercises work offline. The existing training lessons remain available.": "Lis, rappelle et compare. Ces exercices fonctionnent hors ligne. Les leçons d’entraînement existantes restent disponibles.",
  "Completion records practice, not measured memory performance.": "La validation indique qu’un exercice a été effectué, pas une mesure de la mémoire.",
  "Exercise practised": "Exercice effectué",
  "Open course": "Ouvrir le cours",
  "Progress could not be saved. Your answer is still here; please retry.": "La progression n’a pas pu être enregistrée. Ta réponse est toujours présente ; réessaie.",
  "Back to courses": "Retour aux cours",
  "What is it for?": "Qu’est-ce que c’est et à quoi cela sert-il ?",
  "Limits and prerequisites": "Limites et prérequis",
  "How to practise": "Comment procéder",
  "Worked example": "Exemple expliqué",
  "Practise with your own material": "S’entraîner avec son propre contenu",
  "Your text or word (for this attempt only)": "Ton texte ou ton mot (pour cet essai uniquement)",
  "Your material and answer are neither saved nor sent. They are discarded when you leave this course.": "Ton contenu et ta réponse ne sont ni enregistrés ni envoyés. Ils sont effacés lorsque tu quittes ce cours.",
  "Use my material instead of the example": "Utiliser mon contenu à la place de l’exemple",
  "Hide source and practise": "Masquer le modèle et s’entraîner",
  "Recall your material without looking, following the course goal.": "Rappelle ton contenu sans regarder, en suivant l’objectif du cours.",
  "Your answer": "Ta réponse",
  "Compare with the source": "Comparer avec le modèle",
  "Study again": "Revoir le contenu",
  "Original": "Original",
  "Compare for yourself. Check each item after reviewing it and correcting mistakes. This is not an automatic score.": "Compare toi-même. Coche chaque point après l’avoir vérifié et avoir corrigé les erreurs. Il ne s’agit pas d’une note automatique.",
  "Recall again without looking": "Réessayer sans modèle",
  "Complete exercise": "Terminer l’exercice",
  "Exercise practised and saved.": "Exercice effectué et progression enregistrée.",
  "Try recalling it again later. If it is difficult, shorten the passage or clarify uncertain parts.": "Essaie de rappeler le contenu plus tard. Si c’est difficile, raccourcis le passage ou clarifie les points incertains.",
  "Practise again": "S’entraîner à nouveau"
} as const
export function courseCopy(language: CourseLanguage, german: string, english: keyof typeof french): string {
  return language === 'fr' ? french[english] : language === 'de' ? german : isTranslatedCourseLanguage(language) ? courseTexts[language].courseUi[english] ?? english : english
}
export const courseStages = {
  de: { learn: 'Erklärung', recall: 'Selbst abrufen', compare: 'Vergleichen', done: 'Weiterüben' },
  en: { learn: 'Learn', recall: 'Recall', compare: 'Compare', done: 'Keep practising' },
  fr: { learn: 'Explication', recall: 'Rappel', compare: 'Comparaison', done: 'Poursuivre' },
  es: courseTextEs.stages, it: courseTextIt.stages, pt: courseTextPt.stages,
} as const
