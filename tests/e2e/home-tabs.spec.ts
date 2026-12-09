import { expect, test } from '@playwright/test'

import { openPage, visit, visitCourseReader } from './helpers.ts'

/**
 * Vier feste Bereiche und ein anpassbares „Heute“ (Nutzer 30.11.2026: „die Kurse nicht so sehr
 * versteckt … gleichzeitig soll man jederzeit auch üben können … Tabs und man kann Dinge auch selbst
 * vom Hauptbildschirm ausschalten oder neuorganisieren“; Muster outputs/tabs-muster-2026-11-30).
 */

const tabs = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Bereiche' })

test('vier Bereiche; neu angekommen stehen die ersten Schritte mit der Messung zuerst', async ({ page }) => {
  await visit(page)
  for (const name of ['Heute', 'Kurse', 'Üben', 'Ich'])
    await expect(tabs(page).getByRole('button', { name, exact: true })).toBeVisible()
  await expect(tabs(page).getByRole('button', { name: 'Heute', exact: true })).toHaveAttribute('aria-current', 'page')

  const steps = page.locator('.first-steps')
  await expect(steps.getByRole('heading', { name: 'Erste Schritte' })).toBeVisible()
  await expect(steps.locator('.first-step-now')).toContainText('Zeit für eine Messung')
  // Nur ein Knopf für die Messung — die Einzelkarte entfällt, solange die Schritte ihn tragen.
  await expect(page.getByRole('button', { name: 'Messung beginnen' })).toHaveCount(1)
  // Üben bleibt trotzdem sofort möglich.
  await expect(page.locator('button.start')).toBeVisible()
})

test('Kurse, Üben und Ich sind je ein Tipp entfernt; eine Seite kehrt in ihren Bereich zurück', async ({ page }) => {
  await visit(page)
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await expect(page.locator('.course-chapter')).toHaveCount(4)

  await tabs(page).getByRole('button', { name: 'Üben', exact: true }).click()
  await expect(page.locator('button.start')).toBeVisible()
  for (const name of ['Wörter', 'Zahlen', 'Gesichter'])
    await expect(page.getByRole('button', { name, exact: true })).toBeVisible()

  await tabs(page).getByRole('button', { name: 'Ich', exact: true }).click()
  await page.locator('.home-link', { hasText: 'Messung' }).click()
  await expect(page.locator('.page-title')).toBeVisible()
  await page.locator('.page-back').click()
  await expect(tabs(page).getByRole('button', { name: 'Ich', exact: true })).toHaveAttribute('aria-current', 'page')
})

test('„Nach Methode“ startet eine Runde nur mit dieser Übung', async ({ page }) => {
  await visit(page)
  await tabs(page).getByRole('button', { name: 'Üben', exact: true }).click()
  await page.getByRole('button', { name: 'Wörter', exact: true }).click()
  await expect(page.locator('.session')).toBeVisible()
})

