import { useEffect, useMemo, useRef, useState } from 'react'

import {
  FALLBACK_LANGUAGE,
  type Language,
  type OnboardingProfile,
  SUPPORTED_LANGUAGES,
  TRAINING_MODES,
  type TrainingMode,
} from '../../core/index.ts'
import { type Dictionary, isTranslated } from '../../i18n/index.ts'
import { createWebPlatform } from '../../platform/web/index.ts'
import { persistInterfaceLanguageChoice } from '../useLanguage.ts'
import { FIRST_RECALL_KEY, firstRecallOf } from '../../core/memory/firstRecall.ts'
import { db } from '../../data/db.ts'
import { FirstRecallStep } from './FirstRecallStep.tsx'

type Step = 'welcome' | 'memory' | 'time' | 'recall'

/*
 * Die App-Sprachen des ersten Bildschirms: nur echte Übersetzungen, wie in
 * den Einstellungen (TRANSLATION_WORKFLOW §6) — abgeleitet statt
 * abgeschrieben, damit die Reihe mit jeder fertigen Übersetzung von selbst
 * wächst. Die Trainingssprachen kommen getrennt herein (`trainable`), denn
 * für sie gilt die andere Regel: vollständiger Inhalt, nicht Übersetzung.
 */
const FIRST_RUN_LANGUAGES: readonly Language[] = SUPPORTED_LANGUAGES.filter(isTranslated)

interface OnboardingScreenProps {
  dictionary: Dictionary
  /** Die aufgelöste App-Sprache aus useLanguage — dieselbe Quelle wie überall. */
  language: Language
  /** Die geltende Trainingssprache aus useTrainingLanguage (L7). */
  training: Language
  chooseTraining: (next: Language) => void
  /** Sprachen mit vollständigem Trainingsinhalt — trainingLanguages(). */
  trainable: readonly Language[]
  /** R3-06: Ließ sich die Trainingssprache nicht speichern? */
  trainingSaveFailed: boolean
  onDone: (profile: OnboardingProfile, firstMemory?: string) => void
}

/**
 * Welche der übersetzten Fassungen tatsächlich auf dem Bildschirm steht.
 * Für unübersetzte Sprachen fällt `dictionaryFor` auf Englisch zurück
 * (FALLBACK_LANGUAGE) — dann ist Englisch die ehrliche aktive Wahl.
 *
 * Vorher wurde hier aus `document.documentElement.lang` geraten, mit Deutsch
 * als Auffangwert. Gemessen am 30.08. mit Systemsprache Türkisch: Die Seite
 * sprach Englisch (Fallback), markiert war „DE“ — samt `aria-pressed="true"`
 * auf einer Sprache, die gar nicht zu sehen war.
 */
function shownFirstRunLanguage(language: Language): Language {
  return isTranslated(language) ? language : FALLBACK_LANGUAGE
}

/**
 * Das Ankommen (Onboarding).
 *
 * Der reale Produktpfad besteht absichtlich nur aus drei Bildschirmen:
 * Willkommen, erste Erinnerung, Zeitbudget. Die übrigen Profilfelder werden
 * später unter „Über dich“ gepflegt und gehören deshalb nicht als tote,
 * unerreichbare Screens in den Kaltstart.
 */
