import { expect, test, type Page } from '@playwright/test'

import { leavePage, openPage, startButton, visit } from './helpers.ts'

/*
 * Ausbau Schritt 2 (Nutzer 4.12.2026): Aus eingefügtem Text werden wenige Abruffragen vorgeschlagen,
 * der Mensch bestätigt oder ändert sie – danach laufen sie im Training wie jede eigene Karte, mit
 * Abruf in Stufen (frei → Hinweis → Lösung).
 */
async function firstBlock(page: Page): Promise<{ moduleId?: string } | undefined> {
  return page.evaluate(() => new Promise((resolve) => {
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const request = open.result.transaction('settings').objectStore('settings').get('activeSession')
      request.onsuccess = () => resolve((request.result?.value as { plan?: { blocks?: { moduleId?: string }[] } } | undefined)?.plan?.blocks?.[0])
      request.onerror = () => resolve(undefined)
    }
    open.onerror = () => resolve(undefined)
  }))
}

test('eine Gliederung wird zu Fragen nach der Reihenfolge – abwählen, ändern, speichern', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('textarea.own-input').fill('Vortrag Klimawandel:\n- Einleitung\n- Ursachen\n- Folgen\n- Ausblick')
  await page.getByRole('button', { name: 'Abruffragen vorschlagen' }).click()
  const list = page.locator('.recall-suggestion')
  await expect(list).toHaveCount(4)
  await expect(list.nth(1).locator('.recall-question')).toHaveValue('Vortrag Klimawandel: Was kommt nach „Einleitung“?')
  await expect(list.nth(1).locator('.recall-answer')).toHaveValue('Ursachen')
  // Eine abwählen, eine ändern.
  await list.nth(3).getByRole('checkbox').uncheck()
  await list.nth(2).locator('.recall-answer').fill('Folgen für Städte')
  await page.getByRole('button', { name: '3 Fragen speichern' }).click()
  await expect(page.locator('.own-card')).toHaveCount(3)
  await expect(page.locator('.own-list')).toContainText('Folgen für Städte')
})

test('eine gespeicherte Frage kommt ins Training – mit Hinweis beantwortet, zählt sie nicht als frei', async ({ page }) => {
  test.setTimeout(600_000)
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('textarea.own-input').fill('Die Berliner Mauer fiel am 9. November 1989. Der Bau begann im August 1961 auf Befehl der DDR-Führung. Insgesamt war die Grenzanlage rund 155 Kilometer lang.')
  await page.getByRole('button', { name: 'Abruffragen vorschlagen' }).click()
  await expect(page.locator('.recall-suggestion')).toHaveCount(3)
  await page.getByRole('button', { name: '3 Fragen speichern' }).click()
  await expect(page.locator('.own-card')).toHaveCount(3)
  await leavePage(page)

  /*
   * Welche Übung die 60-Sekunden-Einheit zuerst zieht, ist Zufall unter 13 Übungen. Gemessen am 8.12.2026
   * (mobile, 40 Starts): 3 × eigene Karten zuerst, also ~7,5 %. Mit 60 Anläufen schlug das in ~1 % der Läufe
   * fehl (Gate 7.12.), mit 150 in ~1:100 000. Im Mittel reichen ~13 Anläufe.
   */
  let found = false
  for (let attempt = 0; attempt < 150 && !found; attempt++) {
    await page.getByRole('button', { name: '60 Sekunden' }).click()
    await startButton(page).click()
    await page.locator('.settle').click()
    let block = await firstBlock(page)
    for (let wait = 0; block === undefined && wait < 30; wait++) { await page.waitForTimeout(250); block = await firstBlock(page) }
    if (block?.moduleId === 'facts') { found = true; break }
    await page.locator('.session-abort').click()
    await expect(page.locator('.challenge')).toBeVisible()
  }
  expect(found, 'in 150 Anläufen kam keine Runde mit eigenen Karten').toBe(true)

  await page.locator('.prompted-input').waitFor({ timeout: 60_000 })
  const total = Number((await page.locator('.prompted > .hint').last().textContent())?.split('/')[1]?.trim())
  for (let index = 0; index < total; index++) {
    const question = (await page.locator('.prompted-question').textContent()) ?? ''
    const answer = question.includes('fiel am') ? '1989' : question.includes('begann') ? '1961' : '155'
    if (index === 0) {
      await page.getByRole('button', { name: 'Hinweis' }).click()
      await expect(page.locator('.name-hint')).toHaveText(`${answer[0]}…`)
    }
    await page.locator('.prompted-input').fill(answer)
    await page.locator('.prompted-form .start').click()
  }
  const stages = page.locator('.card-stages li')
  await expect(stages).toHaveCount(total, { timeout: 60_000 })
  await expect(stages.filter({ hasText: 'mit Hinweis' })).toHaveCount(1)
  await expect(stages.filter({ hasText: 'frei erinnert' })).toHaveCount(total - 1)
})

/* Ausbau Schritt 3 (Nutzer 4.12.2026): Kurse im richtigen Moment und der Vortrag auf den Palast. */
test('ein Vortrag mit sechs Abschnitten kommt auf sechs Orte des eigenen Palastes', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  await openPage(page, 'Der Gedächtnispalast')
  await page.getByLabel('Wie heißt der Palast?').fill('Meine Wohnung')
  const stations = ['Tür', 'Flur', 'Küche', 'Sofa', 'Bett', 'Balkon']
  for (const [index, label] of stations.entries()) {
    if (index >= 5) await page.getByRole('button', { name: '+ Weiteren Ort anhängen' }).click()
    await page.getByLabel(`Station ${index + 1}`).fill(label)
  }
  await page.getByRole('button', { name: 'Palast anlegen' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()
  await leavePage(page)

  await openPage(page, 'Eigene Inhalte')
  await page.locator('textarea.own-input').fill('Vortrag Schlaf:\n- Warum wir schlafen\n- Schlafphasen\n- Träume\n- Schlafmangel\n- Tipps\n- Fragen')
  await page.getByRole('button', { name: 'Abruffragen vorschlagen' }).click()
  // Bei einer Liste schlägt ANITEW die Loci-Methode vor.
  await expect(page.locator('.recall-technique')).toContainText('Loci-Methode')
  await page.getByLabel('Technik').selectOption({ label: 'Loci: auf Palast „Meine Wohnung“' })
  const rows = page.locator('.recall-suggestion')
  await expect(rows).toHaveCount(6)
  await expect(rows.nth(3).locator('.recall-question')).toHaveValue('Vortrag Schlaf · Ort 4: Sofa – was liegt hier?')
  await expect(rows.nth(3).locator('.recall-answer')).toHaveValue('Schlafmangel')
  await page.getByRole('button', { name: '6 Fragen speichern' }).click()
  await expect(page.locator('.own-card')).toHaveCount(6)
  await expect(page.locator('.own-list')).toContainText('Ort 6: Balkon')
})

test('der Tipp führt direkt zum passenden Kurs', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('textarea.own-input').fill('Vortrag:\n- Einleitung\n- Hauptteil\n- Schluss')
  await page.getByRole('button', { name: 'Abruffragen vorschlagen' }).click()
  await page.getByRole('button', { name: 'Kurs dazu ansehen' }).click()
  await expect(page.locator('.course-lesson > h3')).toContainText('Orte als Gedächtnisstützen nutzen')
})
