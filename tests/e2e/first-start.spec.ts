import { expect, test, type Page } from '@playwright/test'

import { closeFirstRunGuide, leavePage, openPage, startButton, visit } from './helpers.ts'

/*
 * Abnahme 4 (Ausbau 8.12.2026, Punkt 3): Eine neue Person legt vor jeder Installations- oder
 * Drive-Entscheidung eine Erinnerung an und ruft sie erstmals ab. Wiederkehrende finden die
 * Wiederherstellung gleich auf dem ersten Bildschirm. Ohne Konto und ohne KI-Schlüssel.
 */
const installCard = (page: Page) => page.locator('.home-card[data-card="install"]')

async function arrive(page: Page, memory: string) {
  await page.goto('/?ankunft=1') // wie move.spec: Prüfbrowser sehen den Hinweis sonst nicht
  await expect(page.locator('.arrival')).toBeVisible()
  // Wiederkehrende: der Weg zur Wiederherstellung steht sichtbar da – für Neue ein Knopf „Ich bin neu hier“.
  await expect(page.getByRole('button', { name: 'Mit Google anmelden – Daten holen' })).toBeVisible()
  await startButton(page).click()
  await page.locator('.remember-input').fill(memory)
  await page.locator('.arrival-next').click()
  await page.getByRole('button', { name: '5 Minuten', exact: true }).click()
}

test('neue Person: erste Erinnerung, erster Abruf mit Hinweis – erst danach das Installieren auf Heute', async ({ page }) => {
  await arrive(page, 'Daniel arbeitet im Museum, kommt aus Madrid und spielt Gitarre')

  const recall = page.locator('.arrival-recall')
  await expect(recall.getByRole('heading', { name: 'Dein erster Abruf' })).toBeVisible()
  await expect(recall.locator('.first-recall-cue')).toHaveText('… arbeitet im Museum, kommt aus Madrid und spielt Gitarre')
  // Keine Installations- und keine Drive-Frage vor dem ersten Abruf.
  await expect(page.getByRole('button', { name: 'Mit Google anmelden – Daten holen' })).toHaveCount(0)
  await expect(page.getByText('App installieren')).toHaveCount(0)

  await recall.getByRole('button', { name: 'Hinweis' }).click()
  await expect(recall.locator('.first-recall-hint')).toHaveText('Hinweis: D…')
  await recall.getByLabel('Deine Antwort').fill('daniel')
  await recall.getByRole('button', { name: 'Prüfen' }).click()
  await expect(recall.locator('.first-recall-result')).toContainText('Mit Hinweis erinnert. Das war dein erster Abruf.')
  await recall.getByRole('button', { name: 'Weiter' }).click()

  await expect(page.locator('.challenge')).toBeVisible({ timeout: 15_000 })
  await closeFirstRunGuide(page)
  await expect(installCard(page)).toContainText('App installieren')
  const stored = await page.evaluate(() => new Promise<unknown>((resolve) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const request = open.result.transaction('settings').objectStore('settings').get('firstRecall.v1')
      request.onsuccess = () => resolve((request.result as { value?: { stage?: string } } | undefined)?.value?.stage)
    }
  }))
  expect(stored).toBe('hint')
  // Die Erinnerung liegt im lokalen Gedächtnis – wie bisher.
  await openPage(page, 'Mein Gedächtnis')
  await expect(page.locator('.memory-counts')).toContainText('4 Erinnerungen')
})

test('falsch geraten, dann Lösung: ehrlich „nicht erinnert“ – und weiter geht es trotzdem', async ({ page }) => {
  await arrive(page, 'my locker code is seven-four-two at the gym')
  const recall = page.locator('.arrival-recall')
  await expect(recall.locator('.first-recall-cue')).toHaveText('my locker code is … at the gym')
  await recall.getByLabel('Deine Antwort').fill('one-two-three')
  await recall.getByRole('button', { name: 'Prüfen' }).click()
  await expect(recall.locator('.first-recall-miss')).toHaveText('Noch nicht – noch ein Versuch, gern mit Hinweis.')
  await recall.getByRole('button', { name: 'Lösung zeigen' }).click()
  await expect(recall.locator('.first-recall-result')).toContainText('Es war „seven-four-two“.')
  await recall.getByRole('button', { name: 'Weiter' }).click()
  await expect(page.locator('.challenge')).toBeVisible({ timeout: 15_000 })
})

test('wer die erste Erinnerung überspringt, sieht das Installieren nach der ersten Einheit – unter „Ich“ steht es immer', async ({ page }) => {
  await visit(page)
  await expect(installCard(page)).toHaveCount(0)
  await page.getByRole('navigation', { name: 'Bereiche' }).getByRole('button', { name: 'Ich', exact: true }).click()
  await expect(page.locator('.home-link', { hasText: 'App installieren' })).toBeVisible()
})

/**
 * Ein Tag als JJJJ-MM-TT in lokaler Zeit, relativ zum heutigen **Trainingstag**. Der beginnt erst um
 * 4 Uhr (`DEFAULT_DAY_START_HOUR`): Um 0:50 ist für die App noch gestern – so rechnet der Test auch.
 */
const dayFrom = (page: Page, offset: number) => page.evaluate((days) => {
  const date = new Date(Date.now() - 4 * 3_600_000)
  date.setDate(date.getDate() + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}, offset)

test('ein Vortrag in drei Tagen holt seine Station ins heutige Training – ohne Datum nicht', async ({ page }) => {
  test.setTimeout(180_000)
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('.talk-create').click()
  await page.locator('.talk-title').fill('Führung')
  await page.locator('.talk-outline').fill('Eingang\nGemälde\nAusgang')
  await page.locator('.talk-read').click()
  await page.locator('.talk-save').click()
  await expect(page.locator('.talk').getByText('3 Stationen')).toBeVisible()

  // Station 1 wurde vor zwei Tagen geübt und ist erst in drei Wochen wieder fällig.
  const lastDay = await dayFrom(page, -2)
  const dueDay = await dayFrom(page, 21)
  await page.evaluate(({ lastDay, dueDay }) => new Promise<void>((resolve, reject) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction('itemStates', 'readwrite')
      tx.objectStore('itemStates').put({
        itemId: 'facts:de:Führung · Station 1: Welche Station kommt hier?\u001fEingang', moduleId: 'facts', language: 'de',
        createdAt: Date.now() - 5 * 86_400_000, reviews: 2, lapses: 0, stability: 20, difficulty: 5, fsrsState: 2, lastDay, dueDay,
      })
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    }
  }), { lastDay, dueDay })

  const preview = page.locator('.today-preview')
  await leavePage(page)
  await page.reload()
  await expect(preview).toBeVisible()
  await expect(preview).toHaveAttribute('data-review', '0')

  // Jetzt bekommt der Vortrag ein Datum in drei Tagen.
  await openPage(page, 'Eigene Inhalte')
  await page.locator('.talk').getByRole('button', { name: 'Bearbeiten' }).click()
  await page.locator('.talk-on').fill(await dayFrom(page, 3))
  await expect(page.getByText('In der Woche davor rücken seine Stationen im Tagestraining nach vorn.')).toBeVisible()
  await page.locator('.talk-save').click()
  await expect(page.locator('.talk').getByText(/3 Stationen · am /)).toBeVisible()
  await leavePage(page)
  await page.reload()
  await expect(preview).toHaveAttribute('data-review', '1')
  await expect(preview).toContainText('1 Wiederholung (1 eigene)')
})
