/** Texte für „Verwechslungen auseinanderhalten“ und die Einstiegspfade (Ausbau 8.12.2026, Punkt 2). */
export interface ContrastCopy {
  heading: string
  intro: string
  create: string
  empty: string
  kindPeople: string
  kindFacts: string
  kind: string
  fromPeople: string
  pickPerson: string
  labelPeople: string
  labelFacts: string
  distinctPeople: string
  distinctFacts: string
  distinctHint: string
  context: string
  contextHint: string
  sideA: string
  sideB: string
  daily: string
  save: string
  cancel: string
  saved: string
  missing: string
  same: string
  practice: string
  remove: string
  lastResult: string
  askPeople: string
  askFacts: string
  answer: string
  check: string
  hint: string
  show: string
  right: string
  wrongWas: string
  next: string
  progress: string
  summary: string
  stageFree: string
  stageHint: string
  stageShown: string
  stageMissed: string
  back: string
  cardPeople: string
  cardFacts: string
  examplePeople: string
  exampleFacts: string
  goals: string
  goalPerson: string
  goalPersonText: string
  goalTalk: string
  goalTalkText: string
  goalExam: string
  goalExamText: string
  course: string
  apply: string
}

const DE: ContrastCopy = {
  heading: 'Verwechslungen auseinanderhalten',
  intro: 'Zwei Personen oder Begriffe, die du durcheinanderbringst? Halte je Seite den einen Unterschied fest und übe beide gemischt.',
  create: 'Paar anlegen',
  empty: 'Noch kein Paar angelegt.',
  kindPeople: 'Zwei Personen',
  kindFacts: 'Zwei Begriffe, Vokabeln oder Daten',
  kind: 'Was verwechselst du?',
  fromPeople: 'Aus „Person merken“ übernehmen',
  pickPerson: 'Person wählen',
  labelPeople: 'Name',
  labelFacts: 'Begriff',
  distinctPeople: 'Woran du sie erkennst',
  distinctFacts: 'Der entscheidende Unterschied',
  distinctHint: 'Nur das, was die eine Seite hat und die andere nicht.',
  context: 'Was beide gemeinsam haben (optional)',
  contextHint: 'Zum Beispiel „Konferenz in Berlin“ – der Grund, warum du sie verwechselst.',
  sideA: 'Erste Seite',
  sideB: 'Zweite Seite',
  daily: 'Beide Seiten ins Tagestraining aufnehmen',
  save: 'Paar speichern',
  cancel: 'Abbrechen',
  saved: 'Gespeichert.',
  missing: 'Beide Seiten brauchen einen Namen und einen Unterschied.',
  same: 'Die beiden Seiten sind gleich – so lassen sie sich nicht unterscheiden.',
  practice: 'Gemischt üben',
  remove: 'Löschen',
  lastResult: 'Zuletzt: {a} {stageA} · {b} {stageB}',
  askPeople: 'Wer ist das?',
  askFacts: 'Was ist gemeint?',
  answer: 'Deine Antwort',
  check: 'Prüfen',
  hint: 'Hinweis',
  show: 'Lösung zeigen',
  right: 'Richtig.',
  wrongWas: 'Gesucht war: {label}',
  next: 'Weiter',
  progress: 'Aufgabe {n} von {total}',
  summary: 'Auswertung',
  stageFree: 'frei erinnert',
  stageHint: 'mit Hinweis erinnert',
  stageShown: 'Lösung gezeigt',
  stageMissed: 'nicht erinnert',
  back: 'Zurück',
  cardPeople: 'Wer war das? {distinct} ({context})',
  cardFacts: 'Was ist gemeint? {distinct} ({context})',
  examplePeople: 'Beispiel: Werner – rote Brille · Walter – Glatze und Bart. Beide von der Konferenz in Berlin.',
  exampleFacts: 'Beispiel: Stalaktit – hängt von der Decke · Stalagmit – wächst vom Boden.',
  goals: 'Wofür willst du dir etwas merken?',
  goalPerson: 'Eine Person behalten',
  goalPersonText: 'Name, ein Merkmal, wo ihr euch getroffen habt – dazu eine Merkhilfe. Später fragt ANITEW vom Merkmal her nach dem Namen.',
  goalTalk: 'Einen Vortrag vorbereiten',
  goalTalkText: 'Gliederung einfügen, Stationen auf die Orte deines Palastes legen, frei durchsprechen.',
  goalExam: 'Für eine Prüfung lernen',
  goalExamText: 'Stoff einfügen: „Frage – Antwort“ je Zeile oder ein Text, aus dem ANITEW Abruffragen vorschlägt. Wiederholt wird nach Plan.',
  course: 'Kurs dazu',
  apply: 'Mit eigenem Stoff anfangen',
}

