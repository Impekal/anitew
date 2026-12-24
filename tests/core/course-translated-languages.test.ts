import { describe, expect, it } from 'vitest'
import { COURSE_IDS } from '../../src/core/courses/progress.ts'
import { readingCourses } from '../../src/i18n/courses.ts'
import { courseCopy, courseLanguage, courseStages, courseTexts } from '../../src/i18n/courseUi.ts'
import { courseStageUi } from '../../src/i18n/courseStageUi.ts'
import { courseMediaUi } from '../../src/i18n/courseMediaUi.ts'
import { courseCoachCopy } from '../../src/i18n/courseCoaches.ts'
import { courseVideoCopy } from '../../src/i18n/courseVideos.ts'
import { courseChapters } from '../../src/i18n/courseChapters.ts'
import { advancedExample } from '../../src/i18n/courseAdvanced.ts'
import { courseIntroduction } from '../../src/i18n/courseIntroduction.ts'
import { COACH_IDS } from '../../src/core/courses/coaches.ts'

/*
 * Kursbereich auf Spanisch, Italienisch und Portugiesisch (24.12.2026). Vorher fiel er in diesen
 * Sprachen auf Englisch zurück. Dieser Test schlägt an, sobald dort wieder englischer Text erscheint.
 */
const TRANSLATED = ['es', 'it', 'pt'] as const
// In Stufe 1 bleiben die an die englische Tonspur gebundenen Beispielwörter bewusst englisch.
const ENGLISH_EXAMPLE_ALLOWED = new Set(['long-words'])
// Kurze Fachwörter, Zahlen und Marken dürfen gleich lauten (z. B. „Audio“, „Original“, „Coach“).
const comparable = (text: string) => text.length > 12 && !/^[\d\s,.:→+·|×=]+$/.test(text)

function leaves(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(leaves)
  if (value && typeof value === 'object') return Object.values(value).flatMap(leaves)
  return []
}
function expectNoEnglish(translated: unknown, english: unknown, where: string) {
  const englishTexts = new Set(leaves(english).filter(comparable))
  const same = leaves(translated).filter(text => englishTexts.has(text))
  expect(same, where).toEqual([])
}

describe.each(TRANSLATED)('course area in %s', language => {
  it('uses its own course language instead of the English fallback', () => {
    expect(courseLanguage(language)).toBe(language)
  })

  it('offers every course with the same identities, order and form as English, in its own words', () => {
    const courses = readingCourses[courseLanguage(language)]
    expect(courses.map(course => course.id)).toEqual(readingCourses.en.map(course => course.id))
    expect(courses.map(course => course.id).sort()).toEqual([...COURSE_IDS].sort())
    for (const [index, course] of courses.entries()) {
      const english = readingCourses.en[index]!
      expect(course.allowOwn).toBe(english.allowOwn)
      expect(course.steps).toHaveLength(english.steps.length)
      expect(course.criteria).toHaveLength(english.criteria.length)
      expect(course.ownCriteria?.length).toBe(english.ownCriteria?.length)
      for (const text of [course.title, course.purpose, course.limit, course.explanation, course.prompt, course.transfer, ...course.steps, ...course.criteria]) expect(text.trim()).not.toBe('')
      const { example, id: _id, ...rest } = course
      const { example: englishExample, id: _englishId, ...englishRest } = english
      expectNoEnglish(rest, englishRest, `${language} ${course.id}`)
      if (!ENGLISH_EXAMPLE_ALLOWED.has(course.id)) expect(example, `${language} ${course.id} example`).not.toBe(englishExample)
    }
  })

  it('translates stages, chapters, controls, coaches, media, video copy and stage 2 examples', () => {
    const locale = courseLanguage(language)
    const english = courseLanguage('en')
    expectNoEnglish(courseStages[locale], courseStages[english], 'stages')
    expectNoEnglish(courseStageUi[locale], courseStageUi[english], 'stage ui')
    expectNoEnglish(courseMediaUi[locale], courseMediaUi[english], 'media ui')
    const { names, ...coachCopy } = courseCoachCopy[locale]
    const { names: englishNames, ...englishCoachCopy } = courseCoachCopy[english]
    expect(names).toEqual(englishNames) // Atta, Lin, Noah bleiben Namen.
    expectNoEnglish(coachCopy, englishCoachCopy, 'coaches')
    expectNoEnglish(courseVideoCopy[locale], courseVideoCopy[english], 'video copy')
    const chapters = courseChapters(readingCourses[locale], locale).map(chapter => chapter.title)
    const englishChapters = courseChapters(readingCourses.en, english).map(chapter => chapter.title)
    expect(chapters).toHaveLength(4)
    chapters.forEach((title, index) => expect(title).not.toBe(englishChapters[index]))
    for (const id of COURSE_IDS) expectNoEnglish(advancedExample(locale, id), advancedExample(english, id), `${language} stage 2 ${id}`)
    for (const key of Object.keys(courseTexts[language].courseUi) as Parameters<typeof courseCopy>[2][]) {
      const value = courseCopy(locale, '', key)
      expect(value.trim(), key).not.toBe('')
      if (comparable(key)) expect(value, key).not.toBe(key)
    }
  })

  it('subtitles the English coach introduction cue by cue', () => {
    for (const coach of COACH_IDS) {
      const video = courseIntroduction('en', coach)!
      expect(courseTexts[language].introSubtitles).toHaveLength(video.cues.length)
      expectNoEnglish(courseTexts[language].introSubtitles, video.cues.map(cue => cue.text), `${language} introduction ${coach}`)
    }
  })

  it('keeps brand and coach names untranslated', () => {
    const all = leaves(courseTexts[language]).join('\n')
    expect(all).toContain('ANITEW')
    for (const name of ['Atta', 'Lin', 'Noah']) expect(all).toContain(name)
  })
})
