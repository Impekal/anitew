import { expect, test, type Page } from '@playwright/test'

import { visit } from './helpers.ts'

async function seedConnectedAccount(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const tx = database.transaction('settings', 'readwrite')
      const store = tx.objectStore('settings')
      store.put({ key: 'sync.on', value: true })
      store.put({ key: 'sync.account', value: 'mensch@example.com' })
      store.put({ key: 'sync.accountName', value: 'Mensch Beispiel' })
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  })
}

test('kehrt per Seitenknopf und Browser-Zurück von einer Core-Seite in den Core zurück', async ({ page }) => {
  await visit(page)

  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer')).toBeVisible()
  await page.locator('.drawer-item', { hasText: 'Sicherung' }).click()
  await expect(page.locator('.app.page')).toBeVisible()

  await page.locator('.page-back').click()
  await expect(page.locator('.app.page')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()

  await page.locator('.drawer-item', { hasText: 'Erinnerung' }).click()
  await expect(page.locator('.app.page')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.app.page')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()
})

test('Browser-Vorwärts stellt genau die zuvor geöffnete Core-Seite wieder her', async ({ page }) => {
  await visit(page)

  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Sicherung' }).click()
  await expect(page.getByRole('heading', { name: 'Sicherung' })).toBeVisible()

  // Native Browser-Geste: zurück zum Core, dann wieder vorwärts auf denselben
  // History-Eintrag. Forward darf nicht auf der Startseite landen und auch
  // keinen zweiten Eintrag erzeugen.
  await page.goBack()
  await expect(page.locator('.drawer')).toBeVisible()
  await expect(page.locator('.app.page')).toHaveCount(0)

  const lengthBeforeForward = await page.evaluate(() => window.history.length)
  await page.goForward()
  await expect(page.getByRole('heading', { name: 'Sicherung' })).toBeVisible()
  await expect(page.locator('.drawer')).toBeHidden()
  await expect.poll(() => page.evaluate(() => window.history.length)).toBe(lengthBeforeForward)

  // Und Back funktioniert danach weiterhin genau einmal zurück zum Core.
  await page.goBack()
  await expect(page.locator('.app.page')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()
})

test('Reload auf einer Core-Seite hinterlässt keinen Phantom-Seiteneintrag', async ({ page }) => {
  await visit(page)

  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Eigene Inhalte' }).click()
  await expect(page.getByRole('heading', { name: 'Eigene Inhalte' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.history.state?.page)).toBeTruthy()

  // Ein harter Reload startet ANITEW absichtlich wieder auf der täglichen
  // Startseite. Der History-Eintrag muss dann denselben Zustand ausdrücken —
  // sonst kann der nächste Seiten-Back den alten Screen wieder auferwecken.
  await page.reload()
  await expect(page.locator('.challenge')).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.history.state?.page ?? null)).toBeNull()

  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Eigene Inhalte' }).click()
  await expect(page.getByRole('heading', { name: 'Eigene Inhalte' })).toBeVisible()

  await page.locator('.page-back').click()
  await expect(page.locator('.app.page')).toHaveCount(0)
  await expect(page.locator('.drawer')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.drawer')).toBeHidden()
  await expect(page.locator('.challenge')).toBeVisible()
})

test.describe('verbundenes Konto im mobilen Core', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('hält Menü schließen und Name/E-Mail als getrennte Zeilen', async ({ page }) => {
    await visit(page)
    await seedConnectedAccount(page)

    // The identity/label refinement is deliberately lazy and should also be
    // correct when Core is first opened after it has loaded.
    await page.waitForTimeout(900)
    await page.locator('button.hamburger').click()

    const closeLabel = page.locator('.drawer-close-label')
    const account = page.locator('.drawer-google-account')
    await expect(closeLabel).toBeVisible({ timeout: 8_000 })
    await expect(account).toContainText('Mensch Beispiel')
    await expect(account).toContainText('mensch@example.com')

    const closeBox = await closeLabel.boundingBox()
    const accountBox = await account.boundingBox()
    expect(closeBox).not.toBeNull()
    expect(accountBox).not.toBeNull()
    expect(accountBox!.y - (closeBox!.y + closeBox!.height)).toBeGreaterThanOrEqual(12)
  })
})

/*
 * Fund vom 10.12.2026 im iOS-Simulator: Sieben Zeichen unter „App & Gerät“ saßen auf dem Handy rund 5 px
 * zu weit links in ihrem Feld, weil eine alte Regel sie an den Rand schob.
 */
test('jedes Menüzeichen sitzt mittig in seinem Feld', async ({ page }) => {
  await page.setViewportSize({ width: 402, height: 790 })
  await visit(page)
  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer')).toBeVisible()
  const offsets = await page.locator('.drawer .menu-glyph-wrap').evaluateAll((tiles) =>
    tiles.map((tile) => {
      const outer = tile.getBoundingClientRect()
      const inner = tile.querySelector('svg')!.getBoundingClientRect()
      return {
        kind: (tile as HTMLElement).dataset.iconKind,
        x: Math.abs(inner.x + inner.width / 2 - outer.x - outer.width / 2),
        y: Math.abs(inner.y + inner.height / 2 - outer.y - outer.height / 2),
      }
    }),
  )
  expect(offsets.length).toBeGreaterThan(15)
  expect(offsets.filter(({ x, y }) => x > 1 || y > 1)).toEqual([])
})

/*
 * Die Ausrichtung kam aus einem Blatt, das nur beim allerersten Besuch lädt. Ab dem zweiten Besuch stand
 * das Kreuz 20 px neben der Mitte. Deshalb wird hier ausdrücklich nach dem Neuladen gemessen.
 */
test('das Kreuz sitzt auch beim zweiten Besuch in der Mitte des Schließen-Kreises', async ({ page }) => {
  await page.setViewportSize({ width: 402, height: 790 })
  await visit(page)
  await page.reload()
  await page.locator('button.hamburger').click()
  const close = page.locator('.drawer-close')
  await expect(close).toBeVisible()
  const offset = () =>
    close.evaluate((button) => {
      const outer = button.getBoundingClientRect()
      const inner = button.querySelector('svg')!.getBoundingClientRect()
      return Math.max(
        Math.abs(inner.x + inner.width / 2 - outer.x - outer.width / 2),
        Math.abs(inner.y + inner.height / 2 - outer.y - outer.height / 2),
      )
    })
  // Erst wenn die nachgeladenen Blätter da sind, ist der Kreis 72 px groß.
  await expect.poll(() => close.evaluate((button) => (button as HTMLElement).offsetWidth)).toBe(72)
  await expect.poll(offset).toBeLessThan(1)
})
