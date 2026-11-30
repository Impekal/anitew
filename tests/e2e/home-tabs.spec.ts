import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

/**
 * Vier feste Bereiche und ein anpassbares „Heute“ (Nutzer 30.11.2026: „die Kurse nicht so sehr
 * versteckt … gleichzeitig soll man jederzeit auch üben können … Tabs und man kann Dinge auch selbst
 * vom Hauptbildschirm ausschalten oder neuorganisieren“; Muster outputs/tabs-muster-2026-11-30).
 */

const tabs = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Bereiche' })

test('vier Bereiche; neu angekommen stehen die ersten Schritte mit der Messung zuerst', async ({ page }) => {
  await visit(page)
  for (const name of ['Heute', 'Kurse', 'Üben', 'Ich'])
    await expect(tabs(page).getByRole('button', { name, exact: true })).toBeVisible()
  await expect(tabs(page).getByRole('button', { name: 'Heute', exact: true })).toHaveAttribute('aria-current', 'page')

  const steps = page.locator('.first-steps')
  await expect(steps.getByRole('heading', { name: 'Erste Schritte' })).toBeVisible()
  await expect(steps.locator('.first-step-now')).toContainText('Zeit für eine Messung')
  // Nur ein Knopf für die Messung — die Einzelkarte entfällt, solange die Schritte ihn tragen.
  await expect(page.getByRole('button', { name: 'Messung beginnen' })).toHaveCount(1)
  // Üben bleibt trotzdem sofort möglich.
  await expect(page.locator('button.start')).toBeVisible()
})

test('Kurse, Üben und Ich sind je ein Tipp entfernt; eine Seite kehrt in ihren Bereich zurück', async ({ page }) => {
  await visit(page)
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await expect(page.locator('.course-chapter')).toHaveCount(4)

  await tabs(page).getByRole('button', { name: 'Üben', exact: true }).click()
  await expect(page.locator('button.start')).toBeVisible()
  for (const name of ['Wörter', 'Zahlen', 'Gesichter'])
    await expect(page.getByRole('button', { name, exact: true })).toBeVisible()

  await tabs(page).getByRole('button', { name: 'Ich', exact: true }).click()
  await page.locator('.home-link', { hasText: 'Messung' }).click()
  await expect(page.locator('.page-title')).toBeVisible()
  await page.locator('.page-back').click()
  await expect(tabs(page).getByRole('button', { name: 'Ich', exact: true })).toHaveAttribute('aria-current', 'page')
})

test('„Nach Methode“ startet eine Runde nur mit dieser Übung', async ({ page }) => {
  await visit(page)
  await tabs(page).getByRole('button', { name: 'Üben', exact: true }).click()
  await page.getByRole('button', { name: 'Wörter', exact: true }).click()
  await expect(page.locator('.session')).toBeVisible()
})

test('Karten auf „Heute“ lassen sich ausblenden und verschieben, und das bleibt nach dem Neuladen', async ({ page }) => {
  await visit(page)
  const cards = page.locator('.home-card')
  await expect(cards.first()).toHaveAttribute('data-card', 'course')
  await page.getByRole('button', { name: 'Anpassen', exact: true }).click()
  await page.getByRole('button', { name: 'Gewohnheiten ausblenden', exact: true }).click()
  await page.getByRole('button', { name: 'Projektion nach oben', exact: true }).click()
  await page.getByRole('button', { name: 'Projektion nach oben', exact: true }).click()
  await page.getByRole('button', { name: 'Fertig', exact: true }).click()
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(0)
  await expect(cards.first()).toHaveAttribute('data-card', 'projection')

  await page.reload()
  await expect(cards.first()).toHaveAttribute('data-card', 'projection')
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Gewohnheiten einblenden', exact: true }).click()
  await expect(page.locator('.home-card[data-card="habits"]')).toHaveCount(1)
})

test('„Weiter“ öffnet den nächsten Kurs; ohne Wochenwerte gibt es keine Projektion', async ({ page }) => {
  await visit(page)
  await expect(page.locator('.home-card[data-card="projection"]')).toContainText('Noch zu wenige Messungen')
  const course = page.locator('.home-card[data-card="course"]')
  await expect(course).toContainText('Kurs 1 von 14')
  await course.getByRole('button', { name: 'Weiter', exact: true }).click()
  await expect(tabs(page).getByRole('button', { name: 'Kurse', exact: true })).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('button', { name: 'Zur Kursübersicht', exact: true })).toBeVisible()
})

test('die geöffnete Einführung hakt den zweiten Schritt ab', async ({ page }) => {
  await visit(page)
  await page.locator('.first-steps').getByRole('button', { name: 'Messung beginnen' }).waitFor()
  await tabs(page).getByRole('button', { name: 'Kurse', exact: true }).click()
  await page.locator('.course-introduction').getByRole('button', { name: 'Einführung ansehen', exact: true }).click()
  await tabs(page).getByRole('button', { name: 'Heute', exact: true }).click()
  await expect(page.locator('.first-step-done')).toContainText('Einführung mit deinem Coach')
})
