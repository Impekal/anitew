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
 * Die frühere Sperrseite (1.12.–8.12.2026) bleibt über `?installGate=1` als Installationsseite erreichbar.
 */
/*
 * Nutzer 8.12.2026: „Keine Sperre“. Ein gewöhnlicher Browser (nicht als Testautomat erkannt) kommt
 * sofort in die App; die frühere Sperrseite gibt es nur noch über `?installGate=1`.
 * Kalibriert: Mit der Sperre vom 1.12. stand hier „ANITEW als App installieren“ statt der App.
 */
test('öffnet die App im Browser ohne Sperre davor', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }))
  await page.goto('/')
  await expect(page.locator('.onboarding, .challenge, .arrival').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'ANITEW als App installieren' })).toHaveCount(0)
})

test('blockiert den Browser bis zur bewussten Installationsentscheidung', async ({ page }) => {
  await page.goto('/?installGate=1')

  await expect(page.getByRole('heading', { name: 'ANITEW als App installieren' })).toBeVisible()
  // Die Sperre rendert vor useLanguage; `<html lang>` muss trotzdem zur angezeigten Fassung passen.
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(page.getByText('Meist weniger als eine Minute.')).toBeVisible()
  await expect(page.getByLabel('Dein Gerät')).toBeVisible()
  await expect(page.getByRole('button', { name: 'App installieren', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Impressum' })).toHaveAttribute('href', '/impressum.html')
  await expect(page.getByRole('link', { name: 'Datenschutz' })).toHaveAttribute('href', '/datenschutz.html')
  await expect(page.locator('.onboarding, .challenge, .arrival')).toHaveCount(0)

  await page.getByLabel('Dein Gerät').selectOption('windows')
  await page.getByRole('button', { name: 'App installieren', exact: true }).click()
  await expect(page.getByRole('heading', { name: /^Installation auf / })).toBeVisible()

  await page.getByRole('button', { name: 'Nicht installieren, im Browser fortfahren' }).click()
  await expect(page.getByRole('heading', { name: 'ANITEW als App installieren' })).toHaveCount(0)
  await expect(page.locator('.onboarding, .challenge, .arrival').first()).toBeVisible()
})

test('spricht die Sperre englisch und sagt es auch dem Dokument', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await page.goto('/?installGate=1')
  await expect(page.getByRole('heading', { name: 'Install ANITEW as an app' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await context.close()
})

test('bietet das Installieren auf Heute, unter Ich und im Menü an – freiwillig', async ({ page }) => {
  await visit(page)
  // Ausbau 8.12.2026, Punkt 3: Auf „Heute“ erst nach dem ersten Erfolg (hier: dem ersten Abruf).
  await page.evaluate(() => new Promise<void>((resolve) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction('settings', 'readwrite')
      tx.objectStore('settings').put({ key: 'firstRecall.v1', value: { stage: 'free', at: Date.now() } })
      tx.oncomplete = () => resolve()
    }
  }))
  await page.reload()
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

const DUCKDUCKGO_IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1 Ddg/18.1'

test('sagt in DuckDuckGo & Co. auf dem iPhone, dass nur Safari eine echte App anlegt (wie AKIYES)', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'], userAgent: DUCKDUCKGO_IPHONE })
  const page = await context.newPage()
  await page.goto('/?installGate=1')
  await expect(page.getByRole('heading', { name: 'App im Vollbild nur über Safari' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Adresse kopieren' })).toBeVisible()
  await context.close()
})

test('lässt den Safari-Hinweis in Safari selbst weg', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await context.newPage()
  await page.goto('/?installGate=1')
  await expect(page.getByRole('heading', { name: 'Installation auf iPhone / iPad' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'App im Vollbild nur über Safari' })).toHaveCount(0)
  await context.close()
})

test('erkennt Android auch dann, wenn der Browser sich als „MacIntel“ mit Touch meldet', async ({ browser }) => {
  // Gefunden 2.12.2026: Die iPad-Erkennung (MacIntel + Touch) griff vor Android und zeigte die iPhone-Anleitung.
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36',
    hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 },
  })
  await context.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'platform', { get: () => 'MacIntel' })
  })
  const page = await context.newPage()
  await page.goto('/?installGate=1')
  await expect(page.getByLabel('Dein Gerät')).toHaveValue('android')
  await context.close()
})

test('erkennt ein iPad, das sich als Mac ausgibt', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
    hasTouch: true, viewport: { width: 820, height: 1180 },
  })
  await context.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'platform', { get: () => 'MacIntel' })
    Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => 5 })
  })
  const page = await context.newPage()
  await page.goto('/?installGate=1')
  await expect(page.getByLabel('Dein Gerät')).toHaveValue('iphone')
  await context.close()
})
