/**
 * Die Texte für „Gewohnheiten fürs Gedächtnis“ (Nutzerwunsch 30.11.2026).
 *
 * Wie `brainCareCopy.ts` außerhalb des Kaltstart-Wörterbuchs: gebraucht nur
 * auf der Seite selbst, die verzögert lädt (P4). Die Sperrliste gilt trotzdem
 * (`tests/core/claims.test.ts` liest diese Datei mit), und
 * `tests/core/habits.test.ts` verbietet zusätzlich jedes Schutzversprechen.
 *
 * Platzhalter in geschweiften Klammern ({n}, {yes}, {no}, {min}, {p}) setzt
 * `fill` ein.
 */

import type { HabitId, HabitReminderId, SleepAnswer } from '../core/habits.ts'

export interface HabitsCopy {
  note: string
  toKnowledge: string
  habits: Record<HabitId, { title: string; body: string }>
  reminders: Record<HabitReminderId, { label: string; title: string; body: string }>
  weekdays: readonly [string, string, string, string, string, string, string]
  time: string
  weekday: string
  reminderAsk: string
  reminderDenied: string
  reminderWhileOpen: string
  reminderNone: string
  reminderFailed: string
  sleepQuestion: string
  sleepAnswers: Record<SleepAnswer, string>
  checkHint: string
  moveQuestion: string
  yes: string
  no: string
  breathe: {
    minutes: string
    start: string
    stop: string
    ready: string
    inhale: string
    exhale: string
    done: string
    hint: string
    durations: string
  }
  screen: {
    today: string
    hours: string
    minutes: string
    goal: string
    save: string
    saved: string
    limits: string
    ios: string
    android: string
    webNote: string
  }
  toLearn: string
  compare: {
    heading: string
    standing: string
    intro: string
    choose: string
    labels: Record<'sleep' | 'move' | 'screen', { tab: string; yes: string; no: string }>
    count: string
    share: string
    caveat: string
    screenNoGoal: string
  }
  honest: string
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (whole, key: string) =>
    values[key] === undefined ? whole : String(values[key]),
  )
}

