import { expect, test, type Page } from '@playwright/test'

import { visit } from './helpers.ts'

/**
 * „ANITEW unterstützen“ und die Verwaltung (Nutzer 2.12.2026, wie AKIYES).
 * Kein Test zahlt oder ruft PayPal wirklich auf.
 */
const tabs = (page: Page) => page.getByRole('navigation', { name: 'Bereiche' })

async function openSupport(page: Page) {
  await tabs(page).getByRole('button', { name: 'Ich', exact: true }).click()
  await page.locator('.home-link', { hasText: 'ANITEW unterstützen' }).click()
  await expect(page.locator('.page-title')).toHaveText('ANITEW unterstützen')
}

test('zeigt das Wozu, die Wege ohne Beträge und hört auf zu fragen, wer schon dabei ist', async ({ page, context }) => {
  await context.route('https://www.paypal.com/**', (route) => route.fulfill({ status: 200, body: 'paypal' }))
  await visit(page)
  await openSupport(page)
  await expect(page.locator('.support')).toContainText('ANITEW ist kostenlos, ohne Werbung und ohne Tracking')
  const row = page.getByRole('group', { name: 'Mit PayPal' })
  await expect(row.getByRole('button')).toHaveText(['Einmalig', 'Monatlich', 'Jährlich'])
  await expect(page.locator('.support')).not.toContainText('€')
  await expect(page.locator('.support')).toContainText('Monatlich und jährlich jederzeit kündbar.')

  const popup = page.waitForEvent('popup')
  await row.getByRole('button', { name: 'Einmalig – Mit PayPal' }).click()
  expect((await popup).url()).toContain('hosted_button_id=MBQ823F9UDJN6')
  await expect(page.locator('.support-thanks')).toContainText('Danke!')

  await page.getByRole('button', { name: 'Ich unterstütze schon' }).click()
  await expect(page.locator('.support-member')).toBeVisible()
  // Wer nicht zur Verwaltung gehört, sieht davon nichts.
  await expect(page.locator('.admin')).toHaveCount(0)
})

test('fragt auf „Heute“ höflich nach – nicht beim ersten Öffnen, und „Später“ hält Abstand', async ({ page }) => {
  await visit(page)
  await expect(page.locator('.support-ask')).toHaveCount(0)
  await page.evaluate(() => {
    localStorage.setItem('anitew.support.ask', JSON.stringify({ kampagne: '2026', count: 0, last: Date.now() - 31 * 86_400_000, joined: false }))
  })
  await page.reload()
  await page.locator('.arrival .quiet, .challenge').first().waitFor()
  await expect(page.locator('.support-ask')).toBeVisible()
  await page.locator('.support-ask').getByRole('button', { name: 'Später' }).click()
  await expect(page.locator('.support-ask')).toHaveCount(0)
  await page.reload()
  await page.locator('.challenge').first().waitFor()
  await page.waitForTimeout(800)
  await expect(page.locator('.support-ask')).toHaveCount(0)
})

test('die Verwaltung: nur fürs Team, CEO ändert Links und legt Admins an', async ({ page }) => {
  const saved: unknown[] = []
  const added: unknown[] = []
  await page.route('**/api/verwaltung/pruefen', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"team":true}' }))
  await page.route('**/oauth/google/access-token', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"access_token":"ya29.test","drive_granted":true}' }))
  await page.route('**/api/verwaltung/anmelden', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ sitzung: 'sitzung-test-0123456789', ich: { id: 'c1', name: 'Chef', rolle: 'ceo', email: 'chef@example.org', angelegt: 0, von: '' } }) }))
  await page.route('**/api/verwaltung/kampagne', async (route) => {
    expect(route.request().headers().authorization).toBe('Bearer sitzung-test-0123456789')
    const body = route.request().postDataJSON()
    saved.push(body)
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ziel: body }) })
  })
  await page.route('**/api/verwaltung/personen', async (route) => {
    if (route.request().method() === 'POST') added.push(route.request().postDataJSON())
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(route.request().method() === 'POST'
      ? { person: { id: 'a1', name: 'Ada', rolle: 'admin', email: 'ada@example.org', angelegt: 0, von: 'c1' } }
      : { personen: [{ id: 'c1', name: 'Chef', rolle: 'ceo', email: 'chef@example.org', angelegt: 0, von: '' }] }) })
  })
  await visit(page)
  await page.evaluate(async () => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction('settings', 'readwrite')
      transaction.objectStore('settings').put({ key: 'sync.account', value: 'chef@example.org' })
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error)
    })
    database.close()
  })
  await openSupport(page)
  await page.getByRole('button', { name: 'Verwaltung öffnen' }).click()
  await expect(page.locator('.admin')).toContainText('Angemeldet als Chef · CEO')

  await page.locator('.admin-paypal-kaffee').fill('https://paypal.me/anitew/3')
  await page.getByRole('button', { name: 'Speichern' }).click()
  await expect(page.locator('.admin')).toContainText('Gespeichert')
  expect(saved[0]).toMatchObject({ paypal: { kaffee: 'https://paypal.me/anitew/3' } })
  // Die neue Kaffee-Kachel steht sofort auf der Seite.
  await expect(page.locator('.support-coffee')).toHaveText('Mit PayPal')

  await page.getByRole('tab', { name: 'Personen' }).click()
  await expect(page.locator('.admin-list')).toContainText('Chef (du)')
  await page.locator('.admin-add input').first().fill('Ada')
  await page.locator('.admin-add input[type="email"]').fill('ada@example.org')
  await page.locator('.admin-add').getByRole('button', { name: 'Hinzufügen' }).click()
  await expect.poll(() => added.length).toBe(1)
  expect(added[0]).toEqual({ name: 'Ada', email: 'ada@example.org', rolle: 'admin' })
})

test('steht unter „Ich“ in allen Sprachen der App', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'fr-FR' })
  const page = await context.newPage()
  await visit(page)
  await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Moi', exact: true }).click()
  await expect(page.locator('.home-link', { hasText: 'Soutenir ANITEW' })).toBeVisible()
  await context.close()
})

