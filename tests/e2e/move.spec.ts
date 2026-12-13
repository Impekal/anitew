import { expect, test } from '@playwright/test'

import { visit } from './helpers.ts'

/** Der Umzug nach anitew.impekal.com (Nutzer 2.12.2026): ein Hinweis nur unter der alten Adresse. */
test('zeigt unter der alten Adresse den Weg zur neuen — und nur dort', async ({ page }) => {
  await visit(page)
  await expect(page.locator('.move-notice')).toHaveCount(0)
  // Unter localhost lässt sich die alte Adresse nur über den Prüfschalter nachstellen.
  await page.goto('/?umzugHinweis=1')
  const notice = page.locator('.move-notice')
  await expect(notice).toContainText('ANITEW ist umgezogen nach anitew.impekal.com')
  await expect(notice).toContainText('Sicherung speichern')
  await expect(notice.getByRole('link', { name: 'Zur neuen Adresse' })).toHaveAttribute('href', 'https://anitew.impekal.com')
  const box = await notice.getByRole('link', { name: 'Zur neuen Adresse' }).boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(44)
  await notice.getByRole('button', { name: 'Später' }).click()
  await expect(notice).toHaveCount(0)
  await page.reload()
  await page.locator('.arrival, .challenge').first().waitFor()
  await expect(page.locator('.move-notice')).toHaveCount(0)
})

/** Ankommen an der neuen Adresse (Nutzer 2.12.2026): Google-Anmeldung holt den Stand aus Drive. */
test('bietet beim ersten Öffnen „Mit Google anmelden – Daten holen“ an', async ({ page, baseURL }) => {
  await page.route('https://accounts.google.com/**', (route) => route.fulfill({ body: 'google' }))
  await page.goto('/?ankunft=1')
  const notice = page.locator('.arrival-notice')
  await expect(notice).toContainText('Schon ANITEW benutzt?')
  const google = notice.getByRole('button', { name: 'Mit Google anmelden – Daten holen' })
  expect((await google.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await google.click()
  await page.waitForURL(/accounts\.google\.com/)
  const target = new URL(page.url())
  expect(target.searchParams.get('redirect_uri')).toBe(`${new URL(baseURL!).origin}/oauth/google/callback`)
  expect(target.searchParams.get('scope')).toContain('drive.file')
})

test('der Hinweis wechselt mit der Sprache des Willkommensbildschirms', async ({ page }) => {
  // Nutzer 13.12.2026, iPhone: „Auch wenn man die Sprache ändert, ändert sich das hier nicht.“
  await page.goto('/?ankunft=1')
  const notice = page.locator('.arrival-notice')
  await expect(notice).toContainText('Schon ANITEW benutzt?')
  await page.locator('.arrival-language:not(.arrival-language-training) .arrival-language-choice', { hasText: /^EN$/ }).click()
  await expect(notice).toContainText('Used ANITEW before?')
  await expect(notice.getByRole('button', { name: 'Sign in with Google – get my data' })).toBeVisible()
  await expect(notice.getByRole('button', { name: 'I’m new here' })).toBeVisible()
  await page.locator('.arrival-language:not(.arrival-language-training) .arrival-language-choice', { hasText: /^FR$/ }).click()
  await expect(notice).toContainText('Tu as déjà utilisé ANITEW ?')
  await page.locator('.arrival-language:not(.arrival-language-training) .arrival-language-choice', { hasText: /^DE$/ }).click()
  await expect(notice).toContainText('Schon ANITEW benutzt?')
})

test('„Ich bin neu hier“ schließt den Hinweis für immer; ohne Prüfschalter bleibt das Ankommen wie bisher', async ({ page }) => {
  await page.goto('/')
  await page.locator('.onboarding').first().waitFor()
  await expect(page.locator('.arrival-notice')).toHaveCount(0)
  await page.goto('/?ankunft=1')
  const notice = page.locator('.arrival-notice')
  await notice.getByRole('button', { name: 'Ich bin neu hier' }).click()
  await expect(notice).toHaveCount(0)
  await page.reload()
  await page.locator('.onboarding').first().waitFor()
  await expect(page.locator('.arrival-notice')).toHaveCount(0)
})
