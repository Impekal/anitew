import { expect, test, type Page } from '@playwright/test'

import { openPage, reachModuleRound, visit } from './helpers.ts'

/*
 * Ausbau 8.12.2026, Punkt 5: Stapelimport mit Vorschau, Zuordnung und Duplikaten; Bildabdeckung mit
 * Beispiel und eigenem Bild. Alles lokal, ohne Konto.
 */
const ownList = (page: Page) => page.locator('.own-list')
const occlusion = (page: Page) => page.locator('section.occlusion')

// 1×1-PNG – reicht, damit der Browser ein echtes Bild verkleinert und speichert.
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
)

test('eingefügte Zeilen: korrigieren, auslassen, Duplikate sichtbar – vorhandene Karten bleiben', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('.own-input').fill('Notruf: 112')
  await page.getByRole('button', { name: 'Karten übernehmen' }).click()
  await expect(ownList(page).locator('li')).toHaveCount(1)

  await page.locator('.own-input').fill('Notruf: 110\nHauptstadt von Portugal – Lissbon\nHauptstadt von Spanien – Madrid')
  const rows = page.locator('.own-preview li')
  await expect(rows).toHaveCount(3)
  await expect(rows.nth(0)).toHaveAttribute('data-status', 'other')
  await expect(rows.nth(0)).toContainText('Frage schon vorhanden mit „112“')
  await expect(page.getByRole('checkbox', { name: 'Übernehmen 1' })).toBeDisabled()
  await expect(page.locator('.own-import-summary')).toHaveText('2 von 3 übernehmen · 1 schon da oder doppelt')

  await page.getByRole('checkbox', { name: 'Übernehmen 3' }).uncheck()
  await page.getByRole('textbox', { name: 'Antwort 2' }).fill('Lissabon')
  await expect(page.locator('.own-import-summary')).toHaveText('1 von 3 übernehmen · 1 schon da oder doppelt')
  await page.getByRole('button', { name: 'Karten übernehmen' }).click()

  await expect(ownList(page).locator('li')).toHaveCount(2)
  await expect(ownList(page)).toContainText('112')
  await expect(ownList(page)).toContainText('Lissabon')
  await expect(ownList(page)).not.toContainText('Madrid')
  await expect(ownList(page)).not.toContainText('110')
})

test('Datei: CSV mit Kopfzeile, Anki-Text und ein Anki-Paket', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  const input = page.locator('.own-file-input')

  await input.setInputFiles({
    name: 'vokabeln.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('Thema;Frage;Antwort\nTiere;Hund;dog\nTiere;"Katze; Hauskatze";cat\nTiere;Hund;dog\n', 'utf8'),
  })
  await expect(page.getByText('Aus „vokabeln.csv“: 3 Zeilen')).toBeVisible()
  await expect(page.getByRole('combobox', { name: 'Spalte für die Frage' })).toHaveValue('1')
  await expect(page.getByRole('combobox', { name: 'Spalte für die Antwort' })).toHaveValue('2')
  const rows = page.locator('.own-file-import .own-preview li')
  await expect(rows).toHaveCount(3)
  await expect(rows.nth(2)).toHaveAttribute('data-status', 'repeat')
  await expect(page.getByRole('textbox', { name: 'Frage 2' })).toHaveValue('Katze; Hauskatze')
  await page.locator('.own-file-import').getByRole('button', { name: 'Karten übernehmen' }).click()
  await expect(ownList(page).locator('li')).toHaveCount(2)

  await input.setInputFiles({
    name: 'anki.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('#separator:tab\n#html:true\n#columns:Front\tBack\nHund\tdog\nMitochondrium\tKraftwerk der <b>Zelle</b>\n', 'utf8'),
  })
  await expect(page.locator('.own-import-anki')).toContainText('Anki-Export erkannt')
  await expect(rows.nth(0)).toHaveAttribute('data-status', 'same')
  await expect(page.getByRole('textbox', { name: 'Antwort 2' })).toHaveValue('Kraftwerk der Zelle')
  await page.locator('.own-file-import').getByRole('button', { name: 'Karten übernehmen' }).click()
  await expect(ownList(page).locator('li')).toHaveCount(3)

  await input.setInputFiles({ name: 'stapel.apkg', mimeType: 'application/octet-stream', buffer: Buffer.from('PK') })
  await expect(page.locator('.own-import-message')).toContainText('Anki-Pakete (.apkg) liest ANITEW nicht')
  await expect(ownList(page).locator('li')).toHaveCount(3)
})

