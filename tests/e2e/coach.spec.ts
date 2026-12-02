import { expect, test } from '@playwright/test'

import { answerKeyChecks, leavePage, openPage, visit } from './helpers.ts'

/**
 * Der KI-Coach (Backlog M · D-031 · D-034; seit 2.12.2026 nach dem Vorbild von AKIYES).
 *
 * Geprüft wird die Haltung: Der Pflichtteil spricht **ohne** Schlüssel und
 * ohne Netz, die Kür verlangt den eigenen Schlüssel bei einem wählbaren
 * Anbieter — mit Anleitung, Direktlink und Bildern davor —, ein Schlüssel wird
 * vor dem Speichern geprüft, und wenn das Netz fehlt, sagt die Seite das.
 * Kein Test ruft wirklich hinaus.
 */

const provider = (page: import('@playwright/test').Page, id: string) => page.locator(`.coach-providers [data-provider="${id}"]`)

/** Ist schon ein Schlüssel da, ist „Weiteren KI-Schlüssel hinzufügen“ eingeklappt — die Frage steht oben. */
async function openAddKey(page: import('@playwright/test').Page): Promise<void> {
  const add = page.locator('details.coach-add')
  if ((await add.getAttribute('open')) === null) await add.locator(':scope > summary').click()
}

test('heißt wie der gewählte Kurs-Coach und spricht ohne Schlüssel aus den Zahlen', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Atta KI')
  await expect(page.locator('.page-title')).toHaveText('Atta KI')

  await expect(page.locator('.coach-advice li')).toHaveCount(1)
  await expect(page.locator('.coach-advice')).toContainText('Messung')

  // Reihenfolge des Nutzers: kostenlos zuerst, dann ChatGPT und Claude; Gemini ist vorgewählt.
  await expect(page.locator('.coach-providers button')).toHaveText([
    /Google Gemini.*kostenlos nutzbar.*1\. Empfehlung/,
    /OpenRouter.*kostenlos nutzbar.*2\. Empfehlung/,
    /Groq.*kostenlos nutzbar/,
    /NVIDIA.*kostenlos nutzbar/,
    /ChatGPT \(OpenAI\).*kostenpflichtig/,
    /Claude \(Anthropic\).*kostenpflichtig/,
  ])
  await expect(provider(page, 'gemini')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.coach-guide-links a').first()).toHaveAttribute('href', 'https://aistudio.google.com/app/apikey')
  await expect(page.locator('.coach-guide-pictures')).toHaveAttribute('href', /anleitung=ki-schluessel&anbieter=gemini&sprache=de&coach=Atta/)

  // Die Schritte wie in AKIYES, aufklappbar.
  await page.locator('.coach-guide-steps summary').click()
  await expect(page.locator('.coach-guide-steps')).toContainText('Create API key')

  await expect(page.locator('.coach-key-input')).toBeVisible()
  await expect(page.locator('.coach-question')).toHaveCount(0)
})

test('nimmt den Namen des global gewählten Kurs-Coachs an', async ({ page }) => {
  await visit(page)
  await page.evaluate(async () => {
    const request = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction('settings', 'readwrite')
      transaction.objectStore('settings').put({ key: 'courses.coaches.v1', value: { mode: 'global', global: 'lin', courses: {} } })
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error)
    })
    database.close()
  })
  await page.locator('button.hamburger').click()
  await expect(page.locator('.drawer-item', { hasText: 'Lin KI' })).toBeVisible()
})

test('prüft den Schlüssel, sagt bei fehlendem Netz die Wahrheit — und lässt ihn wieder gehen', async ({ page }) => {
  await page.route('https://generativelanguage.googleapis.com/**', (route) => route.abort())

  await visit(page)
  await openPage(page, 'Atta KI')

  // Ohne Netz lässt sich der Schlüssel nicht prüfen — dann entscheidet der Mensch (wie in AKIYES).
  await page.locator('.coach-key-input').fill('AIza-test-nicht-echt')
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-check')).toContainText('nicht geprüft werden')
  await expect(page.locator('.coach-question')).toHaveCount(0)
  await page.getByRole('button', { name: 'Trotzdem speichern' }).click()
  await expect(page.locator('.coach-question')).toBeVisible()

  await page.locator('.coach-question').fill('Wie halte ich Namen besser?')
  await page.getByRole('button', { name: 'Fragen' }).click()
  await expect(page.locator('.coach-failure')).toContainText('Keine Verbindung')

  await openAddKey(page)
  await provider(page, 'anthropic').click()
  await expect(page.locator('.coach-guide-links a').first()).toHaveAttribute('href', 'https://platform.claude.com/settings/keys')
  await expect(page.locator('.coach-guide')).toContainText('kein Gratis-Kontingent')

  await page.getByRole('button', { name: 'Schlüssel entfernen' }).click()
  await expect(page.locator('.coach-question')).toHaveCount(0)
})

