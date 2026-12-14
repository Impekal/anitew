/**
 * „Fortschritt anonym teilen“ (Nutzer 9.12.2026: „Da können wir nach und nach messen mit der
 * Progression von Nutzern“, „und anonym“, „CEO kann das natürlich zurücksetzen/löschen“).
 *
 * Derselbe Code in der App und im Worker (wie `support/campaign.ts`): was gesendet werden darf,
 * was der Server annimmt, wie er zählt und was die Verwaltung davon sieht.
 *
 * Ein Beitrag sind **genau vier Zahlen** – Zeitpunkt, am Anfang, jetzt, Trainingsgruppe. Keine
 * Kennung, kein Datum, nichts, womit zwei Beiträge derselben Person zusammenfänden. Der Server
 * rechnet sie in Summen ein und behält den einzelnen Beitrag nicht.
 *
 * Auch Summen können verraten: Wer weiß, dass zwischen zwei Blicken genau eine Person beigetragen
 * hat, liest sie aus der Differenz ab. Deshalb sieht die Verwaltung nie den laufenden Stand,
 * sondern einen **freigegebenen**, der erst ab 20 Beiträgen entsteht und sich nur in Schritten von
 * mindestens 10 ändert – auch je Trainingsgruppe.
 *
 * Was das Ergebnis ist und was nicht: eine Veränderung bei Menschen, die teilen. Ohne
 * Vergleichsgruppe ist es kein Nachweis, dass ANITEW die Ursache ist.
 */
import { type BenchmarkRun, isComplete } from '../benchmark/plan.ts'
import { CALIBRATION_RUNS } from '../benchmark/progress.ts'

export const SHARE_PATH = '/api/fortschritt'
export const SHARE_WORDS = 20
export const RELEASE_MIN = 20
export const RELEASE_STEP = 10

export const MILESTONES = [4, 12] as const
export type Milestone = (typeof MILESTONES)[number]
/** Trainingstage pro Woche: unter 3, 3 bis 4, 5 und mehr. */
export const GROUPS = [0, 1, 2] as const
export type Group = (typeof GROUPS)[number]

/**
 * Tage nach der ersten Messung, in denen eine Messung als „nach etwa 4/12 Wochen“ zählt. Mit Ende:
 * Eine Messung nach vierzig Wochen wäre unter „12 Wochen“ eine falsche Auskunft.
 */
const WINDOW: Record<Milestone, readonly [number, number]> = { 4: [28, 70], 12: [84, 140] }

export interface Contribution {
  readonly wochen: Milestone
  /** Mittel der ersten beiden Messungen, 0–20 in halben Wörtern. */
  readonly anfang: number
  /** Behaltene Wörter am Folgetag, 0–20. */
  readonly jetzt: number
  readonly training: Group
}

const DAY_MS = 86_400_000
function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS)
}

/** Gerundete Trainingstage pro Woche zwischen zwei Messungen – als eine von drei groben Gruppen. */
function trainingGroup(days: readonly string[], from: number, to: number): Group {
  const trained = new Set(days.map(dayNumber).filter((day) => day >= from && day < to)).size
  const perWeek = Math.round((trained * 7) / (to - from))
  return perWeek < 3 ? 0 : perWeek < 5 ? 1 : 2
}

/** Was aus den Messungen dieses Geräts beigetragen werden könnte – höchstens ein Beitrag je Zeitpunkt. */
export function contributionsOf(runs: readonly BenchmarkRun[], trainedDays: readonly string[]): Contribution[] {
  const complete = runs.filter(isComplete).sort((a, b) => a.ordinal - b.ordinal)
  const first = complete[0]
  if (first === undefined || complete.length <= CALIBRATION_RUNS) return []
  if (complete.some((run) => run.total !== SHARE_WORDS)) return []
  const start = dayNumber(first.day)
  const anfang = complete.slice(0, CALIBRATION_RUNS).reduce((sum, run) => sum + (run.nextDay ?? 0), 0) / CALIBRATION_RUNS
  const result: Contribution[] = []
  for (const wochen of MILESTONES) {
    const [from, until] = WINDOW[wochen]
    // Immer die **erste** Messung im Fenster, nie die beste.
    const run = complete.slice(CALIBRATION_RUNS).find((candidate) => {
      const offset = dayNumber(candidate.day) - start
      return offset >= from && offset < until
    })
    if (run === undefined) continue
    const packet = readContribution({
      wochen, anfang, jetzt: run.nextDay ?? 0, training: trainingGroup(trainedDays, start, dayNumber(run.day)),
    })
    if (packet !== null) result.push(packet)
  }
  return result
}

/** Genau vier gültige Zahlen – oder nichts. Ein Feld zu viel wird abgelehnt, nicht überlesen. */
export function readContribution(value: unknown): Contribution | null {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null
  const d = value as Record<string, unknown>
  if (Object.keys(d).sort().join() !== 'anfang,jetzt,training,wochen') return null
  const within = (n: unknown, step: number): n is number =>
    typeof n === 'number' && n >= 0 && n <= SHARE_WORDS && Number.isInteger(n / step)
  if (!MILESTONES.includes(d.wochen as Milestone) || !GROUPS.includes(d.training as Group)) return null
  if (!within(d.anfang, 0.5) || !within(d.jetzt, 1)) return null
  return { wochen: d.wochen as Milestone, anfang: d.anfang, jetzt: d.jetzt, training: d.training as Group }
}

