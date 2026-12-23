import { COURSE_INTRODUCTION_SEEN_KEY, COURSE_PROGRESS_KEY, courseProgress, type CourseId } from '../core/courses/progress.ts'
import type { HomeTab } from '../core/homeLayout.ts'
import { CoursesHeadingMount, FirstStepsMount, HomeTodayCardsMount, InstallPageMount, MeTabMount, MemoryBarMount, PractiseTabMount, TabBar, useHomeLayout } from './HomeTabs.tsx'
import { type ReactNode, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  MODES,
  SUPPORTED_LANGUAGES,
  type Language,
  type TrainingMode,
  createRng,
  dayKeyOf,
  dueLimitFor,
  type ModuleId,
  namePool,
  READY_PALACES,
  type OwnPalace,
  DAILY_REMINDER_ID,
  type DimensionCounts,
  type DimensionId,
  type TimeOfDay,
  needsDailyReminder,
  nextDailyAt,
  reminderDay,
  learnableModules,
  moduleForDimension,
  installAdvice,
  isComplete,
  focusForGoal,
  reminderTimeFor,
  suggestedMode,
  numberPool,
  trainingLanguages,
  profileOf,
  weakest,
  returnsOf,
  ownPalaceGone,
  walkPool,
  type BenchmarkRun,
  nextRunDue,
  nextStep,
  hasMeasured,
  planSession,
  selectDue,
  countDue,
  isOwnItem,
  streakOf,
  achievementsOf,
  composeMemoryPool,
  composeDailyMission,
  suggestMemories,
  applyRememberedSuggestions,
  createMemoryGraph,
  adviceOf,
  type CoachContext,
  spanPool,
  DIFFICULTY_WINDOW,
  itemsDeltaFor,
  arithmeticPool,
  type ArithmeticStage,
  numberLengthFor,
  type Pace,
  spanLengthFor,
  TRAINING_MODULES,
  gazePool,
  factPrompt,
  twinChoices,
  twinPairs,
  twinPool,
  wordPool,
} from '../core/index.ts'
import { createWebPlatform } from '../platform/web/index.ts'
import {
  loadDimensionCounts,
  loadRecentOutcomes,
  loadDue,
  loadReviewed,
  loadLongestRecalled,
  loadTrackedWords,
  moduleOf,
  wordOf,
} from '../data/items.ts'
import { loadMemoryGraph, saveMemoryGraph } from '../data/memoryStore.ts'
import { loadOwnPool } from '../data/own.ts'
import {
  type SessionProgress,
  beginSession,
  clearProgress,
  loadProgress,
  loadTrainingDays,
} from '../data/sessions.ts'
import { abandonRun, beginRun, loadOpenRun, loadRuns } from '../data/benchmark.ts'
import { loadOwnPalaces } from '../data/palace.ts'
import { loadDailyTime } from '../data/reminders.ts'
import {
  loadLinkTaught,
  loadMajorMethodTaught,
  loadPalaceTaught,
  loadStoryTaught,
  loadTaught,
} from '../data/technique.ts'

import { type Dictionary, isTranslated } from '../i18n/index.ts'
import { AboutPanel } from './AboutPanel.tsx'
import { BackupPanel } from './BackupPanel.tsx'
import { MenuIcon, type MenuIconKind } from './MenuIcon.tsx'
// Das Ankommen gibt es nur beim allerersten Öffnen – nachgeladen, damit jeder andere Start kleiner bleibt (3.12.2026).
const OnboardingScreen = lazy(async () => ({ default: (await import('./onboarding/OnboardingScreen.tsx')).OnboardingScreen }))
import { CoursesPanel } from './CoursesPanel.tsx'
import { pageAfterChunkReload, rememberPage } from './chunkRecovery.ts'
import { isStandalone } from './standalone.ts'
import { withCoachName } from './coachName.ts'
import { SupportPanel } from './support/SupportPanel.tsx'
import { supportHeading } from './support/supportHeading.ts'
import { SearchMount, searchLabel } from './search/SearchMount.tsx'
import { COACH_SETTINGS_KEY, aiCoachName } from '../core/courses/coaches.ts'
import { PalacePanel } from './PalacePanel.tsx'
// „Über dich“ öffnet erst nach einem Tipp – nachgeladen, das hält den Start im Budget (Schritt 5, 7.12.2026).
const ProfilePanel = lazy(async () => ({ default: (await import('./ProfilePanel.tsx')).ProfilePanel }))
import { ReminderPanel } from './ReminderPanel.tsx'
import { ResetPanel } from './ResetPanel.tsx'
import { BrainCarePanel } from './BrainCarePanel.tsx'
/*
 * Nur die Ueberschrift, nicht die Tipps: Sie steht im Menue und im Seitenkopf,
 * also im Kaltstart. Die Texte selbst liegen im verzoegerten Chunk (P4).
 */
import { brainCareHeading } from './brainCareHeading.ts'
import { HabitsPanel } from './HabitsPanel.tsx'
import { habitsHeading } from './habitsHeading.ts'
import { HelpPanel } from './HelpPanel.tsx'
import { faqHeading, helpHeading, understandLabel } from './helpHeadings.ts'
import { DailyTipMount } from './DailyTipMount.tsx'
import { SciencePanel } from './SciencePanel.tsx'
import { FoundationPanel } from './FoundationPanel.tsx'
import { TrainingJourney } from './TrainingJourney.tsx'
import { AchievementsLine } from './AchievementsLine.tsx'
import { CoachPanel } from './CoachPanel.tsx'
import { MemoryPanel } from './MemoryPanel.tsx'
import { MemoryPulse } from './MemoryPulse.tsx'
import { OwnPanel } from './OwnPanel.tsx'
import { SyncPanel } from './SyncPanel.tsx'
import { SYNC_AT_SETTING, SYNC_ON_SETTING, resolveClientId, runDriveSync, scheduleDriveSync } from './driveSync.ts'
import { ReturnsLine } from './ReturnsLine.tsx'
import { TodayLine } from './TodayLine.tsx'
import { StreakLine } from './StreakLine.tsx'
import { BenchmarkPanel } from './benchmark/BenchmarkPanel.tsx'
// Messung nachgeladen (9.12.2026): Das Startbündel lag auf dem Byte genau am Budget von 167 KB.
const BenchmarkScreen = lazy(() => import('./benchmark/BenchmarkScreen.tsx').then(module => ({ default: module.BenchmarkScreen })))
const OwnRetention = lazy(async () => ({ default: (await import('./benchmark/OwnRetention.tsx')).OwnRetention }))
const ShareAsk = lazy(async () => ({ default: (await import('./share/ShareAsk.tsx')).ShareAsk }))
const ShareAskSetting = lazy(async () => ({ default: (await import('./share/ShareAsk.tsx')).ShareAskSetting }))
const TodayPreview = lazy(async () => ({ default: (await import('./TodayPreview.tsx')).TodayPreview }))
const SessionScreen = lazy(() => import('./session/SessionScreen.tsx').then(module => ({ default: module.SessionScreen })))
import { useLanguage } from './useLanguage.ts'
import { useProfile } from './useProfile.ts'
import { useStoragePersists } from './useStoragePersists.ts'
import { useTrainingLanguage } from './useTrainingLanguage.ts'
import { SoundAreas } from './SoundAreas.tsx'
import { usePaceSetting } from './usePaceSetting.ts'
import { useSoundSetting } from './useSoundSetting.ts'

const MODE_ORDER: readonly TrainingMode[] = ['emergency', 'short', 'daily', 'extended']
const MODE_RANGES: Record<TrainingMode, string> = { emergency: '60–120 s', short: '3–4 Min', daily: '5–7 Min', extended: '15–20 Min' }

