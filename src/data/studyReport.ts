/** Liest die Zahlen für den Studienbericht aus der lokalen Datenbank (Ausbau Schritt 6). Nur Zählbares geht weiter. */
import type { StudyInput } from '../core/progress/studyReport.ts'
import { db } from './db.ts'
import { loadOwnRetentionData } from './ownRetention.ts'

export async function loadStudyInput(now: number): Promise<StudyInput> {
  const [sessions, events, benchmarks, own] = await Promise.all([
    db.sessions.toArray().catch(() => []),
    db.events.toArray().catch(() => []),
    db.benchmarks.toArray().catch(() => []),
    loadOwnRetentionData().catch(() => ({ starts: [], events: [] })),
  ])
  return {
    sessions: sessions.map((session) => ({
      day: session.day,
      startedAt: session.startedAt,
      ...(session.endedAt === undefined ? {} : { endedAt: session.endedAt }),
      completed: session.completed,
    })),
    answers: events
      .filter((event) => event.kind === 'answered' && typeof event.correct === 'boolean')
      .map((event) => ({ module: event.module ?? event.moduleId, correct: event.correct === true })),
    benchmarks: benchmarks.map((benchmark) => ({
      day: benchmark.day,
      ordinal: benchmark.ordinal,
      total: benchmark.total,
      ...(benchmark.immediate === undefined ? {} : { immediate: benchmark.immediate }),
      ...(benchmark.after20Minutes === undefined ? {} : { after20Minutes: benchmark.after20Minutes }),
      ...(benchmark.nextDay === undefined ? {} : { nextDay: benchmark.nextDay }),
      completed: benchmark.completed,
      ...(benchmark.abandoned === undefined ? {} : { abandoned: benchmark.abandoned }),
    })),
    own,
    now,
  }
}
