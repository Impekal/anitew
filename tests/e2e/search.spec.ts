import { expect, test, type Page } from '@playwright/test'

import { visit } from './helpers.ts'

/**
 * Die Suche über alles (Nutzer 2.12.2026, wie AKIYES und Ganewa): Seiten, Kurse, Hilfe,
 * Fragen & Antworten und eigene Erinnerungen — ohne Netz, mit Sprung zur Stelle.
 */
async function openSearch(page: Page) {
  await page.getByRole('button', { name: 'Suchen' }).first().click()
  await expect(page.getByRole('dialog', { name: 'Suchen' })).toBeVisible()
}

test('findet Seiten auch über Synonyme und öffnet sie', async ({ page }) => {
  await visit(page)
  await openSearch(page)
  // Ohne Eingabe: die häufigsten Ziele.
  await expect(page.locator('.search-results')).toContainText('Häufig gesucht')
  await page.locator('.search-input').fill('spenden')
  await expect(page.locator('.search-group-page')).toContainText('ANITEW unterstützen')
  await page.locator('.search-input').fill('dunkel')
  await page.locator('.search-group-page .search-row', { hasText: 'Einstellungen' }).click()
  await expect(page.locator('.page-title')).toHaveText('Einstellungen')
  await expect(page.getByRole('dialog', { name: 'Suchen' })).toHaveCount(0)
})

test('öffnet einen Kurs direkt im Bereich „Kurse“', async ({ page }) => {
  await visit(page)
  await openSearch(page)
  await page.locator('.search-input').fill('namen gesichter')
  await page.locator('.search-group-course .search-row', { hasText: 'Namen und Gesichter verbinden' }).click()
  await expect(page.locator('.course-lesson h3')).toContainText('Namen und Gesichter verbinden')
  await expect(page.getByRole('navigation', { name: 'Bereiche' }).getByRole('button', { name: 'Kurse', exact: true })).toHaveAttribute('aria-current', 'page')
})

test('springt in der Hilfe zur Stelle und rahmt sie', async ({ page }) => {
  await visit(page)
  await openSearch(page)
  await page.locator('.search-input').fill('Alle Methoden an einem Ort')
  await page.locator('.search-group-help .search-row').first().click()
  await expect(page.locator('.page-title')).toHaveText('Hilfe')
  await expect(page.locator('.search-hit')).toHaveText('Alle Methoden an einem Ort')
})

test('findet eigene Erinnerungen und ist auch von jeder Seite aus erreichbar', async ({ page }) => {
  await visit(page)
  await page.evaluate(async () => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction('settings', 'readwrite')
      transaction.objectStore('settings').put({ key: 'memory.graph', value: {
        nodes: [{ id: 'person:mira', type: 'person', label: 'Mira', detail: 'spielt Cello', createdAt: 1, strength: 0 }], edges: [], removed: {},
      } })
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error)
    })
    database.close()
  })
  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Hilfe' }).click()
  // Auch auf einer Seite steht die Lupe bereit.
  await page.locator('.page-head').getByRole('button', { name: 'Suchen' }).click()
  await page.locator('.search-input').fill('cello')
  await expect(page.locator('.search-group-memory')).toContainText('Mira')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Suchen' })).toHaveCount(0)
})

test('öffnet sich am Desktop mit Strg/⌘+K und „/“', async ({ page }) => {
  await visit(page)
  await page.keyboard.press('/')
  await expect(page.getByRole('dialog', { name: 'Suchen' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.keyboard.press('ControlOrMeta+k')
  await expect(page.getByRole('dialog', { name: 'Suchen' })).toBeVisible()
})