export function App() {
  const platform = useMemo(() => createWebPlatform(), [])
  const nowFn = useCallback(() => platform.clock.now(), [platform])
  const {
    language,
    dictionary: baseDictionary,
    translated,
    ready,
    choose,
    saveFailed: languageSaveFailed,
  } = useLanguage(platform)
  // Der KI-Coach heißt wie der gewählte Kurs-Coach („Atta KI“, Nutzer 2.12.2026).
  const [coachName, setCoachName] = useState('Atta')
  const [searchOpen, setSearchOpen] = useState(false)
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const dictionary = useMemo(() => withCoachName(baseDictionary, coachName), [baseDictionary, coachName])
  /*
   * Worin trainiert wird, ist nicht dasselbe wie worin die App spricht (L7).
   * Ab hier heißt `language` die Oberfläche und `training` der Inhalt — jede
   * Stelle, die Wörter, Namen, Termine oder Messungen anfasst, nimmt
   * `training`.
   */
  const {
    training,
    chooseTraining,
    saveFailed: trainingSaveFailed,
  } = useTrainingLanguage(platform, language)
  // Speichert dieses Gerät überhaupt? Sonst wird es gesagt (P7).
  const storagePersists = useStoragePersists(platform)
  const trainable = trainingLanguages()
  /*
   * Einmal beim Aufbau ermittelt: Weder die Browserkennung noch der
   * Startmodus ändern sich, solange die Seite läuft.
   */
  const [advice] = useState(() =>
    installAdvice(navigator.userAgent, isStandalone()),
  )
  const sound = useSoundSetting(platform)
  // Zeit zum Einprägen (Nutzerbefund 05.09.) — wirkt beim Planen der
  // nächsten Einheit, nicht in der laufenden.
  const tempo = usePaceSetting(platform)
  /*
   * Das Ankommens-Profil (Onboarding).
   *
   * `undefined` nach dem Laden heißt: noch nie gefragt — dann kommt das
   * Ankommen. Ein gespeichertes leeres Objekt heißt: gefragt und
   * übersprungen — dann kommt es nie wieder (D-015: einmal Nein ist Nein).
   */
  const { profile, ready: profileReady, save: saveProfile } = useProfile(platform)

  /*
   * Der stille Abgleich beim Start (D-033) — nur, wenn er je gewollt wurde
   * (erster Abgleich auf der Abgleich-Seite), und ohne jede Rückfrage:
   * Verlangt Google eine neue Anmeldung, scheitert er leise und wartet auf
   * den nächsten Fingertipp dort. Ein Start, der ein Google-Fenster
   * aufreißt, wäre genau die Überraschung, die D-015 ausschließt.
   */
  useEffect(() => {
    void (async () => {
      const on = await platform.settings.read<boolean>(SYNC_ON_SETTING).catch(() => undefined)
      if (on !== true) return
      const clientId = await resolveClientId(platform.settings)
      if (clientId === undefined) return
      const now = platform.clock.now()
      await runDriveSync(clientId, true, now)
      await platform.settings.write(SYNC_AT_SETTING, now)
    })().catch(() => undefined)
  }, [platform])
  // „Fortschritt anonym teilen“: nur wer es eingeschaltet hat, und erst nach dem Drive-Abgleich oben.
  useEffect(() => {
    const timer = setTimeout(() => {
      void platform.settings.read('share.on').then(async (on) => {
        if (on === true) await (await import('../platform/web/share.ts')).sendDueContributions(platform.settings)
      }).catch(() => undefined)
    }, 10_000)
    return () => clearTimeout(timer)
  }, [platform])
  const [mode, setMode] = useState<TrainingMode>('daily')
  /*
   * Der Startmodus aus dem Profil — einmal gesetzt, wenn der Speicher
   * gelesen ist, und nie wieder: Ab dann gehört die Wahl dem Finger auf den
   * Pillen, nicht der Antwort von damals.
   */
  const modeSeeded = useRef(false)
  useEffect(() => {
    if (!profileReady || modeSeeded.current) return
    modeSeeded.current = true
    setMode(suggestedMode(profile))
  }, [profileReady, profile])

  // Erstes Öffnen an der neuen Adresse: gleich „Mit Google anmelden – Daten holen“ anbieten (Umzug 2.12.2026).
  useEffect(() => {
    if (!profileReady || profile !== undefined || location.hostname.endsWith('.workers.dev')) return
    const notice = import('./arrivalNotice.ts')
    void notice.then((m) => m.showArrivalNotice()).catch(() => undefined)
    return () => void notice.then((m) => m.hideArrivalNotice()).catch(() => undefined)
  }, [profileReady, profile])

  /*
   * Das Menü: ein Knopf oben, eine Seite je Punkt (D-011 auf die Auskünfte
   * angewandt — ein Ding pro Bildschirm). Die Seite ist Zustand, kein
   * Router: Es gibt genau eine Ebene, und die Zurück-Geste des Systems soll
   * sie schließen statt die App zu verlassen — dafür der eine Eintrag in der
   * Browsergeschichte.
   */
  const [pageId, setPageId] = useState<MenuIconKind | undefined>(() => pageAfterChunkReload() as MenuIconKind | undefined)
  const [menuOpen, setMenuOpen] = useState(false)
  /*
   * Vier feste Bereiche unten (Nutzer 30.11.2026, Muster outputs/tabs-muster-2026-11-30).
   * Die App öffnet immer auf „Heute“; Seiten aus dem Menü liegen weiter darüber und
   * kehren beim Schließen in den Bereich zurück, aus dem sie geöffnet wurden.
   */
  const [tab, setTab] = useState<HomeTab>('today')
  const [courseToOpen, setCourseToOpen] = useState<CourseId | undefined>(undefined)
  const chooseTab = useCallback((next: HomeTab) => {
    setCourseToOpen(undefined)
    setTab(next)
    homeLayout.setEditing(false)
    window.scrollTo(0, 0)
  }, [])
  /*
   * Wo die Startseite stand, als eine Core-Seite geöffnet wurde. Beim
   * Schließen kehrt man dorthin zurück, statt oben zu landen.
   */
  const startseitenScroll = useRef(0)
  const openPage = useCallback((id: MenuIconKind) => {
    /*
     * Woher kam die Seite? Seit den Tabs (30.11.2026) öffnen Seiten auch aus „Heute“-Karten und „Ich“.
     * Zurück führt dorthin, wo man war – ins Menü nur, wenn die Seite aus dem Menü kam
     * (coreNavigationReturn.ts liest diese Markierung).
     */
    document.documentElement.dataset.pageOrigin = document.querySelector('.drawer') !== null ? 'menu' : 'home'
    startseitenScroll.current = window.scrollY
    setMenuOpen(false)
    setPageId(id)
    window.history.pushState({ page: id }, '')
  }, [])
  // Zurück von einer Stripe-Zahlung (wie AKIYES, 2.12.2026): „Unterstützen“ öffnet sich und lässt sie bestätigen.
  useEffect(() => { if (location.search.includes('unterstuetzt=')) openPage('support') }, [openPage])
  const closePage = useCallback(() => {
    setPageId(undefined)
    // Der Eintrag von openPage soll nicht liegen bleiben — sonst führt die
    // nächste Zurück-Geste ins Leere. Ist er schon weg (Systemgeste), ist
    // `back` ein stiller Leerlauf auf dem Ausgangszustand.
    // Mit offener Lektion (CoursesPanelImpl) liegt über dem Seiteneintrag noch einer – beide verlassen.
    const state = window.history.state as { page?: string; course?: unknown } | null
    if (state?.page !== undefined) window.history.go(state.course === undefined ? -1 : -2)
  }, [])
  // Ausbau Schritt 3: Eine Seite (z. B. „Eigene Inhalte“) führt direkt zum passenden Kurs – ohne neue Props.
  useEffect(() => {
    const open = (event: Event) => {
      const course = (event as CustomEvent<CourseId>).detail
      closePage(); setTab('courses'); setCourseToOpen(course); window.scrollTo(0, 0)
    }
    window.addEventListener('anitew:open-course', open)
    return () => window.removeEventListener('anitew:open-course', open)
  }, [closePage])
  /*
   * Eine geöffnete Seite fängt oben an.
   *
   * Die Core-Seiten sind Zustand, kein Router — es gibt also keinen Browser,
   * der beim Wechsel von sich aus nach oben scrollt. Wer die Startseite ein
   * Stück heruntergescrollt hatte und dann eine Seite öffnete, bekam sie mit
   * genau diesem Versatz zu sehen: Der Schließen-Knopf lag dann um die
   * gescrollten Pixel zu hoch — auf einem iPhone im Standalone-Modus unter der
   * Dynamic Island, also außerhalb der Safe Area und nicht mehr sicher
   * antippbar.
   *
   * Das war kein neuer Fehler. Auf f1e9f6a — dem Stand, der bis eben live war
   * — blieb das Dokument in fünf von sechs Messungen um 62 Pixel gescrollt,
   * und der Knopf stand bei 3 statt bei 65 Pixeln. Der Test dazu
   * (`safeArea.spec.ts`) ging nur deshalb meist durch, weil er selbst keinen
   * definierten Ausgangszustand hatte; einmal ist er auf CI darüber gefallen
   * (Lauf 1394), und das war zu Recht.
   *
   * Beim Schließen geht es dorthin zurück, wo man auf der Startseite war —
   * sonst wäre das Beheben des einen Ärgernisses das Einführen eines anderen.
   */
  useEffect(() => {
    rememberPage(pageId)
    if (pageId !== undefined) {
      window.scrollTo(0, 0)
      return
    }
    window.scrollTo(0, startseitenScroll.current)
  }, [pageId])
  useEffect(() => {
    // Strg/⌘+K oder „/“ öffnet die Suche (am Desktop), nicht beim Tippen in einem Feld.
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)
      if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    // Wer den Kurs-Coach wechselt, findet den neuen Namen beim nächsten Menü- oder Seitenwechsel.
    void platform.settings.read(COACH_SETTINGS_KEY).then((value) => setCoachName(aiCoachName(value)), () => undefined)
  }, [platform, pageId, menuOpen])
  useEffect(() => {
    const onPop = () => {
      // Zurück innerhalb derselben Seite (Lektion → Kursübersicht unter „Lernen“) lässt die Seite offen.
      setPageId((open) => (open !== undefined && (window.history.state as { page?: unknown } | null)?.page === open ? open : undefined))
      setMenuOpen(false)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
  const [running, setRunning] = useState<SessionProgress | undefined>()
  const [systemPulse, setSystemPulse] = useState(0)
  const [resumable, setResumable] = useState<SessionProgress | undefined>()
  /*
   * Die Trainingstage für die Serie (K2).
   *
   * Wie der Lernstand nach jeder Einheit neu gelesen — eine gerade beendete
   * Einheit ist ein Tag mehr, und der soll sofort dastehen und nicht erst
   * beim nächsten Öffnen.
   */
  const [practisedCourses, setPractisedCourses] = useState<CourseId[]>([])
  const homeLayout = useHomeLayout(platform)
  useEffect(() => {
    let active = true
    void platform.settings.read(COURSE_PROGRESS_KEY).then(value => {
      if (active) setPractisedCourses(courseProgress(value))
    }).catch(() => undefined)
    return () => { active = false }
  }, [platform, pageId, tab])
  const [introductionSeen, setIntroductionSeen] = useState(false)
  useEffect(() => {
    let active = true
    void platform.settings.read(COURSE_INTRODUCTION_SEEN_KEY).then(value => {
      if (active) setIntroductionSeen(value === true)
    }).catch(() => undefined)
    return () => { active = false }
  }, [platform, pageId, tab])
  const [trainingDays, setTrainingDays] = useState<readonly string[]>([])
  const [trainingDaysLoaded, setTrainingDaysLoaded] = useState(false)
  useEffect(() => {
    void loadTrainingDays()
      .then((days) => { setTrainingDays(days); setTrainingDaysLoaded(true) })
      .catch(() => undefined)
  }, [running])

  /*
   * Die schon gelehrten Ziffern des Major-Systems (D5).
   *
   * Ebenfalls nach jeder Einheit neu gelesen — die Lektion darin kann eine
   * dazugelegt haben. Ohne das zeigte die nächste Einheit desselben Besuchs
   * wieder dieselbe Ziffer.
   */
  /*
   * Die Messungen (M3, D-006).
   *
   * `open` ist die Messung, die noch läuft — sie überlebt bewusst das
   * Schließen der App: Zwischen dem Einprägen und dem Abruf am Folgetag
   * liegen Stunden, und genau darin besteht die Messung.
   */
  const [runs, setRuns] = useState<readonly BenchmarkRun[]>([])
  const [open, setOpen] = useState<
    { run: BenchmarkRun; items: readonly string[]; id: string } | undefined
  >()
  const [measuring, setMeasuring] = useState(false)
  /*
   * Nur der jüngste Ladevorgang darf den Stand setzen (Fund vom 9.12.2026 im iOS-Simulator): Beim
   * Abbrechen wird zweimal geladen — einmal sofort, einmal nachdem die Zeile als abgebrochen
   * gespeichert ist. Kam die ältere Antwort zuletzt an, galt die Messung als noch offen und der
   * erste Schritt als „erledigt“.
   */
  const benchmarkLoad = useRef(0)
  const reloadBenchmark = useCallback(() => {
    const ticket = ++benchmarkLoad.current
    void Promise.all([loadRuns(), loadOpenRun()])
      .then(([loadedRuns, loadedOpen]) => {
        if (ticket !== benchmarkLoad.current) return
        setRuns(loadedRuns)
        setOpen(loadedOpen)
      })
      .catch(() => undefined)
  }, [])
  useEffect(reloadBenchmark, [reloadBenchmark, running, measuring])

  const [taught, setTaught] = useState<readonly number[]>([])
  useEffect(() => {
    void loadTaught()
      .then(setTaught)
      .catch(() => undefined)
  }, [running])

  /*
   * `undefined` heißt „noch nicht nachgesehen“ und nicht „noch nicht
   * gelehrt“ — sonst bekäme jemand die Palastlektion ein zweites Mal, nur
   * weil die Datenbank beim Start eine Handbreit langsamer war als der
   * Finger. Der Planer lehrt ausdrücklich nur bei `false`.
   */
  const [own, setOwn] = useState<readonly OwnPalace[]>([])
  const reloadOwn = useCallback(() => {
    void loadOwnPalaces()
      .then(setOwn)
      .catch(() => undefined)
  }, [])
  useEffect(reloadOwn, [reloadOwn, running])

  const [palaceTaught, setPalaceTaught] = useState<boolean | undefined>(undefined)
  useEffect(() => {
    void loadPalaceTaught()
      .then(setPalaceTaught)
      .catch(() => undefined)
  }, [running])

  // Geschichte und Verknüpfung (D5): dieselbe Vorsicht wie beim Palast —
  // `undefined` heißt „noch nicht nachgesehen“, und dann lehrt der Planer nicht.
  const [storyTaught, setStoryTaught] = useState<boolean | undefined>(undefined)
  const [linkTaught, setLinkTaught] = useState<boolean | undefined>(undefined)
  // Das Verfahren des Major-Systems (D5): ein Ja/Nein wie die drei anderen.
  const [majorMethodTaught, setMajorMethodTaught] = useState<boolean | undefined>(undefined)
  useEffect(() => {
    void loadStoryTaught()
      .then(setStoryTaught)
      .catch(() => undefined)
    void loadLinkTaught()
      .then(setLinkTaught)
      .catch(() => undefined)
    void loadMajorMethodTaught()
      .then(setMajorMethodTaught)
      .catch(() => undefined)
  }, [running])

  // Eine unterbrochene Einheit steht beim nächsten Start wieder da (B5).
  useEffect(() => {
    void loadProgress()
      .then((progress) => {
        if (progress !== undefined && progress.blockIndex < progress.plan.blocks.length) {
          setResumable(progress)
        }
      })
      .catch(() => undefined)
  }, [])

  /*
   * Die schon terminierten Zwillingspaare (D-027), kanonisch als
   * `A%B`-Menge. Der Vorrat ist endlich: Was einen Termin hat, kommt nie
   * wieder als neu — und sind weniger als drei Paare übrig, fällt das
   * Modul aus der Lernrotation (der Planer prüft dieselbe Regel am Vorrat).
   */
  const [twinsDone, setTwinsDone] = useState<ReadonlySet<string>>(new Set())
  useEffect(() => {
    void loadTrackedWords('twins', training)
      .then((words) => setTwinsDone(new Set(words.map((word) => twinChoices(word).join('%')))))
      .catch(() => undefined)
  }, [training, running])

  /*
   * Persönlichkeiten (Nutzerwunsch 02.09.): derselbe endliche Vorrat wie bei
   * den Zwillingen, dieselbe Regel. Wer schon einen Termin hat, kommt nie
   * wieder als neu; ist der Rest aufgebraucht, fällt das Modul über den
   * Vorratsfilter still aus der Lernrotation. Der Schlüssel ist der Name —
   * die Antwortseite hängt an der Trainingssprache und wäre kein Schlüssel.
   */
  const [peopleDone, setPeopleDone] = useState<ReadonlySet<string>>(new Set())
  useEffect(() => {
    void loadTrackedWords('people', training)
      .then((words) => setPeopleDone(new Set(words.map(factPrompt))))
      .catch(() => undefined)
  }, [training, running])

  /*
   * Kopfrechnen (Nutzerwunsch 05.09.): Was schon einen Termin hat, kommt
   * nicht noch einmal als neuer Stoff — dieselbe Regel wie bei den
   * Persönlichkeiten. Anders als dort ist das Erschöpfen hier aber das
   * **Ziel**: Das Einmaleins ist endlich, und es zu können heißt, es
   * gesehen zu haben.
   */
  const [mathDone, setMathDone] = useState<ReadonlySet<string>>(new Set())
  useEffect(() => {
    void loadTrackedWords('math', training)
      .then((words) => setMathDone(new Set(words.map(factPrompt))))
      .catch(() => undefined)
  }, [training, running])

  /*
   * Die längste Ziffernfolge, die je richtig war (Nutzerwunsch 04.09.).
   *
   * Der Motor für alles oberhalb von sechs Ziffern. Gerechnet aus den
   * Rohereignissen, nie gespeichert — wie Serie und Wiedersehen (D-015,
   * D-019). Nach jeder Einheit neu gelesen, damit die Decke am selben Abend
   * steigt, an dem der Beleg entstanden ist.
   */
  const [longestNumber, setLongestNumber] = useState(0)
  useEffect(() => {
    void loadLongestRecalled('numbers')
      .then(setLongestNumber)
      .catch(() => undefined)
  }, [training, running])

  /*
   * Die letzten Antworten je Modul — Futter für die adaptive Schwierigkeit
   * (D2): gerechnet, nie fortgeschrieben, nach jeder Einheit neu gelesen.
   */
  const [recentByModule, setRecentByModule] = useState<
    Partial<Record<ModuleId, readonly boolean[]>>
  >({})
  useEffect(() => {
    void (async () => {
      const entries = await Promise.all(
        TRAINING_MODULES.map(
          async (moduleId) =>
            [moduleId, await loadRecentOutcomes(moduleId, DIFFICULTY_WINDOW)] as const,
        ),
      )
      setRecentByModule(Object.fromEntries(entries))
    })().catch(() => undefined)
  }, [running])

  // Das Profil (E). Wie die Serie und die Wiedersehen: aus den Terminen
  // gerechnet, nach jeder Einheit neu gelesen.
  const [dimensionCounts, setDimensionCounts] = useState<
    Partial<Record<DimensionId, DimensionCounts>>
  >({})
  useEffect(() => {
    void loadDimensionCounts(training)
      .then(setDimensionCounts)
      .catch(() => undefined)
  }, [training, running])

  /*
   * Der Schwerpunkt des heutigen Trainings (E5, E6).
   *
   * Er entsteht **nur**, wenn sich zwei Achsen wirklich unterscheiden — das
   * entscheidet `weakest` und nicht diese Datei. Und er wird nur angekündigt,
   * wenn er in der gewählten Zeit überhaupt vorkommen kann: `learnableModules`
   * ist dieselbe Regel, die der Planer benutzt. Zwei Regeln wären zwei
   * Wahrheiten, und die App verspräche einen Schwerpunkt, den der Plan nicht
   * einhält.
   */
  const focus = useMemo(() => {
    /*
     * Zwei Quellen, eine klare Rangfolge (R-1): Erst die Zählung — nur wenn
     * sie **nichts** sagt, darf das selbst genannte Ziel aus dem Ankommen
     * einen Schwerpunkt vorschlagen. Die Quelle wird mitgeführt, weil die
     * Ansage dazu eine andere ist: „dort blieb am wenigsten“ wäre gelogen,
     * wenn in Wahrheit nur der Wunsch spricht.
     */
    const weak = weakest(profileOf(dimensionCounts))
    const measured = weak === undefined ? undefined : moduleForDimension(weak)
    const moduleId = measured ?? focusForGoal(profile?.goal)
    if (moduleId === undefined) return undefined
    if (!learnableModules(MODES[mode].seconds).includes(moduleId)) return undefined
    /*
     * Zwillinge mit erschöpftem Vorrat (D-027): Der Planer ließe den
     * Schwerpunkt still fallen — dann darf er hier auch nicht angekündigt
     * werden. Dieselbe Regel an beiden Orten, sonst zwei Wahrheiten.
     */
    if (moduleId === 'twins' && twinPairs(training).length - twinsDone.size < 3) return undefined
    return { moduleId, source: measured !== undefined ? ('measured' as const) : ('goal' as const) }
  }, [dimensionCounts, mode, profile, training, twinsDone])

  // Der Tagesschwerpunkt kommt seit Schritt 4 aus dem vorbereiteten Plan (`preparePlan`) – eine Rechnung, nicht zwei.

  /**
   * Eine Einheit starten — normal, oder als Übungsrunde zu einer Methode.
   *
   * Die Übungsrunde (Nutzerwunsch 04.09.) kommt über `uebung` herein und
   * enthält **nur** dieses Modul. Vorher setzte „Üben" bloß einen
   * Schwerpunkt und schloss die Seite; auf dem Gerät sah das aus, als
   * lande man grundlos wieder im Core. Der Wunsch war deutlich: „wo nur
   * Dinge zur ausgewählten Methode angeboten werden."
   *
   * Länge und Modul kommen als Argument und nicht aus dem Zustand: Ein
   * `setMode(...)` unmittelbar vor dem Start würde beim selben Durchlauf
   * noch den alten Wert lesen.
   *
   * `onlyModule` ist optional, und das ist seit dem 06.09. der Unterschied
   * zwischen zwei Aufrufern: Die Übungsrunde schränkt auf **ein** Modul ein,
   * „Fordernde Einheit starten" will die **volle** Bandbreite — nur eben
   * fünfzehn Minuten lang. Ohne diese Unterscheidung konnte der zweite Knopf
   * gar nicht starten und musste sich auf `setMode` beschränken.
   */
  /*
   * Ausbau Schritt 4 (4.12.2026): Der Plan entsteht schon vor dem Tipp auf „Beginnen“ – so kann der
   * Startbildschirm sagen, was heute ansteht, und die Einheit ist genau die angekündigte.
   */
  const preparePlan = useCallback(async (laufMode: TrainingMode, now: number, onlyModule?: ModuleId) => {
    const day = dayKeyOf(now, { offsetMinutes: platform.clock.offsetMinutes(now) })
    // Der Seed macht die Einheit reproduzierbar (A11): Aus Tag, Modus und
    // Startzeit folgen genau diese Wörter in genau dieser Reihenfolge.
    const seed = `${day}:${laufMode}:${now}`
    const sessionId = `s-${now.toString(36)}-${createRng(seed).int(1_000_000).toString(36)}`
    const seconds = MODES[laufMode].seconds

    /*
     * Welche Rechenstufen offen sind — gerechnet aus dem, was schon einen
     * Termin hat, nie gespeichert (dieselbe Haltung wie bei Serie und
     * Wiedersehen, D-019).
     *
     * Stufenweise, wie bei der Zahllänge: Wer das kleine Einmaleins fast
     * durchhat, bekommt die Quadratzahlen dazu — nicht vorher. Die Schwellen
     * liegen knapp unter der vollen Stufe, damit die letzte Aufgabe nicht die
     * Tür blockiert; die übrigen kommen als Wiedersehen ohnehin.
     */
    /*
     * Die Zahllänge dieser Einheit — einmal gerechnet und dreimal gebraucht:
     * für den Vorrat, für die Uhr und für die Rundengröße. Dreimal gerechnet
     * wären drei Wahrheiten über dieselbe Einheit.
     */
    const zahlLaenge = numberLengthFor({
      taught,
      recent: recentByModule['numbers'] ?? [],
      longestRecalled: longestNumber,
    })

    const mathStages: ArithmeticStage[] = ['times']
    if (mathDone.size >= 30) mathStages.push('squares')
    if (mathDone.size >= 44) mathStages.push('powers')
    if (mathDone.size >= 50) mathStages.push('percent')

      /*
       * Vor dem Planen wird gefragt, was heute ansteht (D8).
       *
       * Der Scheduler weiß, welche Wörter fällig sind; `dueLimitFor` sorgt
       * dafür, dass nur so viele zurückkommen, wie in die gewählte Zeit
       * passen. Wer zwei Wochen weg war, bekommt keinen Berg vorgesetzt,
       * sondern holt den Rückstand über mehrere Tage auf (C7).
       */
      const due: Partial<Record<ModuleId, string[]>> = {}
      let dueTotal = 0
      try {
        // Ausbau 8.12.2026, Punkt 3: Ein Vortrag mit Datum bekommt in der Woche davor mehr Platz (nachgeladen, Kaltstart-Budget).
        const tracked = await import('../data/talks.ts')
          .then(async (talks) => talks.withTalkDeadlines(await loadDue(training), training, day))
          .catch(() => loadDue(training))
        const limit = dueLimitFor(Math.round(seconds * 0.15))
        // Schritt 4: Wie viel insgesamt fällig wäre – für den Hinweis nach einer Pause.
        dueTotal = countDue(tracked, day)
        for (const item of selectDue(tracked, day, limit, isOwnItem)) {
          const moduleId = moduleOf(item.itemId) as ModuleId
          const word = wordOf(item.itemId)
          /*
           * Ein Gang durch einen eigenen Palast, den es nicht mehr gibt, wird
           * übergangen statt gefragt (G3). Die Kennung `own~7#own3` bleibt
           * gültig — nur steht auf dem Schild nichts mehr, und „Was lag hier?“
           * ohne das „hier“ ist keine Frage. Gelöscht wird deshalb nichts: Wer
           * seinen Palast neu anlegt, hat seine Gänge wieder.
           */
          if (moduleId === 'palace' && ownPalaceGone(word, own)) continue
          ;(due[moduleId] ??= []).push(word)
        }
      } catch {
        // Ohne Datenbank gibt es eben kein Wiedersehen. Die Einheit läuft
        // trotzdem — ein Training, das an einem Lesefehler scheitert, wäre
        // der schlechtere Tausch.
      }

      const memoryGraph = await loadMemoryGraph().catch(() => createMemoryGraph())
      const ownPool = await loadOwnPool(training).catch(() => [])
      const memoryPool = composeMemoryPool(memoryGraph)
      /*
       * Die Personenliste wird erst hier geholt, nicht beim ersten Bild: Sie
       * wiegt gut zwei Kilobyte und wird auf dem Startbildschirm nie
       * gebraucht. Fällt das Nachladen aus — offline, Datei weg —, bleibt der
       * Vorrat leer, und der Vorratsfilter nimmt das Modul still heraus. Die
       * Einheit läuft ohne es weiter; das ist der bessere Tausch.
       */
      const peoplePool = await import('../core/content/people.ts')
        .then((modul) => modul.peoplePool(training, seed))
        .catch(() => [] as readonly string[])
      const memoryAnchors = new Set(memoryGraph.edges.map((edge) => edge.from))
      const mission = composeDailyMission({
        seconds,
        dueByModule: Object.fromEntries(
          Object.entries(due).map(([moduleId, items]) => [moduleId, items.length]),
        ),
        personalScenes: memoryPool.length,
        untrainedPersonalItems:
          memoryGraph.nodes.filter(
            (node) => !memoryAnchors.has(node.id) && node.lastRecalledAt === undefined,
          ).length +
          ownPool.length,
        dimensions: dimensionCounts,
        interferenceErrors: (recentByModule['twins'] ?? []).filter((correct) => !correct).length,
      })

      const plan = planSession({
        mode: laufMode,
        day,
        language: training,
        seed,
        /*
         * Zahlen kommen nicht aus einer Liste, sondern werden aus dem Seed
         * erzeugt (D10): Eine feste Liste wäre nach zwei Wochen durchgesehen,
         * und die App misst dann Wiedererkennen statt Gedächtnis. Sechzig
         * reichen weit über die längste Einheit hinaus — der Planer nimmt
         * sich, was er braucht.
         */
        pools: {
          words: wordPool(training),
          faces: namePool(training),
          /*
           * Die Decke wächst mit dem Lernstand (Nutzerbefund 04.09.): Wer
           * erst die 1 kennt, bekommt keine sechsstellige Zahl vorgesetzt.
           * Begründung und Messung stehen bei `numberLengthFor`.
           */
          numbers: numberPool(seed, 60, zahlLaenge),
          /*
           * Missionen ziehen aus demselben Namensvorrat wie die Gesichter
           * (H1): Aus dem Namen entsteht die ganze Szene, so wie aus ihm das
           * Gesicht entsteht. Dass „Elena“ in beiden Modulen vorkommen kann,
           * ist kein Versehen — es sind zwei verschiedene Aufgaben zu
           * derselben Person, und in der Datenbank auch zwei Einträge.
           */
          missions: namePool(training),
          /*
           * Gänge durch einen Palast (G). Wie die Zahlen aus dem Seed
           * erzeugt: Derselbe Palast, andere Gegenstände — der Vorrat geht
           * nie aus, und niemand läuft zweimal durch dieselbe Wohnung mit
           * denselben Dingen darin.
           */
          palace: walkPool(seed, 30, [
            ...READY_PALACES.map((id) => ({ id, stationIds: [] })),
            ...own.map((palace) => ({
              id: palace.id,
              stationIds: palace.stations.map((station) => station.id),
              ...(palace.walkLength === undefined ? {} : { walkLength: palace.walkLength }),
            })),
          ]),
          /*
           * Rückwärts-Folgen (D7): wie die Zahlen aus dem Seed erzeugt und
           * sprachfrei. Vierzig, nicht zwanzig — der Schwerpunkt kann dem
           * Modul in der längsten Einheit jede zweite Runde geben (E5), und
           * vier Runden à sechs Fragen sind vierundzwanzig. Der Planer nimmt
           * sich, was er braucht.
           */
          reverse: spanPool(
            seed,
            40,
            // Die Spannenlänge wandert mit der eigenen Quote (D2): vier als
            // Boden, sechs als Decke, fünf der Anfang.
            spanLengthFor({ recent: recentByModule['reverse'] ?? [] }),
          ),
          /*
           * Zwillinge (D-027): endlicher, kuratierter Vorrat — gefiltert um
           * alles, was schon einen Termin hat (in beliebiger Orientierung).
           * Reicht der Rest nicht für eine Runde, nimmt der Planer das
           * Modul selbst aus der Lernrotation.
           */
          twins: twinPool(training, seed).filter(
            (item) => !twinsDone.has(twinChoices(item).join('%')),
          ),
          /*
           * Bilder (Achse „Visuell“): aus dem Seed erzeugt wie Zahlen und
           * Gänge — der Vorrat geht nie aus, und dieselbe Kennung ergibt
           * beim Wiedersehen dasselbe Bild.
           */
          gaze: gazePool(seed, 24),
          /*
           * Eigene Inhalte (I · D-032): Der Vorrat sind die Paare des
           * Menschen ohne Termin. Ist er leer — bei den meisten —, nimmt
           * der Vorratsfilter das Modul still aus der Lernrotation.
           */
          facts: ownPool,
          /*
           * Der Memory-Graph (D-036): Der Missions-Komponist wählt die
           * schwächsten Anker mit ihren Dingen — FSRS bleibt die Wahrheit
           * über das Wann; hier steht nur das Was. Leer bei den meisten:
           * Der Vorratsfilter nimmt das Modul dann still heraus.
           */
          memory: memoryPool,
          /*
           * Persönlichkeiten (Nutzerwunsch 02.09.): kuratiert und endlich,
           * gefiltert um alles, was schon einen Termin hat. Ohne Bild — der
           * Grund steht in `core/content/people.ts`.
           */
          people: peoplePool.filter((item) => !peopleDone.has(factPrompt(item))),
          /*
           * Kopfrechnen: der Vorrat der offenen Stufen, ohne alles, was schon
           * einen Termin hat.
           */
          math: arithmeticPool(seed, mathStages).filter(
            (item) => !mathDone.has(factPrompt(item)),
          ),
        },
        numberDigits: zahlLaenge,
        due,
        taught,
        palaceTaught,
        storyTaught,
        linkTaught,
        majorMethodTaught,
        /*
         * D2: ein Stück mehr oder weniger je Modul, aus der eigenen
         * Trefferquote gerechnet. Keine Anzeige — Planung, keine Aussage
         * über den Menschen (R-1).
         */
        difficulty: Object.fromEntries(
          TRAINING_MODULES.map((moduleId) => [
            moduleId,
            itemsDeltaFor({ recent: recentByModule[moduleId] ?? [] }),
          ]),
        ),
        // Was der Mensch im Lernbereich geübt haben will, geht vor: Er hat es
        // gerade eben ausgesucht, die Zählung spricht über die letzten Wochen.
        /*
         * Der eingestellte Takt (Nutzerbefund 05.09.). Er verschiebt keine
         * Sekunde des Zeitbudgets — er entscheidet nur, wie viele Stücke in
         * dieselbe Zeit passen.
         */
        pace: tempo.pace,
        focus: onlyModule ?? mission.focus ?? focus?.moduleId,
        /*
         * Eine Übungsrunde enthält genau ein Modul. Der Planer lässt ein
         * erzwungenes Einzelmodul bewusst nicht still herausfallen — und das
         * ist hier richtig: Wer „Zahlen üben" antippt, will Zahlen und nicht
         * einen Ersatz. Keiner der vier Vorräte kann leer sein; die Paläste
         * fallen notfalls auf die drei eingebauten zurück.
         */
        modules: onlyModule === undefined ? mission.modules : [onlyModule],
      })
      return { plan, sessionId, day, mode: laufMode, onlyModule, dueTotal, mission }
  }, [training, platform, taught, palaceTaught, storyTaught, linkTaught, majorMethodTaught, own, focus, peopleDone, mathDone, longestNumber, recentByModule, dimensionCounts, tempo.pace])
  // `from` hält fest, aus welchem Stand der Plan entstand: Ändert sich etwas, wovon er abhängt (Takt, Paläste,
  // Lernstand …), entsteht `preparePlan` neu – und ein alter Plan wird nicht mehr gestartet (Gate 7.12.2026).
  const [prepared, setPrepared] = useState<(Awaited<ReturnType<typeof preparePlan>> & { from: typeof preparePlan }) | undefined>()
  // Der Tagesschwerpunkt kommt aus demselben vorbereiteten Plan – eine Rechnung, ein Zustand.
  const missionPreview = prepared?.mission

  const start = useCallback((uebung?: { onlyModule?: ModuleId; mode: TrainingMode }) => {
    // Der erste Ton der Einheit, ausgelöst vom Fingertipp — genau die Geste,
    // die iOS verlangt, bevor eine Seite überhaupt klingen darf.
    platform.sound.play('start')
    const laufMode = uebung?.mode ?? mode
    const now = platform.clock.now()
    const day = dayKeyOf(now, { offsetMinutes: platform.clock.offsetMinutes(now) })
    // Den vorbereiteten Plan nur einmal benutzen – ein Abbruch und Neustart bekommt eine neue Einheit.
    const ready = prepared !== undefined && prepared.from === preparePlan && prepared.mode === laufMode && prepared.day === day && prepared.onlyModule === uebung?.onlyModule ? prepared : undefined
    setPrepared(undefined)
    void (async () => {
      const { plan, sessionId } = ready ?? (await preparePlan(laufMode, now, uebung?.onlyModule))
      const progress: SessionProgress = {
        sessionId,
        plan,
        blockIndex: 0,
        results: [],
        startedAt: now,
      }

      setResumable(undefined)
      setRunning(progress)
      void beginSession(progress, day, now).catch(() => undefined)
    })()
  }, [mode, platform, prepared, preparePlan])

  // Den Plan für die Vorschau bereithalten: neu, sobald sich Zeit, Stand oder Seite ändern (Schritt 4).
  useEffect(() => {
    if (running !== undefined) return
    let active = true
    const timer = window.setTimeout(() => {
      void preparePlan(mode, platform.clock.now()).then((next) => { if (active) setPrepared({ ...next, from: preparePlan }) }).catch(() => undefined)
    }, 250)
    return () => { active = false; window.clearTimeout(timer) }
  }, [mode, running, pageId, tab, preparePlan, platform, systemPulse])

  const leave = useCallback(() => {
    setRunning(undefined)
    // Eine Einheit hat den Stand verändert — der Abgleich folgt still (D-038).
    scheduleDriveSync(platform)
  }, [platform])

  // Bleibt die App über die Tagesgrenze offen (oder kommt eine installierte
  // App am nächsten Morgen zurück), muss „heute“ mitgehen — sonst landen die
  // Gewohnheiten unter gestern und der Folgetag der Messung wartet weiter
  // (Prüfung 23.12.2026).
  const computeToday = useCallback(() => {
    const now = platform.clock.now()
    return dayKeyOf(now, { offsetMinutes: platform.clock.offsetMinutes(now) })
  }, [platform])
  const [today, setToday] = useState(computeToday)
  useEffect(() => {
    const tick = () => setToday((previous) => {
      const next = computeToday()
      return next === previous ? previous : next
    })
    tick()
    const timer = window.setInterval(tick, 60_000)
    document.addEventListener('visibilitychange', tick)
    window.addEventListener('focus', tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
      window.removeEventListener('focus', tick)
    }
  }, [computeToday])

  const streak = useMemo(() => streakOf(trainingDays, today), [trainingDays, today])

  /*
   * Die Tageserinnerung (B8).
   *
   * Sie wird nach **jeder** Einheit neu gesetzt, und sie entfällt für heute,
   * sobald heute trainiert wurde: Eine App, die abends fragt, ob man schon
   * geübt hat, obwohl sie es weiß, ist lästig und wirkt dumm.
   */
  const [daily, setDaily] = useState<TimeOfDay | undefined>(undefined)
  const [dailyLoaded, setDailyLoaded] = useState(false)
  const reloadDaily = useCallback(() => {
    void loadDailyTime()
      .then((time) => { setDaily(time); setDailyLoaded(true) })
      .catch(() => undefined)
  }, [])
  useEffect(reloadDaily, [reloadDaily, running])

  useEffect(() => {
    // Erst entscheiden, wenn Uhrzeit und Trainingstage gelesen sind: Ein
    // vorschnelles „Absagen“ beim Start konnte eine gleich danach gesetzte
    // Erinnerung überholen und sie auf morgen schieben (Prüfung 23.12.2026).
    if (!dailyLoaded || !trainingDaysLoaded) return
    if (daily === undefined) {
      void platform.reminders.cancel(DAILY_REMINDER_ID).catch(() => undefined)
      return
    }
    const now = platform.clock.now()
    const at = nextDailyAt(daily, now, (at) => platform.clock.offsetMinutes(at))
    if (!needsDailyReminder(trainingDays, reminderDay(at, platform.clock.offsetMinutes(at)))) {
      void platform.reminders.cancel(DAILY_REMINDER_ID).catch(() => undefined)
      return
    }
    void platform.reminders
      .schedule({
        id: DAILY_REMINDER_ID,
        at,
        title: dictionary.reminder.dailyTitle,
        body: dictionary.reminder.dailyBody,
      })
      .catch(() => undefined)
  }, [daily, dailyLoaded, dictionary, platform, trainingDays, trainingDaysLoaded])

  /*
   * Gewohnheits-Erinnerungen (Nutzerwunsch 30.11.2026) nach dem Start einmal
   * neu planen — verzögert geladen, damit Texte und Kernlogik nicht im
   * Kaltstart hängen (P4). Der Push-Worker wiederholt sie selbst; das hier
   * hält das „solange offen“-Gerät und eine verlorene Planung am Laufen.
   */
  useEffect(() => {
    void import('./habitReminders.ts')
      .then((module) => module.rescheduleHabitReminders(platform, language))
      .catch(() => undefined)
  }, [platform, language])

  /*
   * Die Wiedersehen — gerechnet, nicht fortgeschrieben (D-019). Nach jeder
   * Einheit neu gelesen: Was dort passiert ist, steht in den Terminen.
   */
  const [reviewed, setReviewed] = useState<readonly { reviews: number }[]>([])
  useEffect(() => {
    void loadReviewed(training)
      .then(setReviewed)
      .catch(() => undefined)
  }, [training, running])
  const returns = useMemo(() => returnsOf(reviewed), [reviewed])

  // Erreichtes (K3): aus den Zahlen gerechnet, die es ohnehin gibt. Die
  // Modul-Tatsachen (D-030) zählen Gelegenheiten ohne Verlust — dieselben
  // Zahlen, aus denen auch das Profil besteht (E3), nur anders gefragt.
  const achievementInput = useMemo(() => {
    const heldOf = (dimension: DimensionId) => {
      const counts = dimensionCounts[dimension]
      return counts === undefined ? 0 : counts.chances - counts.lost
    }
    return {
      returnsTotal: returns.total,
      returnsLongest: returns.longest,
      streakBest: streak.best,
      taughtCount: taught.length,
      completedBenchmarks: runs.filter(isComplete).length,
      hasOwnPalace: own.length > 0,
      heldBackTotal: heldOf('working'),
      toldApartTotal: heldOf('attention'),
      detailsHeldTotal: heldOf('visual'),
      namesHeldTotal: heldOf('faces'),
      longestNumberDigits: longestNumber,
    }
  }, [returns, streak.best, taught.length, runs, own, dimensionCounts, longestNumber])


  /*
   * Was die Messung gerade von einem will.
   *
   * Läuft keine, ist die nächste fällig, wenn seit der letzten vierzehn Tage
   * vergangen sind — und die allererste sofort. Läuft eine, entscheidet
   * `nextStep`, ob gerade abgerufen, gewartet oder das Fenster verpasst wird.
   */
  const step = useMemo(() => {
    if (open === undefined) {
      const last = runs[runs.length - 1]
      const due = nextRunDue(last)
      return last === undefined || (due !== undefined && today >= due)
        ? ({ kind: 'invite' } as const)
        : ({ kind: 'none' } as const)
    }
    return nextStep(open.run, platform.clock.now(), today)
  }, [open, platform, runs, today])

  /*
   * Was nach einem Abbruch dasteht.
   *
   * `undefined`, solange keiner passiert ist. Danach die Auskunft, ob sofort
   * wieder gemessen werden kann oder erst in vierzehn Tagen — das ist der
   * einzige Unterschied, den ein Abbruch macht, und er gehört gesagt.
   */
  const [aborted, setAborted] = useState<'again' | 'later' | undefined>(undefined)

  const abortBenchmark = useCallback(() => {
    if (open === undefined) return
    // Ob schon eine Zahl entstanden ist, steht in der Zeile selbst — genau
    // daran hängt auch `nextRunDue`.
    const measured = open.run.immediate !== undefined
    setMeasuring(false)
    setAborted(measured ? 'later' : 'again')
    void abandonRun(open.id)
      .catch(() => undefined)
      .finally(reloadBenchmark)
  }, [open, reloadBenchmark])

  /*
   * R3-04 (Runde 3): Der Startvorgang ist sofort gesperrt — synchron im Ref,
   * damit ein zweiter Tipp gar nicht erst losläuft, und sichtbar über
   * `starting`, damit der Knopf im selben Moment inaktiv wird. Die eigentliche
   * Invariante liegt darunter in `beginRun`: Zwei parallele Starts können dort
   * nicht zwei Messungen anlegen, und vor der Fälligkeit beginnt keine.
   */
  const startingBenchmark = useRef(false)
  const [starting, setStarting] = useState(false)
  const startBenchmark = useCallback(() => {
    if (startingBenchmark.current) return
    startingBenchmark.current = true
    setStarting(true)
    setAborted(undefined)
    void (async () => {
      const now = platform.clock.now()
      const day = dayKeyOf(now, { offsetMinutes: platform.clock.offsetMinutes(now) })
      const started = await beginRun(day, now, training)
      if (!started.ok) {
        /*
         * Abgelehnt heißt: Es läuft bereits eine Messung, oder sie ist noch
         * nicht fällig. Beides ist kein Fehler — der Stand wird neu gelesen,
         * damit die Oberfläche zeigt, was wirklich gilt.
         */
        const open = await loadOpenRun()
        if (open !== undefined) {
          setOpen(open)
          setMeasuring(true)
        }
        return
      }
      setOpen({
        id: started.id,
        items: started.items,
        run: { ordinal: started.ordinal, day, total: started.items.length },
      })
      setMeasuring(true)
    })()
      .catch(() => undefined)
      .finally(() => {
        startingBenchmark.current = false
        setStarting(false)
      })
  }, [training, platform])


  const greeting = useMemo(() => {
    const lines = dictionary.greetings
    const line = lines[createRng(today).int(lines.length)] ?? dictionary.app.tagline
    // Der Rufname aus dem Ankommen macht aus dem Tagessatz eine Anrede.
    // Mehr Personalisierung gibt es nicht — der Satz bleibt derselbe für alle.
    const name = profile?.name
    return name === undefined ? line : `${dictionary.onboarding.hello} ${name}. ${line}`
  }, [dictionary, today, profile])

  if (!ready || !profileReady) return null

  /*
   * Das Ankommen — nur beim allerersten Öffnen (dann ist im Speicher noch
   * gar kein Profil, auch kein leeres). Es steht vor allen anderen
   * Bildschirmen: Wer es je beantwortet oder übersprungen hat, sieht es nie
   * wieder.
   */
  if (profile === undefined) {
    return (
      <Suspense fallback={null}><OnboardingScreen
        dictionary={dictionary}
        language={language}
        training={training}
        chooseTraining={chooseTraining}
        trainable={trainable}
        trainingSaveFailed={trainingSaveFailed}
        onDone={(answers, firstMemory) => {
          void (async () => {
            if (firstMemory !== undefined) {
              const graph = await loadMemoryGraph()
              const suggestions = suggestMemories({ text: firstMemory })
              await saveMemoryGraph(
                applyRememberedSuggestions(graph, suggestions, platform.clock.now()),
              )
              platform.sound.play('remember')
            }
            saveProfile(answers)
            // Die Zeit-Antwort wird sofort zur Voreinstellung — nicht erst
            // beim nächsten Öffnen. `modeSeeded` ist damit erledigt.
            modeSeeded.current = true
            setMode(suggestedMode(answers))
          })().catch(() => saveProfile(answers))
        }}
      /></Suspense>
    )
  }

  if (measuring && open !== undefined) {
    return (
      <Suspense fallback={<main className="app" role="status">…</main>}><BenchmarkScreen
        platform={platform}
        dictionary={dictionary}
        run={open.run}
        runId={open.id}
        items={open.items}
        onDone={() => setMeasuring(false)}
        onAbort={abortBenchmark}
      /></Suspense>
    )
  }

  if (running !== undefined) {
    return (
      <Suspense fallback={<main className="app" role="status">…</main>}><SessionScreen
        /*
          Der Schlüssel ist die sessionId: „Noch eine Runde“ (B7) setzt eine
          neue Einheit, und der Runner baut seinen Zustand nur beim Einhängen
          auf. Ohne den Schlüssel liefe die alte Einheit weiter.
        */
        key={running.sessionId}
        platform={platform}
        dictionary={dictionary}
        progress={running}
        taught={taught}
        own={own}
        onLeave={leave}
        onComplete={() => setSystemPulse((value) => value + 1)}
        onAgain={start}
      /></Suspense>
    )
  }

  /*
   * Eine Menüseite: Titel, Zurück, ein Inhalt — sonst nichts. `undefined`
   * bei einem gesperrten Eintrag (Erreichtes ohne Erreichtes, Installation
   * außerhalb von iOS) fällt still auf den Startbildschirm zurück.
   */
  if (pageId !== undefined) {
    const reached = achievementsOf(achievementInput)
    /*
     * Der Coach (M · D-031): keine eigene Rechnung, sondern dieselben
     * Befunde, die die App ohnehin hat — Schwerpunkt, D2-Verschiebungen,
     * fällige Messung — als Sätze mit Quelle. Erst hier gerechnet, weil
     * nur die geöffnete Seite sie braucht.
     */
    const coachDeltas = Object.fromEntries(
      TRAINING_MODULES.map((moduleId) => [
        moduleId,
        itemsDeltaFor({ recent: recentByModule[moduleId] ?? [] }),
      ]),
    )
    const coachAdvice = adviceOf({
      weakest: weakest(profileOf(dimensionCounts)),
      deltas: coachDeltas,
      benchmarkDue: step.kind === 'invite',
    })
    const coachContext: CoachContext = {
      language: training,
      streak: { current: streak.length, best: streak.best },
      counts: dimensionCounts,
      deltas: coachDeltas,
      taughtDigits: taught.length,
      hasPalace: own.length > 0,
    }
    const pages: Partial<Record<MenuIconKind, { title: string; body: ReactNode }>> = {
      ...(reached.length > 0
        ? {
            reached: {
              title: dictionary.achievements.heading,
              body: <AchievementsLine input={achievementInput} dictionary={dictionary} />,
            },
          }
        : {}),
      profile: {
        title: dictionary.profile.heading,
        body: (
          <Suspense fallback={null}><ProfilePanel
            counts={dimensionCounts}
            trained={trainingDays}
            today={today}
            dictionary={dictionary}
            runs={runs}
          /></Suspense>
        ),
      },
      /*
        Die Messung bekommt eine Tür im Core (Runde 2, Nutzerwunsch): Reihe,
        Eichung und der nächste Termin sind auffindbar — gestartet wird aber
        weiterhin nur, wenn sie fällig ist. Ein jederzeitiger Startknopf wäre
        genau das Dauermessen, das die Methode ausschließt (F2b, R-1).
      */
      benchmark: {
        title: dictionary.benchmark.heading,
        body: (() => {
          const nextDue = nextRunDue(runs[runs.length - 1])
          const dueLine =
            nextDue === undefined
              ? undefined
              : dictionary.benchmark.nextDueLine.replace(
                  '{day}',
                  new Date(`${nextDue}T00:00:00`).toLocaleDateString(language, {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }),
                )
          return (
            <div className="benchmark-page">
              {step.kind === 'invite' ? (
                <section className="note" role="status">
                  <h2>{dictionary.benchmark.invite}</h2>
                  <p>{dictionary.benchmark.inviteNote}</p>
                  <div className="note-actions">
                    <button type="button" className="quiet" onClick={startBenchmark} disabled={starting}>
                      {dictionary.benchmark.start}
                    </button>
                  </div>
                </section>
              ) : step.kind === 'none' ? (
                dueLine !== undefined && <p className="hint">{dueLine}</p>
              ) : (
                <p className="hint">{dictionary.benchmark.runningNote}</p>
              )}
              <BenchmarkPanel runs={runs} language={training} dictionary={dictionary} />
              {/* Ausbau Schritt 5: eigener Stoff nach 7 und 30 Tagen – getrennt vom Benchmark. */}
              <Suspense fallback={null}><OwnRetention language={language} now={platform.clock.now()} /></Suspense>
              {!runs.some(isComplete) && (
                <p className="hint">{dictionary.benchmark.noneYet}</p>
              )}
            </div>
          )
        })(),
      },
      support: {
        title: supportHeading(language),
        body: <SupportPanel platform={platform} />,
      },
      coach: {
        title: dictionary.coach.heading,
        body: (
          <CoachPanel
            advice={coachAdvice}
            context={coachContext}
            platform={platform}
            dictionary={dictionary}
          />
        ),
      },
      contents: {
        title: dictionary.own.heading,
        body: <OwnPanel language={training} dictionary={dictionary} platform={platform} />,
      },
      memories: {
        title: dictionary.memory.heading,
        body: (
          <MemoryPanel
            platform={platform}
            dictionary={dictionary}
            training={training}
            language={language}
            today={today}
          />
        ),
      },
      about: {
        title: dictionary.onboarding.editHeading,
        body: <AboutPanel dictionary={dictionary} profile={profile} onSave={saveProfile} />,
      },
      palace: {
        title: dictionary.palace.heading,
        body: (
          <PalacePanel
            own={own}
            onChange={reloadOwn}
            platform={platform}
          />
        ),
      },
      reminder: {
        title: dictionary.reminder.heading,
        body: (
          <ReminderPanel
            platform={platform}
            dictionary={dictionary}
            daily={daily}
            suggested={
              profile?.dayPart === undefined ? undefined : reminderTimeFor(profile.dayPart)
            }
            onChange={reloadDaily}
          />
        ),
      },

      science: {
        title: dictionary.science.heading,
        body: <SciencePanel language={language} />,
      },
      /*
        „Geistig aktiv bleiben" steht direkt neben „Was belegt ist" — die
        beiden gehoeren zusammen: Hier stehen Gewohnheiten mit ihrem
        Belegstand, dort die Grundlagen der App mit ihrem. Wer den einen Ton
        kennt, erkennt den anderen wieder (Geraetewunsch 31.08.).
      */
      /*
        Der Lernbereich (Nutzerwunsch 03.09.): alle vier Methoden an einem
        Ort, ohne Uhr. Er steht in der Schublade weit oben, weil er zum
        Anfangen gehört und nicht zur Verwaltung.
      */
      learn: {
        title: dictionary.learn.heading,
        /*
          Nutzer 30.11.2026 „Zusammenlegen“: „Lernen“ und „Lernkurse“ sind ein Bereich. Einführung und
          Kurse nach Kapiteln; die vier Kurzlektionen (mit „Üben“) stehen im Kapitel Merktechniken.
        */
        body: (
          <CoursesPanel
            dictionary={dictionary}
            language={language}
            platform={platform}
            onOpenPalace={() => openPage('palace')}
            onOpenCoach={() => openPage('coach')}
            onPractise={(moduleId, laenge) => {
              /*
               * Die Übungsrunde beginnt sofort und enthält nur diese Methode
               * (Nutzerbefund 04.09.). Vorher wurde hier bloß ein Schwerpunkt
               * gesetzt und die Seite geschlossen — auf dem Gerät sah das
               * aus, als lande man grundlos wieder im Core.
               */
              closePage()
              start({ onlyModule: moduleId, mode: laenge })
            }}
          />
        ),
      },
      /*
        Hilfe und Fragen & Antworten (Nutzerwunsch 04.09.). Zwei Seiten, eine
        Textdatei, ein Panel: Die Hilfe liest man der Reihe nach, die Fragen
        schlägt man nach — derselbe Stoff wäre zweimal geführt der sichere Weg,
        dass eine Hälfte veraltet.
      */
      help: {
        title: helpHeading(language),
        body: <HelpPanel language={language} view="help" />,
      },
      faq: {
        title: faqHeading(language),
        body: <HelpPanel language={language} view="faq" />,
      },
      habits: {
        title: habitsHeading(language),
        body: (
          <HabitsPanel
            platform={platform}
            today={today}
            onOpenBrainCare={() => openPage('brainCare')}
            onOpenLearn={() => openPage('learn')}
          />
        ),
      },
      brainCare: {
        title: brainCareHeading(language),
        body: (
          <BrainCarePanel
            onOpenHabits={() => openPage('habits')}
            onDemanding={() => {
              /*
               * Der Knopf heißt „Fordernde Einheit starten" — also startet er
               * (Gerätemeldung 01.09., erneut am 06.09.).
               *
               * Zweimal gemeldet, wörtlich: „‚lancer une séance exigeante‘
               * ramène au Core" und „fordernde Einheit starten führt zurück
               * ins Core". Der erste Eingriff holte nur den Startknopf ins
               * Bild und gab ihm den Fokus — das war eine Verbesserung am
               * Landeplatz, aber es blieb dabei, dass der Knopf die Einheit
               * bloß **einstellte** statt sie zu beginnen. Ein Etikett mit
               * einem Verb, das nichts tut, wird beim zweiten Mal genauso
               * gemeldet wie beim ersten.
               *
               * Dieselbe Lehre steht seit dem 04.09. eine Ebene höher bei
               * `start`: „Vorher setzte ‚Üben' bloß einen Schwerpunkt und
               * schloss die Seite; auf dem Gerät sah das aus, als lande man
               * grundlos wieder im Core." Genau dieselbe Form, nur am anderen
               * Knopf — und dort war sie längst behoben.
               *
               * Die Länge geht als Argument mit, nicht über den Zustand:
               * `setMode` wirkt erst im nächsten Durchlauf. Es steht trotzdem
               * dabei, damit der Startbildschirm hinterher zeigt, was lief.
               */
              setMode('extended')
              closePage()
              start({ mode: 'extended' })
            }}
          />
        ),
      },
      // Nutzer 1.12.2026 (Logik wie AKIYES): Installieren ist ein Angebot in der App, auf jedem
      // Gerät, solange ANITEW nicht vom Startbildschirm läuft. Auf iOS bleibt der Grund vorn.
      ...(advice.kind !== 'none'
        ? {
            install: {
              title: dictionary.install.app,
              body: (
                <InstallPageMount
                  language={language}
                  ios={advice.kind === 'ios'}
                />
              ),
            },
          }
        : {}),
      privacy: {
        title: dictionary.privacy.heading,
        body: (
          <div className="privacy">
            <p className="privacy-lead">{dictionary.privacy.lead}</p>
            <ul className="privacy-points">
              {dictionary.privacy.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="hint">{dictionary.privacy.honest}</p>
            <a className="privacy-credits" href="/portraits/credits.html">{dictionary.portraitCredits}</a>
          </div>
        ),
      },
      backup: {
        title: dictionary.backup.heading,
        body: <BackupPanel platform={platform} dictionary={dictionary} />,
      },
      sync: {
        title: dictionary.sync.heading,
        body: <SyncPanel platform={platform} dictionary={dictionary} />,
      },
      check: {
        title: dictionary.check.heading,
        body: <FoundationPanel platform={platform} dictionary={dictionary} />,
      },
      settings: {
        title: dictionary.settings.heading,
        body: (
          <div className="settings-page">
            <LanguageSoundControls
              dictionary={dictionary}
              language={language}
              choose={choose}
              training={training}
              chooseTraining={chooseTraining}
              trainable={trainable}
              translated={translated}
              sound={sound}
              tempo={tempo}
              saveFailed={languageSaveFailed || trainingSaveFailed || sound.saveFailed || tempo.saveFailed}
            />
            <p className="hint">{dictionary.settings.note}</p>
            {/* Nach dem anonymen Teilen fragen – ab Werk an (Nutzer 14.12.2026). */}
            <Suspense fallback={null}><ShareAskSetting settings={platform.settings} /></Suspense>
            {/*
              Der Weg zurück auf null gehört dorthin, wo Menschen ihn suchen
              (Runde 4, Nutzerwunsch) — dieselbe Komponente wie unter
              „Sicherung", damit es nur einen Löschweg gibt. Der Hinweis
              nennt vorher die Sicherung: Wer löscht, soll wissen, dass es
              einen Weg gab, vorher etwas mitzunehmen.
            */}
            <p className="hint">{dictionary.settings.resetNote}</p>
            <ResetPanel platform={platform} dictionary={dictionary} />
          </div>
        ),
      },
    }
    const entry = pages[pageId]
    if (entry !== undefined) {
      return (
        <main className="app page" data-page={pageId}>
          {searchOpen && <SearchMount language={language} dictionary={dictionary} onClose={closeSearch}
            onPage={(page, mark) => { openPage(page); if (mark) void import('./search/SearchDialog.tsx').then(({ markOnPage }) => markOnPage(mark)) }}
            onCourse={(course) => { if (pageId !== undefined) closePage(); setTab('courses'); setCourseToOpen(course); window.scrollTo(0, 0) }} />}
          <header className="page-head">
            <button type="button" className="quiet page-back" onClick={closePage}>
              {dictionary.summary.back}
            </button>
            <button type="button" className="quiet search-open" aria-label={searchLabel(language)} onClick={() => setSearchOpen(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></svg></button>
          </header>
          <h1 className="page-title">{entry.title}</h1>
          <section className="page-body">{entry.body}</section>
        </main>
      )
    }
    setPageId(undefined)
  }

  // Im großen Kreis die volle Minute der Wahl, die Spanne klein darunter wie auf den Knöpfen (Nutzer 3.12.2026:
  // „1:00 und unten 60–120 s“). Die Antwortreserve nennt die Einheit selbst („inklusive Antwortreserve“).
  const seconds = MODES[mode].seconds
  const label = `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`
  /*
   * „Erste Schritte“ stehen, bis gemessen, die Einführung geöffnet und ein Kurs
   * gemacht ist. Solange die Anfangsmessung offen ist, trägt diese Karte ihre
   * Einladung — die Einzelkarte darunter entfällt dann, damit es nur einen Knopf gibt.
   */
  const measureDone = hasMeasured(runs, open !== undefined)
  const firstSteps = !(measureDone && introductionSeen && practisedCourses.length > 0)
  const inviteInSteps = firstSteps && !measureDone
  const challenge = (
      <section className="challenge">
        {/* Kein Titel über dem Knopf — „5:00 Beginnen“ erklärt sich, und ein
            Etikett darüber wäre genau das Möbel, das G-2 weglässt. */}
        {/*
          `() => start()` und nicht `start`: Sonst reicht React das
          Klick-Ereignis als Argument durch, und `start` läse darin eine
          Übungsrunde, die es nicht gibt.
        */}
        <button type="button" className="start" onClick={() => start()}>
          <span className="start-time">{label}</span>
          <small className="start-range">{MODE_RANGES[mode]}</small>
          <span className="start-label">{dictionary.start.start}</span>
        </button>

        {/*
          E6: Die Entscheidung wird gesagt, nicht nur getroffen. Eine Zeile,
          keine Meldung — und sie steht nur da, wenn es wirklich einen
          Schwerpunkt gibt (D-011/G-2).
        */}
        {(missionPreview?.focus !== undefined || focus !== undefined) && (
          <>
            <p className="focus">
              {dictionary.profile.focus}{' '}
              <strong>
                {(dictionary.profile.modules as Record<string, string>)[missionPreview?.focus ?? focus?.moduleId ?? '']}
              </strong>
            </p>
            {/*
              Der Grund gehört dazu, sonst ist es eine Behauptung (E6). Und
              zwar der **richtige** Grund: Kommt der Schwerpunkt aus der
              Zählung, steht da die Zählung; kommt er nur aus dem selbst
              genannten Ziel, steht da das Ziel — „dort blieb am wenigsten“
              wäre sonst eine erfundene Messung (R-1).
            */}
            <p className="hint focus-why">
              {missionPreview?.reason === 'due'
                ? dictionary.profile.focusWhyDue
                : missionPreview?.reason === 'personal'
                  ? dictionary.profile.focusWhyPersonal
                  : missionPreview?.reason === 'interference'
                    ? dictionary.profile.focusWhyInterference
                    : missionPreview?.reason === 'undertrained'
                      ? dictionary.profile.focusWhyUndertrained
                      : focus?.source === 'measured'
                        ? dictionary.profile.focusWhy
                        : dictionary.profile.focusWhyGoal}
            </p>
          </>
        )}

        {/* Ausbau Schritt 4: was heute ansteht, aus dem Plan, den „Beginnen“ gleich startet. */}
        {prepared !== undefined && prepared.mode === mode && (
          <Suspense fallback={null}><TodayPreview plan={prepared.plan} dueTotal={prepared.dueTotal} dictionary={dictionary} language={language} /></Suspense>
        )}
        <p className="hint response-time-note">{dictionary.start.answerTime}</p>
        <h2 id="challenge-heading">{dictionary.start.heading}</h2>
        <div className="modes" role="group" aria-labelledby="challenge-heading">
          {MODE_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className={id === mode ? 'mode mode-active' : 'mode'}
              aria-pressed={id === mode}
              aria-describedby={`mode-range-${id}`}
              onClick={() => setMode(id)}
            >
              {dictionary.start.modes[id]}
              <small id={`mode-range-${id}`} className="mode-range" aria-hidden="true">{MODE_RANGES[id]}</small>
            </button>
          ))}
        </div>
      </section>
  )

  return (
    <main
      className={homeLayout.layout.custom && tab === 'today' ? 'app app-tabs home-custom' : 'app app-tabs'}
      style={tab === 'today' ? homeLayout.orderStyle : undefined}
    >
      {searchOpen && <SearchMount language={language} dictionary={dictionary} onClose={closeSearch}
        onPage={(page, mark) => { openPage(page); if (mark) void import('./search/SearchDialog.tsx').then(({ markOnPage }) => markOnPage(mark)) }}
        onCourse={(course) => { if (pageId !== undefined) closePage(); setTab('courses'); setCourseToOpen(course); window.scrollTo(0, 0) }} />}
      {/* Die Frage nach dem anonymen Teilen: nach der Einrichtung, dann alle 15 Tage (Nutzer 14.12.2026). */}
      <Suspense fallback={null}><ShareAsk settings={platform.settings} now={nowFn} /></Suspense>
      <header className="brand">
        <div className="brand-row">
          <h1>{dictionary.app.name}</h1>
          {/*
            Der Menüknopf ist das einzige Möbel neben dem Namen — oben
            rechts, wo ihn jede App-Gewohnheit vermutet. Er öffnet die Liste
            der Seiten; der Startbildschirm selbst bleibt der eine Knopf.
          */}
          {/* Die Suche (Nutzer 2.12.2026): jederzeit alles finden, wie in AKIYES und Ganewa. */}
          <button type="button" className="quiet search-open" aria-label={searchLabel(language)} onClick={() => setSearchOpen(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></svg></button>
          <button
            type="button"
            className="hamburger"
            aria-expanded={menuOpen}
            aria-label={dictionary.menu.heading}
            onClick={() => setMenuOpen(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
        {/*
          Nicht der Werbespruch, sondern ein Satz für heute (D-011/G-7).
          Er wechselt mit dem Tag und ist deshalb aus dem Tagesschlüssel
          gezogen: derselbe Satz den ganzen Tag, morgen ein anderer.
        */}
        <p className="greeting">{greeting}</p>
      </header>

      {/*
        Ganz oben, weil es alles darunter betrifft: Wenn nichts gespeichert
        wird, ist jede Serie und jede Messung darunter vergänglich. Ruhig,
        aber sichtbar — nicht im zugeklappten Fundament-Fach versteckt (P7).
      */}
      {storagePersists === false && (
        <section className="note" role="status">
          <p>{dictionary.storage.note}</p>
        </section>
      )}

      {tab === 'today' && (<>
      {firstSteps && (
        <FirstStepsMount
          language={language}
          measureTitle={dictionary.benchmark.invite}
          measureWhy={dictionary.benchmark.inviteNote}
          measureDone={measureDone}
          measureAction={step.kind === 'invite' && aborted === undefined ? (
            <div className="note-actions">
              <button type="button" className="quiet" onClick={startBenchmark} disabled={starting}>
                {dictionary.benchmark.start}
              </button>
            </div>
          ) : null}
          introDone={introductionSeen}
          courseDone={practisedCourses.length > 0}
          onTab={chooseTab}
        />
      )}

      {/* Die Leiste steht ganz oben — auch im Code, nicht nur per CSS-Reihenfolge. */}
      {!firstSteps && homeLayout.shows('memoryBar') && (
        <MemoryBarMount
          platform={platform}
          language={language}
          practisedCourses={practisedCourses}
          refreshKey={systemPulse}
          onContinueCourse={course => {
            setTab('courses')
            setCourseToOpen(course)
            window.scrollTo(0, 0)
          }}
        />
      )}

      {homeLayout.shows('today') && <TodayLine
        platform={platform}
        dictionary={dictionary}
        training={training}
        today={today}
        onOpenMemories={() => openPage('memories')}
        duration={label}
        refreshKey={systemPulse}
      />}
      {homeLayout.shows('pulse') && <MemoryPulse
        platform={platform}
        training={training}
        today={today}
        refreshKey={systemPulse}
        dictionary={dictionary}
      />}

      {/*
        Die Messung meldet sich nur, wenn sie etwas will (D-011/G-2). Kein
        Dauerbanner, kein Countdown — sie steht da, wenn sie dran ist, und
        sonst gar nicht.
      */}
      {/*
        Nach einem Abbruch: keine Ermahnung, keine Frage, ob man es sich nicht
        doch anders überlegt (G-5, D-015). Nur was passiert ist und wie es
        weitergeht.
      */}
      {aborted !== undefined && (
        <section className="note" role="status">
          <h2>{dictionary.benchmark.abortedTitle}</h2>
          <p>{dictionary.benchmark.abortedNote}</p>
          <p className="hint">
            {aborted === 'again'
              ? dictionary.benchmark.abortedAgain
              : dictionary.benchmark.abortedLater}
          </p>
          {/*
            „Du kannst sofort neu anfangen“ braucht den Knopf dazu.
            Der erste Anlauf verdeckte die Einladung, solange der Hinweis
            stand — der Satz war damit eine Behauptung ohne Weg, und ein
            E2E-Lauf hat genau das getroffen.
          */}
          {aborted === 'again' && step.kind === 'invite' && (
            <div className="note-actions">
              <button type="button" className="quiet" onClick={startBenchmark} disabled={starting}>
                {dictionary.benchmark.start}
              </button>
            </div>
          )}
        </section>
      )}

      {step.kind === 'invite' && aborted === undefined && !inviteInSteps && (
        <section className="note" role="status">
          <h2>{dictionary.benchmark.invite}</h2>
          <p>{dictionary.benchmark.inviteNote}</p>
          <div className="note-actions">
            <button type="button" className="quiet" onClick={startBenchmark} disabled={starting}>
              {dictionary.benchmark.start}
            </button>
          </div>
        </section>
      )}

      {step.kind === 'recall' && (
        <section className="note" role="status">
          <h2>{dictionary.benchmark.ready}</h2>
          <div className="note-actions">
            <button type="button" className="quiet" onClick={() => setMeasuring(true)}>
              {dictionary.benchmark.continue}
            </button>
          </div>
        </section>
      )}

      {step.kind === 'waiting' && (
        <section className="note" role="status">
          <h2>{dictionary.benchmark.waitingTitle}</h2>
          <p>
            {step.phase === 'after20Minutes'
              ? dictionary.benchmark.waitingSoon
              : dictionary.benchmark.waitingTomorrow}
          </p>
        </section>
      )}

      {/*
        Ein verpasstes Fenster wird gesagt und nicht stillschweigend
        weggerechnet: Eine Messung nach drei Stunden ist keine Messung nach
        zwanzig Minuten (F1).
      */}
      {step.kind === 'missed' && open !== undefined && (
        <section className="note" role="status">
          <h2>{dictionary.benchmark.missedTitle}</h2>
          <p>{dictionary.benchmark.missedNote}</p>
          <div className="note-actions">
            <button
              type="button"
              className="quiet"
              onClick={() => {
                void abandonRun(open.id)
                  .catch(() => undefined)
                  .finally(reloadBenchmark)
              }}
            >
              {dictionary.benchmark.discard}
            </button>
          </div>
        </section>
      )}

      {resumable !== undefined && (
        <section className="note" role="status">
          <h2>{dictionary.resume.heading}</h2>
          <p>{dictionary.resume.body}</p>
          <div className="note-actions">
            <button
              type="button"
              className="quiet"
              onClick={() => {
                setRunning(resumable)
                setResumable(undefined)
              }}
            >
              {dictionary.resume.continue}
            </button>
            <button
              type="button"
              className="quiet"
              onClick={() => {
                /*
                 * Erst löschen, dann ausblenden — nicht umgekehrt.
                 *
                 * Vorher lief das Löschen nebenher, und wer unmittelbar danach
                 * die App neu lud, bekam die verworfene Einheit zurück: Das
                 * Neuladen überholte den Schreibvorgang in der Datenbank. Ein
                 * E2E-Test hat genau das getroffen. Die paar Millisekunden
                 * Wartezeit sind der richtige Tausch — „verworfen“ muss
                 * verworfen bleiben, auch wenn das Telefon im nächsten
                 * Augenblick abstürzt.
                 */
                void clearProgress()
                  .catch(() => undefined)
                  .finally(() => setResumable(undefined))
              }}
            >
              {dictionary.resume.discard}
            </button>
          </div>
        </section>
      )}

      {homeLayout.shows('start') && challenge}

      {homeLayout.shows('history') && <div className="today-history" aria-label={dictionary.today.heading}>
        <TrainingJourney courses={practisedCourses} days={trainingDays} today={today} returns={returns.total} language={language} />
        <StreakLine streak={streak} dictionary={dictionary} />
        <ReturnsLine returns={returns} dictionary={dictionary} />
      </div>}

      {/*
        Der Tipp des Tages (Geraetewunsch 31.08.) — hoechstens einmal taeglich,
        wegtippbar, mit dem Abschalter in sich selbst. Er sitzt bewusst hier
        und nicht ueber dem Start: Er soll begleiten, nicht den Weg
        versperren (D-015).
      */}
      <HomeTodayCardsMount
        platform={platform}
        language={language}
        today={today}
        practisedCourses={practisedCourses}
        refreshKey={systemPulse}
        layout={homeLayout.layout}
        editing={homeLayout.editing}
        onChange={homeLayout.change}
        onEditing={homeLayout.setEditing}
        installable={advice.kind !== 'none'}
        trained={trainingDays.length > 0}
        onOpen={openPage}
      />

      {homeLayout.shows('tip') && <DailyTipMount platform={platform} today={today} />}

      <footer className="footer">
        {/*
          Sprache und Ton stehen doppelt: hier am Fuß **und** als
          Core-Seite „Einstellungen“ (Runde 2, Nutzerwunsch) — dieselbe
          Komponente, kein zweiter Zustand.
        */}
        <LanguageSoundControls
          dictionary={dictionary}
          language={language}
          choose={choose}
          training={training}
          chooseTraining={chooseTraining}
          trainable={trainable}
          translated={translated}
          sound={sound}
          tempo={tempo}
          saveFailed={languageSaveFailed || trainingSaveFailed || sound.saveFailed || tempo.saveFailed}
        />

        {/*
          Der Systemcheck aus M0 hat seinen Zweck erfüllt und beherrscht den
          ersten Bildschirm nicht mehr (D-011/G-2). Er bleibt erreichbar, weil
          „läuft ohne Netz“ und „Speicher bereit“ auf einem fremden Telefon die
          ersten Fragen sind, wenn etwas klemmt.
        */}
        {/*
          Die Sicherung steht **über** dem Systemcheck und nicht darunter: Sie
          ist das Einzige hier unten, das jemand irgendwann dringend braucht
          (N2). Zugeklappt bleibt sie trotzdem — sie gehört nicht auf den
          ersten Bildschirm (D-011/G-2).
        */}
        <BenchmarkPanel runs={runs} language={training} dictionary={dictionary} />

        {/*
          Die Wissenschaftsseite steht direkt unter der Messung, weil sie
          dieselbe Frage beantwortet — die Messung sagt, was an *dir* gezählt
          wurde, diese Seite sagt, worauf der ganze Aufbau beruht und wo das
          Wissen aufhört (F6). Zugeklappt, wie alles hier unten: Sie ist
          nichts, was jemand täglich braucht, aber sie muss da sein, bevor die
          App irgendwo behauptet, sie sei wissenschaftlich fundiert (R-2).
        */}
        {/*
          Der eigene Palast steht bei den anderen Einstellungen und nicht auf
          dem Startbildschirm: Man legt ihn einmal an. Zugeklappt bleibt er
          trotzdem erreichbar — und der Hinweis in der Lektion sagt, dass es
          ihn gibt.
        */}
        {/*
          Das Profil steht über dem Palast und unter der Messung: Es ist die
          Auskunft über den Nutzer, die aus dem Training kommt — die aus der
          Messung steht darüber und bleibt davon getrennt (F1).
        */}
      </footer>
      </>)}

      {tab === 'courses' && (
        <section className="page-body home-courses" aria-labelledby="home-courses-heading">
          <CoursesHeadingMount language={language} />
          <CoursesPanel
            key={courseToOpen ?? 'list'}
            dictionary={dictionary}
            language={language}
            platform={platform}
            initialCourse={courseToOpen}
            onOpenPalace={() => openPage('palace')}
            onOpenCoach={() => openPage('coach')}
            onPractise={(moduleId, laenge) => {
              start({ onlyModule: moduleId, mode: laenge })
            }}
          />
        </section>
      )}

      {tab === 'practise' && (
        <PractiseTabMount
          language={language}
          dictionary={dictionary}
          challenge={challenge}
          onMethod={id => start({ onlyModule: id, mode })}
          openPage={openPage}
        />
      )}

      {tab === 'me' && (
        <MeTabMount language={language} dictionary={dictionary} reached={achievementsOf(achievementInput).length > 0} install={advice.kind === 'none' ? undefined : dictionary.install.app} support={supportHeading(language)} openPage={openPage} />
      )}

      {/* Das Menü ist ein eigenes Fenster; die Leiste darf seine unteren Einträge nicht verdecken. */}
      {!menuOpen && <TabBar tab={tab} language={language} onChange={chooseTab} />}

      {/*
        Die Schublade: dieselben zwei Gruppen wie im Kopf gedacht — Dein
        Stand (was aus dem Training über dich zu sagen ist) und App & Gerät
        (alles Technische). „Erreicht“ steht nur da, wenn es etwas gibt (K7),
        „Auf den Startbildschirm“ nur auf iOS. Bernstein gehört dem Menschen,
        das kühle Grün dem Gerät — dieselbe Teilung wie überall (G-8).
      */}
      {menuOpen && (
        <div className="drawer-veil" onClick={() => setMenuOpen(false)}>
          <nav
            className="drawer"
            aria-label={dictionary.menu.heading}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="drawer-close"
              aria-label={dictionary.menu.close}
              onClick={() => setMenuOpen(false)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {/*
              Die Einträge scrollen in einem eigenen Kasten, der Schließen-Knopf
              steht darüber.

              Vorher scrollte die ganze Schublade und der Knopf klebte mit
              `position: sticky` oben — und weil sein Grund durchsichtig ist,
              lief jeder Eintrag durch das ✕ hindurch. Gemessen auf einem
              iPhone 14 Pro: bei Scrollstand 80 „Dein Stand", bei 200
              „Memory DNA", bei 300 „Eigene Inhalte".

              Mehr Abstand hätte das nicht gelöst, sondern nur verschoben,
              welcher Eintrag wann darunterläuft. Ein deckender Streifen dahinter
              löste es zwar, veränderte aber das Aussehen des Knopfs. Der Kasten
              hier löst es an der Wurzel: Sein Inhalt wird an seiner Oberkante
              abgeschnitten und betritt die Knopffläche gar nicht erst.
            */}
            <div className="drawer-scroll">
            <section className="menu-group">
              <h2 className="menu-label">{dictionary.menu.yours}</h2>
              {achievementsOf(achievementInput).length > 0 && (
                <button type="button" className="drawer-item" onClick={() => openPage('reached')}>
                  <MenuIcon kind="reached" />
                  <span>{dictionary.achievements.heading}</span>
                </button>
              )}
              <button type="button" className="drawer-item" onClick={() => openPage('profile')}>
                <MenuIcon kind="profile" />
                <span>{dictionary.profile.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('benchmark')}>
                <MenuIcon kind="benchmark" />
                <span>{dictionary.benchmark.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('coach')}>
                <MenuIcon kind="coach" />
                <span>{dictionary.coach.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('learn')}>
                <MenuIcon kind="learn" />
                <span>{dictionary.learn.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('memories')}>
                <MenuIcon kind="memories" />
                <span>{dictionary.memory.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('contents')}>
                <MenuIcon kind="contents" />
                <span>{dictionary.own.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('about')}>
                <MenuIcon kind="about" />
                <span>{dictionary.onboarding.editHeading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('palace')}>
                <MenuIcon kind="palace" />
                <span>{dictionary.palace.heading}</span>
              </button>
              {/*
                „Geistig aktiv bleiben" gehört hierher (Nutzerentscheidung
                06.09.: „der Punkt sollte her unter ‚Dein Stand' sein und
                nicht ‚App & Gerät'").

                Ich hatte es zuerst zu „Verstehen" gelegt, weil die Seite
                etwas erklärt. Der Einwand ist besser: Sie erklärt nicht nur,
                sie **handelt** — sie hat den Tipp des Tages und den Knopf in
                die fordernde Einheit. Damit steht sie bei dem, was der Mensch
                mit sich vorhat, und nicht bei den Auskunftsseiten.
              */}
              <button type="button" className="drawer-item" onClick={() => openPage('brainCare')}>
                <MenuIcon kind="brainCare" />
                <span>{brainCareHeading(language)}</span>
              </button>
              {/*
                Gewohnheiten fürs Gedächtnis (Nutzerwunsch 30.11.2026) direkt
                darunter und als eigener Punkt, nicht als Reiter: Die Werkzeuge
                braucht man täglich, die Wissensseite liest man selten. Beide
                Seiten verlinken sich gegenseitig.
              */}
              <button type="button" className="drawer-item" onClick={() => openPage('habits')}>
                <MenuIcon kind="habits" />
                <span>{habitsHeading(language)}</span>
              </button>
            </section>
            {/*
              Die Gruppe für alles, was **erklärt** statt zu messen oder
              einzustellen: Unter „Dein Stand" stünde eine Hilfe falsch — sie
              sagt nichts über den Menschen —, und unter „App & Gerät" ginge
              sie zwischen Sicherung und Einstellungen unter. Wer Hilfe sucht,
              sucht sie oben.

              Nutzerbefund 06.09., wörtlich: „wo bleibt jetzt aktiv bleiben.
              Das finde ich nicht mehr im Core." Gemessen am Telefon
              (390 × 844): Das Menü ist 1328 Pixel hoch, sichtbar sind 633 —
              und „Geistig aktiv bleiben" saß bei 1027, als dritter Eintrag
              unter „App & Gerät". Es war nie weg, aber es stand zwischen
              Datenschutz und Sicherung, während direkt darüber eine Gruppe
              namens „Verstehen" aufmachte, in der es nicht vorkam.

              Beide Seiten erklären etwas und stellen nichts ein. Sie stehen
              deshalb jetzt hier. „App & Gerät" wird dadurch um zwei Einträge
              kürzer, und das zählt am Telefon doppelt: Diese Gruppe ist dort
              als einzige **einspaltig** (`anitew-core-mobile.css`), acht
              Einträge waren allein 656 Pixel.
            */}
            <section className="menu-group">
              <h2 className="menu-label">{understandLabel(language)}</h2>
              <button type="button" className="drawer-item" onClick={() => openPage('help')}>
                <MenuIcon kind="help" />
                <span>{helpHeading(language)}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('faq')}>
                <MenuIcon kind="faq" />
                <span>{faqHeading(language)}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('science')}>
                <MenuIcon kind="science" />
                <span>{dictionary.science.heading}</span>
              </button>
            </section>
            <section className="menu-group menu-group-device">
              <h2 className="menu-label">{dictionary.menu.device}</h2>
              <button type="button" className="drawer-item" onClick={() => openPage('reminder')}>
                <MenuIcon kind="reminder" />
                <span>{dictionary.reminder.heading}</span>
              </button>
              {advice.kind !== 'none' && (
                <button type="button" className="drawer-item" onClick={() => openPage('install')}>
                  <MenuIcon kind="install" />
                  <span>{dictionary.install.app}</span>
                </button>
              )}
              <button type="button" className="drawer-item" onClick={() => openPage('privacy')}>
                <MenuIcon kind="privacy" />
                <span>{dictionary.privacy.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('backup')}>
                <MenuIcon kind="backup" />
                <span>{dictionary.backup.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('sync')}>
                <MenuIcon kind="sync" />
                <span>{dictionary.sync.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('check')}>
                <MenuIcon kind="check" />
                <span>{dictionary.check.heading}</span>
              </button>
              <button type="button" className="drawer-item" onClick={() => openPage('settings')}>
                <MenuIcon kind="settings" />
                <span>{dictionary.settings.heading}</span>
              </button>
            </section>
            </div>
          </nav>
        </div>
      )}
    </main>
  )
}

/*
 * Sprache und Ton — als eine Komponente, weil sie an zwei Orten stehen:
 * am Fuß des Startbildschirms und auf der Core-Seite „Einstellungen“
 * (Runde 2, Nutzerwunsch). Zwei Abschriften derselben Regler wären der
 * sichere Weg, dass eine davon veraltet.
 */
function LanguageSoundControls({
  dictionary,
  language,
  choose,
  training,
  chooseTraining,
  trainable,
  translated,
  sound,
  tempo,
  saveFailed,
}: {
  dictionary: Dictionary
  language: Language
  choose: (next: Language) => void
  training: Language
  chooseTraining: (next: Language) => void
  trainable: readonly Language[]
  translated: boolean
  sound: ReturnType<typeof useSoundSetting>
  tempo: ReturnType<typeof usePaceSetting>
  /** R3-06: Eine der drei Einstellungen ließ sich nicht speichern. */
  saveFailed: boolean
}) {
  return (
    <>
      <label className="language">
        <span>{dictionary.language.label}</span>
        <select value={language} onChange={(event) => choose(event.target.value as Language)}>
          {/* Course-caption languages remain selectable. Incomplete UI languages
              are explicitly labelled as English fallback; onboarding still offers
              only the six complete interface dictionaries. */}
          {SUPPORTED_LANGUAGES.map(
            (tag) => (
              <option key={tag} value={tag}>
                {dictionary.language.names[tag]}{isTranslated(tag) ? '' : ` · ${dictionary.language.fallbackLabel}`}
              </option>
            ),
          )}
        </select>
      </label>
      {/*
        Die Trainingssprache steht nur da, wenn es überhaupt eine Wahl gibt
        (L7, G-2). Ein Auswahlfeld mit einem Eintrag wäre Möbel.
      */}
      {trainable.length > 1 && (
        <label className="language language-training">
          <span>{dictionary.language.training}</span>
          <select
            value={training}
            onChange={(event) => chooseTraining(event.target.value as Language)}
          >
            {trainable.map((tag) => (
              <option key={tag} value={tag}>
                {dictionary.language.names[tag]}{isTranslated(tag) ? '' : ` · ${dictionary.language.fallbackLabel}`}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="button"
        className="sound-toggle"
        onClick={sound.toggle}
        aria-pressed={sound.enabled}
      >
        <span aria-hidden="true">{sound.enabled ? '♪' : '·'}</span>
        {sound.enabled ? dictionary.sound.on : dictionary.sound.off}
      </button>

      {/*
        Die drei Bereiche einzeln (Geraetewunsch 31.08.: „Toene nach
        individuellen Bereichen aktivierbar oder alle auf einmal").

        Sie stehen nur da, wenn der Hauptschalter an ist: Bei stiller App
        waeren drei Schalter, die nichts bewirken, genau die Art Moebel, die
        G-2 verbietet — und der eine Schalter darueber ist bereits das „alle
        auf einmal". Der Inhalt wird verzoegert geladen (P4).
      */}
      {sound.enabled && <SoundAreas dictionary={dictionary} sound={sound} />}

      {/*
        Fehlen Texte oder die eigene Wortliste (Backlog L6), wird auf der
        Rückfallsprache trainiert. Das ist eine Einschränkung und wird als
        solche gesagt, statt sie zu verstecken.
      */}
      {!translated && <p className="hint">{dictionary.language.incomplete}</p>}

      {/*
        Der Satz zur Trainingssprache steht bei ihr und nicht bei der
        Oberfläche — er erklärt, was ein Wechsel bedeutet, und dass er
        nichts verliert.
      */}
      {trainable.length > 1 && (
        <>
          <p className="hint">{dictionary.language.trainingNote}</p>
          {trainable.length < SUPPORTED_LANGUAGES.length && (
            <p className="hint">{dictionary.language.trainingOnly}</p>
          )}
        </>
      )}

      {/*
        Zeit zum Einprägen (Nutzerbefund 05.09.): „Man hat kaum Zeit, sich was
        auszudenken."

        Ein Auswahlfeld und keine drei Knöpfe — und zwar aus zwei Gründen, die
        beide erst ein Fehlschlag gezeigt hat.

        Der erste Entwurf benutzte `.mode`/`.mode-active`, die Pillen der
        Längenwahl. Das kostete zwar kein Byte Kaltstart-CSS, machte aber
        `.mode-active` doppeldeutig: Die Klasse bedeutete „die gewählte Länge",
        wird in sechs Stylesheets beschrieben, und ein Kommentar nennt sie „den
        einzigen anderen Schalter". Zwei Bildschirmprüfungen fanden auf einmal
        zwei gewählte Pillen statt einer — zu Recht.

        Ein eigener Zustandsstil hätte das Kaltstart-CSS von 12 288 auf 12 294
        Byte gehoben. Das Auswahlfeld löst beides: Es ist dieselbe Bauform wie
        die Sprach- und Trainingssprachwahl unmittelbar darüber, erbt deren
        Stil vollständig und braucht weder eine neue Klasse noch eine neue
        Regel.
      */}
      {/*
        `language-pace` ist eine Marke und kein Stil: Sie trägt keine einzige
        CSS-Regel. Ohne sie hieß der Selektor für die App-Sprache
        `.language:not(.language-training) select` — und traf mit dieser Zeile
        plötzlich zwei Felder. Dieselbe Sorte Fehler wie bei `.mode-active`
        einen Schritt vorher: Ein vorhandener Stil ist geliehen, seine
        Bedeutung nicht.
      */}
      <label className="language language-pace">
        <span>{dictionary.settings.pace.heading}</span>
        <select
          value={tempo.pace}
          onChange={(event) => tempo.choose(event.target.value as Pace)}
        >
          {(['much', 'normal', 'little'] as const).map((wahl) => (
            <option key={wahl} value={wahl}>
              {dictionary.settings.pace[wahl]}
            </option>
          ))}
        </select>
      </label>
      <p className="hint">{dictionary.settings.pace.note}</p>

      {/* R3-06: Nicht gespeichert heißt: gesagt, nicht angezeigt. */}
      {saveFailed && (
        <p className="coach-failure" role="alert">
          {dictionary.settings.saveFailed}
        </p>
      )}
    </>
  )
}