/** Schreibt Einstellungen wie die App selbst (Dexie-Tabelle settings, Schlüssel → Wert). */
async function seed(page: import('@playwright/test').Page, values: Record<string, unknown>) {
  await page.evaluate(async entries => {
    const db = await new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open('anitew'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
    const tx = db.transaction('settings', 'readwrite')
    for (const [key, value] of entries) tx.objectStore('settings').put({ key, value })
    await new Promise(ok => { tx.oncomplete = ok })
    db.close()
  }, Object.entries(values))
}

/** Erste Schritte erledigt: acht Kurse geübt, Einführung gesehen, Messung begonnen. */
async function pastFirstSteps(page: import('@playwright/test').Page, position?: { course: string; stage: number }) {
  await visit(page)
  await seed(page, {
    'courses.practised.v1': ['text-meaning', 'text-verbatim', 'long-words', 'active-recall', 'spaced-practice', 'meaningful-groups', 'self-explanation', 'story-method'],
    'courses.introductionSeen.v1': true,
    ...(position ? { 'courses.position.v1': position } : {}),
  })
  await page.locator('.first-steps').getByRole('button', { name: 'Messung beginnen' }).click()
  // Die Messung läuft erst, wenn das erste Wort steht — dann ist sie gespeichert.
  await expect(page.locator('.encode-word')).toBeVisible({ timeout: 30_000 })
  await visit(page)
  await expect(page.locator('.first-steps')).toHaveCount(0)
}

test('alles auf „Heute“ lässt sich ausblenden, ordnen und wieder einfügen — auch nach dem Neuladen', async ({ page }) => {
  await visit(page)
  await page.getByRole('button', { name: 'Anpassen', exact: true }).click()
  // Beim Anpassen steht nur die Liste da — auch Startknopf und Verlauf sind Einträge.
  await expect(page.locator('button.start')).toHaveCount(0)
  for (const card of ['memoryBar', 'start', 'history', 'habits'])
    await expect(page.locator(`.home-editor-row[data-card="${card}"]`)).toHaveCount(1)
  await page.getByRole('button', { name: 'Gewohnheiten ausblenden', exact: true }).click()
  await page.getByRole('button', { name: 'Projektion nach oben', exact: true }).click()
  await page.getByRole('button', { name: 'Projektion nach oben', exact: true }).click()
  await page.getByRole('button', { name: 'Projektion nach oben', exact: true }).click()
  await page.getByRole('button', { name: 'Fertig', exact: true }).click()

  const above = async () => {
    const projection = await page.locator('.home-card[data-card="projection"]').boundingBox()
    const history = await page.locator('main > .today-history').boundingBox()
    return projection!.y < history!.y
  }
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(0)
  await expect(page.locator('button.start')).toBeVisible()
  expect(await above()).toBe(true)

  await page.reload()
  await expect(page.locator('.home-card[data-card="projection"]')).toBeVisible()
  expect(await above()).toBe(true)
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Anpassen', exact: true }).click()
  await page.getByRole('button', { name: 'Startknopf ausblenden', exact: true }).click()
  await page.getByRole('button', { name: 'Gewohnheiten einblenden', exact: true }).click()
  await page.getByRole('button', { name: 'Fertig', exact: true }).click()
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(1)
  await expect(page.locator('main button.start')).toHaveCount(0)
  // Üben bleibt trotzdem erreichbar.
  await tabs(page).getByRole('button', { name: 'Üben', exact: true }).click()
  await expect(page.locator('button.start')).toBeVisible()
})

test('ohne Wochenwerte gibt es keine Projektion; solange die ersten Schritte stehen, fehlt die Leiste', async ({ page }) => {
  await visit(page)
  await expect(page.locator('.home-card[data-card="projection"]')).toContainText('Noch zu wenige Messungen')
  await expect(page.locator('.first-steps')).toBeVisible()
  await expect(page.locator('.memory-bar')).toHaveCount(0)
})

test('die Leiste „Lerngedächtnis“ steht vor dem Üben und führt dorthin, wo man war', async ({ page }) => {
  await pastFirstSteps(page, { course: 'story-method', stage: 2 })
  const bar = page.locator('main > .memory-bar')
  await expect(bar).toContainText('Lerngedächtnis')
  await expect(bar).toContainText('Kurs 8 von 14')
  await expect(bar).toContainText('Stufe 2')
  expect((await bar.boundingBox())!.y).toBeLessThan((await page.locator('button.start').boundingBox())!.y)

  await bar.click()
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toHaveAttribute('aria-current', 'page')
  await expect(page.locator('.course-here-mark')).toContainText('Hier warst du')
  await expect(page.locator('#course-stage')).toHaveValue('2')
})

test('Kurse öffnen dort, wo man war; jeder andere Kurs bleibt offen, mit einem Klick zurück', async ({ page }) => {
  await pastFirstSteps(page, { course: 'story-method', stage: 2 })
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await expect(page.locator('#course-stage')).toHaveValue('2')
  await page.getByRole('button', { name: 'Zur Kursübersicht', exact: true }).click()

  const here = page.locator('.course-list article.course-here')
  await expect(here).toHaveCount(1)
  await expect(here).toContainText('Hier warst du')
  await expect(page.locator('.course-resume')).toContainText('Hier warst du')

  // Ein früherer Kurs geht trotzdem — und von dort führt ein Klick zurück.
  await page.locator('.course-list article', { hasText: 'Texte wortgetreu lernen' }).first().getByRole('button').click()
  await expect(page.getByText('Du warst zuletzt bei')).toBeVisible()
  await page.getByRole('button', { name: /^Zurück zu/ }).click()
  await expect(page.locator('.course-here-mark')).toBeVisible()
  await expect(page.locator('#course-stage')).toHaveValue('2')

  // Wer eine Stufe wählt, arbeitet dort — die Markierung zieht mit.
  await page.locator('#course-stage').selectOption('1')
  await tabs(page).getByRole('button', { name: 'Heute', exact: true }).click()
  await expect(page.locator('main > .memory-bar')).toContainText('Stufe 1')
})

test('die geöffnete Einführung hakt den zweiten Schritt ab', async ({ page }) => {
  await visit(page)
  await page.locator('.first-steps').getByRole('button', { name: 'Messung beginnen' }).waitFor()
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.locator('.course-introduction').getByRole('button', { name: 'Einführung ansehen', exact: true }).click()
  await tabs(page).getByRole('button', { name: 'Heute', exact: true }).click()
  await expect(page.locator('.first-step-done')).toContainText('Einführung mit deinem Coach')
})

test('nach einem Kurs geht es direkt weiter – zur nächsten Stufe oder zum nächsten Kurs', async ({ page }) => {
  // Nutzer 1.12.2026: „es soll möglich sein, nach einem Kurs direkt mit dem nächsten zu machen“.
  await visitCourseReader(page)
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await page.getByRole('button', { name: 'Vorlage ausblenden und üben', exact: true }).click()
  await page.getByLabel('Deine Antwort', { exact: true }).fill('Krankenversicherungsbeitrag')
  await page.getByRole('button', { name: 'Mit der Vorlage vergleichen', exact: true }).click()
  for (const checkbox of await page.locator('.course-check input').all()) await checkbox.check()
  await page.getByRole('button', { name: 'Übung abschließen', exact: true }).click()

  await expect(page.getByRole('button', { name: 'Weiter: „Lange Wörter sicher behalten“ · 2 · Neues Beispiel', exact: true })).toBeVisible()
  const next = page.getByRole('button', { name: /^Nächster Kurs: „/ })
  await expect(next).toBeVisible()
  const title = (await next.textContent())!.replace(/^Nächster Kurs: „|“$/g, '')
  await next.click()
  await expect(page.locator('.course-lesson h3')).toContainText(title)
  await expect(page.getByRole('button', { name: 'Zur Kursübersicht', exact: true })).toBeVisible()
  // Die Markierung zieht mit: „Hier warst du“ steht jetzt beim neuen Kurs.
  await expect(page.locator('.course-here-mark')).toContainText('Hier warst du')
})

test('Zurück aus einer Lektion führt in die Kursübersicht – nicht ins Menü', async ({ page }) => {
  // Nutzer 1.12.2026: „wenn man zurück drückt, dann landet man wieder im Menü, nicht in den Kursen“.
  await visitCourseReader(page)
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await expect(page.locator('.course-lesson')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.course-list')).toBeVisible()
  await expect(page.locator('.course-lesson')).toHaveCount(0)
  await page.waitForTimeout(400)
  await expect(page.locator('.drawer')).toHaveCount(0)
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toHaveAttribute('aria-current', 'page')
  // Der eigene Knopf „Zur Kursübersicht“ hinterlässt keinen toten Verlaufseintrag.
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await page.getByRole('button', { name: 'Zur Kursübersicht', exact: true }).click()
  await expect(page.locator('.course-list')).toBeVisible()
  expect(await page.evaluate(() => (history.state as { course?: string } | null)?.course)).toBeUndefined()
})

test('Zurück aus einer Lektion auf der Menüseite „Lernen“ führt in deren Kursübersicht', async ({ page }) => {
  // Nutzer 2.12.2026: auch auf „Lernen“ soll Zurück in die Kurse führen, nicht ins Menü.
  await visitCourseReader(page)
  await openPage(page, 'Lernen')
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await expect(page.locator('.course-lesson')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.course-list')).toBeVisible()
  await expect(page.locator('.course-lesson')).toHaveCount(0)
  await page.waitForTimeout(400)
  await expect(page.locator('.page-title')).toHaveText('Lernen')
  await expect(page.locator('.drawer')).toHaveCount(0)
  // Ein zweites Zurück verlässt die Seite wie gewohnt ins Menü.
  await page.goBack()
  await expect(page.locator('.page-title')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()
  // Der Zurück-Knopf der Seite verlässt sie auch mit offener Lektion in einem Schritt – ohne Resteintrag.
  await page.locator('.drawer-item', { hasText: 'Lernen' }).click()
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await expect(page.locator('.course-lesson')).toBeVisible()
  await page.locator('.page-back').click()
  await expect(page.locator('.page-title')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()
  expect(await page.evaluate(() => history.state as unknown)).toBeNull()
})

test('Coach und Sprache lassen sich mitten in der Lektion wechseln', async ({ page }) => {
  // Nutzer 1.12.2026: „bei den einzelnen Kursen selbst … Coach und Sprache jederzeit wechseln, auch während der Lektion“.
  await visitCourseReader(page)
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  const coach = page.locator('.course-lesson #course-quick-coach')
  await expect(coach).toBeVisible()
  await expect(page.locator('.course-lesson #course-audio-language')).toBeVisible()
  const before = await coach.inputValue()
  const next = before === 'lin' ? 'noah' : 'lin'
  const name = next === 'lin' ? 'Lin' : 'Noah'
  await coach.selectOption(next)
  await expect(page.locator('.course-coach-current figcaption')).toContainText(name)
  await expect(coach).toHaveValue(next)
  await page.locator('.course-lesson #course-audio-language').selectOption('fr')
  await expect(page.locator('.course-lesson #course-audio-language')).toHaveValue('fr')
  // Der Wechsel gilt nur für diesen Kurs und bleibt nach dem Neuladen.
  await page.reload()
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.locator('.course-lesson, .course-list').first().waitFor()
  if (await page.locator('.course-list').count()) await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await expect(page.locator('.course-lesson #course-quick-coach')).toHaveValue(next)
})

/*
 * Fund vom 9.12.2026 im iOS-Simulator: Wer die Messung gleich nach dem ersten Wort abbrach, sah
 * „Zeit für eine Messung · erledigt“, obwohl nichts gemessen war. Ohne Zahl bleibt der Schritt offen.
 */
test('eine abgebrochene Messung ohne Zahl lässt den ersten Schritt offen', async ({ page }) => {
  await visit(page)
  await page.locator('.first-steps').getByRole('button', { name: 'Messung beginnen' }).click()
  await expect(page.locator('.encode-word')).toBeVisible({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Messung abbrechen' }).click()

  // Gleich nach dem Abbruch, ohne Neuladen – genau so war es auf dem iPhone zu sehen.
  const steps = page.locator('.first-steps')
  await expect(steps.locator('.first-step-now')).toContainText('Zeit für eine Messung')
  await expect(steps.locator('.first-step-done')).toHaveCount(0)

  await visit(page)
  await expect(steps.locator('.first-step-now')).toContainText('Zeit für eine Messung')
  await expect(steps.locator('.first-step-done')).toHaveCount(0)
  await expect(steps.getByRole('button', { name: 'Messung beginnen' })).toBeVisible()
})

/* Die Leiste lässt sich ein- und ausklappen, und das bleibt über das Neuladen (Nutzer 4.12./9.12.2026). */
test('die Leiste klappt über den Pfeil ein und wieder aus', async ({ page }) => {
  await visit(page)
  await page.getByRole('button', { name: 'Menüleiste einklappen' }).click()
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Menüleiste ausklappen' })).toHaveAttribute('aria-expanded', 'false')

  await visit(page)
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toHaveCount(0)
  await page.getByRole('button', { name: 'Menüleiste ausklappen' }).click()
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Menüleiste einklappen' })).toHaveAttribute('aria-expanded', 'true')
})