export function OnboardingScreen({
  dictionary,
  language,
  training,
  chooseTraining,
  trainable,
  trainingSaveFailed,
  onDone,
}: OnboardingScreenProps) {
  const [step, setStep] = useState<Step>('welcome')
  // Ausbau 8.12.2026, Punkt 3: Der Drive-Hinweis für Wiederkehrende steht auf dem ersten Bildschirm.
  // Wer weitergeht, ist neu – bis zum ersten Abruf kommt keine Drive-Frage mehr (zurück: wieder da).
  const noticeHidden = useRef(false)
  useEffect(() => {
    if (step === 'welcome' && !noticeHidden.current) return
    noticeHidden.current = step !== 'welcome'
    void import('../arrivalNotice.ts').then((m) => (step === 'welcome' ? m.showArrivalNotice() : m.hideArrivalNotice())).catch(() => undefined)
  }, [step])
  const [draft, setDraft] = useState<OnboardingProfile>({})
  const [firstMemory, setFirstMemory] = useState('')
  const recall = useMemo(() => firstRecallOf(firstMemory), [firstMemory])
  const [languageBusy, setLanguageBusy] = useState(false)
  const [languageSaveFailed, setLanguageSaveFailed] = useState(false)
  const languagePlatform = useMemo(() => createWebPlatform(), [])
  const texts = dictionary.onboarding
  const shownLanguage = shownFirstRunLanguage(language)

  const changeInterfaceLanguage = async (next: Language) => {
    // Verglichen wird mit der App-Sprache, nicht mit der gezeigten Fassung:
    // Wer mit Systemsprache Türkisch (englischer Fallback) auf „EN“ tippt,
    // trifft damit eine echte Wahl, die gespeichert gehört.
    if (languageBusy || next === language) return
    setLanguageBusy(true)
    setLanguageSaveFailed(false)
    // Die sichtbare Umschaltung kommt über das Ereignis aus useLanguage
    // zurück (dictionary/language als Props) — hier gibt es keinen zweiten
    // Sprachzustand mehr, der davon abweichen könnte.
    const saved = await persistInterfaceLanguageChoice(languagePlatform, next)
    if (!saved) setLanguageSaveFailed(true)
    setLanguageBusy(false)
  }

  const finishOrAdvance = (
    current: Exclude<Step, 'welcome' | 'recall'>,
    next: OnboardingProfile,
    memory = firstMemory,
  ) => {
    setDraft(next)
    if (current === 'memory') {
      if (memory.trim() === '') setFirstMemory('')
      setStep('time')
      return
    }
    // Ausbau 8.12.2026, Punkt 3: Die Zeitfrage war die kurze Ablenkung – jetzt der erste Abruf.
    if (recall !== undefined) {
      setStep('recall')
      return
    }
    onDone(next, memory.trim() || undefined)
  }

  return (
    <main className="app onboarding">
      <header className="brand">
        {step === 'welcome' && (
          <>
            <div className="arrival-language" role="group" aria-label={dictionary.language.label}>
              {/*
                Beide Reihen tragen ihre Caption sichtbar, seit es zwei sind:
                Zwei anonyme Pillenreihen übereinander wären ein Ratespiel,
                welche die App und welche das Training umschaltet.
              */}
              <span className="arrival-language-caption" aria-hidden="true">
                {dictionary.language.label}
              </span>
              {FIRST_RUN_LANGUAGES.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={
                    tag === shownLanguage
                      ? 'arrival-language-choice arrival-language-choice-active'
                      : 'arrival-language-choice'
                  }
                  aria-label={dictionary.language.names[tag]}
                  aria-pressed={tag === shownLanguage}
                  disabled={languageBusy}
                  onClick={() => void changeInterfaceLanguage(tag)}
                >
                  {tag.toUpperCase()}
                </button>
              ))}
            </div>
            {languageSaveFailed && (
              <p className="arrival-language-error" role="alert">
                {dictionary.settings.saveFailed}
              </p>
            )}
            {/*
              Worin trainiert wird, ist vom ersten Tipp an eine eigene Wahl
              (L7): Wer die App englisch bedient und Französisch lernt, soll
              dafür nicht erst die Einstellungen finden müssen. Angeboten
              wird — wie dort — nur, wofür vollständiger Inhalt existiert;
              mit einer einzigen Sprache wäre die Reihe Möbel und entfällt.
              Die aktive Pille folgt der App-Sprache mit, bis jemand selbst
              wählt — dieselbe Vorrangregel wie in resolveTrainingLanguage.
            */}
            {trainable.length > 1 && (
              <div
                className="arrival-language arrival-language-training"
                role="group"
                aria-label={dictionary.language.training}
              >
                <span className="arrival-language-caption" aria-hidden="true">
                  {dictionary.language.training}
                </span>
                {trainable.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={
                      tag === training
                        ? 'arrival-language-choice arrival-language-choice-active'
                        : 'arrival-language-choice'
                    }
                    aria-label={dictionary.language.names[tag]}
                    aria-pressed={tag === training}
                    onClick={() => chooseTraining(tag)}
                  >
                    {tag.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
            {trainingSaveFailed && (
              <p className="arrival-language-error" role="alert">
                {dictionary.settings.saveFailed}
              </p>
            )}
          </>
        )}
        <h1>{dictionary.app.name}</h1>
        <p className="greeting">{texts.welcomeTitle}</p>
      </header>

      {step === 'welcome' && (
        /*
         * `key={shownLanguage}` ist die eigentliche Übersetzung dieses
         * Bildschirms — nicht nur eine React-Feinheit.
         *
         * Der Welcome-Screen wird nach dem Mount von zwei verzögerten
         * Schichten imperativ ausgebaut (firstRunExperience und
         * experienceRefinement). Beide markieren das `.arrival`-Element als
         * erledigt und fassen es danach nie wieder an. Ohne Remount blieb
         * beim Sprachwechsel deshalb alles Eingebaute in der alten Sprache
         * stehen — gemessen am 30.08.: Nach DE→EN sprachen Überschrift und
         * Knöpfe Englisch, aber Philosophie, alle sechs Karten, Trust-Zeile,
         * Fragen-Absatz, Drive-Karte und Scroll-Cue weiter Deutsch.
         *
         * Ein neues Element trägt keine Erledigt-Marken: Beide Schichten
         * bauen es über ihre MutationObserver sofort (vor dem nächsten
         * Paint) in der neuen Sprache wieder aus. Der Core heilt sich beim
         * Sprachwechsel auf genau demselben Weg — er wird beim Schließen
         * entsorgt und beim Öffnen frisch verfeinert.
         */
        <section className="arrival" key={shownLanguage} aria-label={texts.welcomeTitle}>
          <p className="arrival-note">{texts.welcomeNote}</p>
          <div className="arrival-actions">
            <button type="button" className="start arrival-begin" onClick={() => setStep('memory')}>
              <span className="start-label">{texts.begin}</span>
            </button>
            {/* Ein leeres Profil ist eine bewusste Antwort und verhindert,
                dass das Onboarding beim nächsten Start wiederkommt. */}
            <button type="button" className="quiet" onClick={() => onDone({})}>
              {texts.skipAll}
            </button>
          </div>
        </section>
      )}

      {step === 'memory' && (
        <section className="arrival arrival-memory" aria-label={texts.memoryQuestion}>
          <p className="arrival-system">{texts.promise}</p>
          <h2>{texts.memoryQuestion}</h2>
          <textarea
            className="remember-input"
            rows={3}
            value={firstMemory}
            placeholder={texts.memoryPlaceholder}
            aria-label={texts.memoryQuestion}
            onChange={(event) => setFirstMemory(event.target.value)}
          />
          <p className="hint">{texts.memoryNote}</p>
          <div className="arrival-actions">
            <button
              type="button"
              className="quiet arrival-next"
              onClick={() => finishOrAdvance('memory', draft)}
              disabled={firstMemory.trim() === ''}
            >
              {texts.keepMemory}
            </button>
            <button
              type="button"
              className="quiet"
              onClick={() => finishOrAdvance('memory', draft, '')}
            >
              {texts.skip}
            </button>
          </div>
        </section>
      )}

      {step === 'recall' && recall !== undefined && (
        <FirstRecallStep
          recall={recall}
          language={shownLanguage}
          now={() => Date.now()}
          onDone={(result) => {
            const done = () => onDone(draft, firstMemory.trim() || undefined)
            // Ausbau 8.12.2026, Punkt 3: Der erste Abruf schaltet Installation & Co. auf „Heute“ frei –
            // gespeichert hier im nachgeladenen Erststart, nicht im Kaltstart-Code.
            if (result === undefined) done()
            else void db.settings.put({ key: FIRST_RECALL_KEY, value: result }).catch(() => undefined).finally(done)
          }}
        />
      )}

      {step === 'time' && (
        <section className="arrival" aria-label={texts.timeQuestion}>
          <h2>{texts.timeQuestion}</h2>
          <div className="choices">
            {TRAINING_MODES.map((mode: TrainingMode) => (
              <button
                key={mode}
                type="button"
                className="choice"
                onClick={() => finishOrAdvance('time', { ...draft, mode })}
              >
                {dictionary.start.modes[mode]}
              </button>
            ))}
          </div>
          <p className="hint">{texts.timeNote}</p>
          <div className="arrival-actions">
            <button type="button" className="quiet" onClick={() => finishOrAdvance('time', draft)}>
              {texts.skip}
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
