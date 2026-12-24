import { useCallback, useEffect, useRef, useState } from 'react'

import {
  type BlockPlan,
  displayNumber,
  displayOf,
  entersReview,
  gradeRecall,
  isPrompted,
  leniencyFor,
  type Platform,
  promptedHits,
  promptedSetHits,
  subjectOf,
  type SessionPlan,
  splitEntries,
  splitNumberEntries,
  targetOf,
  countsAsRecalled,
  isNameCard,
  readAnswer,
  type RecallStage,
} from '../../core/index.ts'
import { recordOutcome } from '../../data/items.ts'
import { applyMemoryOutcome } from '../../data/memoryStore.ts'
import {
  markLinkTaught,
  markMajorMethodTaught,
  markPalaceTaught,
  markStoryTaught,
  markTaught,
} from '../../data/technique.ts'
import {
  type RoundResult,
  type SessionProgress,
  clearProgress,
  completeSession,
  logRecall,
  logShown,
  saveProgress,
} from '../../data/sessions.ts'

export interface RunnerState {
  plan: SessionPlan
  blockIndex: number
  block: BlockPlan | undefined
  /** Verbleibende Sekunden im laufenden Block, aufgerundet. */
  remaining: number
  /** Das Wort, das gerade gezeigt wird — nur beim Einprägen. */
  currentItem: string | undefined
  itemIndex: number
  entries: string
  /** Beim gestützten Abruf: die Antworten in der Reihenfolge der Einträge. */
  answers: string[]
  /** Beim gestützten Abruf: welcher Eintrag gerade gefragt wird. */
  promptIndex: number
  results: RoundResult[]
  /** Kurze reine Experience-Resonanz nach einem echten persönlichen Treffer. */
  landingPulse: boolean
  finished: boolean
}

/**
 * Führt eine Trainingseinheit aus (Backlog B2).
 *
 * Die Zeit kommt aus `clock.elapsed()`, nicht aus `Date.now()`: Die Wanduhr
 * kann während einer Einheit springen — durch die Zeitumstellung, durch einen
 * Abgleich mit dem Netz oder weil jemand die Streak überlisten will. Ein Block,
 * der 60 Sekunden dauern soll, darf davon nichts merken (Backlog P5).
 *
 * Ein Trainingsblock endet, wenn seine Zeit abgelaufen ist — oder früher,
 * wenn der Nutzer fertig ist. **Techniklektionen sind die Ausnahme:** Lesen
 * ist kein Reaktionstest. Sie bleiben stehen, bis der Mensch bewusst weiter
 * tippt; ihre Lesezeit wird damit nicht heimlich vom gewählten Trainingsbudget
 * abgezogen.
 */
