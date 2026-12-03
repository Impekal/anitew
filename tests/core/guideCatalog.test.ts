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

  it('ordnet Seiten ihren Film zu, jede Seite höchstens einem', () => {
    expect(filmForPage('palace')?.id).toBe('palast')
    expect(filmForPage('backup')?.id).toBe('sicherung')
    expect(filmForPage('sync')?.id).toBe('sicherung')
    expect(filmForPage('nirgends')).toBeUndefined()
    const seiten = GUIDE_FILMS.flatMap((f) => f.pages)
    expect(new Set(seiten).size).toBe(seiten.length)
  })

  it('wählt die Fassung nach Gerät — und nur eine, die es gibt', () => {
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
