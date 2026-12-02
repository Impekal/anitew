import { expect, test } from '@playwright/test'

import { answerKeyChecks, openPage, visit } from './helpers.ts'

/**
 * Der kleine Qualitätshinweis an den KI-Funktionen (Nutzer 2.12.2026): Claude oder ChatGPT
 * liefern meist die beste Qualität, beide kostenpflichtig — immer mit Link zu den beiden KIs.
 * Wer schon einen der beiden nutzt, sieht ihn nicht mehr.
 */
test('empfiehlt Claude oder ChatGPT mit Link — und schweigt, sobald einer davon eingerichtet ist', async ({ page }) => {
  await answerKeyChecks(page)
  await visit(page)
  await openPage(page, 'Atta KI')
  const note = page.locator('.ai-quality-note')
  await expect(note).toContainText('Die beste Qualität liefern meist Claude oder ChatGPT – beide kostenpflichtig.')
  await expect(note.getByRole('link', { name: 'Claude' })).toHaveAttribute('href', 'https://platform.claude.com/settings/keys')
  await expect(note.getByRole('link', { name: 'ChatGPT' })).toHaveAttribute('href', 'https://platform.openai.com/api-keys')

  // Ein kostenloser Schlüssel ändert nichts …
  await page.locator('.coach-key-input').fill('AIza-test')
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-keys li')).toHaveCount(1)
  await page.locator('details.coach-add > summary').click()
  await expect(note).toBeVisible()

  // … ein Claude-Schlüssel schon.
  await page.locator('.coach-providers [data-provider="anthropic"]').click()
  await page.locator('.coach-key-input').fill('sk-ant-test')
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-keys li')).toHaveCount(2)
  await page.locator('details.coach-add > summary').click()
  await expect(page.locator('.ai-quality-note')).toHaveCount(0)
})
