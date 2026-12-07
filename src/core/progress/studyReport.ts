/**
 * Studienbericht (Ausbau Schritt 6, 7.12.2026) – die Datei, die eine Teilnehmerin oder ein Teilnehmer
 * eines Pilots **bewusst** speichert und der Studienleitung gibt. Plan: `docs/STUDIENPLAN.md`.
 *
 * Enthalten ist nur, was die Auswertung braucht, und alles **aggregiert**:
 *  - Teilnahme: Trainingstage, Einheiten, Abstände der Rückkehrtage in Tagen (keine Kalenderdaten).
 *  - Trainingsdauer: Minuten gesamt und je Trainingstag, Antworten je Übung (nur Zählwerte).
 *  - Abrufergebnisse: Benchmark (Anzahl richtig je Abstand, Tag relativ zum ersten Training) und
 *    eigener Stoff nach 7/30 Tagen (frei/Hinweis/Lösung/nicht erinnert, getrennt nach Namen/Karten).
 *
 * Nie enthalten: Wörter, Namen, Antworten, Erinnerungstexte, Item-Kennungen, Kalenderdaten,
 * Schlüssel, OAuth-Zugänge, Fotos. Die Funktion bekommt nur Zahlen herein – was sie nicht sieht,
 * kann sie nicht hinausgeben. Ein Test füttert sie trotzdem mit echten Namen und sucht sie im Ergebnis.
 */
import { type Checkpoint, type OwnKind, type AnswerEvent, type ItemStart, retentionAt } from './ownRetention.ts'

export const STUDY_SCHEMA = 'anitew-study-1'
/** Pilot-Kennung, die die Studienleitung vergibt – kurz, ohne Namen; alles andere wird verworfen. */
export const PILOT_CODE = /^[A-Z0-9-]{3,16}$/

export function cleanPilotCode(value: string): string | undefined {
  const code = value.trim().toUpperCase()
  return PILOT_CODE.test(code) ? code : undefined
}

export interface StudySession {
  readonly day: string
  readonly startedAt: number
  readonly endedAt?: number
  readonly completed: boolean
}
export interface StudyBenchmark {
  readonly day: string
  readonly ordinal: number
  readonly total: number
  readonly immediate?: number
  readonly after20Minutes?: number
  readonly nextDay?: number
  readonly completed: boolean
  readonly abandoned?: boolean
}
export interface StudyInput {
  readonly sessions: readonly StudySession[]
  /** Nur Modul und richtig/falsch jeder Antwort. */
  readonly answers: readonly { readonly module: string; readonly correct: boolean }[]
  readonly benchmarks: readonly StudyBenchmark[]
  readonly own: { readonly starts: readonly ItemStart[]; readonly events: readonly AnswerEvent[] }
  readonly now: number
}

const DAY_MS = 86_400_000
const dayNumber = (day: string): number | undefined => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day)
  return match === null ? undefined : Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / DAY_MS)
}
const round1 = (value: number) => Math.round(value * 10) / 10
/** Eine Einheit zählt höchstens eine Stunde – eine offen gelassene App ist kein Training. */
const MAX_SESSION_MINUTES = 60

export function buildStudyReport(input: StudyInput, pilotCode?: string) {
  const completed = input.sessions.filter((session) => session.completed)
  const days = [...new Set(completed.map((session) => session.day))].sort()
  const first = days[0] === undefined ? undefined : dayNumber(days[0])
  const offset = (day: string) => {
    const value = dayNumber(day)
    return first === undefined || value === undefined ? undefined : value - first
  }
  const minutes = completed.reduce((sum, session) => {
    if (session.endedAt === undefined || session.endedAt <= session.startedAt) return sum
    return sum + Math.min(MAX_SESSION_MINUTES, (session.endedAt - session.startedAt) / 60_000)
  }, 0)
  const byModule = new Map<string, { answered: number; correct: number }>()
  for (const answer of input.answers) {
    const entry = byModule.get(answer.module) ?? { answered: 0, correct: 0 }
    entry.answered++
    if (answer.correct) entry.correct++
    byModule.set(answer.module, entry)
  }
  const own = (checkpoint: Checkpoint, kind: OwnKind) => {
    const { from: _from, to: _to, ...counts } = retentionAt(checkpoint, kind, input.own.starts, input.own.events, input.now)
    return counts
  }
  const lastDay = days.at(-1)
  return {
    schema: STUDY_SCHEMA,
    ...(pilotCode === undefined ? {} : { pilotCode }),
    participation: {
      trainingDays: days.length,
      completedSessions: completed.length,
      startedSessions: input.sessions.length,
      returnDayOffsets: days.slice(1).map(offset).filter((value): value is number => value !== undefined),
      ...(lastDay === undefined ? {} : { spanDays: (offset(lastDay) ?? 0) + 1 }),
    },
    trainingTime: {
      totalMinutes: round1(minutes),
      ...(days.length === 0 ? {} : { minutesPerTrainingDay: round1(minutes / days.length) }),
      answersByModule: Object.fromEntries([...byModule.entries()].sort(([a], [b]) => a.localeCompare(b))),
    },
    recall: {
      benchmark: input.benchmarks
        .filter((benchmark) => benchmark.completed)
        .sort((a, b) => a.ordinal - b.ordinal)
        .map((benchmark) => ({
          ordinal: benchmark.ordinal,
          // Die ersten beiden gelten als Eichung (D-006) – die Auswertung soll das sehen, nicht raten.
          calibration: benchmark.ordinal <= 2,
          valid: benchmark.abandoned !== true,
          ...(offset(benchmark.day) === undefined ? {} : { dayOffset: offset(benchmark.day) }),
          total: benchmark.total,
          ...(benchmark.immediate === undefined ? {} : { immediate: benchmark.immediate }),
          ...(benchmark.after20Minutes === undefined ? {} : { after20Minutes: benchmark.after20Minutes }),
          ...(benchmark.nextDay === undefined ? {} : { nextDay: benchmark.nextDay }),
        })),
      ownMaterial: {
        after7Days: { names: own(7, 'names'), cards: own(7, 'cards') },
        after30Days: { names: own(30, 'names'), cards: own(30, 'cards') },
      },
    },
    privacy: {
      includesWordsOrNames: false,
      includesAnswerContent: false,
      includesMemoryContent: false,
      includesItemIds: false,
      includesCalendarDates: false,
      includesPhotos: false,
      includesApiKeys: false,
      includesOauthTokens: false,
      uploadedAutomatically: false,
    },
  }
}
export type StudyReport = ReturnType<typeof buildStudyReport>
