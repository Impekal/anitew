import { test, expect } from '@playwright/test'
import { visitCourseReader as visit, openPage } from './helpers.ts'
import { readingCourses } from '../../src/i18n/courses.ts'
import { courseStageUi } from '../../src/i18n/courseStageUi.ts'
import { courseMediaUi } from '../../src/i18n/courseMediaUi.ts'
import { courseCoachCopy } from '../../src/i18n/courseCoaches.ts'
import { courseTexts } from '../../src/i18n/courseUi.ts'

/*
 * Kursbereich auf Spanisch, Italienisch und Portugiesisch (24.12.2026). Vorher fiel er dort auf
 * Englisch zurück. Übersicht und Lektion (Lesemodus) dürfen keinen englischen Kurstext mehr zeigen.
 */
const englishTexts = [
  ...Object.keys(courseTexts.es.courseUi),
  ...readingCourses.en.flatMap(course => [course.title, course.purpose, course.limit, ...course.steps, course.transfer]),
  ...Object.values(courseStageUi.en).flat(),
  courseMediaUi.en.listen, courseMediaUi.en.read, courseMediaUi.en.note,
  courseCoachCopy.en.title, courseCoachCopy.en.note,
  'Introduction', 'exercises practised', 'These reading courses',
].filter(text => text.length > 10 && text !== 'Original')
const menu: Record<string, string> = { es: 'Aprender', it: 'Imparare', pt: 'Aprender' }

for (const language of ['es', 'it', 'pt'] as const) {
  test(`course area speaks ${language}, not English`, async ({ page }) => {
    const t = courseTexts[language]
    await visit(page)
    await page.getByRole('combobox', { name: 'Sprache', exact: true }).selectOption(language)
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    await openPage(page, menu[language]!)
    const area = page.locator('section.courses')
    await expect(area).toHaveAttribute('lang', language)
    await expect(page.locator('.course-list')).toBeVisible()
    await expect(area.getByRole('heading', { name: t.chapters[0] })).toBeVisible()
    await expect(area.getByRole('heading', { name: t.intro.title, exact: true })).toBeVisible()
    await expect(area).toContainText(t.inline.exercisesPractised.replace('{done}', '0').replace('{total}', '14'))
    const overview = await area.innerText()
    for (const english of englishTexts) expect(overview, `${language} overview`).not.toContain(english)

    await area.getByRole('button', { name: `${t.courseUi['Open course']} : ${t.courses['active-recall'].title}`, exact: true }).click()
    // visitCourseReader öffnet Lektionen im Lesemodus; der Knopf bietet dann „Anhören und ansehen“ an.
    await expect(area.getByRole('button', { name: t.mediaUi.listen, exact: true })).toBeVisible()
    await expect(area.getByRole('heading', { name: t.courseUi['What is it for?'], exact: true })).toBeVisible()
    await expect(area).toContainText(t.courses['active-recall'].purpose)
    await expect(area.locator('label[for="course-stage"]')).toHaveText(t.stageUi.label)
    const lesson = await area.innerText()
    for (const english of englishTexts) expect(lesson, `${language} lesson`).not.toContain(english)

    await area.getByRole('button', { name: t.courseUi['Hide source and practise'], exact: true }).click()
    await expect(area.getByLabel(t.courseUi['Your answer'], { exact: true })).toBeVisible()
    await area.getByRole('button', { name: t.courseUi['Study again'], exact: true }).click()
    await area.getByRole('button', { name: t.courseUi['Back to courses'], exact: true }).click()
    await expect(page.locator('.course-list')).toBeVisible()
  })
}
