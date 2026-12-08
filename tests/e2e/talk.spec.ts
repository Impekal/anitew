import { expect, test } from '@playwright/test'

import { leavePage, openPage, startButton, visit } from './helpers.ts'

/*
 * Abnahme 1 des Ausbaus vom 8.12.2026: Eine Person erfasst eine echte Führung mit sechs Stationen,
 * legt sie auf sechs Orte ihres Palastes, trainiert in Reihenfolge und setzt später an einer
 * beliebigen Station frei wieder ein. Ohne Konto, ohne Schlüssel, ohne Netz-Dienst.
 */
const FUEHRUNG = `Führung Stadtmuseum:
1. Eingangshalle
   - Gebaut 1891 von Hermann Schmidt
   - Mosaikboden aus Venedig
2. Saal der Römer
   - Meilenstein von 213
3. Mittelalter: Stadtsiegel; Zunftlade der Bäcker
4. Gemäldegalerie
   - Porträt der Kauffrau Anna Berger
5. Stadtmodell
   - Zustand um 1850
6. Ausgang
   - Museumscafé und Shop`

const ORTE = ['Haustür', 'Garderobe', 'Küche', 'Sofa', 'Balkon', 'Bücherregal']

test('eine Führung mit sechs Stationen: anlegen, auf den Palast legen, in Reihenfolge üben, mittendrin einsetzen', async ({ page }) => {
  test.setTimeout(180_000)
  await visit(page)
  await expect(startButton(page)).toBeVisible()

  // Ein eigener Palast mit sechs Orten.
  await openPage(page, 'Der Gedächtnispalast')
  await page.getByLabel('Wie heißt der Palast?').fill('Meine Wohnung')
  for (const [index, label] of ORTE.entries()) {
    if (index >= 5) await page.getByRole('button', { name: '+ Weiteren Ort anhängen' }).click()
    await page.getByLabel(`Station ${index + 1}`).fill(label)
  }
  await page.getByRole('button', { name: 'Palast anlegen' }).click()
  await expect(page.getByText(/Er kommt ab jetzt im Training vor/)).toBeVisible()

  // Die Führung anlegen.
  await leavePage(page)
  await openPage(page, 'Eigene Inhalte')
  const talk = page.locator('.talk')
  await talk.getByRole('button', { name: 'Neuen Vortrag anlegen' }).click()
  await expect(talk.getByRole('button', { name: 'Kurs dazu ansehen' })).toBeVisible()
  await talk.getByLabel('Gliederung', { exact: true }).fill(FUEHRUNG)
  await talk.getByRole('button', { name: 'Gliederung übernehmen' }).click()
  await expect(talk.getByLabel('Titel')).toHaveValue('Führung Stadtmuseum')
  await expect(talk.locator('.talk-station')).toHaveCount(6)
  await expect(talk.getByLabel('Station 3', { exact: false })).toHaveValue('Mittelalter')
  await talk.getByLabel('Auf einen eigenen Palast legen').selectOption({ label: 'Meine Wohnung' })
  await expect(talk.getByText('Station 4 · Ort: Sofa')).toBeVisible()
  // Der Eröffnungssatz soll wörtlich sitzen.
  await talk.locator('.talk-station').first().getByText('Wortlaut (optional)').click()
  await talk.locator('.talk-wording-input').first().fill('Willkommen im alten Rathaus von Lindau')
  await talk.getByRole('button', { name: 'Vortrag speichern' }).click()
  await expect(talk.getByText('Gespeichert.')).toBeVisible()
  await expect(talk.locator('.talk-item')).toContainText('6 Stationen · Meine Wohnung')

  // Die Stationen sind normale eigene Karten fürs Tagestraining.
  await expect(page.locator('.own-list')).toContainText('Führung Stadtmuseum · Ort 1 (Haustür): Welche Station liegt hier? · Eingangshalle')
  await expect(page.locator('.own-list .own-card')).toHaveCount(6)

  // In Reihenfolge üben: Station 1, Abruf nur über den Ort.
  await talk.getByRole('button', { name: 'Üben' }).click()
  await expect(talk.getByLabel('Einsetzen ab Station')).toHaveValue('0')
  await talk.getByLabel('Nur den Ort im Palast').check()
  await talk.getByRole('button', { name: 'Los' }).click()
  await expect(talk.getByText('Station 1 von 6')).toBeVisible()
  await expect(talk.getByRole('heading', { name: 'Ort: Haustür' })).toBeVisible()
  await talk.getByLabel('Sprich die Station frei durch und halte das Wichtigste fest').fill('Schmidt hat das Haus 1891 gebaut, Architekt')
  await talk.getByLabel('Wortlaut aus dem Gedächtnis').fill('Willkommen im Rathaus alten von Lindau')
  await talk.getByRole('button', { name: 'Vergleichen' }).click()
  // Erst nach dem Vergleich steht der Name der Station da.
  await expect(talk.getByRole('heading', { name: 'Eingangshalle' })).toBeVisible()
  await expect(talk.getByLabel('Gebaut 1891 von Hermann Schmidt')).toBeChecked()
  await expect(talk.getByLabel('Mosaikboden aus Venedig')).not.toBeChecked()
  // Sinngemäß gesagt, aber nicht in den Stichworten: Der Mensch hakt selbst ab.
  await talk.getByLabel('Mosaikboden aus Venedig').check()
  await expect(talk.locator('.talk-diff')).toContainText('An anderer Stelle: alten')
  await expect(talk.locator('.talk-diff')).toContainText('Ausgelassen: —')
  await talk.getByRole('button', { name: 'Gliederung ansehen' }).click()
  await expect(talk.locator('.talk-outline-current')).toHaveText('Eingangshalle')
  await talk.getByRole('button', { name: 'Weiter' }).click()
  await expect(talk.getByText('Station 2 von 6')).toBeVisible()
  await talk.getByLabel('Sprich die Station frei durch und halte das Wichtigste fest').fill('Römer, keine Ahnung mehr')
  await talk.getByRole('button', { name: 'Vergleichen' }).click()
  await expect(talk.getByLabel('Meilenstein von 213')).not.toBeChecked()
  await talk.getByRole('button', { name: 'Beenden' }).click()

  // Ergebnis und wo es weitergeht: Station 3 ist die erste ungeübte.
  await expect(talk.getByRole('heading', { name: /Ergebnis/ })).toBeVisible()
  await expect(talk.locator('.talk-summary')).toContainText('1. Eingangshalle2 von 2 Kernpunkten · Wortlaut mit Abweichungen')
  await expect(talk.locator('.talk-summary')).toContainText('2. Saal der Römer0 von 1 Kernpunkten')
  await expect(talk.locator('.talk-resume')).toHaveText('Beim nächsten Mal einsetzen bei Station 3.')

  // Später, nach dem Neuladen: mittendrin einsetzen, an Station 4.
  await page.reload()
  await openPage(page, 'Eigene Inhalte')
  await talk.getByRole('button', { name: 'Üben' }).click()
  await expect(talk.getByLabel('Einsetzen ab Station')).toHaveValue('2')
  await talk.getByLabel('Einsetzen ab Station').selectOption({ label: '4. Gemäldegalerie' })
  await talk.getByLabel('Nur die Nummer').check()
  await talk.getByRole('button', { name: 'Los' }).click()
  await expect(talk.getByText('Station 4 von 6')).toBeVisible()
  await expect(talk.getByRole('heading', { name: 'Führung Stadtmuseum · 4' })).toBeVisible()
  // Bei „nur die Nummer“ verrät auch die Karte den Ort nicht.
  await expect(talk.locator('.palace-map')).toHaveCount(0)
  await talk.getByLabel('Sprich die Station frei durch und halte das Wichtigste fest').fill('Bilder; das Porträt von Anna Berger, einer Kauffrau')
  await talk.getByRole('button', { name: 'Vergleichen' }).click()
  await expect(talk.getByRole('heading', { name: 'Gemäldegalerie' })).toBeVisible()
  await expect(talk.getByLabel('Porträt der Kauffrau Anna Berger')).toBeChecked()
  await talk.getByRole('button', { name: 'Weiter' }).click()
  await expect(talk.getByText('Station 5 von 6')).toBeVisible()
})

