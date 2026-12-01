import { devices, expect, test } from '@playwright/test'

import { openPage, startButton, visit } from './helpers.ts'

/**
 * Der bisherige iOS-Speicherhinweis bleibt als Auskunft im installierten bzw.
 * bewusst im Browser fortgesetzten Produkt erhalten. Normale E2E-Aufrufe
 * überspringen das neue Install-Gate über `navigator.webdriver`, damit nicht
 * hunderte fachfremde Tests einen Browser-Einstieg wegklicken müssen.
 */
test('sagt auf dem iPhone, warum der Startbildschirm zählt', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await context.newPage()

  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Auf den Startbildschirm')

  await expect(page.getByText(/sieben Tage lang nicht benutzt wurde/)).toBeVisible()
  await expect(page.getByText(/Zum Home-Bildschirm/)).toBeVisible()
  await expect(page.getByText(/regelmäßig eine Sicherung speichern/)).toBeVisible()

  await context.close()
})

test('warnt außerhalb von iOS nicht vor dem Speicherverlust – das Angebot heißt dort schlicht „App installieren“', async ({ page }) => {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer')).toBeVisible()
  await expect(page.getByText('Auf den Startbildschirm', { exact: true })).toHaveCount(0)
  await expect(page.locator('.drawer-item', { hasText: 'App installieren' })).toBeVisible()
})

test('hält den ersten Bildschirm auch auf dem iPhone frei (D-011/G-2)', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await context.newPage()

  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await expect(page.getByText(/sieben Tage lang nicht benutzt wurde/)).toBeHidden()

  await context.close()
})

/*
 * Nutzer 1.12.2026: „App-Installieren muss nicht so sein, als würde das die Seite sperren … nach der
 * gleichen Logik wie bei AKIYES“. Kein Sperrbildschirm mehr vor der App; das Installieren ist ein
 * Angebot in der App – auf Heute, unter Ich und im Menü –, das verschwindet, sobald sie installiert ist.
 */
test('öffnet die App direkt – kein Sperrbildschirm vor dem Start', async ({ page }) => {
  await page.goto('/?installGate=1')
  await expect(page.locator('.onboarding, .challenge, .arrival').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'ANITEW als App installieren' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Nicht installieren, im Browser fortfahren' })).toHaveCount(0)
})

test('bietet das Installieren auf Heute, unter Ich und im Menü an – freiwillig', async ({ page }) => {
  await visit(page)
  const card = page.locator('.home-card[data-card="install"]')
  await expect(card).toContainText('App installieren')
  await card.getByRole('button', { name: 'Ansehen', exact: true }).click()
  await expect(page.locator('.page-title')).toHaveText('App installieren')
  await expect(page.getByLabel('Dein Gerät')).toBeVisible()
  await page.getByLabel('Dein Gerät').selectOption('windows')
  await page.getByRole('button', { name: 'App installieren', exact: true }).click()
  await expect(page.getByRole('heading', { name: /^Installation auf / })).toBeVisible()
  await page.locator('.page-back').click()

  await page.getByRole('navigation', { name: 'Bereiche' }).getByRole('button', { name: 'Ich', exact: true }).click()
  await expect(page.locator('.home-link', { hasText: 'App installieren' })).toBeVisible()
  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer-item', { hasText: 'App installieren' })).toBeVisible()
})

test('zeigt auf dem iPhone sofort die Home-Screen-Anleitung', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await context.newPage()
  await visit(page)
  await openPage(page, 'Auf den Startbildschirm')
  await expect(page.getByLabel('Dein Gerät')).toHaveValue('iphone')
  await expect(page.getByRole('heading', { name: 'Installation auf iPhone / iPad' })).toBeVisible()
  await expect(page.getByText(/Öffne ANITEW in Safari/)).toBeVisible()
  await expect(page.getByText(/Bestätige mit „Hinzufügen“/)).toBeVisible()
  await context.close()
})

test('spricht die Installationsseite in der Sprache der App', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await visit(page)
  await page.locator('button.hamburger').click()
  await page.locator('.drawer-item', { hasText: 'Install the app' }).click()
  await expect(page.locator('.page-title')).toHaveText('Install the app')
  await expect(page.getByLabel('Your device')).toBeVisible()
  await context.close()
})
