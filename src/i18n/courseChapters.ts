import type { CourseId } from '../core/courses/progress.ts'
import type { ReadingCourse } from './courses.ts'
import { courseTextEs } from './courseTextEs.ts'
import { courseTextIt } from './courseTextIt.ts'
import { courseTextPt } from './courseTextPt.ts'
import type { CourseLanguage } from './courseUi.ts'
// Vier Kapitel wie in der Einführungslektion (Nutzer 30.11.2026: Kapitelüberschriften in der Kursliste).
const CHAPTERS: readonly { title: Record<CourseLanguage, string>; courses: readonly CourseId[] }[] = [
  { title: { de: 'Texte und Wörter', en: 'Texts and words', fr: 'Textes et mots', es: courseTextEs.chapters[0], it: courseTextIt.chapters[0], pt: courseTextPt.chapters[0] }, courses: ['text-meaning', 'text-verbatim', 'long-words'] },
  { title: { de: 'Grundlagen', en: 'Foundations', fr: 'Les bases', es: courseTextEs.chapters[1], it: courseTextIt.chapters[1], pt: courseTextPt.chapters[1] }, courses: ['active-recall', 'spaced-practice', 'meaningful-groups', 'self-explanation'] },
  { title: { de: 'Merktechniken', en: 'Memory techniques', fr: 'Techniques de mémorisation', es: courseTextEs.chapters[2], it: courseTextIt.chapters[2], pt: courseTextPt.chapters[2] }, courses: ['story-method', 'method-of-loci', 'keyword-method', 'number-images', 'major-digits', 'names-faces'] },
  { title: { de: 'Anwenden', en: 'Applying', fr: 'Appliquer', es: courseTextEs.chapters[3], it: courseTextIt.chapters[3], pt: courseTextPt.chapters[3] }, courses: ['interleaved-practice'] },
]
export function courseChapters(courses: readonly ReadingCourse[], locale: CourseLanguage) {
  return CHAPTERS.map((chapter, i) => ({ index: i + 1, title: chapter.title[locale],
    courses: chapter.courses.map(id => courses.find(course => course.id === id)).filter((course): course is ReadingCourse => course !== undefined) }))
}
export const chapterCourseIds = CHAPTERS.flatMap(chapter => chapter.courses)
