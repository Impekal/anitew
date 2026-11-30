import { expect, test } from '@playwright/test'

import { openPage, visit } from './helpers.ts'

/**
 * „Lernen“ und „Lernkurse“ sind seit 30.11.2026 ein Bereich (Nutzer: „Zusammenlegen“; „Was in Lernen war und
 * nicht in Lernkurse war, soll in Lernkurse eingebaut werden und zwar in Videos etc.“).
 *
 * Die früheren Kurzlektionen mit eigenem Fortschritt, Zurücksetzen und Major-Schritten gibt es nicht mehr –
 * ihr Inhalt steht jetzt in Kursen mit Video: „Alle zehn Ziffer-Laute“ und „Namen und Gesichter verbinden“.
 * Erhalten und hier geprüft bleibt die Zusage von damals (Nutzerbefund 04.09.): „Üben“ startet eine
 * Trainingsrunde, die nur die gewählte Methode enthält, und schickt nicht grundlos zurück.
 */

test('die Inhalte des früheren Bereichs „Lernen“ stehen als Kurse in „Merktechniken“', async ({ page }) => {
  await visit(page)
  // Kein zweiter, paralleler Bereich mehr: kein Menüpunkt „Lernkurse“ neben „Lernen“.
  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer-item', { hasText: 'Lernen' })).toHaveCount(1)
  await expect(page.locator('.drawer-item', { hasText: 'Lernkurse' })).toHaveCount(0)
  await openPage(page, 'Lernen')
  const kapitel = page.locator('.course-chapter').nth(2)
  await expect(kapitel.getByRole('heading', { level: 3 })).toContainText('Merktechniken')
  for (const titel of ['Begriffe durch Geschichten verbinden', 'Orte als Gedächtnisstützen nutzen', 'Zahlen in Bilder übersetzen', 'Alle zehn Ziffer-Laute', 'Namen und Gesichter verbinden'])
    await expect(kapitel.getByRole('heading', { name: titel, exact: true })).toBeVisible()
  // Die früheren Kurzlektionen stehen nicht mehr parallel daneben.
  await expect(page.locator('.learn-card')).toHaveCount(0)
})

test('„Im Training üben“ bietet drei Längen an und lässt zurück, ohne etwas zu starten', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Lernen')
  await page.getByRole('button', { name: 'Kurs öffnen : Alle zehn Ziffer-Laute', exact: true }).click()
  const training = page.locator('.course-training')
  await training.getByRole('button', { name: 'Im Training üben', exact: true }).click()
  await expect(training.locator('.course-training-lengths button')).toHaveCount(3)
  await page.getByRole('button', { name: 'Zur Kursübersicht', exact: true }).click()
  await expect(page.locator('.session')).toHaveCount(0)
  await expect(page.locator('.course-list')).toBeVisible()
})

test('die Übungsrunde aus „Alle zehn Ziffer-Laute“ enthält wirklich nur Zahlen', async ({ page }) => {
  /*
   * Der eigentliche Beweis (wie vorher im Bereich „Lernen“): Eingeprägt werden Ziffern, nichts sonst.
   * Geprüft wird die Ziffernfolge ohne Zwischenräume – der Vorrat würfelt drei bis sechs Ziffern, und ab fünf
   * setzt die Anzeige einen Gruppierungs-Zwischenraum. Ein Wort, Name oder Palastgang besteht nie aus Ziffern.
   */
  await visit(page)
  await openPage(page, 'Lernen')
  await page.getByRole('button', { name: 'Kurs öffnen : Alle zehn Ziffer-Laute', exact: true }).click()
  const training = page.locator('.course-training')
  await training.getByRole('button', { name: 'Im Training üben', exact: true }).click()
  await training.locator('.course-training-lengths button', { hasText: '1 min' }).click()
  await expect(page.locator('.courses')).toHaveCount(0)
  await expect(page.locator('.session')).toBeVisible({ timeout: 15_000 })
  const wort = page.locator('.encode-word').first()
  await expect(wort).toBeVisible({ timeout: 15_000 })
  await expect
    .poll(async () => ((await wort.textContent()) ?? '').replace(/\s/gu, ''), { message: 'da steht kein Zahlenstück' })
    .toMatch(/^\d{3,6}$/u)
})

test('der Orte-Kurs führt in das Werkzeug „Der Gedächtnispalast“', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Lernen')
  await page.getByRole('button', { name: 'Kurs öffnen : Orte als Gedächtnisstützen nutzen', exact: true }).click()
  await page.locator('.course-training').getByRole('button', { name: 'Eigenen Palast anlegen', exact: true }).click()
  await expect(page.locator('.page')).toContainText('Gedächtnispalast')
})