const DE: HabitsCopy = {
  note: 'Kleine Werkzeuge für das, was mit dem Gedächtnis zusammenhängt. Bei jedem steht, wie gut das belegt ist – und ANITEW zeigt dir, ob sich bei dir etwas ändert: an dem, was am nächsten Tag noch da ist.',
  toKnowledge: 'Hintergrund und Quellen: „Geistig aktiv bleiben“',
  habits: {
    sleep: {
      title: 'Schlaf',
      body: 'Im Schlaf wird gefestigt, was du tagsüber gelernt hast. Eine Einheit am Abend, danach schlafen – und am nächsten Tag zeigt das Training, was geblieben ist.',
    },
    move: {
      title: 'Bewegung',
      body: 'Ausdauer- und Krafttraining verbessern in Studien die Ergebnisse in kognitiven Tests. Gemessen an Tests, nicht am Alltag – ein zügiger Spaziergang zählt trotzdem.',
    },
    social: {
      title: 'Andere Menschen',
      body: 'Wer sozial eingebunden ist, bleibt in Langzeitstudien geistig fitter. Das ist ein Zusammenhang – ob das Treffen die Ursache ist, zeigen die Studien nicht.',
    },
    breathe: {
      title: 'Ruhig atmen',
      body: 'Achtsamkeitsübungen zeigen in Studien kleine Effekte auf Arbeitsgedächtnis und die Steuerung der Aufmerksamkeit – uneinheitlich, und fürs Langzeitgedächtnis nicht gezeigt. Ruhe ist trotzdem etwas wert.',
    },
    think: {
      title: 'Selbst denken, Neues lernen',
      body: 'Was man jederzeit nachschlagen kann, merkt man sich weniger. Versuch es gelegentlich erst selbst, dann sieh nach – und lern Neues mit Absicht.',
    },
    screen: {
      title: 'Bildschirmzeit',
      body: 'Dass Bildschirmzeit selbst dem Gedächtnis schadet, ist nicht sauber gemessen. Was trägt: Wenn das Handy abends Schlaf kostet, kostet es auch das, was der Schlaf festigt.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Erinnerung: Abendeinheit',
      title: 'Zeit für die Abendeinheit',
      body: 'Fünf Minuten üben, danach schlafen – morgen siehst du, was geblieben ist.',
    },
    'habit-winddown': {
      label: 'Erinnerung: Zeit zum Runterfahren',
      title: 'Zeit zum Runterfahren',
      body: 'Bildschirm aus, Licht runter. Im Schlaf wird gefestigt, was heute dazukam.',
    },
    'habit-move': {
      label: 'Erinnerung: kurz bewegen',
      title: 'Kurz raus?',
      body: 'Ein zügiger Spaziergang zählt.',
    },
    'habit-breathe': {
      label: 'Erinnerung: kurz atmen',
      title: 'Kurz atmen',
      body: 'Zwei Minuten ruhig atmen – in ANITEW unter „Gewohnheiten fürs Gedächtnis“.',
    },
    'habit-screen': {
      label: 'Erinnerung: Handy weglegen',
      title: 'Handy weglegen?',
      body: 'Das Handy darf jetzt Pause machen.',
    },
    'habit-social': {
      label: 'Einmal pro Woche: an jemanden denken',
      title: 'Wen könntest du anrufen?',
      body: 'Vielleicht jemanden, von dem du lange nichts gehört hast.',
    },
  },
  weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  time: 'Uhrzeit',
  weekday: 'Wochentag',
  reminderAsk: 'Erinnerungen erlauben',
  reminderDenied: 'Erinnerungen sind für ANITEW im System abgeschaltet. Du kannst sie in den Einstellungen deines Geräts wieder erlauben.',
  reminderWhileOpen: 'Auf diesem Gerät erinnert ANITEW nur, solange die App offen ist. Auf dem iPhone geht es auch bei geschlossener App, wenn ANITEW auf dem Home-Bildschirm liegt.',
  reminderNone: 'Dieses Gerät kann nicht erinnern.',
  reminderFailed: 'Die Erinnerung ließ sich gerade nicht einplanen. Versuch es später noch einmal.',
  sleepQuestion: 'Wie hast du letzte Nacht geschlafen?',
  sleepAnswers: { good: 'gut', fair: 'mittel', poor: 'schlecht' },
  checkHint: 'Freiwillig, ein Tipp – nur für deinen Vergleich.',
  moveQuestion: 'Heute bewegt?',
  yes: 'ja',
  no: 'nein',
  breathe: {
    minutes: '{n} Min',
    start: 'Starten',
    stop: 'Beenden',
    ready: 'bereit',
    inhale: 'ein',
    exhale: 'aus',
    done: 'Fertig. Für heute eingetragen.',
    hint: '4 Sekunden ein, 6 Sekunden aus. Folge dem Kreis.',
    durations: 'Dauer',
  },
  screen: {
    today: 'Heute laut Bildschirmzeit',
    hours: 'Std',
    minutes: 'Min',
    goal: 'Dein Rahmen pro Tag',
    save: 'Eintragen',
    saved: 'Eingetragen.',
    limits: 'Echte App-Limits einstellen (macht dein Handy, nicht ANITEW)',
    ios: 'iPhone: Einstellungen → Bildschirmzeit → App-Limits → Limit hinzufügen. Für abends: „Auszeit“.',
    android: 'Android: Einstellungen → Digital Wellbeing & Jugendschutz → Dashboard → App-Timer. Für abends: „Schlafenszeitmodus“. Je nach Hersteller etwas anders benannt.',
    webNote: 'ANITEW kann andere Apps nicht sperren und die Bildschirmzeit nicht selbst auslesen – das darf nur das System. Deshalb trägst du den Wert hier selbst ein.',
  },
  toLearn: 'Zum Bereich „Lernen“',
  compare: {
    heading: 'Dein Vergleich',
    standing: 'Nicht gemessen – du misst es selbst',
    intro: 'Was du im Training am Tag danach noch wusstest – getrennt nach dem, was du angekreuzt hast.',
    choose: 'Vergleichen nach',
    labels: {
      sleep: { tab: 'Schlaf', yes: 'Nach gutem Schlaf', no: 'Nach mittlerem oder schlechtem' },
      move: { tab: 'Bewegung', yes: 'Am Tag nach Bewegung', no: 'Am Tag nach keiner' },
      screen: { tab: 'Bildschirm', yes: 'Nach Tagen im eigenen Rahmen', no: 'Nach Tagen darüber' },
    },
    count: '{yes} gegen {no} Tage. Ab {min} Tagen je Seite zeigt ANITEW die Zahlen – vorher wären sie Zufall.',
    share: '{p} % richtig',
    caveat: 'Ein Zusammenhang bei dir, kein Beweis: An solchen Tagen ist oft vieles anders, nicht nur das eine.',
    screenNoGoal: 'Trag unten einen Rahmen für die Bildschirmzeit ein, dann lässt sich auch das vergleichen.',
  },
  honest: 'Keine Serien, keine Punkte fürs Abhaken. Deine Einträge bleiben auf deinem Gerät. Das hier sind Zusammenhänge aus Bevölkerungsdaten, keine Zusagen für dich – und kein Ersatz für ärztlichen Rat.',
}

