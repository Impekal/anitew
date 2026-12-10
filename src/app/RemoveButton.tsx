import { useEffect, useState } from 'react'

/**
 * Entfernen mit Rückfrage (Durchgang 10.12.2026).
 *
 * Eine Erinnerung oder eine eigene Karte war mit einem einzigen Fehlgriff weg, samt ihrem
 * Wiederholungsverlauf. Der erste Tipp fragt jetzt nach, der zweite entfernt. Wer nichts tut,
 * bekommt nach ein paar Sekunden den ruhigen Knopf zurück.
 */
const ASK: Record<string, string> = {
  de: 'Wirklich entfernen?', en: 'Really remove?', fr: 'Vraiment retirer ?',
  es: '¿Quitar de verdad?', it: 'Rimuovere davvero?', pt: 'Remover mesmo?',
}

export function RemoveButton({ label, className = 'quiet', onRemove }: { label: string; className?: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false)
  useEffect(() => {
    if (!asking) return
    const timer = window.setTimeout(() => setAsking(false), 6_000)
    return () => window.clearTimeout(timer)
  }, [asking])
  return (
    <button
      type="button"
      className={asking ? `${className} remove-asking` : className}
      onBlur={() => setAsking(false)}
      onClick={() => {
        if (asking) onRemove()
        else setAsking(true)
      }}
    >
      {asking ? (ASK[document.documentElement.lang.slice(0, 2)] ?? ASK.en) : label}
    </button>
  )
}
