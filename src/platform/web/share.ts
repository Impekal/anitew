/**
 * „Fortschritt anonym teilen“ – der Draht der App (9.12.2026). Was ein Beitrag ist, steht in
 * `core/share/contribution.ts`; gesendet wird nur, was dort herauskommt.
 *
 * Höchstens ein Mal je Zeitpunkt: Der Zeitpunkt wird **vor** dem Senden als gesendet vermerkt. Kommt
 * danach keine Antwort, bleibt es dabei – lieber geht ein Beitrag verloren, als dass jemand doppelt
 * zählt. Damit ein Funkloch nicht der Normalfall dafür wird, fragt die App vorher ohne Daten, ob der
 * Server überhaupt da ist. Nur wenn er ausdrücklich ablehnt, gilt der Beitrag wieder als offen.
 */
import {
  type Contribution, contributionsOf, mergeSent, readSent, SHARE_ON, SHARE_PATH, SHARE_SENT,
} from '../../core/share/contribution.ts'
import type { SettingsStore } from '../../core/ports.ts'
import { loadRuns } from '../../data/benchmark.ts'
import { db } from '../../data/db.ts'

/** Was dieses Gerät beitragen könnte – ob schon gesendet oder nicht. */
export async function loadContributions(): Promise<Contribution[]> {
  const [runs, sessions] = await Promise.all([loadRuns(), db.sessions.toArray().catch(() => [])])
  return contributionsOf(runs, sessions.filter((session) => session.completed).map((session) => session.day))
}

async function post(init?: RequestInit): Promise<{ status: number; ok: boolean }> {
  const response = await fetch(SHARE_PATH, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', ...init })
  const body = (await response.json().catch(() => ({}))) as { ok?: unknown }
  return { status: response.status, ok: response.ok && body.ok === true }
}

async function send(settings: SettingsStore): Promise<void> {
  const sent = readSent(await settings.read(SHARE_SENT))
  const due = (await loadContributions()).filter((packet) => !sent.includes(packet.wochen))
  if (due.length === 0 || !(await post()).ok) return
  for (const packet of due) {
    // Vor jedem Beitrag noch einmal: Wer gerade ausgeschaltet hat, hat ausgeschaltet.
    if ((await settings.read(SHARE_ON)) !== true) return
    const before = readSent(await settings.read(SHARE_SENT))
    if (before.includes(packet.wochen)) continue
    await settings.write(SHARE_SENT, mergeSent(before, [packet.wochen]))
    const answer = await post({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(packet) })
    if (!answer.ok && answer.status >= 400) {
      await settings.write(SHARE_SENT, before)
      return
    }
  }
}

/** Beim Öffnen der App, und nur wenn eingeschaltet. Zwei offene Fenster senden nicht doppelt. */
export async function sendDueContributions(settings: SettingsStore): Promise<void> {
  if ((await settings.read(SHARE_ON)) !== true) return
  try {
    if (navigator.locks === undefined) await send(settings)
    else await navigator.locks.request('anitew-share', () => send(settings))
  } catch { /* ohne Netz: beim nächsten Öffnen */ }
}
