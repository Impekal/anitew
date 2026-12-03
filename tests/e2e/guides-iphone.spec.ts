import { expect, test } from '@playwright/test'

/*
 * iPhone-Befund des Nutzers 4.12.2026: auch nach dem Neukodieren „noch schwarz“. Wie AKIYES bekommt
 * das iPhone den Film als HLS-Stream. Der Test gibt sich als iPhone aus und lässt den Stream scheitern
 * (404) – so prüft er auch den Rückfall auf die MP4. (Dieses Chromium spielt HLS sogar selbst; ohne
 * den 404 gäbe es nichts, worauf zurückzufallen wäre.)
 */
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
test.use({ userAgent: IPHONE })

test('am iPhone startet der Film als HLS-Stream; scheitert der, kommt die MP4', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLMediaElement.prototype.canPlayType
    HTMLMediaElement.prototype.canPlayType = function (type: string) {
      return type === 'application/vnd.apple.mpegurl' ? 'maybe' : original.call(this, type)
    }
  })
  await page.route('**/film.m3u8', (route) => route.fulfill({ status: 404, body: '' }))
  const asked: string[] = []
  page.on('request', (request) => { if (/\/videos\/suche\//.test(request.url())) asked.push(new URL(request.url()).pathname) })
  await page.goto('/?anleitung=videos&film=suche')
  const video = page.locator('.guide-overlay video')
  // Zuerst die Liste des Streams …
  await expect.poll(() => asked.some((path) => /\/suche-(handy|tablet|laptop)-ios\/film\.m3u8$/.test(path)), { timeout: 15_000 }).toBe(true)
  // … und weil Chromium sie nicht spielt, wechselt der Spieler zur MP4.
  await expect(video).toHaveAttribute('src', /\/videos\/suche\/suche-(handy|tablet|laptop)\.mp4$/, { timeout: 15_000 })
})
