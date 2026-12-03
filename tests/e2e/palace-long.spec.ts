import { expect, test } from '@playwright/test'

import { openPage, startButton, visit } from './helpers.ts'

/** Nutzer 3.12.2026: „Das sollte so lang sein wie man will. Allein in der Küche kann jemand 20 Referenzpunkte haben.“ */
test('ein eigener Palast nimmt mehr als zwanzig Orte an und behält sie', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Der Gedächtnispalast')
  const names = ['Tür', 'Lichtschalter', 'Kühlschrank', 'Herd', 'Backofen', 'Spüle', 'Fenster', 'Wasserkocher', 'Toaster', 'Kaffeemaschine', 'Brotkasten', 'Messerblock', 'Gewürzregal', 'Mülleimer', 'Spülmaschine', 'Vorratsschrank', 'Esstisch', 'Stuhl', 'Uhr', 'Kalender', 'Heizung', 'Fensterbank', 'Teppich', 'Lampe', 'Regal']
  await page.getByLabel('Wie heißt der Palast?').fill('Meine Küche')
  const add = page.getByRole('button', { name: '+ Weiteren Ort anhängen' })
  for (const [index, label] of names.entries()) {
    if (index >= 5) {
      await add.click()
      // Der neue Ort bekommt gleich den Cursor.
      await expect(page.getByLabel(`Station ${index + 1}`)).toBeFocused()
    }
    await page.getByLabel(`Station ${index + 1}`).fill(label)
  }
  // Auch nach dem 25. Ort bleibt der Knopf da – früher war bei 20 Schluss.
  await expect(add).toBeVisible()
  await page.getByRole('button', { name: 'Palast anlegen' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()
  await page.reload()
  await openPage(page, 'Der Gedächtnispalast')
  await expect(page.locator('.own-stations li')).toHaveCount(25)
  await expect(page.getByLabel('Station 25')).toHaveValue('Regal')
})