const EN: HabitsCopy = {
  note: 'Small tools for what is linked to memory. Each one says how well that is established – and ANITEW shows you whether anything changes for you: in what is still there the next day.',
  toKnowledge: 'Background and sources: “Staying mentally active”',
  habits: {
    sleep: {
      title: 'Sleep',
      body: 'Sleep consolidates what you learned during the day. A session in the evening, then sleep – and the next day your training shows what stayed.',
    },
    move: {
      title: 'Exercise',
      body: 'In studies, aerobic and strength training improve results in cognitive tests. Measured on tests, not on daily life – a brisk walk still counts.',
    },
    social: {
      title: 'Other people',
      body: 'People who are socially connected stay mentally sharper in long-term studies. That is an association – the studies do not show whether meeting people is the cause.',
    },
    breathe: {
      title: 'Breathe calmly',
      body: 'Mindfulness exercises show small effects on working memory and attention control in studies – inconsistent, and not shown for long-term memory. Calm is still worth something.',
    },
    think: {
      title: 'Think for yourself, learn new things',
      body: 'What you can look up at any time, you remember less. Now and then, try yourself first, then check – and learn new things on purpose.',
    },
    screen: {
      title: 'Screen time',
      body: 'That screen time itself harms memory has not been cleanly measured. What does hold: if your phone costs you sleep at night, it also costs what sleep consolidates.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Reminder: evening session',
      title: 'Time for your evening session',
      body: 'Five minutes of practice, then sleep – tomorrow you will see what stayed.',
    },
    'habit-winddown': {
      label: 'Reminder: time to wind down',
      title: 'Time to wind down',
      body: 'Screen off, lights down. Sleep consolidates what came in today.',
    },
    'habit-move': {
      label: 'Reminder: move a little',
      title: 'Step outside?',
      body: 'A brisk walk counts.',
    },
    'habit-breathe': {
      label: 'Reminder: breathe for a moment',
      title: 'Breathe for a moment',
      body: 'Two minutes of calm breathing – in ANITEW under “Habits for memory”.',
    },
    'habit-screen': {
      label: 'Reminder: put the phone away',
      title: 'Put the phone away?',
      body: 'Your phone can take a break now.',
    },
    'habit-social': {
      label: 'Once a week: think of someone',
      title: 'Who could you call?',
      body: 'Maybe someone you have not heard from in a while.',
    },
  },
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  time: 'Time',
  weekday: 'Day',
  reminderAsk: 'Allow reminders',
  reminderDenied: 'Reminders for ANITEW are turned off in your system. You can allow them again in your device settings.',
  reminderWhileOpen: 'On this device ANITEW can only remind you while the app is open. On iPhone it also works with the app closed if ANITEW is on your Home Screen.',
  reminderNone: 'This device cannot show reminders.',
  reminderFailed: 'The reminder could not be scheduled right now. Please try again later.',
  sleepQuestion: 'How did you sleep last night?',
  sleepAnswers: { good: 'well', fair: 'so-so', poor: 'badly' },
  checkHint: 'Optional, one tap – only for your comparison.',
  moveQuestion: 'Did you move today?',
  yes: 'yes',
  no: 'no',
  breathe: {
    minutes: '{n} min',
    start: 'Start',
    stop: 'Stop',
    ready: 'ready',
    inhale: 'in',
    exhale: 'out',
    done: 'Done. Noted for today.',
    hint: 'Breathe in for 4 seconds, out for 6. Follow the circle.',
    durations: 'Length',
  },
  screen: {
    today: 'Today according to Screen Time',
    hours: 'h',
    minutes: 'min',
    goal: 'Your daily limit',
    save: 'Save',
    saved: 'Saved.',
    limits: 'Set real app limits (your phone does this, not ANITEW)',
    ios: 'iPhone: Settings → Screen Time → App Limits → Add Limit. For evenings: “Downtime”.',
    android: 'Android: Settings → Digital Wellbeing & parental controls → Dashboard → app timer. For evenings: “Bedtime mode”. Names vary by manufacturer.',
    webNote: 'ANITEW cannot block other apps or read your screen time – only the system can do that. That is why you enter the number here yourself.',
  },
  toLearn: 'Go to “Learn”',
  compare: {
    heading: 'Your comparison',
    standing: 'Not measured – you measure it yourself',
    intro: 'What you still knew in training the next day – split by what you ticked.',
    choose: 'Compare by',
    labels: {
      sleep: { tab: 'Sleep', yes: 'After good sleep', no: 'After so-so or bad sleep' },
      move: { tab: 'Exercise', yes: 'The day after moving', no: 'The day after not moving' },
      screen: { tab: 'Screen', yes: 'After days within your limit', no: 'After days over it' },
    },
    count: '{yes} versus {no} days. From {min} days on each side ANITEW shows the numbers – before that they would be chance.',
    share: '{p} % correct',
    caveat: 'An association in you, not proof: on such days a lot tends to be different, not just this one thing.',
    screenNoGoal: 'Enter a screen-time limit below and this can be compared too.',
  },
  honest: 'No streaks, no points for ticking boxes. Your entries stay on your device. These are associations from population data, not promises for you – and no substitute for medical advice.',
}

