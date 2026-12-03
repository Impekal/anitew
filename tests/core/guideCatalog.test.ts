import { describe, expect, it } from 'vitest'

import {
  GUIDE_FILMS, audioSrc, captionSrc, defaultAudio, deviceFor, filmById, filmForPage, guessDevice, shareLink, titleOf, videoSrc,
} from '../../src/app/guides/guideCatalog.ts'
import { guideCopy } from '../../src/app/guides/guideCopy.ts'

describe('Anleitungsvideos: Katalog', () => {
  it('Englisch ist die Vorgabe; die Sprache der App gewinnt, wenn es eine Tonspur gibt', () => {
    expect(defaultAudio('en-US')).toBe('en')
    expect(defaultAudio('de-DE')).toBe('de')
    expect(defaultAudio('fr')).toBe('fr')
    expect(defaultAudio('es')).toBe('en')
    expect(defaultAudio('ja')).toBe('en')
  })

  it('Englischer Ton steckt im MP4, andere Sprachen sind eigene Spuren', () => {
    expect(videoSrc('palast', 'handy')).toBe('/videos/palast/palast-handy.mp4')
    expect(audioSrc('palast', 'handy', 'en')).toBeUndefined()
    expect(audioSrc('palast', 'tablet', 'de')).toBe('/videos/palast/palast-tablet.de.m4a')
    expect(captionSrc('palast', 'laptop', 'fr')).toBe('/videos/palast/palast-laptop.fr.vtt')
  })

  it('ordnet Seiten ihren Film zu, jede Seite höchstens einem', async () => {
    const m = await import('../../src/app/guides/guideCatalog.ts')
    m.setDelivered(Object.fromEntries(GUIDE_FILMS.map((f) => [f.id, { devices: ['handy', 'tablet', 'laptop'] as const, audio: ['en'] as const }])))
    expect(filmForPage('palace')?.id).toBe('palast')
    expect(filmForPage('backup')?.id).toBe('sicherung')
    expect(filmForPage('sync')?.id).toBe('sicherung')
    expect(filmForPage('nirgends')).toBeUndefined()
    const seiten = GUIDE_FILMS.flatMap((f) => f.pages)
    expect(new Set(seiten).size).toBe(seiten.length)
  })

  it('wählt die Fassung nach Gerät — und nur eine, die es gibt', async () => {
    const m = await import('../../src/app/guides/guideCatalog.ts')
    m.setDelivered(Object.fromEntries(GUIDE_FILMS.map((f) => [f.id, { devices: ['handy', 'tablet', 'laptop'] as const, audio: ['en'] as const }])))
    expect(guessDevice(true, 900)).toBe('laptop')
    expect(guessDevice(false, 393)).toBe('handy')
    expect(guessDevice(false, 820)).toBe('tablet')
    expect(deviceFor(filmById('installieren')!, 'laptop')).toBe('handy')
    expect(deviceFor(filmById('palast')!, 'laptop')).toBe('laptop')
  })

  it('hat Titel in en/de/fr und Texte des Spielers in allen sechs Sprachen der App', () => {
    for (const film of GUIDE_FILMS) for (const l of ['en', 'de', 'fr']) expect(titleOf(film, l)).not.toBe(film.id)
    expect(titleOf(filmById('palast')!, 'es')).toBe('The memory palace')
    for (const l of ['de', 'en', 'fr', 'es', 'it', 'pt']) expect(guideCopy(l).watch.length).toBeGreaterThan(5)
    expect(guideCopy('xx')).toEqual(guideCopy('en'))
  })

  it('teilt Links auf die Sammlung und auf einen Film', () => {
    expect(shareLink('https://anitew.impekal.com')).toBe('https://anitew.impekal.com/?anleitung=videos')
    expect(shareLink('https://anitew.impekal.com', 'palast')).toBe('https://anitew.impekal.com/?anleitung=videos&film=palast')
  })
})

describe('Anleitungsvideos: nur, was ausgeliefert ist', () => {
  it('ohne Verzeichnis kein ▶ und keine Liste; mit Verzeichnis nur die ausgelieferten Filme, Geräte und Sprachen', async () => {
    const m = await import('../../src/app/guides/guideCatalog.ts')
    m.setDelivered({})
    expect(m.filmForPage('palace')).toBeUndefined()
    expect(m.deliveredFilms()).toHaveLength(0)
    m.setDelivered({ palast: { devices: ['handy', 'tablet'], audio: ['en', 'de'] } })
    expect(m.filmForPage('palace')?.id).toBe('palast')
    expect(m.filmForPage('habits')).toBeUndefined()
    expect(m.deliveredFilms().map((f) => f.id)).toEqual(['palast'])
    // Französisch fehlt → nicht zur Wahl, und eine französische App startet englisch.
    expect(m.audioFor('palast')).toEqual(['en', 'de'])
    expect(m.defaultAudio('fr', m.audioFor('palast'))).toBe('en')
    // Laptop nicht ausgeliefert → die erste vorhandene Fassung.
    expect(m.deviceFor(m.filmById('palast')!, 'laptop')).toBe('handy')
  })
})

it('nur das iPhone bekommt den HLS-Stream, und nur, wenn es HLS kann (4.12.2026, wie AKIYES)', async () => {
  const { hlsSrc, wantsHls } = await import('../../src/app/guides/guideCatalog.ts')
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
  expect(wantsHls(iphone, true)).toBe(true)
  expect(wantsHls(iphone, false)).toBe(false)
  expect(wantsHls('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15', true)).toBe(false)
  expect(hlsSrc('palast', 'handy')).toBe('/videos/palast/palast-handy-ios/film.m3u8')
})
