import { expect, test, type Page } from '@playwright/test'

import { closeFirstRunGuide, openPage, visit } from './helpers.ts'

/**
 * „Fortschritt anonym teilen“ (Nutzer 9.12.2026: „ja muster bauen. und anonym“, „CEO kann das natürlich
 * zurücksetzen/löschen“, „Ja, einbauen“). Der Server ist hier nachgebaut; seine Regeln prüft `tests/worker`.
 */
const dayAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10)

async function put(page: Page, table: string, rows: Record<string, unknown>[]) {
  await page.evaluate(async ([name, list]) => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(name, 'readwrite')
      for (const row of list) transaction.objectStore(name).put(row)
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error)
    })
    database.close()
  }, [table, rows] as const)
}
async function setting(page: Page, key: string): Promise<unknown> {
  return page.evaluate(async (wanted) => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve) => { request.onsuccess = () => resolve(request.result) })
    const row: { value?: unknown } | undefined = await new Promise((resolve) => {
      const query = database.transaction('settings').objectStore('settings').get(wanted)
      query.onsuccess = () => resolve(query.result as never)
    })
    database.close()
    return row?.value
  }, key)
}
const measured = (ago: number, ordinal: number, nextDay: number) => ({
  id: `seed-${ordinal}`, day: dayAgo(ago), startedAt: 1, ordinal, total: 20, items: [], encodedAt: 1,
  immediate: 18, after20Minutes: 14, nextDay, completed: true,
})
/** Drei Messungen über vier Wochen und Training an jedem zweiten Tag. */
async function seed(page: Page) {
  await put(page, 'benchmarks', [measured(42, 1, 7), measured(28, 2, 8), measured(14, 3, 9)])
  await put(page, 'sessions', Array.from({ length: 14 }, (_, i) => ({
    id: `s-${i}`, day: dayAgo(42 - 2 * i), startedAt: 1, endedAt: 2, completed: true, seed: 1, plan: [], mode: 'daily',
  })))
  await page.reload()
  await page.locator('.challenge').first().waitFor()
}
async function fakeServer(page: Page) {
  const posts: { body: unknown; headers: Record<string, string> }[] = []
  let gets = 0
  await page.route('**/api/fortschritt', async (route) => {
    const request = route.request()
    if (request.method() === 'POST') posts.push({ body: request.postDataJSON(), headers: request.headers() })
    else gets++
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  })
  return { posts, gets: () => gets }
}
async function openSupport(page: Page) {
  await page.getByRole('navigation', { name: 'Bereiche' }).getByRole('button', { name: 'Ich', exact: true }).click()
  await page.locator('.home-link', { hasText: 'ANITEW unterstützen' }).click()
}
const ask = (page: Page) => page.getByRole('dialog', { name: 'Fortschritt anonym teilen?' })
const DAY = 86_400_000
/** Das Fenster ist in Testbrowsern sonst still – hier wird es ausdrücklich verlangt. */
async function wantAsk(page: Page, start: number) {
  await page.addInitScript(() => window.localStorage.setItem('anitew.test.share-ask', '1'))
  await page.clock.setFixedTime(start)
}
async function reopen(page: Page, at: number) {
  await page.clock.setFixedTime(at)
  await page.reload()
  await page.locator('.challenge').first().waitFor()
}