test('Bildabdeckung: Beispiel üben, Feld für Feld aufdecken, Karten im Tagestraining mit Bild', async ({ page }) => {
  test.setTimeout(300_000)
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await occlusion(page).getByRole('button', { name: 'Mit Beispiel beginnen' }).click()
  await expect(occlusion(page).locator('.occlusion-label')).toHaveCount(5)
  await expect(occlusion(page).locator('.occlusion-title')).toHaveValue('Innere Planeten')
  await occlusion(page).getByRole('button', { name: 'Speichern' }).click()
  await expect(occlusion(page).getByRole('status')).toHaveText('Gespeichert.')
  await expect(ownList(page)).toContainText('Innere Planeten · Feld 1')

  await occlusion(page).getByRole('button', { name: 'Üben' }).click()
  await expect(occlusion(page).locator('.occlusion-active')).toHaveCount(1)
  await expect(occlusion(page).locator('.occlusion-cover')).toHaveCount(4)
  await occlusion(page).locator('.occlusion-given').fill('merkur')
  await occlusion(page).getByRole('button', { name: 'Prüfen' }).click()
  await expect(occlusion(page).locator('.occlusion-result')).toHaveText('Richtig.')
  await occlusion(page).getByRole('button', { name: 'Nächstes Feld' }).click()
  await expect(occlusion(page).locator('.occlusion-open')).toHaveCount(1)
  await occlusion(page).getByRole('button', { name: 'Aufdecken' }).click()
  await expect(occlusion(page).locator('.occlusion-result')).toHaveText('Hier steht: „Venus“.')
  for (const answer of ['Erde', 'Mars', 'Sonne']) {
    await occlusion(page).getByRole('button', { name: 'Nächstes Feld' }).click()
    await occlusion(page).locator('.occlusion-given').fill(answer)
    await occlusion(page).getByRole('button', { name: 'Prüfen' }).click()
  }
  await occlusion(page).getByRole('button', { name: 'Nächstes Feld' }).click()
  await expect(occlusion(page).locator('.occlusion-done')).toHaveText('4 von 5 Feldern ohne Aufdecken gewusst.')

  // Im Tagestraining: beim Einprägen das Bild mit markiertem Feld, beim Abruf verdeckt.
  await reachModuleRound(page, 'facts')
  await expect(page.locator('.fact-pair .occlusion-figure .occlusion-open')).toHaveCount(1)
  await page.locator('.prompted-input').waitFor({ timeout: 90_000 })
  await expect(page.locator('.occlusion-figure .occlusion-active')).toHaveCount(1)
})

test('eigenes Bild: Felder ziehen, beschriften, nach Neuladen üben – das Foto bleibt auf dem Gerät', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await occlusion(page).locator('.occlusion-input').setInputFiles({ name: 'karte.png', mimeType: 'image/png', buffer: PNG })
  const figure = occlusion(page).locator('.occlusion-figure')
  await expect(figure.locator('img')).toBeVisible()
  await figure.scrollIntoViewIfNeeded()
  const box = await figure.boundingBox()
  if (box === null) throw new Error('kein Bild')
  await page.mouse.move(box.x + box.width * 0.1, box.y + box.height * 0.1)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.3, { steps: 4 })
  await page.mouse.up()
  // Ein Tippen ohne Ziehen ist kein Feld.
  await page.mouse.click(box.x + box.width * 0.8, box.y + box.height * 0.8)
  await expect(occlusion(page).locator('.occlusion-label')).toHaveCount(1)

  await occlusion(page).locator('.occlusion-title').fill('Stadtplan')
  await occlusion(page).getByRole('button', { name: 'Speichern' }).click()
  await expect(occlusion(page).getByRole('alert')).toHaveText('Jedes Feld braucht eine Beschriftung.')
  await occlusion(page).locator('.occlusion-label').fill('Rathaus')
  await occlusion(page).getByRole('button', { name: 'Speichern' }).click()
  await expect(occlusion(page).getByRole('status')).toHaveText('Gespeichert.')

  const stored = await page.evaluate(
    () =>
      new Promise<string[]>((resolve) => {
        const open = indexedDB.open('anitew')
        open.onsuccess = () => {
          const request = open.result.transaction('settings').objectStore('settings').getAllKeys()
          request.onsuccess = () => resolve((request.result as string[]).filter((key) => key.startsWith('occlusion.')))
        }
      }),
  )
  expect(stored.some((key) => key.startsWith('occlusion.image.'))).toBe(true)
  expect(stored).toContain('occlusion.sets.v1')

  await page.reload()
  await openPage(page, 'Eigene Inhalte')
  await occlusion(page).getByRole('button', { name: 'Üben' }).click()
  await expect(occlusion(page).locator('.occlusion-figure img')).toBeVisible()
  await occlusion(page).locator('.occlusion-given').fill('Rathaus')
  await occlusion(page).getByRole('button', { name: 'Prüfen' }).click()
  await expect(occlusion(page).locator('.occlusion-result')).toHaveText('Richtig.')
})
