/**
 * Kleine Statistik für die Pilotauswertung (docs/STUDIENPLAN.md §7 und §9), ohne fremde Pakete.
 *
 * Geeicht in tests/core/pilotStats.test.ts an bekannten Tabellenwerten: t-Quantile, Normalquantile,
 * eine von Hand nachgerechnete Regression und die G*Power-Fallzahl 64 je Gruppe für d = 0,5.
 */

/** ln Γ(x), Lanczos (g = 7, 9 Koeffizienten). */
function logGamma(x: number): number {
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x)
  const z = x - 1
  let a = c[0] as number
  const t = z + 7.5
  for (let i = 1; i < 9; i++) a += (c[i] as number) / (z + i)
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a)
}

/** Kettenbruch der unvollständigen Betafunktion (Lentz). */
function betaFraction(a: number, b: number, x: number): number {
  const tiny = 1e-300
  let c = 1
  let d = 1 - ((a + b) * x) / (a + 1)
  if (Math.abs(d) < tiny) d = tiny
  d = 1 / d
  let h = d
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2))
    d = 1 + aa * d
    if (Math.abs(d) < tiny) d = tiny
    c = 1 + aa / c
    if (Math.abs(c) < tiny) c = tiny
    d = 1 / d
    h *= d * c
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1))
    d = 1 + aa * d
    if (Math.abs(d) < tiny) d = tiny
    c = 1 + aa / c
    if (Math.abs(c) < tiny) c = tiny
    d = 1 / d
    const step = d * c
    h *= step
    if (Math.abs(step - 1) < 1e-14) break
  }
  return h
}

/** Regularisierte unvollständige Betafunktion I_x(a, b). */
export function incompleteBeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x))
  return x < (a + 1) / (a + b + 2) ? (front * betaFraction(a, b, x)) / a : 1 - (front * betaFraction(b, a, 1 - x)) / b
}

/** Zweiseitiger p-Wert eines t-Werts. */
export const tTwoSided = (t: number, df: number) => incompleteBeta(df / (df + t * t), df / 2, 0.5)

/** Quantil der t-Verteilung (p > 0,5), per Halbierung. */
export function tQuantile(p: number, df: number): number {
  const target = 2 * (1 - p)
  let low = 0
  let high = 1000
  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2
    if (tTwoSided(mid, df) > target) low = mid
    else high = mid
  }
  return (low + high) / 2
}

/** Quantil der Standardnormalverteilung (Acklam, Fehler < 1,2e-9). */
export function normalQuantile(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239]
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572]
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783]
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416]
  const [a0, a1, a2, a3, a4, a5] = a as [number, number, number, number, number, number]
  const [b0, b1, b2, b3, b4] = b as [number, number, number, number, number]
  const [c0, c1, c2, c3, c4, c5] = c as [number, number, number, number, number, number]
  const [d0, d1, d2, d3] = d as [number, number, number, number]
  if (p < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(p))
    return (((((c0 * q + c1) * q + c2) * q + c3) * q + c4) * q + c5) / ((((d0 * q + d1) * q + d2) * q + d3) * q + 1)
  }
  if (p > 1 - 0.02425) return -normalQuantile(1 - p)
  const q = p - 0.5
  const r = q * q
  return ((((((a0 * r + a1) * r + a2) * r + a3) * r + a4) * r + a5) * q) / (((((b0 * r + b1) * r + b2) * r + b3) * r + b4) * r + 1)
}

/** Löst A·x = b (Gauß mit Spaltenpivot); gibt auch die Inverse zurück. */
function invert(matrix: number[][]): number[][] | undefined {
  const n = matrix.length
  const m = matrix.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))])
  for (let col = 0; col < n; col++) {
    let pivot = col
    for (let row = col + 1; row < n; row++) if (Math.abs(m[row]![col]!) > Math.abs(m[pivot]![col]!)) pivot = row
    if (Math.abs(m[pivot]![col]!) < 1e-12) return undefined
    ;[m[col], m[pivot]] = [m[pivot]!, m[col]!]
    const lead = m[col]![col]!
    for (let j = 0; j < 2 * n; j++) m[col]![j]! /= lead
    for (let row = 0; row < n; row++) {
      if (row === col) continue
      const factor = m[row]![col]!
      if (factor === 0) continue
      for (let j = 0; j < 2 * n; j++) m[row]![j]! -= factor * m[col]![j]!
    }
  }
  return m.map((row) => row.slice(n))
}

