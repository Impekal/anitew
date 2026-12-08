import { expect, test } from '@playwright/test'

import { openPage, visit } from './helpers.ts'

/*
 * Ausbau 8.12.2026, Punkt 5: Zahl-Reim und PAO im Zahlenkurs – eigene Zuordnungen anlegen, unsichere
 * getrennt üben, lange Folgen codieren und abrufen, als Karten ins Tagestraining.
 */
test('Zahl-Reim und PAO: anlegen, unsichere üben, Folge abrufen, Karten ins Tagestraining', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  await openPage(page, 'Lernen')
  await page.getByRole('button', { name: 'Kurs öffnen : Alle zehn Ziffer-Laute', exact: true }).click()
  await page.locator('.course-training').getByRole('button', { name: 'Zahl-Reim und PAO' }).click()
  const pegs = page.locator('.number-pegs')

  // Zahl-Reim: Vorgaben da, eine geändert; alles ist zu Beginn unsicher.
  await expect(pegs.getByRole('textbox', { name: 'Zahl 3' })).toHaveValue('Brei')
  await pegs.getByRole('textbox', { name: 'Zahl 3' }).fill('Dreirad')
  await expect(pegs.getByRole('button', { name: 'Nur unsichere üben (11)' })).toBeVisible()

  // PAO: zwei Zahlen anlegen, Major-Brücke sichtbar.
  await pegs.getByRole('tab', { name: 'PAO' }).click()
  await expect(pegs.getByRole('button', { name: 'Alle üben' })).toBeDisabled()
  for (const [number, person, action, object] of [
    ['47', 'Rick', 'rockt', 'Rakete'],
    ['12', 'Tina', 'tanzt', 'Tanne'],
  ] as const) {
    await pegs.getByRole('textbox', { name: 'Zahl', exact: true }).fill(number)
    await pegs.getByRole('button', { name: 'Zahl hinzufügen' }).click()
    await pegs.getByRole('textbox', { name: `${number} Person` }).fill(person)
    await pegs.getByRole('textbox', { name: `${number} Aktion` }).fill(action)
    await pegs.getByRole('textbox', { name: `${number} Objekt` }).fill(object)
  }
  await expect(pegs.locator('.pegs-bridge').first()).toHaveText('Major: t · d + n')

  // Eine richtig, eine falsch – danach ist nur die falsche unsicher.
  await pegs.getByRole('button', { name: 'Alle üben' }).click()
  await expect(pegs.locator('.pegs-ask')).toHaveText('12')
  await pegs.getByRole('textbox', { name: 'Person' }).fill('Tina')
  await pegs.getByRole('textbox', { name: 'Aktion' }).fill('tanzt')
  await pegs.getByRole('textbox', { name: 'Objekt' }).fill('Tanne')
  await pegs.getByRole('button', { name: 'Prüfen' }).click()
  await expect(pegs.locator('.pegs-result')).toHaveText('Richtig.')
  await pegs.getByRole('button', { name: 'Weiter' }).click()
  await expect(pegs.locator('.pegs-ask')).toHaveText('47')
  await pegs.getByRole('button', { name: 'Lösung zeigen' }).click()
  await expect(pegs.locator('.pegs-result')).toHaveText('Noch nicht. Richtig wäre: Rick · rockt · Rakete')
  await pegs.getByRole('button', { name: 'Weiter' }).click()
  await expect(pegs.locator('.pegs-done')).toContainText('1 von 2 gewusst.')
  await pegs.getByRole('button', { name: 'Zurück' }).click()
  await pegs.getByRole('tab', { name: 'PAO' }).click()
  await pegs.getByRole('button', { name: 'Nur unsichere üben (1)' }).click()
  await expect(pegs.locator('.pegs-ask')).toHaveText('47')
  await pegs.getByRole('button', { name: 'Zurück' }).click()

  // Lange Folge mit PAO: 12 Ziffern aus den eigenen Zahlen, zwei Szenen, dann abrufen.
  await pegs.getByRole('tab', { name: 'Lange Folgen' }).click()
  await pegs.getByRole('button', { name: '12 Ziffern mit PAO' }).click()
  const digits = ((await pegs.locator('.pegs-digits').textContent()) ?? '').replace(/\s/gu, '')
  expect(digits).toMatch(/^(12|47){6}$/u)
  await expect(pegs.locator('.pegs-images li')).toHaveCount(2)
  await pegs.getByRole('button', { name: 'Zudecken und abrufen' }).click()
  await expect(pegs.locator('.pegs-digits')).toHaveCount(0)
  await pegs.getByRole('textbox', { name: 'Die Ziffern' }).fill(digits)
  await pegs.getByRole('button', { name: 'Prüfen' }).click()
  await expect(pegs.locator('.pegs-result')).toContainText('12 von 12 Stellen richtig.')

  // Ins Tagestraining – und nach Neuladen ist alles noch da.
  await pegs.getByRole('tab', { name: 'Zahl-Reim' }).click()
  await pegs.getByRole('button', { name: 'Als Karten ins Tagestraining' }).click()
  await expect(pegs.getByRole('status')).toHaveText('Im Tagestraining: 13 Karten.')
  await page.reload()
  await openPage(page, 'Eigene Inhalte')
  await expect(page.locator('.own-list')).toContainText('Zahl-Reim · 3')
  await expect(page.locator('.own-list')).toContainText('Dreirad')
  await expect(page.locator('.own-list')).toContainText('Rick · rockt · Rakete')
})
