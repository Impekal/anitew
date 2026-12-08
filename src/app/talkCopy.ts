/** Texte für „Vortrag oder Führung“ (Ausbau 8.12.2026, Punkt 1). Vollständig de/en/fr, sonst Englisch. */
export interface TalkCopy {
  heading: string
  intro: string
  create: string
  empty: string
  stations: string
  practice: string
  edit: string
  remove: string
  title: string
  on: string
  onHint: string
  onDay: string
  outline: string
  outlineHint: string
  example: string
  exampleText: string
  read: string
  readNone: string
  dropped: string
  stationTitle: string
  points: string
  pointsHint: string
  wording: string
  wordingHint: string
  palace: string
  noPalace: string
  noPalaceHint: string
  tooFew: string
  lociTip: string
  lociExample: string
  course: string
  daily: string
  save: string
  saved: string
  invalid: string
  cancel: string
  setup: string
  modeFull: string
  modeFrom: string
  cue: string
  cueTitle: string
  cuePlace: string
  cueNumber: string
  start: string
  stationOf: string
  place: string
  answer: string
  answerHint: string
  wordingAnswer: string
  dictate: string
  listening: string
  dictationUnavailable: string
  compare: string
  suggested: string
  noPoints: string
  wordingCheck: string
  missing: string
  extra: string
  moved: string
  same: string
  showOutline: string
  hideOutline: string
  next: string
  again: string
  finish: string
  summary: string
  coveredOf: string
  exact: string
  notExact: string
  resume: string
  back: string
  dailyPrompt: string
  dailyPromptPlace: string
}

const DE: TalkCopy = {
  heading: 'Vortrag oder Führung',
  intro: 'Gliederung einfügen, Kernpunkte festlegen, frei durchsprechen – von vorn oder ab jeder Station.',
  create: 'Neuen Vortrag anlegen',
  empty: 'Noch kein Vortrag angelegt.',
  stations: '{n} Stationen',
  practice: 'Üben',
  edit: 'Bearbeiten',
  remove: 'Löschen',
  title: 'Titel',
  on: 'Wann hältst du ihn? (optional)',
  onHint: 'In der Woche davor rücken seine Stationen im Tagestraining nach vorn.',
  onDay: 'am {day}',
  outline: 'Gliederung',
  outlineHint: 'Eine Station pro Zeile, nummeriert. Kernpunkte eingerückt oder mit Strich darunter – oder „Station: Punkt; Punkt“.',
  example: 'Beispiel einsetzen',
  exampleText: 'Führung Stadtmuseum:\n1. Eingangshalle\n   - Gebaut 1891 von Hermann Schmidt\n   - Mosaikboden aus Venedig\n2. Saal der Römer\n   - Meilenstein von 213\n3. Mittelalter: Stadtsiegel; Zunftlade der Bäcker\n4. Gemäldegalerie\n   - Porträt der Kauffrau Anna Berger\n5. Stadtmodell\n   - Zustand um 1850\n6. Ausgang\n   - Museumscafé und Shop',
  read: 'Gliederung übernehmen',
  readNone: 'Keine Stationen erkannt. Eine Station pro Zeile, mindestens zwei.',
  dropped: '{n} Zeilen passten nicht und wurden nicht übernommen.',
  stationTitle: 'Station {n}',
  points: 'Kernpunkte (einer pro Zeile)',
  pointsHint: 'Was du hier sinngemäß sagen willst.',
  wording: 'Wortlaut (optional)',
  wordingHint: 'Nur, was wörtlich sitzen soll – ein Eröffnungssatz oder Zitat.',
  palace: 'Auf einen eigenen Palast legen',
  noPalace: 'Ohne Palast',
  noPalaceHint: 'Noch kein eigener Palast. Unter „Gedächtnispalast“ legst du einen an.',
  tooFew: '„{palace}“ hat nur {places} Orte für {n} Stationen. Die übrigen Stationen haben keinen Ort.',
  lociTip: 'Loci-Methode: Jede Station liegt auf einem Ort deines Palastes. Beim Vortrag gehst du im Kopf den Weg ab.',
  lociExample: 'Beispiel: Ort 1 Haustür → „Eingangshalle“: Ein Architekt mit Mosaiksteinen in der Hand öffnet dir die Tür.',
  course: 'Kurs dazu ansehen',
  daily: 'Stationen ins Tagestraining aufnehmen',
  save: 'Vortrag speichern',
  saved: 'Gespeichert.',
  invalid: 'Ein Vortrag braucht einen Titel und mindestens zwei Stationen mit Namen.',
  cancel: 'Abbrechen',
  setup: 'Wie üben?',
  modeFull: 'Ganzer Durchgang ab Station 1',
  modeFrom: 'Einsetzen ab Station',
  cue: 'Beim Abruf zeigen',
  cueTitle: 'Stationsname',
  cuePlace: 'Nur den Ort im Palast',
  cueNumber: 'Nur die Nummer',
  start: 'Los',
  stationOf: 'Station {n} von {total}',
  place: 'Ort: {place}',
  answer: 'Sprich die Station frei durch und halte das Wichtigste fest',
  answerHint: 'Stichworte reichen. Was du laut gesagt hast, zählt beim Abhaken.',
  wordingAnswer: 'Wortlaut aus dem Gedächtnis',
  dictate: 'Diktieren',
  listening: 'Hört zu …',
  dictationUnavailable: 'Diktat ist auf diesem Gerät nicht verfügbar – tippen geht immer.',
  compare: 'Vergleichen',
  suggested: 'Hake ab, was du sinngemäß gesagt hast. Vorausgewählt ist, was in deinen Stichworten vorkommt – nur ein Vorschlag.',
  noPoints: 'Für diese Station sind keine Kernpunkte festgelegt.',
  wordingCheck: 'Wortlaut',
  missing: 'Ausgelassen',
  extra: 'Hinzugefügt',
  moved: 'An anderer Stelle',
  same: 'Wortlaut stimmt.',
  showOutline: 'Gliederung ansehen',
  hideOutline: 'Gliederung ausblenden',
  next: 'Weiter',
  again: 'Station wiederholen',
  finish: 'Beenden',
  summary: 'Ergebnis',
  coveredOf: '{covered} von {total} Kernpunkten',
  exact: 'Wortlaut genau',
  notExact: 'Wortlaut mit Abweichungen',
  resume: 'Beim nächsten Mal einsetzen bei Station {n}.',
  back: 'Zurück zur Liste',
  dailyPrompt: '{title} · Station {n}: Welche Station kommt hier?',
  dailyPromptPlace: '{title} · Ort {n} ({place}): Welche Station liegt hier?',
}