export interface Regression {
  readonly coefficients: readonly number[]
  readonly standardErrors: readonly number[]
  readonly df: number
  readonly residualSd: number
}

/** Kleinste Quadrate: y = X·β + e. X enthält die Einserspalte selbst. */
export function ols(x: readonly (readonly number[])[], y: readonly number[]): Regression | undefined {
  const n = y.length
  const p = x[0]?.length ?? 0
  if (n <= p || p === 0) return undefined
  const xtx = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => x.reduce((sum, row) => sum + row[i]! * row[j]!, 0)))
  const inverse = invert(xtx)
  if (inverse === undefined) return undefined
  const xty = Array.from({ length: p }, (_, i) => x.reduce((sum, row, k) => sum + row[i]! * y[k]!, 0))
  const beta = inverse.map((row) => row.reduce((sum, value, j) => sum + value * xty[j]!, 0))
  const sse = x.reduce((sum, row, k) => sum + (y[k]! - row.reduce((s, value, j) => s + value * beta[j]!, 0)) ** 2, 0)
  const df = n - p
  const sigma2 = sse / df
  return { coefficients: beta, standardErrors: inverse.map((row, i) => Math.sqrt(sigma2 * row[i]!)), df, residualSd: Math.sqrt(sigma2) }
}

export const mean = (values: readonly number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
export function sd(values: readonly number[]): number {
  const m = mean(values)
  return Math.sqrt(values.reduce((sum, value) => sum + (value - m) ** 2, 0) / (values.length - 1))
}
/** Gepoolte Standardabweichung zweier Gruppen. */
export function pooledSd(a: readonly number[], b: readonly number[]): number {
  return Math.sqrt(((a.length - 1) * sd(a) ** 2 + (b.length - 1) * sd(b) ** 2) / (a.length + b.length - 2))
}
/** Pearson-Korrelation. */
export function correlation(a: readonly number[], b: readonly number[]): number {
  const ma = mean(a)
  const mb = mean(b)
  let sab = 0
  let saa = 0
  let sbb = 0
  a.forEach((value, i) => {
    sab += (value - ma) * (b[i]! - mb)
    saa += (value - ma) ** 2
    sbb += (b[i]! - mb) ** 2
  })
  return sab / Math.sqrt(saa * sbb)
}

/** Holm-Korrektur: angepasste p-Werte in der Eingabereihenfolge. */
export function holm(pValues: readonly number[]): number[] {
  const order = pValues.map((p, i) => ({ p, i })).sort((a, b) => a.p - b.p)
  const adjusted = new Array<number>(pValues.length)
  let running = 0
  order.forEach(({ p, i }, rank) => {
    running = Math.max(running, Math.min(1, (pValues.length - rank) * p))
    adjusted[i] = running
  })
  return adjusted
}

/**
 * Fallzahl je Gruppe für zwei Gruppen (zweiseitig), mit Vortest als Kovariate (Faktor 1 − r²)
 * und Abbrüchen. Korrekturglied z²/4 nach Guenther, damit es zur t-basierten Rechnung (G*Power)
 * passt: d = 0,5, α = 0,05, Power 0,8, r = 0 ergibt 64.
 */
export function sampleSizePerGroup(options: { d: number; alpha?: number; power?: number; r?: number; dropout?: number }) {
  const alpha = options.alpha ?? 0.05
  const power = options.power ?? 0.8
  const r = options.r ?? 0
  const dropout = options.dropout ?? 0
  const za = normalQuantile(1 - alpha / 2)
  const zb = normalQuantile(power)
  const analysed = Math.ceil((2 * (za + zb) ** 2 * (1 - r * r)) / options.d ** 2 + (za * za) / 4)
  return { analysed, recruited: Math.ceil(analysed / (1 - dropout)) }
}
