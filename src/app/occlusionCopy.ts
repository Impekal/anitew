/** Texte der Bildabdeckung (Ausbau 8.12.2026, Punkt 5). In allen sechs App-Sprachen (es/it/pt seit Punkt 6). */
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

const ES: OcclusionCopy = {
  heading: 'Imagen con rótulos',
  intro: 'Marca los rótulos de una imagen: un mapa, un esquema, una pieza de exposición. Al practicar todo está tapado y descubres un campo tras otro.',
  empty: 'Aún no hay imagen.',
  example: 'Empezar con un ejemplo',
  exampleTitle: 'Planetas interiores',
  exampleLabels: ['Mercurio', 'Venus', 'Tierra', 'Marte', 'Sol'],
  pick: 'Elegir imagen propia',
  title: 'Nombre de la imagen',
  draw: 'Arrastra con el dedo o el ratón un rectángulo sobre cada rótulo.',
  label: '¿Qué pone aquí?',
  field: 'Campo {n}',
  remove: 'Quitar campo',
  save: 'Guardar',
  cancel: 'Cancelar',
  practice: 'Practicar',
  edit: 'Editar',
  delete: 'Quitar',
  daily: 'Añadir los campos como tarjetas al entrenamiento diario',
  cardPrompt: '{title} · campo {n}',
  missingPhoto: 'La imagen no está en este dispositivo (las fotos no viajan con la copia de seguridad). Los campos siguen aquí: vuelve a elegir la imagen.',
  replacePhoto: 'Volver a elegir imagen',
  needLabel: 'Cada campo necesita un rótulo.',
  tooMany: 'Como máximo 24 campos por imagen.',
  answer: 'Tu respuesta',
  check: 'Comprobar',
  reveal: 'Descubrir',
  next: 'Siguiente campo',
  right: 'Correcto.',
  wrong: 'Todavía no.',
  was: 'Pone: «{label}».',
  done: 'Sabías {right} de {all} campos sin descubrirlos.',
  back: 'Volver a la lista',
  saved: 'Guardado.',
  progress: 'Campo {n} de {all}',
  privacy: 'La imagen se queda en este dispositivo. La copia de seguridad y Drive solo reciben el nombre, los campos y los rótulos.',
  figure: 'Imagen «{title}» con campos',
  sunAlt: 'Dibujo: el Sol y los cuatro planetas interiores con rótulos',
}

const IT: OcclusionCopy = {
  heading: 'Immagine con didascalie',
  intro: 'Segna le didascalie di un’immagine: una mappa, uno schema, un oggetto in mostra. Durante l’esercizio tutto è coperto e scopri un campo alla volta.',
  empty: 'Ancora nessuna immagine.',
  example: 'Inizia con un esempio',
  exampleTitle: 'Pianeti interni',
  exampleLabels: ['Mercurio', 'Venere', 'Terra', 'Marte', 'Sole'],
  pick: 'Scegli un’immagine tua',
  title: 'Nome dell’immagine',
  draw: 'Trascina con il dito o il mouse un rettangolo su ogni didascalia.',
  label: 'Cosa c’è scritto qui?',
  field: 'Campo {n}',
  remove: 'Rimuovi campo',
  save: 'Salva',
  cancel: 'Annulla',
  practice: 'Esercitati',
  edit: 'Modifica',
  delete: 'Rimuovi',
  daily: 'Aggiungi i campi come schede all’allenamento quotidiano',
  cardPrompt: '{title} · campo {n}',
  missingPhoto: 'L’immagine non è su questo dispositivo (le foto non viaggiano con il backup). I campi ci sono ancora: scegli di nuovo l’immagine.',
  replacePhoto: 'Scegli di nuovo l’immagine',
  needLabel: 'Ogni campo ha bisogno di una didascalia.',
  tooMany: 'Al massimo 24 campi per immagine.',
  answer: 'La tua risposta',
  check: 'Verifica',
  reveal: 'Scopri',
  next: 'Campo successivo',
  right: 'Giusto.',
  wrong: 'Non ancora.',
  was: 'C’è scritto: «{label}».',
  done: 'Sapevi {right} di {all} campi senza scoprirli.',
  back: 'Torna all’elenco',
  saved: 'Salvato.',
  progress: 'Campo {n} di {all}',
  privacy: 'L’immagine resta su questo dispositivo. Backup e Drive ricevono solo nome, campi e didascalie.',
  figure: 'Immagine «{title}» con campi',
  sunAlt: 'Disegno: il Sole e i quattro pianeti interni con didascalie',
}

const PT: OcclusionCopy = {
  heading: 'Imagem com legendas',
  intro: 'Marca as legendas de uma imagem: um mapa, um esquema, uma peça de exposição. Ao praticar está tudo tapado e descobres um campo de cada vez.',
  empty: 'Ainda não há imagem.',
  example: 'Começar com um exemplo',
  exampleTitle: 'Planetas interiores',
  exampleLabels: ['Mercúrio', 'Vénus', 'Terra', 'Marte', 'Sol'],
  pick: 'Escolher imagem própria',
  title: 'Nome da imagem',
  draw: 'Arrasta com o dedo ou o rato um retângulo sobre cada legenda.',
  label: 'O que diz aqui?',
  field: 'Campo {n}',
  remove: 'Remover campo',
  save: 'Guardar',
  cancel: 'Cancelar',
  practice: 'Praticar',
  edit: 'Editar',
  delete: 'Remover',
  daily: 'Juntar os campos como cartões ao treino diário',
  cardPrompt: '{title} · campo {n}',
  missingPhoto: 'A imagem não está neste dispositivo (as fotos não viajam com a cópia de segurança). Os campos continuam aqui: escolhe a imagem de novo.',
  replacePhoto: 'Escolher imagem de novo',
  needLabel: 'Cada campo precisa de uma legenda.',
  tooMany: 'No máximo 24 campos por imagem.',
  answer: 'A tua resposta',
  check: 'Verificar',
  reveal: 'Descobrir',
  next: 'Campo seguinte',
  right: 'Certo.',
  wrong: 'Ainda não.',
  was: 'Diz: «{label}».',
  done: 'Sabias {right} de {all} campos sem os descobrir.',
  back: 'Voltar à lista',
  saved: 'Guardado.',
  progress: 'Campo {n} de {all}',
  privacy: 'A imagem fica neste dispositivo. A cópia de segurança e o Drive só recebem o nome, os campos e as legendas.',
  figure: 'Imagem «{title}» com campos',
  sunAlt: 'Desenho: o Sol e os quatro planetas interiores com legendas',
}

export function occlusionCopyFor(language: string): OcclusionCopy {
  const tag = language.slice(0, 2)
  return { de: DE, fr: FR, es: ES, it: IT, pt: PT }[tag] ?? EN
}

export function fillOcclusion(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