test('fragt nach der Einrichtung, dann alle 15 Tage, und erst beim dritten Mal mit „Nicht mehr fragen“', async ({ page }) => {
  const server = await fakeServer(page)
  const start = Date.parse('2026-12-14T09:00:00Z')
  await wantAsk(page, start)
  await page.goto('/')
  await page.locator('.arrival .quiet').click()
  await page.locator('.challenge').waitFor()
  // Während der Einführung bleibt es still.
  if (await page.locator('.first-run-guide').isVisible()) {
    await page.waitForTimeout(2_500)
    await expect(ask(page)).toHaveCount(0)
  }
  await closeFirstRunGuide(page)

  await expect(ask(page)).toBeVisible()
  await expect(ask(page)).toContainText('Ohne Namen, ohne Kennung')
  // Ganz auf dem Bildschirm – nicht irgendwo auf der langen Startseite.
  await expect(ask(page)).toBeInViewport({ ratio: 1 })
  await expect(ask(page).getByRole('button', { name: 'Ja, anonym teilen' })).toBeInViewport({ ratio: 1 })
  await expect(ask(page).getByRole('checkbox', { name: 'Nicht mehr fragen' })).toHaveCount(0)
  await ask(page).getByRole('button', { name: 'Jetzt nicht' }).click()
  await expect(ask(page)).toHaveCount(0)
  expect(await setting(page, 'share.on')).toBeUndefined()

  await reopen(page, start + 14 * DAY)
  await page.waitForTimeout(2_500)
  await expect(ask(page)).toHaveCount(0)

  await reopen(page, start + 15 * DAY)
  await expect(ask(page)).toBeVisible()
  await expect(ask(page).getByRole('checkbox', { name: 'Nicht mehr fragen' })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(ask(page)).toHaveCount(0)

  await reopen(page, start + 30 * DAY)
  await expect(ask(page)).toBeVisible()
  const stop = ask(page).getByRole('checkbox', { name: 'Nicht mehr fragen' })
  await expect(stop).not.toBeChecked()
  await stop.check()
  await ask(page).getByRole('button', { name: 'Jetzt nicht' }).click()
  await expect.poll(() => setting(page, 'share.asked')).toBe(true)

  await reopen(page, start + 60 * DAY)
  await page.waitForTimeout(2_500)
  await expect(ask(page)).toHaveCount(0)
  expect(await setting(page, 'share.on')).toBeUndefined()
  expect(server.posts).toHaveLength(0)
})

test('nur „Ja, anonym teilen“ schaltet das Teilen ein', async ({ page }) => {
  await wantAsk(page, Date.parse('2026-12-14T09:00:00Z'))
  await visit(page)
  await ask(page).getByRole('button', { name: 'Ja, anonym teilen' }).click()
  await expect(ask(page)).toHaveCount(0)
  await expect.poll(() => setting(page, 'share.on')).toBe(true)
  await openPage(page, 'Sicherung')
  await expect(page.getByRole('checkbox', { name: 'Anonym teilen' })).toBeChecked()
})

test('in den Einstellungen ist das Fragen ab Werk an und lässt sich ausschalten', async ({ page }) => {
  const start = Date.parse('2026-12-14T09:00:00Z')
  await wantAsk(page, start)
  await visit(page)
  await ask(page).getByRole('button', { name: 'Jetzt nicht' }).click()
  await openPage(page, 'Einstellungen')
  const asking = page.getByRole('checkbox', { name: 'Nach dem anonymen Teilen fragen' })
  await expect(asking).toBeChecked()
  await asking.uncheck()
  await expect.poll(() => setting(page, 'share.asked')).toBe(true)
  await reopen(page, start + 20 * DAY)
  await page.waitForTimeout(2_500)
  await expect(ask(page)).toHaveCount(0)
  // Wieder an: Dann fragt die App wieder, weil 15 Tage vorbei sind.
  await openPage(page, 'Einstellungen')
  await page.getByRole('checkbox', { name: 'Nach dem anonymen Teilen fragen' }).check()
  await expect.poll(() => setting(page, 'share.asked')).toBe(false)
  await reopen(page, start + 21 * DAY)
  await expect(ask(page)).toBeVisible()
})

test('zeigt genau das Paket, sendet es nach dem Einschalten einmal und danach nicht mehr', async ({ page }) => {
  const server = await fakeServer(page)
  await page.clock.install()
  await visit(page)
  await seed(page)
  await openPage(page, 'Sicherung')
  const share = page.locator('.share-progress')
  await expect(share.locator('.share-state')).toHaveText('Aus. Es wird nichts geteilt.')
  await expect(share.locator('dd')).toHaveText(['nach 4 Wochen', '7,5 von 20', '9 von 20', '3 bis 4 Tage'])
  const route = page.locator('[data-route="share"]')
  await expect(route).toHaveAttribute('data-state', 'off')

  await share.getByRole('checkbox').check()
  await expect(share.locator('.share-state')).toContainText('beim nächsten Öffnen der App')
  await expect(route).toHaveAttribute('data-state', 'on')
  expect(server.posts).toHaveLength(0)

  for (let i = 0; i < 2; i++) {
    await page.reload()
    await page.locator('.challenge').first().waitFor()
    await page.clock.fastForward(11_000)
    await expect.poll(() => server.posts.length).toBe(1)
  }
  await page.waitForTimeout(500)
  expect(server.posts).toHaveLength(1)
  expect(server.posts[0]!.body).toEqual({ wochen: 4, anfang: 7.5, jetzt: 9, training: 1 })
  expect(server.posts[0]!.headers.cookie).toBeUndefined()

  await openPage(page, 'Sicherung')
  await expect(share).toContainText('Schon gesendet: nach 4 Wochen.')
  await expect(share.locator('dl')).toHaveCount(0)
  await share.getByRole('checkbox').uncheck()
  await expect(share.locator('.share-state')).toHaveText('Aus. Ab jetzt wird nichts mehr geteilt.')
  await expect(route).toHaveAttribute('data-state', 'off')
})

test('die Sicherung nimmt „gesendet“ mit, die Zustimmung nicht, und vergisst nichts schon Gesendetes', async ({ page }) => {
  await visit(page)
  await put(page, 'settings', [{ key: 'share.on', value: true }, { key: 'share.sent', value: [4] }])
  await page.reload()
  await page.locator('.challenge').first().waitFor()
  await openPage(page, 'Sicherung')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Sicherung speichern' }).click()
  const { readFileSync } = await import('node:fs')
  const text = readFileSync(await (await download).path(), 'utf8')
  const keys = (JSON.parse(text) as { tables: { settings: { key: string }[] } }).tables.settings.map((row) => row.key)
  expect(keys).toContain('share.sent')
  expect(keys).not.toContain('share.on')

  // Inzwischen ist auch der zweite Beitrag weg; die ältere Datei darf das nicht zurückdrehen.
  await put(page, 'settings', [{ key: 'share.sent', value: [4, 12] }])
  await page.locator('.backup input[type="file"]').first().setInputFiles({ name: 'alt.json', mimeType: 'application/json', buffer: Buffer.from(text) })
  await expect(page.locator('.backup [role="status"]').first()).toContainText(/\d/)
  expect(await setting(page, 'share.sent')).toEqual([4, 12])
})

const summary = (n: number, gruppen: unknown) => ({ n, anfang: 7.4, jetzt: 8.9, diff: 1.5, von: 0.9, bis: 2.1, mehr: 0.58, gleich: 0.17, weniger: 0.25, gruppen })

test('die Verwaltung zeigt CEOs die Durchschnitte und löscht erst nach einer Rückfrage', async ({ page }) => {
  const methods: string[] = []
  await page.route('**/api/verwaltung/**', async (route) => {
    const path = new URL(route.request().url()).pathname.replace('/api/verwaltung/', '')
    const method = route.request().method()
    const json = (body: unknown) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
    if (path === 'pruefen') return json({ team: true })
    if (path === 'ich') return json({ ich: { id: 'c1', name: 'Chef', rolle: 'ceo', email: 'chef@example.org', angelegt: 0, von: '' } })
    if (path !== 'fortschritt') return json({})
    methods.push(method)
    return json(method === 'DELETE' ? { seit: Date.UTC(2026, 11, 9, 12), 4: null, 12: null }
      : { seit: 0, 4: summary(140, [{ n: 30, diff: 0.6 }, { n: 60, diff: 1.4 }, { n: 50, diff: 2.2 }]), 12: summary(60, null) })
  })
  await visit(page)
  await put(page, 'settings', [{ key: 'sync.account', value: 'chef@example.org' }])
  await page.evaluate(() => localStorage.setItem('anitew.admin.session', '"sitzung-test-0123456789"'))
  await page.reload()
  await page.locator('.challenge').first().waitFor()
  await openSupport(page)
  await page.getByRole('tab', { name: 'Fortschritt' }).click()
  const view = page.locator('.admin-progress')
  await expect(view).toContainText('+1,5 Wörter')
  await expect(view).toContainText('Von 7,4 auf 8,9 von 20 Wörtern am Folgetag. Wahrscheinliche Spanne +0,9 bis +2,1. 140 Beiträge.')
  await expect(view).toContainText('mehr behalten: 58 %')
  await expect(view.locator('dd')).toHaveText(['+0,6 Wörter · 30 Beiträge', '+1,4 Wörter · 60 Beiträge', '+2,2 Wörter · 50 Beiträge'])
  await expect(view).toContainText('kein Nachweis')
  await view.getByRole('button', { name: 'nach 12 Wochen' }).click()
  await expect(view).toContainText('sobald jede Gruppe mindestens 20 Beiträge hat')

  await view.getByRole('button', { name: 'Alles zurücksetzen' }).click()
  await expect(view.getByRole('button', { name: 'Abbrechen' })).toBeFocused()
  await view.getByRole('button', { name: 'Abbrechen' }).click()
  expect(methods).not.toContain('DELETE')
  await view.getByRole('button', { name: 'Alles zurücksetzen' }).click()
  await view.getByRole('button', { name: 'Endgültig löschen' }).click()
  await expect(view).toContainText('Noch zu wenige Beiträge.')
  await expect(view).toContainText('Zurückgesetzt am 9.12.2026. Gezählt wird ab diesem Tag.')
  expect(methods.filter((method) => method === 'DELETE')).toHaveLength(1)
})
