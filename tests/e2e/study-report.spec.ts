import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { expect, test } from '@playwright/test'

import { answerRecall, collectItems, openPage, startEmergency, visit } from './helpers.ts'

/** Ausbau Schritt 6 (7.12.2026): Studienbericht nur auf Fingertipp, aggregiert, ohne Inhalte. */
test('speichert einen Studienbericht mit Pilot-Kennung – ohne Wörter, Antworten oder Daten', async ({ page }, testInfo) => {
  test.setTimeout(240_000)
  // Erst trainieren, damit echte Wörter und Antworten in der Datenbank stehen.
  // Zahlen- oder Bildrunden haben keine Wörter, nach denen sich in der Datei suchen ließe: dann neu starten.
  await visit(page)
  let learned: Awaited<ReturnType<typeof collectItems>> = { items: [] }
  let words: string[] = []
  for (let attempt = 0; attempt < 25 && words.length === 0; attempt++) {
    await startEmergency(page)
    learned = await collectItems(page, 8)
    words = [...learned.items, ...(learned.scene?.values() ?? [])].filter((word) => /^\p{L}{4,}$/u.test(word))
    if (words.length > 0) break
    await page.locator('.session-abort').click()
    await expect(page.locator('.challenge')).toBeVisible()
  }
  expect(words.length, 'in 25 Anläufen keine Runde mit Wörtern').toBeGreaterThan(0)
  await answerRecall(page, learned, 'all')
  await expect(page.getByRole('heading', { name: 'Geblieben' })).toBeVisible({ timeout: 30_000 })
  await page.getByRole('button', { name: 'Zurück' }).click()
  // Erst wenn der Tag als erledigt gilt, ist die Einheit gespeichert (wie in streak.spec.ts).
  await expect(page.locator('.streak-today')).toContainText('heute erledigt')

  await visit(page)
  await openPage(page, 'Sicherung')
  await expect(page.getByRole('heading', { name: 'Studienbericht' })).toBeVisible()
  const code = page.getByLabel('Pilot-Kennung (freiwillig)')

  // Ein Name ist keine Kennung – dann wird nichts gespeichert.
  await code.fill('Lena Schmidt')
  await page.getByRole('button', { name: 'Studienbericht speichern' }).click()
  await expect(page.getByText(/darf nur Buchstaben, Ziffern und Bindestriche/)).toBeVisible()

  await code.fill('p-017')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Studienbericht speichern' }).click(),
  ])
  expect(download.suggestedFilename()).toMatch(/^anitew-studie-\d+\.json$/)
  const file = join(testInfo.project.outputDir, `${testInfo.project.name}-studie.json`)
  await download.saveAs(file)
  const text = await readFile(file, 'utf8')
  const report = JSON.parse(text) as {
    schema: string
    pilotCode: string
    participation: { trainingDays: number; completedSessions: number }
    trainingTime: { totalMinutes: number; answersByModule: Record<string, { answered: number }> }
    privacy: Record<string, boolean>
  }
  expect(report.schema).toBe('anitew-study-1')
  expect(report.pilotCode).toBe('P-017')
  expect(report.participation.trainingDays).toBe(1)
  expect(report.participation.completedSessions).toBeGreaterThanOrEqual(1)
  expect(report.trainingTime.totalMinutes).toBeGreaterThan(0)
  expect(Object.values(report.trainingTime.answersByModule).some((entry) => entry.answered > 0)).toBe(true)
  expect(Object.values(report.privacy).every((value) => value === false)).toBe(true)
  // Die gelernten Wörter stehen nirgends in der Datei, auch kein Kalenderdatum.
  for (const word of words) expect(text.toLowerCase()).not.toContain(word.toLowerCase())
  expect(text).not.toMatch(/"\d{4}-\d{2}-\d{2}"/)
})
