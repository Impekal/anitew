import { expect, test } from '@playwright/test'

import { leavePage, openPage, startButton, visit } from './helpers.ts'

/*
 * Ausbau Schritt 4 (Nutzer 4.12.2026): Vor dem Start steht in Worten, was heute ansteht – aus dem echten
 * Plan. Und „Beginnen“ startet genau diesen Plan.
 */
test('die Vorschau zeigt, was ansteht, und die Einheit ist genau die angekündigte', async ({ page }) => {
  test.setTimeout(120_000)
  await visit(page)
  const preview = page.locator('.today-preview')
  await expect(preview).toContainText('Heute:')
  await expect(preview).toContainText('neue Übung')
  // Was angekündigt ist, ist der Plan: die Blöcke der gestarteten Einheit stimmen mit der Vorschau.
  const announced = await preview.textContent()
  await startButton(page).click()
  await page.locator('.settle').click()
  const blocks = await page.evaluate(() => new Promise<{ moduleId: string; kind: string }[]>((resolve) => {
    const read = () => {
      const open = indexedDB.open('anitew')
      open.onsuccess = () => {
        const request = open.result.transaction('settings').objectStore('settings').get('activeSession')
        request.onsuccess = () => {
          const value = request.result?.value as { plan?: { blocks?: { moduleId: string; kind: string }[] } } | undefined
          if (value?.plan?.blocks) resolve(value.plan.blocks); else setTimeout(read, 200)
        }
      }
    }
    read()
  }))
  const names = { words: 'Wörter', faces: 'Gesichter', numbers: 'Zahlen', missions: 'Missionen', palace: 'Palast', reverse: 'Rückwärts', twins: 'Unterscheiden', gaze: 'Bilder', people: 'Persönlichkeiten', math: 'Kopfrechnen' } as Record<string, string>
  for (const block of blocks.filter((entry) => entry.kind === 'recall' && names[entry.moduleId] !== undefined)) {
    expect(announced).toContain(names[block.moduleId]!)
  }
})

test('eine gemerkte Person steht in der Vorschau, sobald sie heute drankommt', async ({ page }) => {
  test.setTimeout(300_000)
  await visit(page)
  await openPage(page, 'Mein Gedächtnis')
  const capture = page.locator('.person-capture')
  await capture.getByLabel('Name').fill('Werner')
  await capture.getByLabel('Was fällt auf?').fill('rote Brille')
  await capture.getByRole('button', { name: 'Ohne Merkhilfe merken' }).click()
  await expect(capture.locator('.person-status')).toContainText('Gemerkt')
  await leavePage(page)
  // Die Rotation wählt die Runden; je Moduswahl entsteht ein neuer Plan. Irgendwann ist der Name dabei.
  const preview = page.locator('.today-preview')
  let seen = false
  for (let attempt = 0; attempt < 40 && !seen; attempt++) {
    await page.locator(`.mode[aria-describedby="mode-range-${attempt % 2 === 0 ? 'short' : 'daily'}"]`).click()
    await page.waitForTimeout(600)
    seen = ((await preview.getAttribute('data-names').catch(() => '0')) ?? '0') !== '0'
  }
  expect(seen, 'in vierzig Plänen kam der Name nie vor').toBe(true)
  await expect(preview).toContainText('1 Name')
})
