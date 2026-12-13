import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

/** Anleitungsvideos (Nutzer 2./3.12.2026): ▶ an der Seite, Spieler, Übersicht, geteilter Link. */
test('▶ neben „Der Gedächtnispalast“ öffnet den Film mit Ton in der Sprache der App', async ({ page }) => {
  await visit(page)
  await page.locator('.hamburger').first().click()
  await page.locator('button', { hasText: /Gedächtnispalast/ }).first().click()
  const play = page.locator('h1.page-title .guide-play')
  await expect(play).toBeVisible()
  // Gemessen wird, wenn die Seite fertig aufgegangen ist (endliche Animationen; das Pulsieren läuft endlos).
  await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined))))
  const box = (await play.boundingBox())!
  expect(box.height).toBeGreaterThanOrEqual(44)
  await play.click()
  const dialog = page.locator('.guide-overlay[role="dialog"]')
  await expect(dialog.getByRole('heading', { name: 'Der Gedächtnispalast' })).toBeVisible()
  const video = dialog.locator('video')
  await expect(video).toHaveAttribute('src', /\/videos\/palast\/palast-(handy|tablet|laptop)\.mp4$/)
  // Deutsche App → deutsche Tonspur von Atta, das Bild läuft stumm mit.
  await expect(dialog.locator('select.guide-audio')).toHaveValue('de')
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true)
  expect(await dialog.locator('audio').getAttribute('src')).toMatch(/\.de\.m4a$/)
  // Englisch: der Ton im MP4, keine zweite Spur.
  await dialog.locator('select.guide-audio').selectOption('en')
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false)
  await dialog.getByRole('button', { name: 'Schließen' }).click()
  await expect(dialog).toHaveCount(0)
})

test('die Hilfe führt zu allen Videos; ein geteilter Link öffnet einen Film ohne Umweg', async ({ page }) => {
  await visit(page)
  await page.locator('.hamburger').first().click()
  await page.locator('button', { hasText: /^Hilfe$/ }).first().click()
  await page.locator('.guide-entry').click()
  const liste = page.locator('.guide-overlay .guide-item')
  // 16 ausgelieferte Filme (Ausbau 7.12.2026: +Tägliches Training, Palastplan, Person, Fakten, Fortschritt).
  await expect(liste).toHaveCount(16)
  await page.goto('/?anleitung=videos&film=suche')
  await expect(page.locator('.guide-overlay').getByRole('heading', { name: 'Suche' })).toBeVisible()
})

/** Hochkant-Filme (Nutzer 13.12.2026: „länglich und alle Titel sind oben“): ganz zu sehen und groß — am Handy wie am Laptop. */
for (const [name, viewport] of [['Handy', { width: 390, height: 844 }], ['Laptop', { width: 1440, height: 900 }]] as const) {
  test(`der Film steht hochkant, groß und ganz im Bild (${name})`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/?anleitung=videos&film=person')
    const video = page.locator('.guide-overlay video')
    await expect(video).toBeVisible()
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.videoHeight)).toBeGreaterThan(0)
    const { w, h } = await video.evaluate((v: HTMLVideoElement) => ({ w: v.videoWidth, h: v.videoHeight }))
    expect(h).toBeGreaterThan(w)
    const box = (await video.boundingBox())!
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1)
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1)
    // Groß: am Handy fast die ganze Breite, am Laptop fast die ganze Höhe.
    if (name === 'Handy') expect(box.width).toBeGreaterThan(viewport.width * 0.8)
    else expect(box.height).toBeGreaterThan(viewport.height * 0.8)
  })
}
