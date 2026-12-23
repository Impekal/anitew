import { useEffect, useState } from 'react'

import {
  type DayKey,
  type Platform,
  type MemoryGraph,
  composeMemoryPool,
  createMemoryGraph,
  memorySubjectOf,
  selectDue,
} from '../core/index.ts'
import { loadDue } from '../data/items.ts'
import { MEMORY_VISITED_KEY, loadMemoryGraph } from '../data/memoryStore.ts'
import type { Dictionary } from '../i18n/index.ts'
import { MemoryConstellation } from './MemoryConstellation.tsx'

/**
 * Der Blick auf heute (V2: Today-Experience) — zwei Zeilen, beide wahr,
 * beide nur da, wenn sie etwas zu sagen haben (D-011/G-2):
 *
 * - Wie viele **Wiedersehen** heute fällig sind, gezählt vom bestehenden
 *   Wiederholungsplan (FSRS) — keine zweite Rechnung, dieselbe Auswahl,
 *   die auch die Einheit trifft.
 * - Welche **Erinnerung** gerade am schwächsten steht. Der Satz dazu
 *   beschreibt den Mechanismus (Missionen üben Schwaches zuerst), nicht
 *   eine Vorhersage über diese eine Einheit — versprochen wird nur, was
 *   die Auswahl wirklich tut.
 *
 * K5 ergänzt genau eine weitere Tatsachenzeile: den längsten tatsächlich
 * korrekt beantworteten Zahlenabruf aus dem append-only Antwortprotokoll.
 * Der Datenpfad wird erst hier dynamisch geladen; ohne belegten Treffer wird
 * nichts angezeigt. Kein rekonstruierter Altwert, kein Score.
 */
export function TodayLine({
  platform,
  dictionary,
  training,
  today,
  onOpenMemories,
  duration,
  refreshKey,
}: {
  platform: Platform
  dictionary: Dictionary
  training: string
  today: DayKey
  onOpenMemories: () => void
  duration: string
  refreshKey: number
}) {
  const texts = dictionary.today

  const [tracked, setTracked] = useState(0)
  const [due, setDue] = useState<number | undefined>(undefined)
  const [weakest, setWeakest] = useState<string | undefined>(undefined)
  const [invite, setInvite] = useState(false)
  const [graph, setGraph] = useState<MemoryGraph>(createMemoryGraph())
  const [numberRecord, setNumberRecord] = useState<number | undefined>(undefined)

  useEffect(() => {
    void (async () => {
      const items = await loadDue(training)
      setTracked(items.length)
      // Dieselbe Dringlichkeits-Auswahl wie in der Einheit — ungedeckelt
      // gezählt, denn die Zeile sagt, was ansteht, nicht, was hineinpasst.
      setDue(selectDue(items, today, Number.MAX_SAFE_INTEGER).length)
      const graph = await loadMemoryGraph()
      setGraph(graph)
      const pool = composeMemoryPool(graph)
      // „Am schwächsten“ braucht einen Vergleich: Bei nur einer Person oder
      // einem Thema wäre der Satz leer (Prüfung 23.12.2026).
      const subjects = new Set(pool.map((entry) => memorySubjectOf(entry)))
      setWeakest(subjects.size >= 2 ? memorySubjectOf(pool[0] as string) : undefined)
      /*
        K5 bleibt aus dem Kaltstartpfad: Erst die sichtbare Today-Fläche lädt
        den kleinen Fakten-Bridge. Das Ergebnis ist `undefined`, wenn kein
        explizit protokollierter korrekter Zahlenabruf existiert.
      */
      const { loadLongestRecalledNumber } = await import('../data/numberRecord.ts')
      setNumberRecord((await loadLongestRecalledNumber())?.digits)
      /*
        Die Entdeckungszeile (V2-Onboarding fürs Memory-System): einmal
        sagen, dass es „Mein Gedächtnis" gibt — solange dort nichts liegt
        und die Seite nie geöffnet wurde. Wer sie gesehen hat oder etwas
        gemerkt hat, liest den Satz nie wieder (D-011/G-2).
      */
      if (graph.nodes.length === 0) {
        const visited = await platform.settings
          .read<boolean>(MEMORY_VISITED_KEY)
          .catch(() => undefined)
        setInvite(visited !== true)
      } else {
        setInvite(false)
      }
    })().catch(() => undefined)
  }, [platform, training, today, refreshKey])

  const showDue = tracked > 0 && due !== undefined
  const numberRecordText =
    numberRecord === undefined
      ? undefined
      : texts.numberRecord.replace('{digits}', String(numberRecord))
  return (
    <section className={refreshKey > 0 ? 'today today-resolved' : 'today'} aria-label={texts.heading}>
      {/*
        Überschrift und Konstellation sind zusammen ein Weg, kein Bild
        (Gerätebefund 02.09.: „das sollte anklickbar sein, dann landet man in
        Ma mémoire wie auch über Core").

        Der Weg dorthin war längst verdrahtet — `onOpenMemories` öffnete
        bisher nur den kleinen Einladungsknopf weiter unten, den es nur beim
        ersten Mal gibt. Wer sein System schon hat, sah es an und kam nicht
        hinein. Ein Knopf statt zweier Absätze; die Beschriftung sagt, wohin
        er führt, damit auch eine Vorlesehilfe es ansagt.

        Ohne eigenen Vorrat an Bewegung: Der Knopf ist ein Rahmen um das, was
        ohnehin dasteht.
      */}
      {graph.nodes.length > 0 ? (
        <button
          type="button"
          className="today-system-open"
          onClick={onOpenMemories}
          aria-label={`${texts.systemHeading} — ${texts.inviteOpen}`}
        >
          <span className="today-system">{texts.systemHeading}</span>
          <MemoryConstellation graph={graph} />
        </button>
      ) : (
        <p className="today-system">{texts.systemHeading}</p>
      )}
      <div className="today-mission">
        <p className="today-mission-label">{texts.missionHeading}</p>
        <p className="today-duration">{texts.duration.replace('{duration}', duration)}</p>
      </div>
      {showDue && (
        <p className="today-line today-due">
          {due === 0
            ? texts.dueNone
            : due === 1
              ? texts.dueOne
              : texts.dueMany.replace('{n}', String(due))}
        </p>
      )}
      {weakest !== undefined && (
        <p className="today-line today-memory">{texts.weakest.replace('{label}', weakest)}</p>
      )}
      {numberRecordText !== undefined && (
        <p className="today-line" data-testid="number-record">{numberRecordText}</p>
      )}
      {!showDue && weakest === undefined && <p className="today-line">{texts.quietMission}</p>}
      {invite && (
        <div className="today-invite">
          <p className="today-line">{texts.invite}</p>
          <button type="button" className="quiet today-invite-open" onClick={onOpenMemories}>
            {texts.inviteOpen}
          </button>
        </div>
      )}
    </section>
  )
}