const FR: HabitsCopy = {
  note: 'De petits outils pour ce qui est lié à la mémoire. Pour chacun, tu vois à quel point c’est établi – et ANITEW te montre si quelque chose change chez toi : dans ce qui reste le lendemain.',
  toKnowledge: 'Contexte et sources : « Rester actif mentalement »',
  habits: {
    sleep: {
      title: 'Sommeil',
      body: 'Le sommeil consolide ce que tu as appris dans la journée. Une séance le soir, puis dormir – et le lendemain, l’entraînement montre ce qui est resté.',
    },
    move: {
      title: 'Mouvement',
      body: 'Dans les études, l’endurance et le renforcement musculaire améliorent les résultats aux tests cognitifs. Mesuré sur des tests, pas sur la vie quotidienne – une marche rapide compte quand même.',
    },
    social: {
      title: 'Les autres',
      body: 'Les personnes bien entourées restent plus vives mentalement dans les études au long cours. C’est une association – les études ne montrent pas si les rencontres en sont la cause.',
    },
    breathe: {
      title: 'Respirer calmement',
      body: 'Les exercices de pleine conscience montrent dans les études de petits effets sur la mémoire de travail et le contrôle de l’attention – des résultats inégaux, et rien de montré pour la mémoire à long terme. Le calme a tout de même sa valeur.',
    },
    think: {
      title: 'Réfléchir soi-même, apprendre du nouveau',
      body: 'Ce qu’on peut chercher à tout moment, on le retient moins. De temps en temps, essaie d’abord toi-même, puis vérifie – et apprends du nouveau exprès.',
    },
    screen: {
      title: 'Temps d’écran',
      body: 'Que le temps d’écran nuise en soi à la mémoire n’a pas été mesuré proprement. Ce qui tient : si le téléphone te coûte du sommeil le soir, il coûte aussi ce que le sommeil consolide.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Rappel : séance du soir',
      title: 'C’est l’heure de la séance du soir',
      body: 'Cinq minutes d’entraînement, puis dormir – demain tu verras ce qui est resté.',
    },
    'habit-winddown': {
      label: 'Rappel : ralentir',
      title: 'C’est l’heure de ralentir',
      body: 'Écran éteint, lumière tamisée. Le sommeil consolide ce qui est arrivé aujourd’hui.',
    },
    'habit-move': {
      label: 'Rappel : bouger un peu',
      title: 'Un petit tour dehors ?',
      body: 'Une marche rapide compte.',
    },
    'habit-breathe': {
      label: 'Rappel : respirer un instant',
      title: 'Respirer un instant',
      body: 'Deux minutes de respiration calme – dans ANITEW, sous « Habitudes pour la mémoire ».',
    },
    'habit-screen': {
      label: 'Rappel : poser le téléphone',
      title: 'Poser le téléphone ?',
      body: 'Ton téléphone peut faire une pause maintenant.',
    },
    'habit-social': {
      label: 'Une fois par semaine : penser à quelqu’un',
      title: 'Qui pourrais-tu appeler ?',
      body: 'Peut-être quelqu’un dont tu n’as pas eu de nouvelles depuis longtemps.',
    },
  },
  weekdays: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  time: 'Heure',
  weekday: 'Jour',
  reminderAsk: 'Autoriser les rappels',
  reminderDenied: 'Les rappels d’ANITEW sont désactivés dans le système. Tu peux les autoriser à nouveau dans les réglages de ton appareil.',
  reminderWhileOpen: 'Sur cet appareil, ANITEW ne peut te rappeler que tant que l’app est ouverte. Sur iPhone, cela fonctionne aussi app fermée si ANITEW est sur l’écran d’accueil.',
  reminderNone: 'Cet appareil ne peut pas afficher de rappels.',
  reminderFailed: 'Le rappel n’a pas pu être programmé pour l’instant. Réessaie plus tard.',
  sleepQuestion: 'Comment as-tu dormi cette nuit ?',
  sleepAnswers: { good: 'bien', fair: 'moyen', poor: 'mal' },
  checkHint: 'Facultatif, un geste – seulement pour ta comparaison.',
  moveQuestion: 'Bougé aujourd’hui ?',
  yes: 'oui',
  no: 'non',
  breathe: {
    minutes: '{n} min',
    start: 'Commencer',
    stop: 'Arrêter',
    ready: 'prêt',
    inhale: 'inspire',
    exhale: 'expire',
    done: 'Terminé. Noté pour aujourd’hui.',
    hint: 'Inspire 4 secondes, expire 6. Suis le cercle.',
    durations: 'Durée',
  },
  screen: {
    today: 'Aujourd’hui selon Temps d’écran',
    hours: 'h',
    minutes: 'min',
    goal: 'Ta limite par jour',
    save: 'Enregistrer',
    saved: 'Enregistré.',
    limits: 'Régler de vraies limites d’apps (c’est ton téléphone qui le fait, pas ANITEW)',
    ios: 'iPhone : Réglages → Temps d’écran → Limites d’app → Ajouter une limite. Pour le soir : « Temps d’arrêt ».',
    android: 'Android : Paramètres → Bien-être numérique et contrôle parental → Tableau de bord → minuteur d’application. Pour le soir : « Mode Coucher ». Les noms varient selon le fabricant.',
    webNote: 'ANITEW ne peut ni bloquer d’autres apps ni lire ton temps d’écran – seul le système le peut. C’est pourquoi tu saisis la valeur ici toi-même.',
  },
  toLearn: 'Aller à « Apprendre »',
  compare: {
    heading: 'Ta comparaison',
    standing: 'Non mesuré – tu le mesures toi-même',
    intro: 'Ce que tu savais encore à l’entraînement le lendemain – séparé selon ce que tu as coché.',
    choose: 'Comparer selon',
    labels: {
      sleep: { tab: 'Sommeil', yes: 'Après une bonne nuit', no: 'Après une nuit moyenne ou mauvaise' },
      move: { tab: 'Mouvement', yes: 'Le lendemain d’un jour actif', no: 'Le lendemain d’un jour sans' },
      screen: { tab: 'Écran', yes: 'Après les jours dans ta limite', no: 'Après les jours au-delà' },
    },
    count: '{yes} jours contre {no}. À partir de {min} jours de chaque côté, ANITEW affiche les chiffres – avant, ce serait du hasard.',
    share: '{p} % de bonnes réponses',
    caveat: 'Une association chez toi, pas une preuve : ces jours-là, beaucoup de choses sont souvent différentes, pas seulement celle-ci.',
    screenNoGoal: 'Indique ci-dessous une limite de temps d’écran, et cela pourra aussi être comparé.',
  },
  honest: 'Pas de séries, pas de points pour avoir coché. Tes saisies restent sur ton appareil. Ce sont des associations tirées de données de population, pas des promesses pour toi – et cela ne remplace pas un avis médical.',
}

