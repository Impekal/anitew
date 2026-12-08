import { expect, test } from '@playwright/test'

import { openPage, startButton, visit } from './helpers.ts'

/*
 * Abnahme 2 des Ausbaus vom 8.12.2026: Zwei tatsächlich verwechselte Personen werden über ihre
 * unterscheidenden Merkmale trainiert; die Auswertung zeigt, ob der Name frei oder mit Hinweis kam.
 */
test('zwei verwechselte Personen: aus „Person merken“ übernehmen, gemischt üben, frei und mit Hinweis auswerten', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Eigene Inhalte')

  // Beide Personen wie gewohnt über „Person merken“ anlegen.
  const person = page.locator('.person-capture')
  for (const [name, feature] of [['Werner', 'rote Brille'], ['Walter', 'Glatze und Bart']] as const) {
    await person.getByPlaceholder('Werner').fill(name)
    await person.getByPlaceholder('rote Brille').fill(feature)
    await person.getByPlaceholder('Konferenz in Berlin').fill('Konferenz in Berlin')
    await person.getByRole('button', { name: 'Ohne Merkhilfe merken' }).click()
    await expect(person.getByPlaceholder('Werner')).toHaveValue('')
  }

  const contrast = page.locator('.contrast')
  await contrast.getByRole('button', { name: 'Paar anlegen' }).click()
  await expect(contrast.getByText('Beispiel: Werner – rote Brille', { exact: false })).toBeVisible()
  const sides = contrast.locator('.contrast-side')
  await sides.nth(0).getByLabel('Aus „Person merken“ übernehmen').selectOption({ label: 'Werner' })
  await expect(sides.nth(0).getByLabel('Name')).toHaveValue('Werner')
  await expect(sides.nth(0).getByLabel('Woran du sie erkennst')).toHaveValue('rote Brille')
  await sides.nth(1).getByLabel('Aus „Person merken“ übernehmen').selectOption({ label: 'Walter' })
  await expect(sides.nth(1).getByLabel('Woran du sie erkennst')).toHaveValue('Glatze und Bart')
  await contrast.getByLabel('Was beide gemeinsam haben (optional)').fill('Konferenz in Berlin')
  await contrast.getByRole('button', { name: 'Paar speichern' }).click()
  await expect(contrast.getByText('Gespeichert.')).toBeVisible()
  await expect(contrast.locator('.contrast-item')).toContainText('Werner ↔ Walter')
  // Beide Seiten stehen als eigene Karten im Tagestraining.
  await expect(page.locator('.own-list')).toContainText('Wer war das? rote Brille (Konferenz in Berlin) · Werner')
  await expect(page.locator('.own-list')).toContainText('Wer war das? Glatze und Bart (Konferenz in Berlin) · Walter')

  // Gemischt üben: Werner immer frei, Walter beim ersten Mal erst mit Hinweis.
  await contrast.getByRole('button', { name: 'Gemischt üben' }).click()
  const seen = { Werner: 0, Walter: 0 }
  for (let step = 1; step <= 6; step++) {
    await expect(contrast.getByText(`Aufgabe ${step} von 6`)).toBeVisible()
    const cue = (await contrast.locator('.contrast-cue').textContent())!.trim()
    const name = cue === 'rote Brille' ? 'Werner' : 'Walter'
    expect(['rote Brille', 'Glatze und Bart']).toContain(cue)
    if (name === 'Walter' && seen.Walter === 0) {
      await contrast.getByRole('button', { name: 'Hinweis' }).click()
      // Beide beginnen mit W – der Hinweis gibt so viel, bis sie sich unterscheiden.
      await expect(contrast.locator('.contrast-hint')).toHaveText('Wa…')
    }
    // Ein Tippfehler zählt, solange er nicht zur anderen Person passt.
    await contrast.getByLabel('Deine Antwort').fill(name === 'Werner' && seen.Werner === 1 ? 'Wener' : name)
    await contrast.getByRole('button', { name: 'Prüfen' }).click()
    await expect(contrast.locator('.contrast-outcome')).toHaveText('Richtig.')
    seen[name]++
    await contrast.getByRole('button', { name: 'Weiter' }).click()
  }
  expect(seen).toEqual({ Werner: 3, Walter: 3 })
  await expect(contrast.getByRole('heading', { name: 'Auswertung' })).toBeVisible()
  await expect(contrast.locator('.contrast-summary')).toContainText('Werner frei erinnert')
  await expect(contrast.locator('.contrast-summary')).toContainText('Walter mit Hinweis erinnert')

  // Bleibt nach dem Neuladen in der Liste stehen.
  await page.reload()
  await openPage(page, 'Eigene Inhalte')
  await expect(page.locator('.contrast-last')).toHaveText('Zuletzt: Werner frei erinnert · Walter mit Hinweis erinnert')
})

test('zwei Begriffe: die Verwechslung selbst zählt nicht als richtig', async ({ page }) => {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Eigene Inhalte')
  const contrast = page.locator('.contrast')
  await contrast.getByRole('button', { name: 'Paar anlegen' }).click()
  await contrast.getByLabel('Zwei Begriffe, Vokabeln oder Daten').check()
  const sides = contrast.locator('.contrast-side')
  await sides.nth(0).getByLabel('Begriff').fill('Stalaktit')
  await sides.nth(0).getByLabel('Der entscheidende Unterschied').fill('hängt von der Decke')
  await sides.nth(1).getByLabel('Begriff').fill('Stalagmit')
  await contrast.getByLabel('Beide Seiten ins Tagestraining aufnehmen').uncheck()
  await contrast.getByRole('button', { name: 'Paar speichern' }).click()
  await expect(contrast.getByText('Beide Seiten brauchen einen Namen und einen Unterschied.')).toBeVisible()
  await sides.nth(1).getByLabel('Der entscheidende Unterschied').fill('wächst vom Boden')
  await contrast.getByRole('button', { name: 'Paar speichern' }).click()
  await expect(contrast.locator('.contrast-item')).toContainText('Stalaktit ↔ Stalagmit')
  await expect(page.locator('.own-list .own-card')).toHaveCount(0)

  await contrast.getByRole('button', { name: 'Gemischt üben' }).click()
  const cue = (await contrast.locator('.contrast-cue').textContent())!.trim()
  const wrong = cue === 'hängt von der Decke' ? 'Stalagmit' : 'Stalaktit'
  await contrast.getByLabel('Deine Antwort').fill(wrong)
  await contrast.getByRole('button', { name: 'Prüfen' }).click()
  await expect(contrast.locator('.contrast-outcome')).toHaveText(`Gesucht war: ${wrong === 'Stalagmit' ? 'Stalaktit' : 'Stalagmit'}`)
})

test('Einstiegspfade: vom Ziel zum Kurs oder direkt zum eigenen Stoff', async ({ page }) => {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Eigene Inhalte')
  await page.getByText('Wofür willst du dir etwas merken?').click()
  await page.locator('.goal-path-talk').getByRole('button', { name: 'Mit eigenem Stoff anfangen' }).click()
  await expect(page.locator('.talk-editor')).toBeVisible()
  await page.locator('.goal-path-exam').getByRole('button', { name: 'Mit eigenem Stoff anfangen' }).click()
  await expect(page.locator('.own-input').first()).toBeFocused()
  await page.locator('.goal-path-person').getByRole('button', { name: 'Kurs dazu' }).click()
  await expect(page.locator('.page')).toBeHidden()
})
