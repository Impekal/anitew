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
  await openPage(page, 'App installieren')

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
  await openPage(page, 'App installieren')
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

/*
 * Nutzer 1.12.2026 (Screenshot vom iPhone, erstes Ankommen): „App installieren gibt es nirgendwo“.
 * Wie AKIYES steht das Angebot schon auf dem Willkommensbildschirm – oben unter der Sprachwahl, ohne Sperre.
 */
test('bietet das Installieren schon beim ersten Ankommen an', async ({ page }) => {
  await page.goto('/')
  const offer = page.locator('.arrival-install')
  await expect(offer).toBeVisible()
  await expect(offer).toHaveText('App installieren')
  await expect(page.getByLabel('Dein Gerät')).toHaveCount(0)
  await offer.click()
  await expect(page.getByLabel('Dein Gerät')).toBeVisible()
  // Rechts oben ein X schließt die Anleitung wieder (Nutzer 1.12.2026).
  const close = page.getByRole('button', { name: 'Schließen', exact: true })
  const box = await close.boundingBox()
  const panel = await page.locator('.install-page').boundingBox()
  expect(box !== null && panel !== null && box.x + box.width / 2 > panel.x + panel.width * 0.75).toBe(true)
  await close.click()
  await expect(page.getByLabel('Dein Gerät')).toHaveCount(0)
  await expect(offer).toBeFocused()
  await offer.click()
  await expect(page.getByLabel('Dein Gerät')).toBeVisible()
  // Das Ankommen geht ungehindert weiter.
  await expect(page.locator('.arrival-begin')).toBeEnabled()
})

const DUCKDUCKGO_IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1 Ddg/18.1'

test('sagt in DuckDuckGo & Co. auf dem iPhone, dass nur Safari eine echte App anlegt (wie AKIYES)', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'], userAgent: DUCKDUCKGO_IPHONE })
  const page = await context.newPage()
  await page.goto('/')
  await page.locator('.arrival-install').click()
  await expect(page.getByRole('heading', { name: 'App im Vollbild nur über Safari' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Adresse kopieren' })).toBeVisible()
  await context.close()
})

test('lässt den Safari-Hinweis in Safari selbst weg', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await context.newPage()
  await page.goto('/')
  await page.locator('.arrival-install').click()
  await expect(page.getByRole('heading', { name: 'Installation auf iPhone / iPad' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'App im Vollbild nur über Safari' })).toHaveCount(0)
  await context.close()
})
