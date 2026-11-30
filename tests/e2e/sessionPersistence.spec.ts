import { expect, test, type Page } from '@playwright/test'

import { answerRecall, collectItems, startEmergency, visit } from './helpers.ts'

/*
 * Eine abgeschlossene Einheit darf ihre Termine nicht verlieren.
 *
 * Gefunden am 22.11.2026, als `backup.spec.ts` rot wurde: `itemStates` war 0,
 * obwohl die Einheit durchgelaufen war und „Geblieben" auf dem Schirm stand.
 * `recordOutcome` ist der einzige Weg, auf dem aus einer Antwort ein
 * FSRS-Termin wird, und er begann mit `await import('./schedulerWeights.ts')`.
 * Das Speichern startete also erst, nachdem ein eigenes Stück Programm über die
 * Leitung geholt war. Der Aufruf läuft absichtlich unbeaufsichtigt, damit kein
 * Dialog mitten im Training aufgeht — der Fehler wird dabei verschluckt. Wer
 * die App direkt nach dem Abschluss schloss, verlor die Termine der ganzen
 * Einheit, stillschweigend.
 *
 * Dieser Test stellt die Bedingung her, statt auf sie zu warten: Sobald die
 * Einheit läuft, geht das Netz aus. Was zum Speichern gebraucht wird, muss
 * dann schon da sein. Das ist kein Sonderfall — eine U-Bahn-Fahrt tut dasselbe.
 *
 * Deterministisch: kein Zeitfenster, keine Verzögerung, kein Dateiname. Entweder
 * der Schreibweg braucht das Netz oder nicht.
 */

/*
 * Ohne diese Zeile prüft der Test nichts. Gemessen am 23.11.2026: Der Service
 * Worker beantwortet die Anfrage nach dem Stück aus `workbox-precache-v2`, sie
 * geht nie ins Netz, und offline wäre sie genauso bedient. Abgeschaltet bildet
 * das den ersten Start ab — da liegt noch nichts im Precache. Der Fehler hat
 * mit dem Service Worker nichts zu tun; der verdeckt hier nur den Hebel.
 */
test.use({ serviceWorkers: 'block' })

async function zaehleTermine(page: Page): Promise<number> {
  return page.evaluate(async () => {
    const open = indexedDB.open('anitew')
    const database: IDBDatabase = await new Promise((resolve, reject) => {
      open.onsuccess = () => resolve(open.result)
      open.onerror = () => reject(open.error)
    })
    return new Promise<number>((resolve, reject) => {
      const request = database.transaction('itemStates').objectStore('itemStates').count()
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  })
}

test('eine abgeschlossene Einheit schreibt ihre Termine auch ohne Netz', async ({
  page,
  context,
}) => {
  test.setTimeout(180_000)

  await visit(page)
  await startEmergency(page)

  // Ab hier ist die App auf sich gestellt. Alles, was zum Speichern der Termine
  // nötig ist, muss im Hauptbündel liegen.
  await context.setOffline(true)

  const gelernt = await collectItems(page, 8)
  await answerRecall(page, gelernt, 'all')
  await expect(page.getByRole('heading', { name: 'Geblieben' })).toBeVisible({ timeout: 30_000 })

  // Kein Warten, kein expect.poll: Der Abschlussbildschirm steht, also müssen
  // die Termine da sein. Genau hier würde ein Mensch die App zuklappen.
  expect(await zaehleTermine(page)).toBeGreaterThan(0)
})
