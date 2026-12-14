import { describe, expect, it } from 'vitest'

import { arrowOffset, cardPlace } from '../../src/app/guideArrow.ts'

const phone = { width: 390, height: 844 }
const card = { width: 620, height: 200 }

describe('der Pfeil der Einführung', () => {
  it('stellt die Karte unter ein Ziel oben und richtet die Spitze auf dessen Mitte', () => {
    const menu = { left: 330, top: 50, width: 44, height: 44 }
    const place = cardPlace(menu, phone, card)
    expect(place.side).toBe('below')
    expect(place.top).toBe(50 + 44 + 18)
    expect(place.width).toBe(390 - 28)
    // Das Menü sitzt ganz rechts: Die Spitze geht so weit nach rechts, wie es die runde Ecke erlaubt.
    expect(arrowOffset(352, place.left, place.width)).toBe(place.width - 28)
    // Ein Ziel in der Mitte trifft sie genau.
    expect(place.left + arrowOffset(195, place.left, place.width)).toBe(195)
  })

  it('stellt die Karte über ein Ziel unten', () => {
    const start = { left: 40, top: 700, width: 310, height: 56 }
    const place = cardPlace(start, phone, card)
    expect(place.side).toBe('above')
    expect(place.top + card.height).toBeLessThanOrEqual(700 - 18)
  })

  it('stellt die Karte neben ein schmales, hohes Element auf breitem Bildschirm', () => {
    const side = { left: 0, top: 80, width: 240, height: 700 }
    const place = cardPlace(side, { width: 1440, height: 900 }, card)
    expect(place.side).toBe('right')
    expect(place.left).toBe(240 + 18)
  })

  it('hält die Spitze aus den runden Ecken heraus', () => {
    expect(arrowOffset(0, 100, 300)).toBe(28)
    expect(arrowOffset(1000, 100, 300)).toBe(300 - 28)
    expect(arrowOffset(250, 100, 300)).toBe(150)
  })
})