const ES: HabitsCopy = {
  note: 'Pequeñas herramientas para lo que está relacionado con la memoria. En cada una ves qué tan establecido está – y ANITEW te muestra si algo cambia en ti: en lo que sigue ahí al día siguiente.',
  toKnowledge: 'Contexto y fuentes: «Mantenerse mentalmente activo»',
  habits: {
    sleep: {
      title: 'Sueño',
      body: 'Durante el sueño se consolida lo que aprendiste durante el día. Una sesión por la noche, luego dormir – y al día siguiente el entrenamiento muestra lo que se quedó.',
    },
    move: {
      title: 'Movimiento',
      body: 'En los estudios, el entrenamiento de resistencia y de fuerza mejora los resultados en pruebas cognitivas. Medido en pruebas, no en la vida diaria – un paseo a buen ritmo cuenta igual.',
    },
    social: {
      title: 'Otras personas',
      body: 'Quien está socialmente integrado se mantiene más ágil mentalmente en estudios a largo plazo. Es una asociación – los estudios no muestran si el contacto es la causa.',
    },
    breathe: {
      title: 'Respirar con calma',
      body: 'Los ejercicios de atención plena muestran en estudios efectos pequeños en la memoria de trabajo y el control de la atención – desiguales, y no demostrados para la memoria a largo plazo. La calma vale algo de todos modos.',
    },
    think: {
      title: 'Pensar por ti mismo, aprender cosas nuevas',
      body: 'Lo que puedes buscar en cualquier momento, lo recuerdas menos. De vez en cuando, intenta primero tú y luego consulta – y aprende cosas nuevas a propósito.',
    },
    screen: {
      title: 'Tiempo de pantalla',
      body: 'Que el tiempo de pantalla en sí perjudique la memoria no se ha medido con rigor. Lo que sí se sostiene: si el móvil te quita sueño por la noche, también te quita lo que el sueño consolida.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Recordatorio: sesión de la noche',
      title: 'Hora de la sesión de la noche',
      body: 'Cinco minutos de práctica, luego dormir – mañana verás lo que se quedó.',
    },
    'habit-winddown': {
      label: 'Recordatorio: hora de desconectar',
      title: 'Hora de desconectar',
      body: 'Pantalla apagada, luz baja. El sueño consolida lo que llegó hoy.',
    },
    'habit-move': {
      label: 'Recordatorio: moverse un poco',
      title: '¿Sales un momento?',
      body: 'Un paseo a buen ritmo cuenta.',
    },
    'habit-breathe': {
      label: 'Recordatorio: respirar un momento',
      title: 'Respira un momento',
      body: 'Dos minutos de respiración tranquila – en ANITEW, en «Hábitos para la memoria».',
    },
    'habit-screen': {
      label: 'Recordatorio: dejar el móvil',
      title: '¿Dejas el móvil?',
      body: 'Tu móvil puede descansar ahora.',
    },
    'habit-social': {
      label: 'Una vez por semana: pensar en alguien',
      title: '¿A quién podrías llamar?',
      body: 'Quizá a alguien de quien no sabes nada desde hace tiempo.',
    },
  },
  weekdays: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  time: 'Hora',
  weekday: 'Día',
  reminderAsk: 'Permitir recordatorios',
  reminderDenied: 'Los recordatorios de ANITEW están desactivados en el sistema. Puedes volver a permitirlos en los ajustes de tu dispositivo.',
  reminderWhileOpen: 'En este dispositivo, ANITEW solo puede recordarte mientras la app está abierta. En iPhone también funciona con la app cerrada si ANITEW está en la pantalla de inicio.',
  reminderNone: 'Este dispositivo no puede mostrar recordatorios.',
  reminderFailed: 'No se pudo programar el recordatorio ahora. Inténtalo más tarde.',
  sleepQuestion: '¿Cómo dormiste anoche?',
  sleepAnswers: { good: 'bien', fair: 'regular', poor: 'mal' },
  checkHint: 'Opcional, un toque – solo para tu comparación.',
  moveQuestion: '¿Te moviste hoy?',
  yes: 'sí',
  no: 'no',
  breathe: {
    minutes: '{n} min',
    start: 'Empezar',
    stop: 'Terminar',
    ready: 'listo',
    inhale: 'inspira',
    exhale: 'espira',
    done: 'Listo. Anotado para hoy.',
    hint: 'Inspira 4 segundos, espira 6. Sigue el círculo.',
    durations: 'Duración',
  },
  screen: {
    today: 'Hoy según Tiempo de uso',
    hours: 'h',
    minutes: 'min',
    goal: 'Tu límite diario',
    save: 'Guardar',
    saved: 'Guardado.',
    limits: 'Poner límites reales a las apps (lo hace tu móvil, no ANITEW)',
    ios: 'iPhone: Ajustes → Tiempo de uso → Límites de apps → Añadir límite. Por la noche: «Tiempo de inactividad».',
    android: 'Android: Ajustes → Bienestar digital y controles parentales → Panel → temporizador de aplicaciones. Por la noche: «Modo descanso». Los nombres varían según el fabricante.',
    webNote: 'ANITEW no puede bloquear otras apps ni leer tu tiempo de pantalla – solo el sistema puede hacerlo. Por eso introduces aquí el valor tú mismo.',
  },
  toLearn: 'Ir a «Aprender»',
  compare: {
    heading: 'Tu comparación',
    standing: 'No medido – lo mides tú',
    intro: 'Lo que aún sabías en el entrenamiento al día siguiente – separado según lo que marcaste.',
    choose: 'Comparar por',
    labels: {
      sleep: { tab: 'Sueño', yes: 'Tras dormir bien', no: 'Tras dormir regular o mal' },
      move: { tab: 'Movimiento', yes: 'El día después de moverte', no: 'El día después de no hacerlo' },
      screen: { tab: 'Pantalla', yes: 'Tras días dentro de tu límite', no: 'Tras días por encima' },
    },
    count: '{yes} días frente a {no}. A partir de {min} días por lado, ANITEW muestra las cifras – antes serían azar.',
    share: '{p} % de aciertos',
    caveat: 'Una asociación en ti, no una prueba: esos días suelen ser distintos en muchas cosas, no solo en esta.',
    screenNoGoal: 'Introduce abajo un límite de tiempo de pantalla y también se podrá comparar.',
  },
  honest: 'Sin rachas ni puntos por marcar. Tus registros se quedan en tu dispositivo. Son asociaciones de datos de población, no promesas para ti – y no sustituyen el consejo médico.',
}