test('speichert einen abgelehnten Schlüssel nicht', async ({ page }) => {
  await page.route(/api\.groq\.com\/openai\/v1\/models$/, (route) => route.fulfill({ status: 401, body: '{"error":"invalid_api_key"}' }))
  await visit(page)
  await openPage(page, 'Atta KI')
  await provider(page, 'groq').click()
  await page.locator('.coach-key-input').fill('gsk_falsch')
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-check')).toContainText('nicht angenommen')
  await expect(page.locator('.coach-keys li')).toHaveCount(0)
})

test('ChatGPT bleibt BYOK und spricht direkt über die Responses API — mit gewähltem Modell', async ({ page }) => {
  let requestSeen = false
  await page.route('https://api.openai.com/v1/responses', async (route) => {
    requestSeen = true
    const request = route.request()
    expect(request.headers().authorization).toBe('Bearer sk-test-nicht-echt')
    expect(request.postDataJSON()).toMatchObject({
      model: 'gpt-5.6-mini',
      input: expect.stringContaining('Namen'),
      instructions: expect.any(String),
    })
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        output: [{ type: 'message', content: [{ type: 'output_text', text: 'Baue beim Namen sofort eine Verbindung.' }] }],
      }),
    })
  })
  await answerKeyChecks(page)
  await page.route(/api\.openai\.com\/v1\/models$/, (route) => route.fulfill({
    status: 200, contentType: 'application/json',
    body: JSON.stringify({ data: [{ id: 'gpt-5.6-luna' }, { id: 'gpt-5.6-mini' }, { id: 'whisper-1' }] }),
  }))

  await visit(page)
  await openPage(page, 'Atta KI')
  await provider(page, 'openai').click()
  await expect(page.locator('.coach-guide-links a').first()).toHaveAttribute('href', 'https://platform.openai.com/api-keys')

  await page.locator('.coach-key-input').fill('sk-test-nicht-echt')
  await page.getByRole('button', { name: 'Modelle laden' }).click()
  // Sprachausgabe & Co. stehen gar nicht erst zur Wahl.
  await expect(page.locator('.coach-model select option')).toHaveText(['Automatisch (bestes verfügbares)', 'gpt-5.6-mini', 'gpt-5.6-luna'])
  await page.locator('.coach-model select').selectOption('gpt-5.6-mini')
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-check')).toContainText('hat den Schlüssel angenommen')
  await expect(page.locator('.coach-keys')).toContainText('Modell: gpt-5.6-mini')

  await page.locator('.coach-question').fill('Wie halte ich Namen besser?')
  await page.getByRole('button', { name: 'Fragen' }).click()
  await expect(page.locator('.coach-answer')).toContainText('sofort eine Verbindung')
  expect(requestSeen).toBe(true)
})

test('NVIDIA geht nur nach Zustimmung über ANITEW', async ({ page }) => {
  let relayed = ''
  await page.route('**/api/nvidia/chat/completions', async (route) => {
    relayed = route.request().headers().authorization ?? ''
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ choices: [{ message: { content: 'Über NVIDIA.' } }] }) })
  })
  await answerKeyChecks(page)
  await visit(page)
  await openPage(page, 'Atta KI')
  await provider(page, 'nvidia').click()
  await expect(page.locator('.coach-section, .coach')).toContainText('leitet der ANITEW-Server')
  await page.locator('.coach-key-input').fill('nvapi-test')
  await expect(page.getByRole('button', { name: 'Schlüssel speichern' })).toBeDisabled()
  await page.getByLabel('NVIDIA-Anfragen über ANITEW auf diesem Gerät erlauben').check()
  await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
  await expect(page.locator('.coach-keys')).toContainText('NVIDIA')
  await page.locator('.coach-question').fill('Eine Methode bitte')
  await page.getByRole('button', { name: 'Fragen', exact: true }).click()
  await expect(page.locator('.coach-answer')).toHaveText('Über NVIDIA.')
  expect(relayed).toBe('Bearer nvapi-test')
})