const EN: TalkCopy = {
  heading: 'Talk or guided tour',
  intro: 'Paste an outline, set the key points, then speak it freely – from the start or from any station.',
  create: 'Create a talk',
  empty: 'No talk yet.',
  stations: '{n} stations',
  practice: 'Practise',
  edit: 'Edit',
  remove: 'Delete',
  title: 'Title',
  on: 'When do you give it? (optional)',
  onHint: 'In the week before, its stations move ahead in daily training.',
  onDay: 'on {day}',
  outline: 'Outline',
  outlineHint: 'One numbered station per line. Key points indented or with a dash below – or “Station: point; point”.',
  example: 'Insert example',
  exampleText: 'City museum tour:\n1. Entrance hall\n   - Built in 1891 by Hermann Schmidt\n   - Mosaic floor from Venice\n2. Roman hall\n   - Milestone from 213\n3. Middle Ages: city seal; bakers’ guild chest\n4. Painting gallery\n   - Portrait of merchant Anna Berger\n5. City model\n   - The town around 1850\n6. Exit\n   - Museum café and shop',
  read: 'Use this outline',
  readNone: 'No stations found. One station per line, at least two.',
  dropped: '{n} lines did not fit and were left out.',
  stationTitle: 'Station {n}',
  points: 'Key points (one per line)',
  pointsHint: 'What you want to say here, in your own words.',
  wording: 'Exact wording (optional)',
  wordingHint: 'Only what must be word-perfect – an opening line or a quote.',
  palace: 'Place it in one of your palaces',
  noPalace: 'No palace',
  noPalaceHint: 'No palace of your own yet. Create one under “Memory palace”.',
  tooFew: '“{palace}” has only {places} places for {n} stations. The remaining stations have no place.',
  lociTip: 'Method of loci: each station sits at a place in your palace. While speaking, you walk the route in your mind.',
  lociExample: 'Example: place 1 front door → “Entrance hall”: an architect holding mosaic tiles opens the door for you.',
  course: 'Watch the course',
  daily: 'Add the stations to daily training',
  save: 'Save talk',
  saved: 'Saved.',
  invalid: 'A talk needs a title and at least two named stations.',
  cancel: 'Cancel',
  setup: 'How to practise?',
  modeFull: 'Full run from station 1',
  modeFrom: 'Start at station',
  cue: 'Show during recall',
  cueTitle: 'Station name',
  cuePlace: 'Only the place in the palace',
  cueNumber: 'Only the number',
  start: 'Start',
  stationOf: 'Station {n} of {total}',
  place: 'Place: {place}',
  answer: 'Speak this station freely and note the essentials',
  answerHint: 'Keywords are enough. What you said out loud counts when you tick.',
  wordingAnswer: 'Exact wording from memory',
  dictate: 'Dictate',
  listening: 'Listening …',
  dictationUnavailable: 'Dictation is not available on this device – typing always works.',
  compare: 'Compare',
  suggested: 'Tick what you said in substance. Pre-selected is what appears in your keywords – only a suggestion.',
  noPoints: 'No key points set for this station.',
  wordingCheck: 'Wording',
  missing: 'Left out',
  extra: 'Added',
  moved: 'In another position',
  same: 'The wording matches.',
  showOutline: 'Show outline',
  hideOutline: 'Hide outline',
  next: 'Next',
  again: 'Repeat station',
  finish: 'Finish',
  summary: 'Result',
  coveredOf: '{covered} of {total} key points',
  exact: 'Wording exact',
  notExact: 'Wording with differences',
  resume: 'Next time, start at station {n}.',
  back: 'Back to the list',
  dailyPrompt: '{title} · station {n}: which station comes here?',
  dailyPromptPlace: '{title} · place {n} ({place}): which station is here?',
}