const IT: HabitsCopy = {
  note: 'Piccoli strumenti per ciò che è legato alla memoria. Per ognuno vedi quanto è dimostrato – e ANITEW ti mostra se per te cambia qualcosa: in ciò che resta il giorno dopo.',
  toKnowledge: 'Contesto e fonti: «Restare mentalmente attivi»',
  habits: {
    sleep: {
      title: 'Sonno',
      body: 'Durante il sonno si consolida ciò che hai imparato di giorno. Una sessione la sera, poi dormire – e il giorno dopo l’allenamento mostra cosa è rimasto.',
    },
    move: {
      title: 'Movimento',
      body: 'Negli studi, l’allenamento aerobico e di forza migliora i risultati nei test cognitivi. Misurato sui test, non sulla vita quotidiana – una camminata veloce conta comunque.',
    },
    social: {
      title: 'Le altre persone',
      body: 'Chi ha legami sociali resta mentalmente più sveglio negli studi a lungo termine. È un’associazione – gli studi non mostrano se gli incontri ne siano la causa.',
    },
    breathe: {
      title: 'Respirare con calma',
      body: 'Gli esercizi di mindfulness mostrano negli studi piccoli effetti sulla memoria di lavoro e sul controllo dell’attenzione – non uniformi, e non dimostrati per la memoria a lungo termine. La calma vale comunque qualcosa.',
    },
    think: {
      title: 'Pensare da sé, imparare cose nuove',
      body: 'Ciò che puoi cercare in ogni momento lo ricordi meno. Ogni tanto prova prima da solo, poi controlla – e impara cose nuove di proposito.',
    },
    screen: {
      title: 'Tempo davanti allo schermo',
      body: 'Che il tempo davanti allo schermo danneggi di per sé la memoria non è stato misurato con rigore. Ciò che regge: se la sera il telefono ti toglie sonno, ti toglie anche ciò che il sonno consolida.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Promemoria: sessione serale',
      title: 'È l’ora della sessione serale',
      body: 'Cinque minuti di pratica, poi dormire – domani vedrai cosa è rimasto.',
    },
    'habit-winddown': {
      label: 'Promemoria: rallentare',
      title: 'È ora di rallentare',
      body: 'Schermo spento, luci basse. Il sonno consolida ciò che è arrivato oggi.',
    },
    'habit-move': {
      label: 'Promemoria: muoversi un po’',
      title: 'Due passi fuori?',
      body: 'Una camminata veloce conta.',
    },
    'habit-breathe': {
      label: 'Promemoria: respirare un attimo',
      title: 'Respira un attimo',
      body: 'Due minuti di respiro calmo – in ANITEW, sotto «Abitudini per la memoria».',
    },
    'habit-screen': {
      label: 'Promemoria: mettere via il telefono',
      title: 'Metti via il telefono?',
      body: 'Il telefono può fare una pausa adesso.',
    },
    'habit-social': {
      label: 'Una volta a settimana: pensare a qualcuno',
      title: 'Chi potresti chiamare?',
      body: 'Magari qualcuno che non senti da tempo.',
    },
  },
  weekdays: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
  time: 'Ora',
  weekday: 'Giorno',
  reminderAsk: 'Consenti i promemoria',
  reminderDenied: 'I promemoria di ANITEW sono disattivati nel sistema. Puoi consentirli di nuovo nelle impostazioni del dispositivo.',
  reminderWhileOpen: 'Su questo dispositivo ANITEW può ricordarti qualcosa solo mentre l’app è aperta. Su iPhone funziona anche ad app chiusa se ANITEW è nella schermata Home.',
  reminderNone: 'Questo dispositivo non può mostrare promemoria.',
  reminderFailed: 'Non è stato possibile programmare il promemoria. Riprova più tardi.',
  sleepQuestion: 'Come hai dormito stanotte?',
  sleepAnswers: { good: 'bene', fair: 'così così', poor: 'male' },
  checkHint: 'Facoltativo, un tocco – solo per il tuo confronto.',
  moveQuestion: 'Ti sei mosso oggi?',
  yes: 'sì',
  no: 'no',
  breathe: {
    minutes: '{n} min',
    start: 'Inizia',
    stop: 'Termina',
    ready: 'pronto',
    inhale: 'inspira',
    exhale: 'espira',
    done: 'Fatto. Segnato per oggi.',
    hint: 'Inspira per 4 secondi, espira per 6. Segui il cerchio.',
    durations: 'Durata',
  },
  screen: {
    today: 'Oggi secondo Tempo di utilizzo',
    hours: 'h',
    minutes: 'min',
    goal: 'Il tuo limite giornaliero',
    save: 'Salva',
    saved: 'Salvato.',
    limits: 'Impostare veri limiti alle app (lo fa il telefono, non ANITEW)',
    ios: 'iPhone: Impostazioni → Tempo di utilizzo → Limitazioni app → Aggiungi limitazione. Per la sera: «Tempo di inattività».',
    android: 'Android: Impostazioni → Benessere digitale e Controllo genitori → Dashboard → timer app. Per la sera: «Modalità Riposo». I nomi variano secondo il produttore.',
    webNote: 'ANITEW non può bloccare altre app né leggere il tuo tempo di utilizzo – può farlo solo il sistema. Per questo il valore lo inserisci tu qui.',
  },
  toLearn: 'Vai a «Imparare»',
  compare: {
    heading: 'Il tuo confronto',
    standing: 'Non misurato – lo misuri tu',
    intro: 'Ciò che sapevi ancora nell’allenamento del giorno dopo – diviso secondo ciò che hai segnato.',
    choose: 'Confronta per',
    labels: {
      sleep: { tab: 'Sonno', yes: 'Dopo aver dormito bene', no: 'Dopo aver dormito così così o male' },
      move: { tab: 'Movimento', yes: 'Il giorno dopo il movimento', no: 'Il giorno dopo senza' },
      screen: { tab: 'Schermo', yes: 'Dopo giorni entro il limite', no: 'Dopo giorni oltre' },
    },
    count: '{yes} giorni contro {no}. Da {min} giorni per parte ANITEW mostra i numeri – prima sarebbero caso.',
    share: '{p} % corrette',
    caveat: 'Un’associazione in te, non una prova: in quei giorni spesso sono diverse molte cose, non solo questa.',
    screenNoGoal: 'Inserisci qui sotto un limite di tempo allo schermo e si potrà confrontare anche questo.',
  },
  honest: 'Niente serie, niente punti per le spunte. Le tue annotazioni restano sul dispositivo. Sono associazioni da dati di popolazione, non promesse per te – e non sostituiscono il parere medico.',
}

