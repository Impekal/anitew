import { expect, test } from '@playwright/test'

/*
 * iPhone-Befund des Nutzers 3.12.2026: „Video wird nicht abgespielt. Ton läuft aber kein Video.“
 * Scheitert der Film beim stückweisen Laden, holt der Spieler ihn einmal ganz und spielt ihn lokal
 * (wie AKIYES). Nachgestellt: Jede Teilanfrage des Spielers bekommt Unsinn, die ganze Datei kommt echt.
 */
test('ein Film, der stückweise scheitert, wird einmal ganz geholt und lokal abgespielt', async ({ page }) => {
  const whole: string[] = []
  await page.route('**/videos/**/*.mp4', async (route) => {
    if (route.request().headers()['range'] !== undefined) {
      await route.fulfill({ status: 206, headers: { 'content-type': 'video/mp4', 'content-range': 'bytes 0-15/16', 'accept-ranges': 'bytes' }, body: Buffer.alloc(16) })
      return
    }
    whole.push(route.request().url())
    await route.continue()
  })
  await page.goto('/?anleitung=videos&film=suche')
  const video = page.locator('.guide-overlay video')
  await expect(video).toHaveAttribute('src', /\/videos\/suche\/suche-(handy|tablet|laptop)\.mp4$/)
  // Der Spieler fragt stückweise an, scheitert, und holt den Film genau einmal ganz.
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.src), { timeout: 20_000 }).toMatch(/^blob:/)
  expect(whole).toHaveLength(1)
  expect(whole[0]).toMatch(/\/videos\/suche\/suche-(handy|tablet|laptop)\.mp4$/)
})