export function useSessionRunner(
  platform: Platform,
  initial: SessionProgress,
  onLeave: () => void,
) {
  const [blockIndex, setBlockIndex] = useState(initial.blockIndex)
  const [results, setResults] = useState<RoundResult[]>(initial.results)
  const [entries, setEntries] = useState('')
  const [answers, setAnswers] = useState<string[]>([])
  const [promptIndex, setPromptIndex] = useState(0)
  const [itemIndex, setItemIndex] = useState(0)
  // Gleich mit der Zeit des ersten Blocks starten — sonst zeigt die Uhr im ersten Bild 0:00.
  const [remaining, setRemaining] = useState(() => initial.plan.blocks[initial.blockIndex]?.seconds ?? 0)
  const [landingPulse, setLandingPulse] = useState(false)

  const blockStartedRef = useRef(platform.clock.elapsed())
  const sessionRef = useRef(initial)
  const advancingRef = useRef(false)

  /*
   * Die offenen Schreibvorgänge der Einheit.
   *
   * Sie laufen bewusst neben dem Training, nicht in ihm: Ein Block darf nicht
   * auf die Platte warten. Aber die Einheit darf auch nicht als abgeschlossen
   * gelten, solange ihre Ergebnisse noch unterwegs sind — sonst beschreibt die
   * Abschlussmarke Daten, die es noch nicht gibt.
   */
  const offeneSchreibvorgaenge = useRef<Promise<unknown>[]>([])
  const schreibe = useCallback((vorgang: Promise<unknown>) => {
    const still = vorgang.catch(() => undefined)
    offeneSchreibvorgaenge.current.push(still)
    return still
  }, [])

  const plan = initial.plan
  const block = plan.blocks[blockIndex]
  const finished = blockIndex >= plan.blocks.length

  // Jeder Blockwechsel setzt die Uhr neu.
  useEffect(() => {
    blockStartedRef.current = platform.clock.elapsed()
    setItemIndex(0)
    setEntries('')
    setAnswers([])
    setPromptIndex(0)
    advancingRef.current = false
    setRemaining(block?.seconds ?? 0)
  }, [blockIndex, block?.seconds, platform])

  const persist = useCallback(
    (nextIndex: number, nextResults: RoundResult[]) => {
      const progress: SessionProgress = {
        ...sessionRef.current,
        blockIndex: nextIndex,
        results: nextResults,
      }
      sessionRef.current = progress
      void saveProgress(progress).catch(() => {
        // Kein Speicher heißt: Die Einheit läuft weiter, überlebt aber keinen
        // Absturz. Ein Dialog mitten im Training wäre der schlechtere Tausch.
      })
    },
    [],
  )

  /** Block beenden — durch Zeitablauf oder weil der Nutzer fertig ist. */
  const advance = useCallback(
    (finalAnswers?: readonly string[]) => {
      if (advancingRef.current || block === undefined) return
      advancingRef.current = true

      const nextResults = [...results]

      /*
       * Eine Lektion gilt erst als gehalten, wenn der Mensch bewusst weitergeht.
       * Techniklektionen laufen nicht mehr von selbst ab: Wer hier landet, hat
       * den expliziten Weiter-Knopf benutzt. Das Merken passiert weiterhin im
       * Runner und nicht im Bildschirm, damit es nur eine Wahrheit gibt.
       */
      if (block.kind === 'teach') {
        /*
         * Vier Techniken, fünf Merker: beim Major-System die einzelne Ziffer
         * **und** ein schlichtes Ja für sein Verfahren, dazu je ein Ja bei
         * Palast, Geschichte und Verknüpfung — die werden nur einmal erklärt
         * (G, D5). Geschichte, Verknüpfung und das Major-Verfahren erkennt
         * man an der Block-Kennung, nicht am Modul: Ihr Modul ist das
         * Anwendungsmodul (words/faces/numbers), und aus dem allein ginge
         * nicht hervor, welche Lektion gerade lief.
         */
        if (block.id === 'teach-story') void markStoryTaught().catch(() => undefined)
        else if (block.id === 'teach-link') void markLinkTaught().catch(() => undefined)
        else if (block.id === 'teach-major-method') {
          // Das Verfahren des Major-Systems — ein fünfter Merker, kein Ersatz
          // für die Ziffern: Die kommt gleich danach als eigener Block.
          void markMajorMethodTaught().catch(() => undefined)
        } else if (block.moduleId === 'palace') void markPalaceTaught().catch(() => undefined)
        else void markTaught(Number(block.items[0])).catch(() => undefined)
      }

      if (block.kind === 'recall' || block.kind === 'review') {
        // Frei getippt oder Eintrag für Eintrag gefragt — die Bewertung
        // unterscheidet sich, das Ergebnis hat dieselbe Form.
        /*
         * Die Strenge kommt vom Modul, nicht von hier — und innerhalb einer
         * Mission sogar von der einzelnen Tatsache: Zimmernummer und Uhrzeit
         * sind Zahlen, der Gegenstand ist ein Wort (D-012).
         *
         * Und noch etwas trennt sich hier, was überall sonst dasselbe ist:
         * **Gefragt wird nach dem Wert, verbucht wird die Kennung.** Bei einem
         * Wort ist beides „Anker“; bei einer Mission ist das eine „314“ und das
         * andere `Elena#room`. Der Wiederholungstermin hängt an der Kennung —
         * sonst wären zwei Szenen mit demselben Zimmer eine.
         */
        const graded = isPrompted(block.moduleId)
          ? (() => {
              const targets = block.items.map((item) => targetOf(block.moduleId, item, plan.language))
              /*
               * Memory (D-036): Am selben Anker stellen alle Fragen dieselbe
               * Frage — gewertet wird deshalb als Menge je Anker, nicht
               * Position für Position: Die Reihenfolge, in der jemandem
               * Madrid und Museum einfallen, ist keine Gedächtnisleistung.
               */
              // Ausbau Schritt 1: Namenskarten tragen die Stufe ihrer ersten Antwort (frei · Hinweis · Lösung).
              const read = (finalAnswers ?? answers).map((raw) => readAnswer(raw ?? ''))
              const given = read.map((entry) => entry.answer)
              const hits =
                block.moduleId === 'memory'
                  ? promptedSetHits(
                      given,
                      targets,
                      block.items.map((item) => leniencyFor(block.moduleId, item)),
                      (index) => subjectOf(block.moduleId, block.items[index] ?? ''),
                    )
                  : promptedHits(
                      given,
                      targets,
                      block.items.map((item) => leniencyFor(block.moduleId, item)),
                    )
              // Mit Hinweis oder gezeigter Lösung zählt es für den Wiederholungsplan nicht als gewusst.
              const known = (index: number) => countsAsRecalled(read[index]?.stage ?? 'free', hits[index] === true)
              const stages = Object.fromEntries(
                block.items.flatMap((item, index) => (isNameCard(item) || block.moduleId === 'facts' ? [[item, read[index]?.stage ?? 'free']] : [])),
              ) as Record<string, RecallStage>
              return {
                correct: block.items.filter((_, index) => known(index)),
                missed: block.items.filter((_, index) => !known(index)),
                extra: [] as string[],
                ...(Object.keys(stages).length === 0 ? {} : { stages }),
              }
            })()
          : gradeRecall(
              block.moduleId === 'numbers' ? splitNumberEntries(entries) : splitEntries(entries),
              block.items,
              leniencyFor(block.moduleId),
            )
        nextResults.push({ round: block.round, kind: block.kind, moduleId: block.moduleId, ...graded })
        const duration = platform.clock.elapsed() - blockStartedRef.current
        const at = platform.clock.now()

        schreibe(logRecall(
          sessionRef.current.sessionId,
          at,
          graded,
          duration,
          block.kind,
          // Das echte Modul, nicht die Blockart — daraus zählen die
          // Sofort-Achsen des Profils (D-026).
          block.moduleId,
          // C10: Nur Module, die wirklich einen FSRS-Termin fortschreiben,
          // tragen vollständige Scheduler-ID + Trainingstag ins Rohprotokoll.
          entersReview(block.moduleId) ? { language: plan.language, day: plan.day } : undefined,
        ))

        /*
         * Hier wird aus einer Antwort ein Termin (D-004).
         *
         * Beide Blockarten schreiben denselben Weg: Ein heute gelerntes Wort
         * bekommt seinen ersten Termin, ein wiedergesehenes seinen nächsten.
         * Für den Scheduler ist das derselbe Vorgang — nur der Vorzustand
         * unterscheidet sich, und den kennt er selbst.
         *
         * **Außer beim Arbeitsgedächtnis** (D7 · D-026): Umbauen im Moment ist
         * kein Behalten — eine Rückwärts-Folge bekommt keinen Termin, sonst
         * fragte das Wiedersehen nach Tagen etwas, das nie zum Merken gedacht
         * war.
         */
        if (entersReview(block.moduleId)) {
          schreibe(recordOutcome(block.moduleId, plan.language, plan.day, at, {
            recalled: graded.correct,
            missed: graded.missed,
          }))
        }

        /*
         * Der Memory-Graph (D-036) bekommt dasselbe Ergebnis als **Auswahl**-
         * Signal: richtig hebt die Stärke, falsch senkt sie — die nächste
         * Einheit nimmt die schwächsten zuerst. Der Termin läuft weiter
         * ausschließlich über `recordOutcome` (FSRS bleibt die Wahrheit).
         */
        if (block.moduleId === 'memory') {
          // Retrieve und Error sind dieselbe Klangfamilie. Ein vollständiges
          // Offenbleiben klingt weich nach unten, ein echter Treffer neutral
          // aufgelöst; erst danach darf das persönliche Landing folgen.
          platform.sound.play(graded.correct.length === 0 && graded.missed.length > 0 ? 'error' : 'recall')
          if (graded.correct.length > 0) {
            platform.sound.play('landing')
            setLandingPulse(true)
            window.setTimeout(() => setLandingPulse(false), 900)
          }
          schreibe(applyMemoryOutcome({ correct: graded.correct, missed: graded.missed }, at))
        }

        setResults(nextResults)
      }

      const nextIndex = blockIndex + 1
      persist(nextIndex, nextResults)
      // Uhr und Block wechseln im selben Bild: Ohne das blitzte beim Übergang
      // kurz 0:00 auf, bis der Effekt die neue Zeit setzte (Prüfung 24.12.2026).
      setRemaining(plan.blocks[nextIndex]?.seconds ?? 0)
      setBlockIndex(nextIndex)

      // Ein Block endet hörbar (D-011/G-9): zwei Töne abwärts, wenn es
      // weitergeht — der ganze kleine Akkord, wenn es geschafft ist.
      platform.sound.play(nextIndex >= plan.blocks.length ? 'done' : 'block')

      if (nextIndex >= plan.blocks.length) {
        const offen = offeneSchreibvorgaenge.current
        offeneSchreibvorgaenge.current = []
        const sessionId = sessionRef.current.sessionId
        const at = platform.clock.now()
        schreibe((async () => {
          await Promise.all(offen)
          await completeSession(sessionId, at)
        })())
      }
    },
    [answers, block, blockIndex, entries, persist, plan, platform, results, schreibe],
  )

  // Der Herzschlag. Techniklektionen hängen bewusst **nicht** daran: Sie
  // bleiben so lange stehen, wie Lesen eben dauert. Erst nach dem bewussten
  // Weiter beginnt der nächste zeitbegrenzte Trainingsblock mit eigener Uhr.
  useEffect(() => {
    if (finished || block === undefined) return
    if (block.kind === 'teach') {
      setRemaining(block.seconds)
      return
    }

    const timer = setInterval(() => {
      const elapsed = (platform.clock.elapsed() - blockStartedRef.current) / 1000
      const left = Math.max(0, block.seconds - elapsed)
      setRemaining(Math.ceil(left))

      if (block.kind === 'encode') {
        /*
         * Der Takt kommt aus dem Block selbst, nicht aus einer zweiten
         * Rechnung (Nutzerbefund 05.09.).
         *
         * Vorher stand hier `secondsPerItemFor(block.moduleId)` — dieselbe
         * Funktion, die auch der Planer benutzt. Solange sie eine Konstante je
         * Modul war, kam dasselbe heraus. Seit der Takt vom Lernstand und vom
         * eingestellten Tempo abhängt, hätte die Anzeige den Plan verlassen:
         * neun Sekunden geplant, alle sechs weitergeschaltet. Der Block trägt
         * seine Sekunden und seine Stücke — daraus folgt der Takt eindeutig,
         * und eine zweite Wahrheit kann gar nicht erst entstehen.
         */
        const takt = block.seconds / Math.max(1, block.items.length)
        const index = Math.min(block.items.length - 1, Math.floor(elapsed / takt))
        setItemIndex(index)
      }
      if (left <= 0) advance()
    }, 200)
    return () => clearInterval(timer)
  }, [advance, block, finished, platform])

  // Jedes gezeigte Wort landet im Protokoll — und der Fortschritt wird
  // mitgeschrieben, damit ein Anruf höchstens ein Wort kostet (B5).
  const loggedRef = useRef<string>('')
  useEffect(() => {
    if (block === undefined || block.kind !== 'encode') return
    const item = block.items[itemIndex]
    if (item === undefined) return
    const marker = `${block.id}:${itemIndex}`
    if (loggedRef.current === marker) return
    loggedRef.current = marker
    // Die Tonhöhe steigt mit jedem Wort: Man hört, wie weit die Runde ist,
    // ohne auf die Punkte zu sehen.
    platform.sound.play('word', itemIndex)
    void logShown(sessionRef.current.sessionId, platform.clock.now(), item).catch(() => undefined)
    persist(blockIndex, results)
  }, [block, blockIndex, itemIndex, persist, platform, results])

  /**
   * Eine Antwort im gestützten Abruf abgeben.
   *
   * Kein eigener Zeitgeber je Eintrag: Der Block hat sein Budget, und wer
   * schnell ist, kommt weiter. Läuft die Zeit ab, gilt der Rest als nicht
   * erinnert — das ist ehrlicher, als jedem Gesicht dieselben Sekunden zu
   * geben und den Nutzer warten zu lassen, wenn er den Namen sofort weiß.
   */
  const submitPrompt = useCallback(
    (answer: string) => {
      if (block === undefined) return
      const next = [...answers]
      next[promptIndex] = answer
      setAnswers(next)
      platform.sound.play('type', promptIndex)

      if (promptIndex + 1 >= block.items.length) {
        /*
         * Der letzte Eintrag beendet den Block sofort.
         *
         * Die Antworten werden `advance()` **direkt übergeben** und nicht aus
         * dem Zustand gelesen: `setAnswers` wirkt erst beim nächsten
         * Durchlauf, und der kommt hier zu spät. Über den Zustand zu gehen
         * hieße, die letzte Antwort zu verlieren — bei fünf Gesichtern also
         * jedes fünfte Ergebnis.
         */
        advance(next)
        return
      }
      setPromptIndex(promptIndex + 1)
    },
    [advance, answers, block, platform, promptIndex],
  )

  /*
   * Erst wenn alles gespeichert ist, geht es weiter (Fund vom 10.12.2026 in der CI): „Heute“ liest den
   * Stand genau einmal beim Verlassen der Einheit. War der Abschluss da noch unterwegs, fehlten der
   * Trainingstag und die Punkte bis zum nächsten Öffnen.
   */
  const settled = useCallback(
    () => Promise.all(offeneSchreibvorgaenge.current).then(() => undefined),
    [],
  )

  const leave = useCallback(() => {
    // Aus demselben Grund wie beim Verwerfen im Startbildschirm: erst löschen,
    // dann zurück. Sonst kann ein Neustart die abgebrochene Einheit
    // wiederauferstehen lassen.
    void settled()
      .then(clearProgress)
      .catch(() => undefined)
      .finally(onLeave)
  }, [onLeave, settled])

  const item = block?.kind === 'encode' ? block.items[itemIndex] : undefined
  const currentItem =
    item !== undefined && block?.moduleId === 'associative'
      ? `${displayOf('associative', item, plan.language)} · ${targetOf('associative', item, plan.language)}`
      : item !== undefined && block?.moduleId === 'numbers'
        ? displayNumber(item)
        : item

  const state: RunnerState = {
    plan,
    blockIndex,
    block,
    remaining,
    currentItem,
    itemIndex,
    entries,
    answers,
    promptIndex,
    results,
    landingPulse,
    finished,
  }

  return { state, setEntries, submitPrompt, advance, leave, settled }
}
