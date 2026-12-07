import { expect, test } from '@playwright/test'

import { openPage, startButton, visit } from './helpers.ts'

/**
 * Ausbau 7.12.2026: eigener Palast mit Grundriss oder Foto – frei wählbar je Palast (Nutzer 7.12.2026:
 * „sowohl so möglich als auch wie es bisher war, wo man nur Orte trägt“).
 */
async function createPalace(page: import('@playwright/test').Page) {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Der Gedächtnispalast')
  await page.getByLabel('Wie heißt der Palast?').fill('Meine Bude')
  for (const [index, label] of ['Wohnungstür', 'Bad', 'Balkon', 'Bücherregal', 'Nachttisch'].entries()) {
    await page.getByLabel(`Station ${index + 1}`).fill(label)
  }
  await page.getByRole('button', { name: 'Palast anlegen' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()
}

test('„Nur Orte“ bleibt die Vorgabe und zeigt keine Fläche', async ({ page }) => {
  test.setTimeout(120_000)
  await createPalace(page)
  await expect(page.getByLabel('Ansicht')).toHaveValue('list')
  await expect(page.locator('.palace-map')).toHaveCount(0)
})

test('Grundriss: Orte der Reihe nach antippen, versetzen, bleibt nach dem Neuladen', async ({ page }) => {
  test.setTimeout(180_000)
  await createPalace(page)
  await page.getByLabel('Ansicht').selectOption('plan')
  const map = page.locator('.palace-map')
  await expect(map).toBeVisible()
  await expect(page.locator('.palace-map-task')).toHaveText('Tippe auf die Stelle für Ort 1: Wohnungstür.')
  const spots: [number, number][] = [[0.1, 0.8], [0.3, 0.6], [0.5, 0.4], [0.7, 0.3], [0.9, 0.2]]
  for (const [x, y] of spots) {
    const box = (await map.boundingBox())!
    await map.click({ position: { x: box.width * x, y: box.height * y } })
  }
  await expect(page.locator('.palace-map-point')).toHaveText(['1', '2', '3', '4', '5'])
  await expect(page.locator('.palace-map-task')).toContainText('Alle Orte sind gesetzt')
  await expect(page.locator('.palace-map-path polyline')).toHaveCount(1)
  // Versetzen: „Balkon“ wählen und neu tippen – nur dieser Punkt wandert.
  await page.locator('.palace-map-pick').getByRole('button', { name: /Balkon/ }).click()
  const box = (await map.boundingBox())!
  await map.click({ position: { x: box.width * 0.5, y: box.height * 0.9 } })
  await page.getByRole('button', { name: 'Änderungen merken' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()

  await page.reload()
  await openPage(page, 'Der Gedächtnispalast')
  await expect(page.getByLabel('Ansicht')).toHaveValue('plan')
  await expect(page.locator('.palace-map-point')).toHaveCount(5)
  const balkon = page.locator('.palace-map-point[data-station="3"]')
  const style = (await balkon.getAttribute('style')) ?? ''
  // Getippt bei 50 % / 90 % (vorher 40 % hoch); ±1 % für die Pixelrundung des Klicks am 1-px-Rahmen.
  const left = Number(/left: ([\d.]+)%/.exec(style)?.[1])
  const top = Number(/top: ([\d.]+)%/.exec(style)?.[1])
  expect(Math.abs(left - 50)).toBeLessThan(1)
  expect(Math.abs(top - 90)).toBeLessThan(1)

  // Zurück zu „Nur Orte“ geht jederzeit; die Liste ist dieselbe wie vorher.
  await page.getByLabel('Ansicht').selectOption('list')
  await expect(page.locator('.palace-map')).toHaveCount(0)
  await expect(page.getByLabel('Station 3')).toHaveValue('Balkon')
})

test('im Training leuchtet auf dem Grundriss der gefragte Ort', async ({ page }) => {
  test.setTimeout(360_000)
  await createPalace(page)
  await page.getByLabel('Ansicht').selectOption('plan')
  const map = page.locator('.palace-map')
  for (const [x, y] of [[0.1, 0.8], [0.3, 0.6], [0.5, 0.4], [0.7, 0.3], [0.9, 0.2]] as const) {
    const box = (await map.boundingBox())!
    await map.click({ position: { x: box.width * x, y: box.height * y } })
  }
  await page.getByRole('button', { name: 'Änderungen merken' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()

  // Wie in palace.spec: ein Wiedersehen am dritten Ort fällig machen.
  await page.evaluate(async () => {
    const open = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      open.onsuccess = () => resolve(open.result)
      open.onerror = () => reject(open.error)
    })
    await new Promise<void>((resolve, reject) => {
      const request = database.transaction('itemStates', 'readwrite').objectStore('itemStates').put({
        itemId: 'palace:de:own~5#own3', moduleId: 'palace', language: 'de', createdAt: 1, lastSeenAt: 1,
        reviews: 1, lapses: 0, stability: 1, difficulty: 5, fsrsState: 2, dueDay: '2000-01-01',
      })
      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  })

  await visit(page)
  await page.getByRole('button', { name: '60 Sekunden' }).click()
  await startButton(page).click()
  await page.locator('.settle').click()
  const lead = page.getByText(/Und von früher/)
  for (let step = 0; step < 24; step++) {
    if ((await lead.count()) > 0) break
    if ((await page.locator('.prompted-input').count()) > 0 || (await page.locator('.recall-input').count()) > 0) {
      await page.getByRole('button', { name: 'Fertig' }).first().click()
    } else {
      await page.waitForTimeout(400)
    }
  }
  await expect(lead).toBeVisible({ timeout: 60_000 })
  await expect(page.locator('.placemark-station')).toHaveText('Balkon')
  // Der ganze Weg steht da, der gefragte Ort (3) leuchtet – sonst keiner.
  await expect(page.locator('.prompted .palace-map-point')).toHaveCount(5)
  await expect(page.locator('.prompted .palace-map-point.is-current')).toHaveText('3')
  await expect(page.locator('.prompted .palace-map-point.is-current')).toHaveCount(1)
})

test('Foto als Vorlage: wird verkleinert, bleibt auf dem Gerät und nach dem Neuladen da', async ({ page }) => {
  test.setTimeout(180_000)
  await createPalace(page)
  await page.getByLabel('Ansicht').selectOption('photo')
  await expect(page.getByText(/Das Foto bleibt auf diesem Gerät/)).toBeVisible()
  // Ein echtes, großes Bild (2400 × 1800) – es muss auf höchstens 1280 px verkleinert ankommen.
  const png = await page.evaluate(async () => {
    const canvas = document.createElement('canvas')
    canvas.width = 2400
    canvas.height = 1800
    const context = canvas.getContext('2d')!
    context.fillStyle = '#c9b79c'
    context.fillRect(0, 0, 2400, 1800)
    context.fillStyle = '#7a5a3a'
    context.fillRect(200, 900, 800, 700)
    return canvas.toDataURL('image/png').split(',')[1]!
  })
  await page.locator('.palace-map-file input').setInputFiles({ name: 'kueche.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') })
  const photo = page.locator('.palace-map-photo')
  await expect(photo).toBeVisible()
  expect(await photo.evaluate((img: HTMLImageElement) => Math.max(img.naturalWidth, img.naturalHeight))).toBe(1280)
  const map = page.locator('.palace-map')
  for (const [x, y] of [[0.1, 0.8], [0.3, 0.6], [0.5, 0.4], [0.7, 0.3], [0.9, 0.2]] as const) {
    const box = (await map.boundingBox())!
    await map.click({ position: { x: box.width * x, y: box.height * y } })
  }
  await page.getByRole('button', { name: 'Änderungen merken' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()
  await page.reload()
  await openPage(page, 'Der Gedächtnispalast')
  await expect(page.getByLabel('Ansicht')).toHaveValue('photo')
  await expect(page.locator('.palace-map-photo')).toBeVisible()
  await expect(page.locator('.palace-map-point')).toHaveCount(5)
})
