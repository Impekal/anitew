/** Wohin die Karte der Einführung rückt und wohin ihr Pfeil zeigt (Nutzer 13.12.2026, wie Ganewa). */
interface Box { left: number; top: number; width: number; height: number }
const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value))

export function cardPlace(target: Box, view: { width: number; height: number }, card: { width: number; height: number }):
  { side: 'below' | 'above' | 'right'; left: number; top: number; width: number } {
  const width = Math.min(card.width, view.width - 28)
  const centerX = target.left + target.width / 2
  const left = Math.round(clamp(centerX - width / 2, 14, view.width - width - 14))
  const room = { below: view.height - (target.top + target.height) - 18, above: target.top - 18 }
  const narrowTall = view.width >= 900 && target.width < view.width * 0.35 && target.height > view.height * 0.3
  if ((narrowTall || (room.below < card.height && room.above < card.height)) && target.left + target.width + 18 + width <= view.width - 14) {
    return { side: 'right', left: Math.round(target.left + target.width + 18), top: Math.round(clamp(target.top + target.height / 2 - card.height / 2, 14, view.height - card.height - 14)), width }
  }
  if (room.below >= card.height || room.below >= room.above) {
    return { side: 'below', left, top: Math.round(Math.min(view.height - card.height - 14, target.top + target.height + 18)), width }
  }
  return { side: 'above', left, top: Math.round(Math.max(14, target.top - 18 - card.height)), width }
}

/** Wo die Spitze am Kartenrand sitzt: auf die Mitte des Ziels, aber nie in den runden Ecken. */
export function arrowOffset(targetCenter: number, cardStart: number, cardSize: number, margin = 28): number {
  return Math.round(clamp(targetCenter - cardStart, margin, cardSize - margin))
}
