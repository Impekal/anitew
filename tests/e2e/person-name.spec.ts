import { expect, test, type Page } from '@playwright/test'

import { leavePage, openPage, startButton, visit } from './helpers.ts'

/*
 * Ausbau Schritt 1 (Nutzer 4.12.2026): eine reale Person erfassen, eine Merkhilfe übernehmen und die
 * Person später im normalen Training vom Merkmal her beim Namen nennen – frei, mit Hinweis oder mit Lösung.
 */
async function firstItem(page: Page): Promise<{ moduleId?: string; item?: string } | undefined> {
  return page.evaluate(() => new Promise((resolve) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const request = open.result.transaction('settings').objectStore('settings').get('activeSession')
      request.onsuccess = () => {
        const block = (request.result?.value as { plan?: { blocks?: { moduleId?: string; items?: string[] }[] } } | undefined)?.plan?.blocks?.[0]
        resolve(block === undefined ? undefined : { moduleId: block.moduleId, item: block.items?.[0] })
      }
      request.onerror = () => resolve(undefined)
    }
    open.onerror = () => resolve(undefined)
  }))
}

async function rememberWerner(page: Page) {
  await openPage(page, 'Mein Gedächtnis')
  const capture = page.locator('.person-capture')
  await expect(capture.getByRole('heading', { name: 'Person merken' })).toBeVisible()
  await capture.getByLabel('Name').fill('Werner')
  await capture.getByLabel('Was fällt auf?').fill('rote Brille')
  await capture.getByLabel('Wo getroffen?').fill('Konferenz in Berlin')
  await capture.getByRole('button', { name: 'Merkhilfe vorschlagen' }).click()
  // Ohne KI: ein Klangbild zum Namen, verbunden mit dem Merkmal – änderbar.
  await expect(capture.getByLabel('Merkhilfe')).toHaveValue('„Werner“ klingt wie Wärmflasche. Dein Bild: Wärmflasche + rote Brille – groß und unübersehbar.')
  await capture.getByRole('button', { name: 'Person merken' }).click()
  await expect(capture.locator('.person-status')).toHaveText('Gemerkt. Werner kommt ab jetzt im Training vor.')
}

async function untilNameCard(page: Page) {
  for (let attempt = 0; attempt < 60; attempt++) {
    await page.getByRole('button', { name: '60 Sekunden' }).click()
    await startButton(page).click()
    await page.locator('.settle').click()
    let first = await firstItem(page)
    for (let wait = 0; first === undefined && wait < 30; wait++) { await page.waitForTimeout(250); first = await firstItem(page) }
    if (first?.moduleId === 'memory' && first.item?.startsWith('rote Brille · Konferenz in Berlin')) return
    await page.locator('.session-abort').click()
    await expect(page.locator('.challenge')).toBeVisible()
  }
  throw new Error('in sechzig Anläufen kam keine Namenskarte')
}

test('Person merken → Merkhilfe → im Training vom Merkmal her mit Hinweis beim Namen nennen', async ({ page }) => {
  test.setTimeout(300_000)
  await visit(page)
  await rememberWerner(page)
  await leavePage(page)
  await untilNameCard(page)

  // Einprägen: Merkmal und Ort, der Name, die Merkhilfe.
  await expect(page.locator('.memory-anchor')).toHaveText('rote Brille · Konferenz in Berlin')
  await expect(page.locator('.memory-scene li')).toHaveText(['Werner'])
  await expect(page.locator('.name-mnemonic')).toContainText('Wärmflasche')

  // Abruf: zuerst frei gefragt – dann der Hinweis.
  await page.locator('.prompted-input').waitFor({ timeout: 40_000 })
  await expect(page.locator('.prompted-question')).toHaveText('rote Brille · Konferenz in Berlin')
  await expect(page.locator('.prompted .hint').first()).toHaveText('Wie heißt die Person?')
  await expect(page.locator('.name-hint')).toHaveCount(0)
  await expect(page.locator('.prompted-input')).toHaveAttribute('placeholder', 'Name')
  await page.getByRole('button', { name: 'Hinweis' }).click()
  await expect(page.locator('.name-hint')).toContainText('Wärmflasche')
  // Der Hinweis verrät den Namen nicht.
  await expect(page.locator('.name-hint')).not.toContainText('Werner')
  await expect(page.locator('.name-hint')).toContainText('„W…“')
  await page.locator('.prompted-input').fill('Werner')
  await page.locator('.prompted-form .start').click()

  // Auswertung: der Name kam mit Hinweis – und zählt für den Wiederholungsplan nicht als frei gewusst.
  await expect(page.locator('.name-stage-list li')).toHaveText(['Werner · mit Hinweis'], { timeout: 60_000 })
  const stage = await page.evaluate(() => new Promise<string | undefined>((resolve) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const request = open.result.transaction('events').objectStore('events').getAll()
      request.onsuccess = () => resolve((request.result as { stage?: string; correct?: boolean }[]).find((row) => row.stage !== undefined)?.stage)
    }
  }))
  expect(stage).toBe('hint')
})

test('„Lösung zeigen“ zeigt den Namen und hält fest, dass er gezeigt wurde', async ({ page }) => {
  test.setTimeout(300_000)
  await visit(page)
  await rememberWerner(page)
  await leavePage(page)
  await untilNameCard(page)
  await page.locator('.prompted-input').waitFor({ timeout: 40_000 })
  await page.getByRole('button', { name: 'Lösung zeigen' }).click()
  await expect(page.locator('.name-solution')).toHaveText('Lösung: Werner')
  await page.locator('.prompted-form .start').click()
  await expect(page.locator('.name-stage-list li')).toHaveText(['Werner · Lösung gezeigt'], { timeout: 60_000 })
})

test('ohne Merkmal und Ort wird nichts gespeichert – die App sagt, warum', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Mein Gedächtnis')
  const capture = page.locator('.person-capture')
  await capture.getByLabel('Name').fill('Anna')
  await capture.getByRole('button', { name: 'Ohne Merkhilfe merken' }).click()
  await expect(capture.locator('.person-status')).toHaveText('Ein Merkmal oder ein Ort braucht es – daran erkennst du die Person später wieder.')
})