const FR: TalkCopy = {
  heading: 'Exposé ou visite guidée',
  intro: 'Colle un plan, fixe les points clés, puis parle librement – depuis le début ou à partir de n’importe quelle étape.',
  create: 'Créer un exposé',
  empty: 'Aucun exposé pour l’instant.',
  stations: '{n} étapes',
  practice: 'S’entraîner',
  edit: 'Modifier',
  remove: 'Supprimer',
  title: 'Titre',
  on: 'Quand le présentes-tu ? (facultatif)',
  onHint: 'La semaine d’avant, ses stations passent devant dans l’entraînement du jour.',
  onDay: 'le {day}',
  outline: 'Plan',
  outlineHint: 'Une étape numérotée par ligne. Points clés en retrait ou avec un tiret dessous – ou « Étape : point ; point ».',
  example: 'Insérer un exemple',
  exampleText: 'Visite du musée de la ville :\n1. Hall d’entrée\n   - Construit en 1891 par Hermann Schmidt\n   - Sol en mosaïque de Venise\n2. Salle romaine\n   - Borne milliaire de 213\n3. Moyen Âge : sceau de la ville ; coffre des boulangers\n4. Galerie de peinture\n   - Portrait de la marchande Anna Berger\n5. Maquette de la ville\n   - La ville vers 1850\n6. Sortie\n   - Café et boutique du musée',
  read: 'Utiliser ce plan',
  readNone: 'Aucune étape reconnue. Une étape par ligne, au moins deux.',
  dropped: '{n} lignes ne convenaient pas et n’ont pas été reprises.',
  stationTitle: 'Étape {n}',
  points: 'Points clés (un par ligne)',
  pointsHint: 'Ce que tu veux dire ici, avec tes mots.',
  wording: 'Texte exact (facultatif)',
  wordingHint: 'Seulement ce qui doit être mot pour mot – une phrase d’ouverture ou une citation.',
  palace: 'Placer dans un de tes palais',
  noPalace: 'Sans palais',
  noPalaceHint: 'Pas encore de palais à toi. Crée-le sous « Palais de mémoire ».',
  tooFew: '« {palace} » n’a que {places} lieux pour {n} étapes. Les étapes restantes n’ont pas de lieu.',
  lociTip: 'Méthode des loci : chaque étape se trouve à un lieu de ton palais. En parlant, tu parcours le chemin en pensée.',
  lociExample: 'Exemple : lieu 1 porte d’entrée → « Hall d’entrée » : un architecte, des tesselles à la main, t’ouvre la porte.',
  course: 'Voir le cours',
  daily: 'Ajouter les étapes à l’entraînement quotidien',
  save: 'Enregistrer l’exposé',
  saved: 'Enregistré.',
  invalid: 'Un exposé a besoin d’un titre et d’au moins deux étapes nommées.',
  cancel: 'Annuler',
  setup: 'Comment s’entraîner ?',
  modeFull: 'Parcours complet depuis l’étape 1',
  modeFrom: 'Reprendre à l’étape',
  cue: 'Afficher pendant le rappel',
  cueTitle: 'Nom de l’étape',
  cuePlace: 'Seulement le lieu du palais',
  cueNumber: 'Seulement le numéro',
  start: 'C’est parti',
  stationOf: 'Étape {n} sur {total}',
  place: 'Lieu : {place}',
  answer: 'Présente cette étape librement et note l’essentiel',
  answerHint: 'Des mots-clés suffisent. Ce que tu as dit à voix haute compte quand tu coches.',
  wordingAnswer: 'Texte exact de mémoire',
  dictate: 'Dicter',
  listening: 'J’écoute …',
  dictationUnavailable: 'La dictée n’est pas disponible sur cet appareil – la saisie fonctionne toujours.',
  compare: 'Comparer',
  suggested: 'Coche ce que tu as dit en substance. Présélectionné : ce qui figure dans tes mots-clés – simple suggestion.',
  noPoints: 'Aucun point clé pour cette étape.',
  wordingCheck: 'Texte',
  missing: 'Omis',
  extra: 'Ajouté',
  moved: 'À une autre place',
  same: 'Le texte correspond.',
  showOutline: 'Voir le plan',
  hideOutline: 'Masquer le plan',
  next: 'Suivant',
  again: 'Refaire l’étape',
  finish: 'Terminer',
  summary: 'Résultat',
  coveredOf: '{covered} points clés sur {total}',
  exact: 'Texte exact',
  notExact: 'Texte avec écarts',
  resume: 'La prochaine fois, reprendre à l’étape {n}.',
  back: 'Retour à la liste',
  dailyPrompt: '{title} · étape {n} : quelle étape vient ici ?',
  dailyPromptPlace: '{title} · lieu {n} ({place}) : quelle étape se trouve ici ?',
}

export function talkCopyFor(language: string): TalkCopy {
  const tag = language.slice(0, 2)
  return tag === 'de' ? DE : tag === 'fr' ? FR : EN
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
