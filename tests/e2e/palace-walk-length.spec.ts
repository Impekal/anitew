import { expect, test } from '@playwright/test'

import { openPage, startButton, visit } from './helpers.ts'

/** Nutzer 3.12.2026: „Selbst wählen, je Palast“ – wie viele Orte ein Übungsgang abgeht. */
test('Orte pro Gang: ab Werk 5, wählbar bis „alle“, bleibt nach dem Neuladen', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Der Gedächtnispalast')
  await page.getByLabel('Wie heißt der Palast?').fill('Meine Küche')
  // Bei fünf Orten gibt es nichts zu wählen.
  await expect(page.getByLabel('Orte pro Gang')).toHaveCount(0)
  const add = page.getByRole('button', { name: '+ Weiteren Ort anhängen' })
  for (let index = 0; index < 12; index++) {
    if (index >= 5) await add.click()
    await page.getByLabel(`Station ${index + 1}`).fill(`Ort ${index + 1}`)
  }
  const choice = page.getByLabel('Orte pro Gang')
  await expect(choice).toHaveValue('5')
  await expect(choice.locator('option')).toHaveText(['5', '10', 'alle (12)'])
  await choice.selectOption('all')
  await page.getByRole('button', { name: 'Palast anlegen' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()
  await page.reload()
  await openPage(page, 'Der Gedächtnispalast')
  await expect(page.getByLabel('Orte pro Gang')).toHaveValue('all')
  // Wer Orte entfernt, bis eine Wahl nicht mehr geht, fällt auf „alle“ zurück – nie auf etwas Ungültiges.
  await page.getByLabel('Orte pro Gang').selectOption('10')
  for (let index = 12; index > 9; index--) await page.getByRole('button', { name: `Ort entfernen: Ort ${index}` }).click()
  await expect(page.getByLabel('Orte pro Gang')).toHaveValue('all')
  await expect(page.getByLabel('Orte pro Gang').locator('option')).toHaveText(['5', 'alle (9)'])
})
