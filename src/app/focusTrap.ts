/**
 * Hält die Tastatur in einem Fenster (`aria-modal`), solange es offen ist,
 * und gibt den Fokus beim Schließen dorthin zurück, wo er vorher war.
 * Prüfung 23.12.2026: Einführung, Anleitungsvideos, Suche und Teilen-Frage
 * ließen Tab hinter den Schleier springen.
 */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'

function focusables(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (node) => node.getClientRects().length > 0 && node.closest('[aria-hidden="true"]') === null,
  )
}

export interface FocusTrapOptions {
  readonly onEscape?: () => void
  /** Erstes Ziel; sonst das erste bedienbare Element. */
  readonly initial?: () => HTMLElement | null | undefined
}

export function trapFocus(root: HTMLElement, options: FocusTrapOptions = {}): () => void {
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined
  const onKey = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && options.onEscape !== undefined) {
      event.preventDefault()
      options.onEscape()
      return
    }
    if (event.key !== 'Tab') return
    const list = focusables(root)
    if (list.length === 0) return
    const first = list[0] as HTMLElement
    const last = list[list.length - 1] as HTMLElement
    const active = document.activeElement
    if (!(active instanceof HTMLElement) || !root.contains(active)) {
      event.preventDefault()
      ;(event.shiftKey ? last : first).focus()
    } else if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }
  document.addEventListener('keydown', onKey, true)
  requestAnimationFrame(() => {
    if (root.contains(document.activeElement)) return
    ;(options.initial?.() ?? focusables(root)[0])?.focus({ preventScroll: true })
  })
  return () => {
    document.removeEventListener('keydown', onKey, true)
    if (opener !== undefined && opener.isConnected) opener.focus({ preventScroll: true })
  }
}
