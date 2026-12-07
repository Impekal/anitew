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