/* ------------------------------------------------------------------ Summen */

export interface GroupSums { readonly n: number; readonly diff: number }
export interface Sums {
  readonly n: number
  readonly anfang: number
  readonly jetzt: number
  /** Summe der quadrierten Veränderungen – für die Spanne. */
  readonly diff2: number
  readonly mehr: number
  readonly weniger: number
  readonly gruppen: readonly [GroupSums, GroupSums, GroupSums]
}
const NO_GROUPS: Sums['gruppen'] = [{ n: 0, diff: 0 }, { n: 0, diff: 0 }, { n: 0, diff: 0 }]
export const EMPTY_SUMS: Sums = { n: 0, anfang: 0, jetzt: 0, diff2: 0, mehr: 0, weniger: 0, gruppen: NO_GROUPS }

export function addTo(sums: Sums, packet: Contribution): Sums {
  const diff = packet.jetzt - packet.anfang
  return {
    n: sums.n + 1,
    anfang: sums.anfang + packet.anfang,
    jetzt: sums.jetzt + packet.jetzt,
    diff2: sums.diff2 + diff * diff,
    // Ein halbes Wort Unterschied ist „etwa gleich“: Der Anfang ist ein Mittel aus zweien.
    mehr: sums.mehr + (diff >= 1 ? 1 : 0),
    weniger: sums.weniger + (diff <= -1 ? 1 : 0),
    gruppen: sums.gruppen.map((group, index) =>
      index === packet.training ? { n: group.n + 1, diff: group.diff + diff } : group) as unknown as Sums['gruppen'],
  }
}

/** Was freigegeben ist: der Stand aller und – seltener – der nach Trainingsgruppen. */
export interface Released { readonly sums: Sums; readonly gruppen: Sums['gruppen'] | null }

/** Nach jedem Beitrag: bleibt der freigegebene Stand, oder darf er nachrücken? */
export function release(live: Sums, before: Released | null): Released | null {
  if (live.n < RELEASE_MIN || (before !== null && live.n - before.sums.n < RELEASE_STEP)) return before
  const old = before?.gruppen ?? null
  const allowed = live.gruppen.every((group, index) => {
    const added = group.n - (old?.[index]?.n ?? 0)
    return old === null ? group.n >= RELEASE_MIN : added === 0 || added >= RELEASE_STEP
  })
  return { sums: live, gruppen: allowed ? live.gruppen : old }
}

/** Was die Verwaltung sieht. `null`: noch zu wenige Beiträge – auch die Anzahl bleibt dann verborgen. */
export interface Summary {
  readonly n: number
  readonly anfang: number
  readonly jetzt: number
  readonly diff: number
  readonly von: number
  readonly bis: number
  readonly mehr: number
  readonly gleich: number
  readonly weniger: number
  readonly gruppen: readonly GroupSums[] | null
}

export function summaryOf(released: Released | null): Summary | null {
  if (released === null) return null
  const { sums } = released
  const diff = (sums.jetzt - sums.anfang) / sums.n
  const variance = Math.max(0, (sums.diff2 - sums.n * diff * diff) / (sums.n - 1))
  const half = 2 * Math.sqrt(variance / sums.n)
  return {
    n: sums.n,
    anfang: sums.anfang / sums.n,
    jetzt: sums.jetzt / sums.n,
    diff,
    von: diff - half,
    bis: diff + half,
    mehr: sums.mehr / sums.n,
    gleich: (sums.n - sums.mehr - sums.weniger) / sums.n,
    weniger: sums.weniger / sums.n,
    gruppen: released.gruppen?.map((group) => ({ n: group.n, diff: group.diff / group.n })) ?? null,
  }
}

/** Die Antwort der Verwaltung: je Zeitpunkt die Zusammenfassung, dazu wann zuletzt zurückgesetzt wurde. */
export interface SharedProgress { readonly 4: Summary | null; readonly 12: Summary | null; readonly seit: number }

/* ------------------------------------------------------------- Auf dem Gerät */

/** Die Zustimmung gilt nur für dieses Gerät – sie reist nicht mit Sicherung oder Drive. */
export const SHARE_ON = 'share.on'
/** Schon gesendete Zeitpunkte – reist mit, damit ein zweites Gerät nicht noch einmal sendet. */
export const SHARE_SENT = 'share.sent'
/** „Nicht mehr fragen“ (Häkchen, Einstellung oder Ja) – reist mit, damit ein zweites Gerät nicht wieder fragt. */
export const SHARE_ASKED = 'share.asked'

export function readSent(value: unknown): Milestone[] {
  return Array.isArray(value) ? MILESTONES.filter((milestone) => value.includes(milestone)) : []
}
/** Beim Zusammenführen zweier Stände: Was irgendwo gesendet wurde, ist gesendet. */
export function mergeSent(a: unknown, b: unknown): Milestone[] {
  return readSent([...readSent(a), ...readSent(b)])
}
