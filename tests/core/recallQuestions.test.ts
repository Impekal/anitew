import { describe, expect, it } from 'vitest'

import { MAX_SIDE_LENGTH } from '../../src/core/index.ts'
import { MAX_QUESTIONS, keyOf, readList, suggestRecallQuestions } from '../../src/core/content/recallQuestions.ts'

/** Ausbau Schritt 2 (Nutzer 4.12.2026): aus eingefügtem Text wenige Abruffragen – lokal, ohne KI. */
describe('Abruffragen aus Text', () => {
  it('eine Gliederung wird zu Fragen nach der Reihenfolge', () => {
    const questions = suggestRecallQuestions('Vortrag Klimawandel:\n- Einleitung\n- Ursachen\n- Folgen\n- Ausblick', 'de')
    expect(questions.map((q) => [q.prompt, q.answer])).toEqual([
      ['Vortrag Klimawandel: Was ist der erste Punkt?', 'Einleitung'],
      ['Vortrag Klimawandel: Was kommt nach „Einleitung“?', 'Ursachen'],
      ['Vortrag Klimawandel: Was kommt nach „Ursachen“?', 'Folgen'],
      ['Vortrag Klimawandel: Was kommt nach „Folgen“?', 'Ausblick'],
    ])
    expect(questions.every((q) => q.kind === 'list')).toBe(true)
  })

  it('erkennt nummerierte Listen und Listen ohne Überschrift', () => {
    expect(readList('1. Milch\n2. Eier\n3. Brot')).toEqual({ items: ['Milch', 'Eier', 'Brot'] })
    expect(suggestRecallQuestions('Milch\nEier\nBrot', 'en')[0]?.prompt).toBe('List: What is the first point?')
  })

  it('Sätze sind keine Liste', () => {
    expect(readList('Das ist ein Satz. Und noch einer.\nZweite Zeile hier. Mehr Text.\nDritte Zeile. Ende.')).toBeUndefined()
  })

  it('Fließtext wird zu Lückensätzen – Zahl zuerst, jede Antwort steht wörtlich im Text', () => {
    const text = 'Die Berliner Mauer fiel am 9. November 1989. Der Bau begann im August 1961 auf Befehl der DDR-Führung. Insgesamt war die Grenzanlage rund 155 Kilometer lang.'
    const questions = suggestRecallQuestions(text, 'de')
    expect(questions.map((q) => [q.prompt, q.answer])).toEqual([
      ['Die Berliner Mauer fiel am 9. November …', '1989'],
      ['Der Bau begann im August … auf Befehl der DDR-Führung.', '1961'],
      ['Insgesamt war die Grenzanlage rund … Kilometer lang.', '155'],
    ])
    for (const q of questions) expect(text).toContain(q.answer)
  })

  it('ohne Zahl: im Deutschen ein Substantiv mitten im Satz, nie das erste Wort', () => {
    expect(keyOf('Die Hauptstadt von Frankreich ist seit langem Paris.', 'de')).toBe('Frankreich')
    expect(keyOf('Photosynthesis takes place in the chloroplasts of plant cells.', 'en')).toBe('Photosynthesis')
  })

  it('bleibt kurz und wenig: höchstens acht Fragen, keine Seite länger als eine Karte', () => {
    const long = Array.from({ length: 20 }, (_, index) => `Punkt ${index + 1} ist ein wichtiger Abschnitt mit dem Begriff Thema${index} darin.`).join(' ')
    const questions = suggestRecallQuestions(long, 'de')
    expect(questions.length).toBeLessThanOrEqual(MAX_QUESTIONS)
    for (const q of questions) expect(q.prompt.length).toBeLessThanOrEqual(MAX_SIDE_LENGTH)
  })

  it('aus nichts wird nichts', () => {
    expect(suggestRecallQuestions('', 'de')).toEqual([])
    expect(suggestRecallQuestions('kurz', 'de')).toEqual([])
  })
})