test('zeigt die Anleitung mit Bildern als eigene Seite — wie in AKIYES', async ({ page }) => {
  await page.goto('/?anleitung=ki-schluessel&anbieter=groq&sprache=de&coach=Lin')
  await expect(page.getByRole('heading', { name: 'So bekommst du deinen KI-Schlüssel' })).toBeVisible()
  await expect(page.locator('.guide-providers button[aria-pressed="true"]')).toContainText('Groq')
  const photos = page.locator('.guide-step[data-picture="photo"] img')
  await expect(photos.first()).toHaveAttribute('src', '/handbuch/anbieter/groq/1.jpg')
  // Die Bilder sind echt da (und kein 404 der App-Hülle).
  for (const src of await photos.evaluateAll((images) => images.map((image) => (image as HTMLImageElement).getAttribute('src')))) {
    const response = await page.request.get(src!)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('image/jpeg')
  }
  await expect(page.locator('.guide-page')).toContainText('Öffne in ANITEW das Menü → „Lin KI“')

  // Bei Claude enden die Fotos dort, wo bezahlt werden müsste.
  await page.locator('.guide-providers button', { hasText: 'Claude' }).click()
  await expect(page.locator('.guide-stop')).toContainText('Ab hier will Claude (Anthropic) Zahlungsdaten')
  await expect(page).toHaveURL(/anbieter=anthropic/)
})

test('sagt in der Anleitung aus der installierten App: zurück zur App wechseln', async ({ page }) => {
  await page.goto('/?anleitung=ki-schluessel&anbieter=gemini&sprache=de&coach=Atta&extern=1')
  await page.getByRole('button', { name: /Zurück zu ANITEW/ }).click()
  await expect(page.getByRole('status')).toContainText('wechsle jetzt zurück zur ANITEW-App')
  await expect(page.getByRole('link', { name: 'oder hier in diesem Browser weiter' })).toHaveAttribute('href', '/')
})

test('speichert mehrere Schlüssel, ändert die Priorität und wechselt automatisch', async ({ page }) => {
  const used: string[] = []
  await page.route('https://api.groq.com/**', async route => {
    used.push(route.request().headers().authorization!)
    await route.fulfill({ status: 429, headers: { 'retry-after': '60' }, body: '{}' })
  })
  await page.route('https://generativelanguage.googleapis.com/**', async route => {
    const key = route.request().headers()['x-goog-api-key']!
    used.push(key)
    await route.fulfill({ status: key === 'first' ? 503 : 200, contentType: 'application/json',
      body: JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Die Reserve antwortet.' }] } }] }) })
  })
  await answerKeyChecks(page)
  await visit(page)
  await openPage(page, 'Atta KI')
  for (const [id, key, label] of [['gemini', 'first', 'Erster'], ['gemini', 'second', 'Zweiter'], ['groq', 'third', 'Dritter']]) {
    await openAddKey(page)
    await provider(page, id!).click()
    await page.locator('.coach-key-label input').fill(label!)
    await page.locator('.coach-key-input').fill(key!)
    await page.getByRole('button', { name: 'Schlüssel speichern' }).click()
    await expect(page.locator('.coach-keys')).toContainText(label!)
  }
  await page.getByRole('button', { name: 'Nach oben 3', exact: true }).click()
  await expect(page.locator('.coach-keys li strong')).toHaveText(['Erster', 'Dritter', 'Zweiter'])
  await leavePage(page)
  await page.reload()
  await openPage(page, 'Atta KI')
  await expect(page.locator('.coach-keys li strong')).toHaveText(['Erster', 'Dritter', 'Zweiter'])
  await page.locator('.coach-question').fill('Eine Methode bitte')
  await page.getByRole('button', { name: 'Fragen', exact: true }).click()
  await expect(page.locator('.coach-answer')).toHaveText('Die Reserve antwortet.')
  expect(used).toEqual(['first', 'Bearer third', 'second'])
  await expect(page.locator('.coach-attempt')).toContainText('3. Zweiter')
  await expect(page.locator('.coach-keys')).not.toContainText('first')
  // Mit Schlüsseln steht die Frage vor dem Einrichten; das Hinzufügen ist eingeklappt.
  const ask = await page.locator('.coach-ask').boundingBox()
  const add = await page.locator('details.coach-add').boundingBox()
  expect(ask!.y).toBeLessThan(add!.y)
  await expect(page.locator('details.coach-add')).not.toHaveAttribute('open', /.*/)
  await openAddKey(page)
  await expect(page.locator('.coach-key-input')).toHaveValue('')
})
