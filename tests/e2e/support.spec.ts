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
  // Stripe und das Kundenportal wie AKIYES (2.12.2026).
  await expect(page.getByRole('group', { name: 'Mit Karte · Apple Pay · Google Pay' }).getByRole('button')).toHaveText(['Einmalig', 'Monatlich', 'Jährlich'])
  await expect(page.locator('.support-manage-stripe')).toHaveAttribute('href', 'https://billing.stripe.com/p/login/9B67sN1qs4961uC0Rs8AE00')
  await expect(page.locator('.support-manage-paypal')).toHaveAttribute('href', 'https://www.paypal.com/myaccount/autopay/')

  const popup = page.waitForEvent('popup')
  await row.getByRole('button', { name: 'Einmalig – Mit PayPal' }).click()
  expect((await popup).url()).toContain('hosted_button_id=MBQ823F9UDJN6')
  await expect(page.locator('.support-thanks')).toContainText('Danke!')

  // Das Abzeichen nur mit Beleg (wie AKIYES): kein „Ich unterstütze schon“ mehr, auf das jeder drücken könnte.
  await expect(page.getByRole('button', { name: 'Ich unterstütze schon' })).toHaveCount(0)
  await expect(page.locator('.support-badge')).toHaveCount(0)
  await expect(page.locator('.support-badge-how')).toContainText('sobald Stripe eine Zahlung bestätigt')
  // Wer zum Bezahlen ging, wird in dieser Runde nicht noch einmal gefragt.
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('anitew.support.ask') ?? '{}').count)).toBe(1)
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
  /*
   * Die Antwort mit dem gespeicherten Stand kommt erst, nachdem getippt wurde — so riss der Test am
   * 8.12.2026 zufällig („kaffee“ leer gespeichert). Jetzt ist die Reihenfolge fest: Die Eingabe muss bleiben.
   */
  let release = (): void => undefined
  const held = new Promise<void>((resolve) => { release = resolve })
  await page.route('**/api/unterstuetzen', async (route) => {
    await held
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' })
  })
  await page.getByRole('button', { name: 'Verwaltung öffnen' }).click()
  await expect(page.locator('.admin')).toContainText('Angemeldet als Chef · CEO')

  await page.locator('.admin-paypal-kaffee').fill('https://paypal.me/anitew/3')
  const late = page.waitForResponse('**/api/unterstuetzen')
  release()
  await late
  await expect(page.locator('.admin-paypal-kaffee')).toHaveValue('https://paypal.me/anitew/3')
  await page.getByRole('button', { name: 'Speichern' }).click()
  await expect(page.locator('.admin')).toContainText('Gespeichert')
  expect(saved[0]).toMatchObject({ paypal: { kaffee: 'https://paypal.me/anitew/3' } })
  // Die neue Kaffee-Kachel steht sofort auf der Seite.
  await expect(page.locator('.support-coffee')).toHaveText('Mit PayPal')
  // Stripe wie AKIYES: die Rücksprung-Adresse zum Eintragen und das Kundenportal.
  await expect(page.locator('.admin-stripe-return')).toHaveText(/\/\?unterstuetzt=\{CHECKOUT_SESSION_ID\}$/)
  await page.locator('.admin-stripe-portal').fill('https://billing.stripe.com/p/login/test123')
  await page.locator('.admin-stripe-monatlich').fill('https://buy.stripe.com/monat')
  await page.getByRole('button', { name: 'Speichern' }).click()
  await expect.poll(() => saved.length).toBe(2)
  expect(saved[1]).toMatchObject({ stripePortal: 'https://billing.stripe.com/p/login/test123', stripe: { monatlich: 'https://buy.stripe.com/monat' } })
  await expect(page.locator('.support-manage-stripe')).toHaveAttribute('href', 'https://billing.stripe.com/p/login/test123')
  // Mit den Zeichen der Wege (AKIYES): Stripe zeigt Stripe, Apple Pay und Google Pay — in der Überschrift und auf der Kachel.
  // Drei Stripe-Kacheln (wie AKIYES) mit je drei Zeichen, dazu die drei in der Überschrift.
  await expect(page.getByRole('group', { name: 'Mit Karte · Apple Pay · Google Pay' }).locator('.pay-logo')).toHaveCount(9)
  await expect(page.locator('.support-stripe .pay-logo')).toHaveCount(12)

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


const SESSION = 'cs_test_a1B2c3D4e5F6g7H8'

test('Stripe wie AKIYES: nach der Zahlung zurück, bestätigt, Abzeichen — die Kennung verschwindet aus der Adresse', async ({ page }) => {
  const asked: unknown[] = []
  await page.route('**/api/unterstuetzen/bestaetigen', async (route) => {
    asked.push(route.request().postDataJSON())
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"kampagne":"2026"}' })
  })
  await visit(page)
  await page.goto(`/?unterstuetzt=${SESSION}`)
  await expect(page.locator('.page-title')).toHaveText('ANITEW unterstützen')
  await expect(page.locator('.support-badge')).toHaveText('★ Unterstützer')
  await expect(page.locator('.support-thanks')).toContainText('Danke!')
  expect(asked).toEqual([{ sitzung: SESSION }])
  expect(page.url()).not.toContain('unterstuetzt')
  expect(page.url()).not.toContain(SESSION)
  // In dieser Kampagne wird nicht mehr gefragt; das Abzeichen bleibt nach dem Neuladen.
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('anitew.support.ask') ?? '{}').joined)).toBe(true)
  await page.reload()
  await page.locator('.challenge').first().waitFor()
  await openSupport(page)
  await expect(page.locator('.support-badge')).toBeVisible()
  expect(asked).toHaveLength(1)
  await page.getByRole('button', { name: 'Abzeichen entfernen' }).click()
  await expect(page.locator('.support-badge')).toHaveCount(0)
})

test('Stripe wie AKIYES: unbezahlt oder nicht eingerichtet — ehrlich gesagt, kein Abzeichen', async ({ page }) => {
  let answer = { status: 402, body: '{"fehler":"nicht-bezahlt"}' }
  await page.route('**/api/unterstuetzen/bestaetigen', (route) => route.fulfill({ ...answer, contentType: 'application/json' }))
  await visit(page)
  await page.goto(`/?unterstuetzt=${SESSION}`)
  await expect(page.locator('.support-notice')).toContainText('Stripe hat diese Zahlung (noch) nicht bestätigt.')
  await expect(page.locator('.support-badge')).toHaveCount(0)
  answer = { status: 503, body: '{"fehler":"nicht-eingerichtet"}' }
  await page.goto(`/?unterstuetzt=${SESSION}`)
  await expect(page.locator('.support-notice')).toContainText('ANITEW kann Stripe-Zahlungen noch nicht bestätigen')
  await expect(page.locator('.support-badge')).toHaveCount(0)
})
