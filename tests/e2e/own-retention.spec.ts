import { expect, test } from '@playwright/test'

import { openPage, visit } from './helpers.ts'

/*
 * Ausbau Schritt 5 (Nutzer 4.12.2026): Auf „Messung“ steht, wie viel vom eigenen Stoff nach 7 und 30 Tagen
 * frei abrufbar war – Zähler und Bezugsgröße zusammen, getrennt vom Benchmark. Die Daten werden hier
 * zurückdatiert eingespielt: vier Namen vor 10 Tagen gelernt, am Tag 8 geprüft.
 */
test('zeigt „x von y geprüften Namen nach 7 Tagen frei erinnert“ mit Hinweis, Lösung und Zeitraum', async ({ page }) => {
  await visit(page)
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const day = 86_400_000
    const start = Date.now() - 10 * day
    const name = (n: string) => `memory:de:Merkmal ${n}\u001e${n}\u001dperson:${n}\u001dperson:${n}`
    const open = indexedDB.open('anitew')
    open.onsuccess = () => {
      const tx = open.result.transaction(['itemStates', 'events'], 'readwrite')
      const stages: [string, boolean, string][] = [['anna', true, 'free'], ['ben', true, 'free'], ['clara', true, 'hint'], ['dora', false, 'shown']]
      for (const [n, correct, stage] of stages) {
        tx.objectStore('itemStates').put({ itemId: name(n), moduleId: 'memory', language: 'de', createdAt: start, reviews: 2, lapses: 0 })
        tx.objectStore('events').add({ sessionId: 's', at: start + 8 * day, moduleId: 'review', module: 'memory', schedulerItemId: name(n), itemId: n, kind: 'answered', correct, stage })
      }
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    }
  }))
  await openPage(page, 'Messung')
  const box = page.locator('.own-retention')
  await expect(box.getByRole('heading', { name: 'Dein Stoff nach 7 und 30 Tagen' })).toBeVisible()
  const seven = box.locator('.own-retention-block[data-days="7"] .own-retention-line[data-kind="names"]')
  await expect(seven).toContainText('2 von 4 geprüften Namen nach 7 Tagen frei erinnert')
  await expect(seven).toContainText('mit Hinweis 1 · Lösung gezeigt 1 · nicht erinnert 0')
  await expect(seven).toContainText('Wenige Fälle')
  // Nach 30 Tagen gibt es noch nichts – mit Datum, ab wann.
  await expect(box.locator('.own-retention-block[data-days="30"] .own-retention-line[data-kind="names"]')).toContainText('Noch keine Daten – frühestens ab')
})

test('ohne eigenen Stoff sagt die Seite, was hier erscheinen wird', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Messung')
  await expect(page.locator('.own-retention-empty')).toContainText('Sobald du eigene Namen oder Karten übst')
})
