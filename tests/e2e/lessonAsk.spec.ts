import { expect, test, type Page } from '@playwright/test'

import { visitCourseReader } from './helpers.ts'

/**
 * „Atta fragen“ in der Lektion (Nutzer 2.12.2026): eine Frage zur offenen Lektion an den
 * KI-Coach, mit dem Lektionsinhalt als Kontext. Kein Test ruft wirklich hinaus.
 */
const tabs = (page: Page) => page.getByRole('navigation', { name: 'Bereiche' })

async function openLesson(page: Page) {
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.getByRole('button', { name: 'Kurs öffnen : Lange Wörter sicher behalten', exact: true }).click()
  await expect(page.locator('.course-lesson')).toBeVisible()
}

async function storeGeminiKey(page: Page) {
  await page.evaluate(async () => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction('settings', 'readwrite')
      transaction.objectStore('settings').put({ key: 'coach.keys', value: [{ id: 'k', provider: 'gemini', key: 'AIza-test', label: '' }] })
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error)
    })
    database.close()
  })
}

test('führt ohne Schlüssel zur Einrichtung beim KI-Coach', async ({ page }) => {
  await visitCourseReader(page)
  await openLesson(page)
  await page.getByRole('button', { name: 'Atta fragen' }).click()
  await expect(page.locator('.lesson-ask')).toContainText('brauchst du einmal einen eigenen, kostenlosen KI-Schlüssel')
  await page.getByRole('button', { name: 'KI-Schlüssel einrichten' }).click()
  await expect(page.locator('.page-title')).toHaveText('Atta KI')
})

test('fragt Atta mit dem Inhalt der Lektion — die eigene Antwort nur, wenn angekreuzt', async ({ page }) => {
  const sent: string[] = []
  await page.route('https://generativelanguage.googleapis.com/**', async (route) => {
    const body = route.request().postDataJSON() as { contents: { parts: { text: string }[] }[]; system_instruction: { parts: { text: string }[] } }
    sent.push(body.contents[0]!.parts[0]!.text)
    expect(body.system_instruction.parts[0]!.text).toContain('Du bist Atta')
    await route.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Teile das Wort in Silben und verknüpfe jede mit einem Bild.' }] } }] }) })
  })
  await visitCourseReader(page)
  await storeGeminiKey(page)
  await openLesson(page)

  await page.getByRole('button', { name: 'Atta fragen' }).click()
  await page.locator('.lesson-ask-question').fill('Wie merke ich mir sehr lange Wörter?')
  await expect(page.locator('.lesson-ask')).toContainText('nur an deinen eigenen KI-Anbieter')
  await page.locator('.lesson-ask').getByRole('button', { name: 'Fragen', exact: true }).click()
  await expect(page.locator('.lesson-ask-reply')).toHaveText('Teile das Wort in Silben und verknüpfe jede mit einem Bild.')
  expect(sent[0]).toContain('Lektion: Lange Wörter sicher behalten')
  expect(sent[0]).toContain('Meine Frage: Wie merke ich mir sehr lange Wörter?')
  expect(sent[0]).not.toContain('Meine Antwort')

  // Beim Vergleichen: die eigene Antwort geht nur mit, wenn man es ankreuzt.
  await page.getByRole('button', { name: 'Vorlage ausblenden und üben' }).click()
  await expect(page.locator('.lesson-ask')).toHaveCount(0)
  await page.locator('#course-answer').fill('Donau Dampf Schiff')
  await page.getByRole('button', { name: 'Mit der Vorlage vergleichen' }).click()
  await page.getByRole('button', { name: 'Atta fragen' }).click()
  await page.locator('.lesson-ask-question').fill('Was habe ich vergessen?')
  await page.locator('.lesson-ask').getByRole('button', { name: 'Fragen', exact: true }).click()
  await expect(page.locator('.lesson-ask-reply')).toBeVisible()
  expect(sent[1]).not.toContain('Donau Dampf Schiff')
  await page.getByLabel('Meine Antwort mitschicken').check()
  await page.locator('.lesson-ask').getByRole('button', { name: 'Fragen', exact: true }).click()
  await expect.poll(() => sent.length).toBe(3)
  expect(sent[2]).toContain('Meine Antwort beim Abrufen: Donau Dampf Schiff')
})
