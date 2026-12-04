import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

/** Nutzer 4.12.2026: „die Menüleiste unten soll man ein und ausklappen (wie die Leiste ganz oben in Dokumenten bei AKIYES)“. */
test('die Menüleiste unten lässt sich ein- und ausklappen, und die Wahl bleibt', async ({ page }) => {
  await visit(page)
  const bar = page.getByRole('navigation', { name: 'Bereiche' })
  await expect(bar.getByRole('button', { name: 'Kurse', exact: true })).toBeVisible()
  const hide = bar.getByRole('button', { name: 'Menüleiste einklappen' })
  await hide.click()
  await expect(bar.getByRole('button', { name: 'Kurse', exact: true })).toHaveCount(0)
  const show = bar.getByRole('button', { name: 'Menüleiste ausklappen' })
  await expect(show).toBeVisible()
  // Der Griff sitzt unten mittig und ist groß genug für den Finger.
  const box = (await show.boundingBox())!
  const viewport = page.viewportSize()!
  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2)
  expect(box.y + box.height).toBeGreaterThan(viewport.height - 4)
  await page.reload()
  await expect(bar.getByRole('button', { name: 'Menüleiste ausklappen' })).toBeVisible()
  await bar.getByRole('button', { name: 'Menüleiste ausklappen' }).click()
  await expect(bar.getByRole('button', { name: 'Kurse', exact: true })).toBeVisible()
})