test('ohne eigenen Palast und ohne Kernpunkte: die Führung lässt sich trotzdem anlegen und üben', async ({ page }) => {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Eigene Inhalte')
  const talk = page.locator('.talk')
  await talk.getByRole('button', { name: 'Neuen Vortrag anlegen' }).click()
  await expect(talk.getByText('Noch kein eigener Palast.', { exact: false })).toHaveCount(0)
  await talk.getByLabel('Gliederung', { exact: true }).fill('Begrüßung\nZahlen\nAusblick')
  await talk.getByRole('button', { name: 'Gliederung übernehmen' }).click()
  await expect(talk.getByText('Noch kein eigener Palast.', { exact: false })).toBeVisible()
  // Ohne Titel wird nichts gespeichert – die App sagt, warum.
  await talk.getByLabel('Stationen ins Tagestraining aufnehmen').uncheck()
  await talk.getByRole('button', { name: 'Vortrag speichern' }).click()
  await expect(talk.getByText('Ein Vortrag braucht einen Titel', { exact: false })).toBeVisible()
  await talk.getByLabel('Titel').fill('Quartalsrede')
  await talk.getByRole('button', { name: 'Vortrag speichern' }).click()
  await expect(talk.locator('.talk-item')).toContainText('3 Stationen')
  await expect(page.locator('.own-list .own-card')).toHaveCount(0)
  await talk.getByRole('button', { name: 'Üben' }).click()
  await expect(talk.getByLabel('Nur den Ort im Palast')).toHaveCount(0)
  await talk.getByRole('button', { name: 'Los' }).click()
  await talk.getByRole('button', { name: 'Vergleichen' }).click()
  await expect(talk.getByText('Für diese Station sind keine Kernpunkte festgelegt.')).toBeVisible()
})
