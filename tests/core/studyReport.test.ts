import { describe, expect, it } from 'vitest'

import { buildStudyReport, cleanPilotCode, type StudyInput } from '../../src/core/progress/studyReport.ts'

const DAY = 86_400_000
const t0 = Date.UTC(2026, 10, 2, 9)
const nameItem = 'memory:de:Rote Brille · Madrid\u001eLena Schmidt\u001dperson:lena schmidt\u001dperson:lena schmidt'
const cardItem = 'facts:de:Hauptstadt von Australien?\u001eCanberra'

const input: StudyInput = {
  sessions: [
    { day: '2026-11-02', startedAt: t0, endedAt: t0 + 5 * 60_000, completed: true },
    { day: '2026-11-02', startedAt: t0 + 3600_000, endedAt: t0 + 3600_000 + 3 * 60_000, completed: true },
    { day: '2026-11-05', startedAt: t0 + 3 * DAY, endedAt: t0 + 3 * DAY + 4 * 3600_000, completed: true }, // offen gelassen
    { day: '2026-11-09', startedAt: t0 + 7 * DAY, endedAt: t0 + 7 * DAY + 2 * 60_000, completed: true },
    { day: '2026-11-10', startedAt: t0 + 8 * DAY, completed: false },
  ],
  answers: [
    { module: 'memory', correct: true },
    { module: 'memory', correct: false },
    { module: 'facts', correct: true },
  ],
  benchmarks: [
    { day: '2026-11-02', ordinal: 1, total: 20, immediate: 9, after20Minutes: 7, nextDay: 6, completed: true },
    { day: '2026-11-09', ordinal: 3, total: 20, immediate: 12, completed: true, abandoned: true },
    { day: '2026-11-10', ordinal: 4, total: 20, completed: false },
  ],
  own: {
    starts: [
      { itemId: nameItem, createdAt: t0 },
      { itemId: cardItem, createdAt: t0 },
    ],
    events: [
      { itemId: nameItem, at: t0 + 2 * DAY, correct: true, stage: 'free' },
      { itemId: nameItem, at: t0 + 7 * DAY + 3600_000, correct: true, stage: 'hint' },
      { itemId: cardItem, at: t0 + 8 * DAY, correct: true, stage: 'free' },
    ],
  },
  now: t0 + 20 * DAY,
}

describe('Studienbericht (Ausbau Schritt 6)', () => {
  const report = buildStudyReport(input, 'P-017')

  it('zählt Teilnahme in Tagesabständen, ohne Kalenderdaten', () => {
    expect(report.participation).toEqual({
      trainingDays: 3,
      completedSessions: 4,
      startedSessions: 5,
      returnDayOffsets: [3, 7],
      spanDays: 8,
    })
  })

  it('rechnet Trainingsminuten und kappt eine offen gelassene Einheit bei 60 Minuten', () => {
    // 5 + 3 + 60 (statt 240) + 2
    expect(report.trainingTime.totalMinutes).toBe(70)
    expect(report.trainingTime.minutesPerTrainingDay).toBe(23.3)
    expect(report.trainingTime.answersByModule).toEqual({ facts: { answered: 1, correct: 1 }, memory: { answered: 2, correct: 1 } })
  })

  it('gibt Benchmark-Abrufe mit Eichung und Gültigkeit aus, nur abgeschlossene', () => {
    expect(report.recall.benchmark).toEqual([
      { ordinal: 1, calibration: true, valid: true, dayOffset: 0, total: 20, immediate: 9, after20Minutes: 7, nextDay: 6 },
      { ordinal: 3, calibration: false, valid: false, dayOffset: 7, total: 20, immediate: 12 },
    ])
  })

  it('zählt eigenen Stoff nach 7 Tagen getrennt nach Namen und Karten', () => {
    expect(report.recall.ownMaterial.after7Days.names).toMatchObject({ reached: 1, checked: 1, hint: 1, free: 0 })
    expect(report.recall.ownMaterial.after7Days.cards).toMatchObject({ reached: 1, checked: 1, free: 1 })
    expect(report.recall.ownMaterial.after30Days.names).toMatchObject({ reached: 0, checked: 0 })
  })

  it('enthält keine Namen, Wörter, Antworten, Item-Kennungen oder Kalenderdaten', () => {
    const text = JSON.stringify(report)
    for (const secret of ['Lena', 'Schmidt', 'Madrid', 'Brille', 'Canberra', 'Australien', 'memory:', 'facts:', '2026-', '\u001e']) {
      expect(text).not.toContain(secret)
    }
    // Keine Zeitstempel: kein Wert in der Größenordnung eines Datums.
    expect(text).not.toMatch(/\d{12,}/)
    expect(Object.values(report.privacy).every((value) => value === false)).toBe(true)
  })

  it('nimmt nur eine kurze Pilot-Kennung an, nie einen Namen', () => {
    expect(cleanPilotCode(' p-017 ')).toBe('P-017')
    expect(cleanPilotCode('Lena Schmidt')).toBeUndefined()
    expect(cleanPilotCode('ab')).toBeUndefined()
    expect(buildStudyReport(input)).not.toHaveProperty('pilotCode')
  })
})