const EN: ContrastCopy = {
  heading: 'Telling mix-ups apart',
  intro: 'Two people or terms you keep confusing? Note the one difference for each side and practise both mixed.',
  create: 'Create a pair',
  empty: 'No pair yet.',
  kindPeople: 'Two people',
  kindFacts: 'Two terms, words or dates',
  kind: 'What do you mix up?',
  fromPeople: 'Take from “Remember a person”',
  pickPerson: 'Choose a person',
  labelPeople: 'Name',
  labelFacts: 'Term',
  distinctPeople: 'How you recognise them',
  distinctFacts: 'The deciding difference',
  distinctHint: 'Only what this side has and the other does not.',
  context: 'What both have in common (optional)',
  contextHint: 'For example “conference in Berlin” – the reason you mix them up.',
  sideA: 'First side',
  sideB: 'Second side',
  daily: 'Add both sides to daily training',
  save: 'Save pair',
  cancel: 'Cancel',
  saved: 'Saved.',
  missing: 'Both sides need a name and a difference.',
  same: 'Both sides are the same – they cannot be told apart like this.',
  practice: 'Practise mixed',
  remove: 'Delete',
  lastResult: 'Last time: {a} {stageA} · {b} {stageB}',
  askPeople: 'Who is this?',
  askFacts: 'What is meant?',
  answer: 'Your answer',
  check: 'Check',
  hint: 'Hint',
  show: 'Show answer',
  right: 'Correct.',
  wrongWas: 'The answer was: {label}',
  next: 'Next',
  progress: 'Task {n} of {total}',
  summary: 'Result',
  stageFree: 'recalled freely',
  stageHint: 'recalled with hint',
  stageShown: 'answer shown',
  stageMissed: 'not recalled',
  back: 'Back',
  cardPeople: 'Who was this? {distinct} ({context})',
  cardFacts: 'What is meant? {distinct} ({context})',
  examplePeople: 'Example: Werner – red glasses · Walter – bald with a beard. Both from the conference in Berlin.',
  exampleFacts: 'Example: stalactite – hangs from the ceiling · stalagmite – grows from the ground.',
  goals: 'What do you want to remember?',
  goalPerson: 'Remember a person',
  goalPersonText: 'Name, one feature, where you met – plus a memory aid. Later ANITEW asks for the name from the feature.',
  goalTalk: 'Prepare a talk',
  goalTalkText: 'Paste the outline, place the stations in your palace, speak it freely.',
  goalExam: 'Study for an exam',
  goalExamText: 'Paste your material: “question – answer” per line, or a text from which ANITEW suggests recall questions. Reviews follow a schedule.',
  course: 'Course',
  apply: 'Start with your own material',
}

const FR: ContrastCopy = {
  heading: 'Ne plus confondre',
  intro: 'Deux personnes ou notions que tu confonds ? Note pour chacune la différence décisive et entraîne-toi aux deux en mélange.',
  create: 'Créer une paire',
  empty: 'Aucune paire pour l’instant.',
  kindPeople: 'Deux personnes',
  kindFacts: 'Deux notions, mots ou dates',
  kind: 'Que confonds-tu ?',
  fromPeople: 'Reprendre de « Retenir une personne »',
  pickPerson: 'Choisir une personne',
  labelPeople: 'Nom',
  labelFacts: 'Notion',
  distinctPeople: 'À quoi tu la reconnais',
  distinctFacts: 'La différence décisive',
  distinctHint: 'Seulement ce que ce côté a et l’autre non.',
  context: 'Ce que les deux ont en commun (facultatif)',
  contextHint: 'Par exemple « conférence à Berlin » – la raison de la confusion.',
  sideA: 'Premier côté',
  sideB: 'Second côté',
  daily: 'Ajouter les deux côtés à l’entraînement quotidien',
  save: 'Enregistrer la paire',
  cancel: 'Annuler',
  saved: 'Enregistré.',
  missing: 'Chaque côté a besoin d’un nom et d’une différence.',
  same: 'Les deux côtés sont identiques – impossible de les distinguer ainsi.',
  practice: 'S’entraîner en mélange',
  remove: 'Supprimer',
  lastResult: 'Dernière fois : {a} {stageA} · {b} {stageB}',
  askPeople: 'Qui est-ce ?',
  askFacts: 'De quoi s’agit-il ?',
  answer: 'Ta réponse',
  check: 'Vérifier',
  hint: 'Indice',
  show: 'Voir la réponse',
  right: 'Juste.',
  wrongWas: 'La réponse était : {label}',
  next: 'Suivant',
  progress: 'Tâche {n} sur {total}',
  summary: 'Résultat',
  stageFree: 'rappel libre',
  stageHint: 'rappel avec indice',
  stageShown: 'réponse affichée',
  stageMissed: 'non rappelé',
  back: 'Retour',
  cardPeople: 'Qui était-ce ? {distinct} ({context})',
  cardFacts: 'De quoi s’agit-il ? {distinct} ({context})',
  examplePeople: 'Exemple : Werner – lunettes rouges · Walter – chauve et barbu. Tous deux de la conférence à Berlin.',
  exampleFacts: 'Exemple : stalactite – pend du plafond · stalagmite – pousse du sol.',
  goals: 'Que veux-tu retenir ?',
  goalPerson: 'Retenir une personne',
  goalPersonText: 'Le nom, un trait, le lieu de la rencontre – et une aide-mémoire. Plus tard, ANITEW demande le nom à partir du trait.',
  goalTalk: 'Préparer un exposé',
  goalTalkText: 'Colle le plan, place les étapes dans ton palais, présente librement.',
  goalExam: 'Réviser un examen',
  goalExamText: 'Colle ta matière : « question – réponse » par ligne, ou un texte dont ANITEW tire des questions. Les révisions suivent un plan.',
  course: 'Cours',
  apply: 'Commencer avec ma matière',
}

export function contrastCopyFor(language: string): ContrastCopy {
  const tag = language.slice(0, 2)
  return tag === 'de' ? DE : tag === 'fr' ? FR : EN
}
