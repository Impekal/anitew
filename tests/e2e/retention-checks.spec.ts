import { expect, test, type Page } from '@playwright/test'

import { leavePage, openPage, visit } from './helpers.ts'

/*
 * Abnahme 3 (Ausbau 8.12.2026, Punkt 4): Die 7-/30-Tage-Messung bleibt verständlich und konsistent – nach
 * einer Berichtigung der Karte, nach Sicherung und Wiederherstellung (auch doppelt) und nach dem Neuladen.
 * Daten werden zurückdatiert eingespielt: eine eigene Karte vor 10 Tagen gelernt, an Tag 8 nicht erinnert.
 */
const PROMPT = 'Hauptstadt von Australien'
const OLD = 'Sydney'
const NEW = 'Canberra'

async function seed(page: Page) {
  await page.evaluate(({ prompt, answer }) => new Promise<void>((resolve, reject) => {
    const day = 86_400_000
    const start = Date.now() - 10 * day
    const id = `facts:de:${prompt}\u001f${answer}`
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction(['itemStates', 'events', 'settings'], 'readwrite')
      tx.objectStore('settings').put({ key: 'own.facts.de', value: [{ prompt, answer }] })
      tx.objectStore('itemStates').put({ itemId: id, moduleId: 'facts', language: 'de', createdAt: start, reviews: 1, lapses: 1 })
      tx.objectStore('events').add({ sessionId: 's1', at: start + 8 * day, moduleId: 'review', module: 'facts', schedulerItemId: id, itemId: prompt, kind: 'answered', correct: false, stage: 'free' })
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    }
  }), { prompt: PROMPT, answer: OLD })
}

/** Eine spätere, richtige Antwort unter der Kennung der berichtigten Karte (Tag 9). */
async function answerLater(page: Page) {
  await page.evaluate(({ prompt, answer }) => new Promise<void>((resolve, reject) => {
    const day = 86_400_000
    const id = `facts:de:${prompt}\u001f${answer}`
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction(['events'], 'readwrite')
      tx.objectStore('events').add({ sessionId: 's2', at: Date.now() - 1 * day, moduleId: 'review', module: 'facts', schedulerItemId: id, itemId: prompt, kind: 'answered', correct: true, stage: 'free' })
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    }
  }), { prompt: PROMPT, answer: NEW })
}

const cardsLine = (page: Page) => page.locator('.own-retention-block[data-days="7"] .own-retention-line[data-kind="cards"]')

test('Berichtigung, Sicherung, doppelte Wiederherstellung und Neuladen ändern die Messung nicht', async ({ browser }, testInfo) => {
  test.setTimeout(180_000)
  const first = await browser.newContext()
  const page = await first.newPage()
  await visit(page)
  await seed(page)
  await page.reload()

  // Die Karte berichtigen: Sydney → Canberra.
  await openPage(page, 'Eigene Inhalte')
  const card = page.locator('.own-card', { hasText: PROMPT })
  await card.getByRole('button', { name: 'Ändern' }).click()
  const form = page.locator('.own-card .memory-edit')
  await form.getByLabel('Antwort').fill(NEW)
  await form.getByRole('button', { name: 'Übernehmen' }).click()
  await expect(page.locator('.own-card-text', { hasText: `${PROMPT} · ${NEW}` })).toBeVisible()
  await answerLater(page)
  await leavePage(page)

  // Die erste Antwort im Fenster war „nicht erinnert“ – sie bleibt es, obwohl die Karte jetzt anders heißt.
  await openPage(page, 'Messung')
  await expect(cardsLine(page)).toContainText('0 von 1 geprüften eigenen Karten nach 7 Tagen frei erinnert')
  await expect(cardsLine(page)).toContainText('nicht erinnert 1')
  await expect(page.locator('.own-retention-source')).toHaveText('Quelle: erste Antworten auf deinen eigenen Stoff im Messfenster.')
  const shown = (await cardsLine(page).textContent()) ?? ''

  // Neuladen: dasselbe.
  await page.reload()
  await openPage(page, 'Messung')
  await expect(cardsLine(page)).toHaveText(shown)

  // Sicherung speichern …
  await leavePage(page)
  await openPage(page, 'Sicherung')
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Sicherung speichern' }).click()])
  const file = testInfo.outputPath('messung-sicherung.json')
  await download.saveAs(file)
  await first.close()

  // … auf einem frischen Gerät zweimal einspielen.
  const second = await browser.newContext()
  const fresh = await second.newPage()
  await visit(fresh)
  await openPage(fresh, 'Sicherung')
  await fresh.locator('input[type=file]').setInputFiles(file)
  await expect(fresh.getByText(/Eingelesen:/)).toBeVisible({ timeout: 30_000 })
  await fresh.locator('input[type=file]').setInputFiles(file)
  await expect(fresh.getByText(/Eingelesen: 0 neu dazu/)).toBeVisible({ timeout: 30_000 })
  await fresh.reload()
  await openPage(fresh, 'Messung')
  await expect(cardsLine(fresh)).toHaveText(shown)
  await second.close()
})

test('Messung erklärt die drei Quellen und zeigt ein gekennzeichnetes Beispiel', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Messung')
  const box = page.locator('.own-retention')
  await box.getByText('Woher die Zahlen kommen').click()
  await expect(box.locator('.own-retention-sources')).toContainText('Benchmark (oben): unbekannte Wörter')
  await expect(box.locator('.own-retention-sources')).toContainText('Trainingsaktivität')
  await box.getByText('Beispiel ansehen').click()
  const sample = box.locator('.own-retention-sample')
  await expect(sample).toContainText('Beispiel – keine echten Daten')
  await expect(sample).toContainText('7 von 10 geprüften Namen nach 7 Tagen frei erinnert')
})
