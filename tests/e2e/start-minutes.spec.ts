import { expect, test } from '@playwright/test'

import { startButton, visit } from './helpers.ts'

/** Nutzer 3.12.2026: im großen Kreis volle Minuten, darunter klein die Spanne wie auf den Knöpfen. */
test('der große Kreis zeigt die volle Minute und klein die Spanne der Wahl', async ({ page }) => {
  await visit(page)
  // Über die Kennung der Wahl, nicht den Text: „5 Minuten“ steckt auch in „15 Minuten“.
  const expected = [['emergency', '1:00', '60–120 s'], ['short', '3:00', '3–4 Min'], ['daily', '5:00', '5–7 Min'], ['extended', '15:00', '15–20 Min']] as const
  for (const [mode, time, range] of expected) {
    const button = page.locator(`.mode[aria-describedby="mode-range-${mode}"]`)
    await button.click()
    await expect(startButton(page).locator('.start-time')).toHaveText(time)
    await expect(startButton(page).locator('.start-range')).toHaveText(range)
    await expect(button.locator('.mode-range')).toHaveText(range)
  }
  // So klein und in derselben Schrift wie auf den Knöpfen.
  const [circle, button] = await Promise.all([
    startButton(page).locator('.start-range').evaluate((el) => getComputedStyle(el).fontFamily),
    page.locator('.mode .mode-range').first().evaluate((el) => getComputedStyle(el).fontFamily),
  ])
  expect(circle).toBe(button)
})
