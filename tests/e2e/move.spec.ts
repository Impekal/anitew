import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

/** Der Umzug nach anitew.impekal.com (Nutzer 2.12.2026): ein Hinweis nur unter der alten Adresse. */
test('zeigt unter der alten Adresse den Weg zur neuen — und nur dort', async ({ page }) => {
  await visit(page)
  await expect(page.locator('.move-notice')).toHaveCount(0)
  // Unter localhost lässt sich die alte Adresse nur über den Prüfschalter nachstellen.
  await page.goto('/?umzugHinweis=1')
  const notice = page.locator('.move-notice')
  await expect(notice).toContainText('ANITEW ist umgezogen nach anitew.impekal.com')
  await expect(notice).toContainText('Sicherung speichern')
  await expect(notice.getByRole('link', { name: 'Zur neuen Adresse' })).toHaveAttribute('href', 'https://anitew.impekal.com')
  const box = await notice.getByRole('link', { name: 'Zur neuen Adresse' }).boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(44)
  await notice.getByRole('button', { name: 'Später' }).click()
  await expect(notice).toHaveCount(0)
  await page.reload()
  await page.locator('.arrival, .challenge').first().waitFor()
  await expect(page.locator('.move-notice')).toHaveCount(0)
})
