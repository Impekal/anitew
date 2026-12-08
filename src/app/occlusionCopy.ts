/** Texte der Bildabdeckung (Ausbau 8.12.2026, Punkt 5). Wie beim Vortrag: de, en, fr. */
export interface OcclusionCopy {
  heading: string
  intro: string
  empty: string
  example: string
  exampleTitle: string
  exampleLabels: readonly string[]
  pick: string
  title: string
  draw: string
  label: string
  field: string
  remove: string
  save: string
  cancel: string
  practice: string
  edit: string
  delete: string
  daily: string
  cardPrompt: string
  missingPhoto: string
  replacePhoto: string
  needLabel: string
  tooMany: string
  answer: string
  check: string
  reveal: string
  next: string
  right: string
  wrong: string
  was: string
  done: string
  back: string
  saved: string
  progress: string
  privacy: string
  figure: string
  sunAlt: string
}

const DE: OcclusionCopy = {
  heading: 'Bild mit Beschriftungen',
  intro: 'Markiere auf einem Bild – Karte, Diagramm, Ausstellungsstück – die Beschriftungen. Beim Üben ist alles verdeckt, du deckst Feld für Feld auf.',
  empty: 'Noch kein Bild.',
  example: 'Mit Beispiel beginnen',
  exampleTitle: 'Innere Planeten',
  exampleLabels: ['Merkur', 'Venus', 'Erde', 'Mars', 'Sonne'],
  pick: 'Eigenes Bild wählen',
  title: 'Name des Bildes',
  draw: 'Ziehe mit Finger oder Maus ein Rechteck über jede Beschriftung.',
  label: 'Was steht hier?',
  field: 'Feld {n}',
  remove: 'Feld entfernen',
  save: 'Speichern',
  cancel: 'Abbrechen',
  practice: 'Üben',
  edit: 'Bearbeiten',
  delete: 'Entfernen',
  daily: 'Felder als Karten ins Tagestraining',
  cardPrompt: '{title} · Feld {n}',
  missingPhoto: 'Das Bild liegt nicht auf diesem Gerät (Fotos reisen nicht mit der Sicherung). Die Felder sind noch da – wähle das Bild hier neu.',
  replacePhoto: 'Bild neu wählen',
  needLabel: 'Jedes Feld braucht eine Beschriftung.',
  tooMany: 'Höchstens 24 Felder je Bild.',
  answer: 'Deine Antwort',
  check: 'Prüfen',
  reveal: 'Aufdecken',
  next: 'Nächstes Feld',
  right: 'Richtig.',
  wrong: 'Noch nicht.',
  was: 'Hier steht: „{label}“.',
  done: '{right} von {all} Feldern ohne Aufdecken gewusst.',
  back: 'Zurück zur Liste',
  saved: 'Gespeichert.',
  progress: 'Feld {n} von {all}',
  privacy: 'Das Bild bleibt auf diesem Gerät. In Sicherung und Drive gehen nur Name, Felder und Beschriftungen.',
  figure: 'Bild „{title}“ mit Feldern',
  sunAlt: 'Zeichnung: die Sonne und die vier inneren Planeten mit Beschriftungen',
}

const EN: OcclusionCopy = {
  heading: 'Image with labels',
  intro: 'Mark the labels on an image – a map, a diagram, an exhibit. When you practise, everything is covered and you uncover one field at a time.',
  empty: 'No image yet.',
  example: 'Start with an example',
  exampleTitle: 'Inner planets',
  exampleLabels: ['Mercury', 'Venus', 'Earth', 'Mars', 'Sun'],
  pick: 'Choose your own image',
  title: 'Name of the image',
  draw: 'Drag a rectangle over each label with your finger or mouse.',
  label: 'What does it say here?',
  field: 'Field {n}',
  remove: 'Remove field',
  save: 'Save',
  cancel: 'Cancel',
  practice: 'Practise',
  edit: 'Edit',
  delete: 'Remove',
  daily: 'Add the fields as cards to daily training',
  cardPrompt: '{title} · field {n}',
  missingPhoto: 'The image is not on this device (photos do not travel with the backup). The fields are still here – choose the image again.',
  replacePhoto: 'Choose image again',
  needLabel: 'Every field needs a label.',
  tooMany: 'At most 24 fields per image.',
  answer: 'Your answer',
  check: 'Check',
  reveal: 'Uncover',
  next: 'Next field',
  right: 'Correct.',
  wrong: 'Not yet.',
  was: 'It says: “{label}”.',
  done: 'Knew {right} of {all} fields without uncovering.',
  back: 'Back to the list',
  saved: 'Saved.',
  progress: 'Field {n} of {all}',
  privacy: 'The image stays on this device. Backup and Drive only get the name, fields and labels.',
  figure: 'Image “{title}” with fields',
  sunAlt: 'Drawing: the Sun and the four inner planets with labels',
}

const FR: OcclusionCopy = {
  heading: 'Image avec légendes',
  intro: 'Marque les légendes d’une image – carte, schéma, objet d’exposition. Pendant l’exercice tout est masqué, et tu dévoiles champ après champ.',
  empty: 'Pas encore d’image.',
  example: 'Commencer avec un exemple',
  exampleTitle: 'Planètes intérieures',
  exampleLabels: ['Mercure', 'Vénus', 'Terre', 'Mars', 'Soleil'],
  pick: 'Choisir ta propre image',
  title: 'Nom de l’image',
  draw: 'Trace au doigt ou à la souris un rectangle sur chaque légende.',
  label: 'Qu’est-ce qui est écrit ici ?',
  field: 'Champ {n}',
  remove: 'Retirer le champ',
  save: 'Enregistrer',
  cancel: 'Annuler',
  practice: 'S’exercer',
  edit: 'Modifier',
  delete: 'Retirer',
  daily: 'Ajouter les champs comme cartes à l’entraînement du jour',
  cardPrompt: '{title} · champ {n}',
  missingPhoto: 'L’image n’est pas sur cet appareil (les photos ne voyagent pas avec la sauvegarde). Les champs sont toujours là – choisis l’image à nouveau.',
  replacePhoto: 'Choisir l’image à nouveau',
  needLabel: 'Chaque champ a besoin d’une légende.',
  tooMany: '24 champs au plus par image.',
  answer: 'Ta réponse',
  check: 'Vérifier',
  reveal: 'Dévoiler',
  next: 'Champ suivant',
  right: 'Juste.',
  wrong: 'Pas encore.',
  was: 'Ici : « {label} ».',
  done: '{right} champs sur {all} trouvés sans dévoiler.',
  back: 'Retour à la liste',
  saved: 'Enregistré.',
  progress: 'Champ {n} sur {all}',
  privacy: 'L’image reste sur cet appareil. La sauvegarde et Drive ne reçoivent que le nom, les champs et les légendes.',
  figure: 'Image « {title} » avec champs',
  sunAlt: 'Dessin : le Soleil et les quatre planètes intérieures avec légendes',
}

export function occlusionCopyFor(language: string): OcclusionCopy {
  const tag = language.slice(0, 2)
  return tag === 'de' ? DE : tag === 'fr' ? FR : EN
}

export function fillOcclusion(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