const PT: HabitsCopy = {
  note: 'Pequenas ferramentas para o que está ligado à memória. Em cada uma vês até que ponto está comprovado – e a ANITEW mostra-te se algo muda em ti: no que ainda lá está no dia seguinte.',
  toKnowledge: 'Contexto e fontes: «Manter-se mentalmente ativo»',
  habits: {
    sleep: {
      title: 'Sono',
      body: 'Durante o sono consolida-se o que aprendeste durante o dia. Uma sessão à noite, depois dormir – e no dia seguinte o treino mostra o que ficou.',
    },
    move: {
      title: 'Movimento',
      body: 'Nos estudos, o treino aeróbico e de força melhora os resultados em testes cognitivos. Medido em testes, não na vida diária – uma caminhada rápida conta na mesma.',
    },
    social: {
      title: 'Outras pessoas',
      body: 'Quem está socialmente integrado mantém-se mentalmente mais ágil em estudos de longo prazo. É uma associação – os estudos não mostram se o convívio é a causa.',
    },
    breathe: {
      title: 'Respirar com calma',
      body: 'Os exercícios de atenção plena mostram em estudos pequenos efeitos na memória de trabalho e no controlo da atenção – irregulares, e não demonstrados para a memória de longo prazo. A calma vale alguma coisa na mesma.',
    },
    think: {
      title: 'Pensar por ti, aprender coisas novas',
      body: 'O que podes procurar a qualquer momento, lembras menos. De vez em quando, tenta primeiro tu e depois confirma – e aprende coisas novas de propósito.',
    },
    screen: {
      title: 'Tempo de ecrã',
      body: 'Que o tempo de ecrã em si prejudique a memória não foi medido com rigor. O que se mantém: se o telemóvel te tira sono à noite, tira também o que o sono consolida.',
    },
  },
  reminders: {
    'habit-evening': {
      label: 'Lembrete: sessão da noite',
      title: 'Hora da sessão da noite',
      body: 'Cinco minutos de treino, depois dormir – amanhã vês o que ficou.',
    },
    'habit-winddown': {
      label: 'Lembrete: hora de abrandar',
      title: 'Hora de abrandar',
      body: 'Ecrã desligado, luz baixa. O sono consolida o que chegou hoje.',
    },
    'habit-move': {
      label: 'Lembrete: mexer-se um pouco',
      title: 'Sair um bocadinho?',
      body: 'Uma caminhada rápida conta.',
    },
    'habit-breathe': {
      label: 'Lembrete: respirar um momento',
      title: 'Respira um momento',
      body: 'Dois minutos de respiração calma – na ANITEW, em «Hábitos para a memória».',
    },
    'habit-screen': {
      label: 'Lembrete: pousar o telemóvel',
      title: 'Pousar o telemóvel?',
      body: 'O telemóvel pode fazer uma pausa agora.',
    },
    'habit-social': {
      label: 'Uma vez por semana: pensar em alguém',
      title: 'A quem poderias ligar?',
      body: 'Talvez a alguém de quem não tens notícias há muito tempo.',
    },
  },
  weekdays: ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  time: 'Hora',
  weekday: 'Dia',
  reminderAsk: 'Permitir lembretes',
  reminderDenied: 'Os lembretes da ANITEW estão desativados no sistema. Podes voltar a permiti-los nas definições do teu dispositivo.',
  reminderWhileOpen: 'Neste dispositivo, a ANITEW só te pode lembrar enquanto a app está aberta. No iPhone também funciona com a app fechada se a ANITEW estiver no ecrã principal.',
  reminderNone: 'Este dispositivo não pode mostrar lembretes.',
  reminderFailed: 'Não foi possível agendar o lembrete agora. Tenta mais tarde.',
  sleepQuestion: 'Como dormiste esta noite?',
  sleepAnswers: { good: 'bem', fair: 'mais ou menos', poor: 'mal' },
  checkHint: 'Opcional, um toque – só para a tua comparação.',
  moveQuestion: 'Mexeste-te hoje?',
  yes: 'sim',
  no: 'não',
  breathe: {
    minutes: '{n} min',
    start: 'Começar',
    stop: 'Terminar',
    ready: 'pronto',
    inhale: 'inspira',
    exhale: 'expira',
    done: 'Feito. Registado para hoje.',
    hint: 'Inspira durante 4 segundos, expira durante 6. Segue o círculo.',
    durations: 'Duração',
  },
  screen: {
    today: 'Hoje segundo o Tempo de ecrã',
    hours: 'h',
    minutes: 'min',
    goal: 'O teu limite diário',
    save: 'Guardar',
    saved: 'Guardado.',
    limits: 'Definir limites reais para apps (é o telemóvel que o faz, não a ANITEW)',
    ios: 'iPhone: Definições → Tempo de ecrã → Limites de apps → Adicionar limite. Para a noite: «Inatividade».',
    android: 'Android: Definições → Bem-estar digital e controlos parentais → Painel → temporizador de apps. Para a noite: «Modo de hora de dormir». Os nomes variam conforme o fabricante.',
    webNote: 'A ANITEW não pode bloquear outras apps nem ler o teu tempo de ecrã – só o sistema o pode fazer. Por isso introduzes aqui o valor tu mesmo.',
  },
  toLearn: 'Ir para «Aprender»',
  compare: {
    heading: 'A tua comparação',
    standing: 'Não medido – medes tu',
    intro: 'O que ainda sabias no treino do dia seguinte – separado segundo o que assinalaste.',
    choose: 'Comparar por',
    labels: {
      sleep: { tab: 'Sono', yes: 'Depois de dormir bem', no: 'Depois de dormir mais ou menos ou mal' },
      move: { tab: 'Movimento', yes: 'No dia a seguir a mexer-te', no: 'No dia a seguir a não te mexeres' },
      screen: { tab: 'Ecrã', yes: 'Depois de dias dentro do limite', no: 'Depois de dias acima' },
    },
    count: '{yes} dias contra {no}. A partir de {min} dias de cada lado, a ANITEW mostra os números – antes seriam acaso.',
    share: '{p} % certas',
    caveat: 'Uma associação em ti, não uma prova: nesses dias muita coisa costuma ser diferente, não só esta.',
    screenNoGoal: 'Indica abaixo um limite de tempo de ecrã e também isso poderá ser comparado.',
  },
  honest: 'Sem séries nem pontos por assinalar. Os teus registos ficam no teu dispositivo. São associações a partir de dados de população, não promessas para ti – e não substituem aconselhamento médico.',
}

const COPY: Record<string, HabitsCopy> = { de: DE, en: EN, fr: FR, es: ES, it: IT, pt: PT }

export function habitsCopyFor(language: string): HabitsCopy {
  return COPY[(language || 'en').slice(0, 2).toLowerCase()] ?? EN
}
