import { expect, test } from '@playwright/test'

import { openPage, visit } from './helpers.ts'

/** Ausbau 8.12.2026, Punkt 6: „Welche Daten gehen wohin?“ unter „Sicherung“ – mit dem Zustand dieses Geräts. */
test('zeigt die Datenwege und welche davon an diesem Gerät an sind – ohne den Schlüssel selbst', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Sicherung')
  const routes = page.locator('.data-routes')
  await expect(routes.getByRole('heading', { name: 'Welche Daten gehen wohin?' })).toBeVisible()
  await expect(routes.locator('li')).toHaveCount(8)
  await expect(routes.locator('li[data-route="device"]')).toHaveAttribute('data-state', 'always')
  await expect(routes.locator('li[data-route="drive"]')).toHaveAttribute('data-state', 'off')
  await expect(routes.locator('li[data-route="share"]')).toHaveAttribute('data-state', 'off')
  await expect(routes.locator('li[data-route="ai"]')).toHaveAttribute('data-state', 'off')
  await expect(routes.locator('li[data-route="push"]')).toHaveAttribute('data-state', 'off')
  await expect(routes.getByRole('link', { name: /Datenschutz/ })).toHaveAttribute('href', '/datenschutz.html')

  // Ein eigener KI-Schlüssel: Der Weg ist dann an, genannt wird nur der Anbieter.
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction('settings', 'readwrite')
      tx.objectStore('settings').put({ key: 'coach.keys', value: [{ id: 'k1', provider: 'gemini', key: 'AIza-e2e-geheim', label: 'privat' }] })
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    }
  }))
  await page.reload()
  await openPage(page, 'Sicherung')
  const ai = page.locator('.data-routes li[data-route="ai"]')
  await expect(ai).toHaveAttribute('data-state', 'on')
  await expect(ai).toContainText('Gemini eingerichtet')
  await expect(page.locator('.data-routes')).not.toContainText('AIza-e2e-geheim')
})
