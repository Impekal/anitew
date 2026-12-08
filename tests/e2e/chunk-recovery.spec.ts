import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

// Ohne Service Worker, damit die Umleitung den Abruf des Kursteils überhaupt sieht.
test.use({ serviceWorkers: 'block' })

/*
 * 8.12.2026: In der CI brach Chromium offline einmal das Nachladen von `CoursesPanelImpl` ab, die App
 * blieb leer. Hier wird genau das nachgestellt: Der erste Abruf des Kursteils scheitert. Erwartet: Die
 * App lädt einmal neu und steht wieder auf „Lernen“ – nicht leer.
 */
test('scheitert das Nachladen eines Teils, lädt die App einmal neu und öffnet dieselbe Seite', async ({ page }) => {
  await visit(page)
  let blocked = 0
  await page.context().route(/\/assets\/CoursesPanelImpl-[^/]+\.js$/, async (route) => {
    if (blocked === 0) {
      blocked++
      await route.abort('failed')
      return
    }
    await route.continue()
  })
  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Lernen' }).click()
  await expect(page.locator('.page')).toBeVisible({ timeout: 30_000 })
  await expect(page.locator('.page h1, .page h2').first()).toContainText('Lernen')
  expect(blocked).toBe(1)
  // Zurück führt aus der wiederhergestellten Seite auf den Start, die App ist bedienbar.
  await page.locator('.page-back').click()
  await expect(page.locator('.page')).toBeHidden()
  await expect(page.locator('.challenge')).toBeVisible()
})
