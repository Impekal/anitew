/** Texte für Stapelimport und Vorschau (Ausbau 8.12.2026, Punkt 5). Wie beim Vortrag: de, en, fr. */
export interface ImportCopy {
  take: string
  question: string
  answer: string
  status: { new: string; same: string; other: string; repeat: string; empty: string }
  summary: string
  file: string
  fileHint: string
  fromFile: string
  anki: string
  apkg: string
  tooBig: string
  cut: string
  unreadable: string
  headerRow: string
  promptColumn: string
  answerColumn: string
  column: string
  close: string
  nothing: string
}

const DE: ImportCopy = {
  take: 'Übernehmen',
  question: 'Frage',
  answer: 'Antwort',
  status: {
    new: 'neu',
    same: 'schon vorhanden',
    other: 'Frage schon vorhanden mit „{answer}“ – die vorhandene Karte bleibt (berichtigen geht unten in der Liste)',
    repeat: 'steht weiter oben schon',
    empty: 'Frage oder Antwort fehlt',
  },
  summary: '{take} von {all} übernehmen · {dup} schon da oder doppelt',
  file: 'Datei importieren',
  fileHint: 'CSV, TSV oder Anki-Export als Text (.txt). Die Datei bleibt auf dem Gerät.',
  fromFile: 'Aus „{name}“: {rows} Zeilen',
  anki: 'Anki-Export erkannt: Vorder- und Rückseite werden übernommen. Ankis Wiederholungsdaten nicht – ANITEW plant die Karten selbst neu, deine vorhandenen Karten behalten ihren Verlauf.',
  apkg: 'Anki-Pakete (.apkg) liest ANITEW nicht. Exportiere in Anki „Notizen als Klartext (.txt)“ und wähle diese Datei.',
  tooBig: 'Die Datei ist zu groß (höchstens 2 MB).',
  cut: 'Gezeigt werden die ersten {n} Zeilen.',
  unreadable: 'Die Datei ließ sich nicht lesen.',
  headerRow: 'Erste Zeile ist Überschrift',
  promptColumn: 'Spalte für die Frage',
  answerColumn: 'Spalte für die Antwort',
  column: 'Spalte {n}',
  close: 'Import schließen',
  nothing: 'In der Datei steht keine Zeile mit zwei Feldern.',
}

const EN: ImportCopy = {
  take: 'Take',
  question: 'Question',
  answer: 'Answer',
  status: {
    new: 'new',
    same: 'already there',
    other: 'question already there with “{answer}” – the existing card stays (correct it in the list below)',
    repeat: 'already listed above',
    empty: 'question or answer missing',
  },
  summary: 'Take {take} of {all} · {dup} already there or repeated',
  file: 'Import a file',
  fileHint: 'CSV, TSV or an Anki text export (.txt). The file stays on this device.',
  fromFile: 'From “{name}”: {rows} rows',
  anki: 'Anki export recognised: front and back are taken over. Anki’s review data is not – ANITEW schedules the cards itself; your existing cards keep their history.',
  apkg: 'ANITEW does not read Anki packages (.apkg). In Anki, export “Notes in Plain Text (.txt)” and choose that file.',
  tooBig: 'The file is too large (2 MB at most).',
  cut: 'Showing the first {n} rows.',
  unreadable: 'The file could not be read.',
  headerRow: 'First row is a header',
  promptColumn: 'Column for the question',
  answerColumn: 'Column for the answer',
  column: 'Column {n}',
  close: 'Close import',
  nothing: 'The file has no row with two fields.',
}

const FR: ImportCopy = {
  take: 'Reprendre',
  question: 'Question',
  answer: 'Réponse',
  status: {
    new: 'nouvelle',
    same: 'déjà présente',
    other: 'question déjà présente avec « {answer} » – la carte existante reste (corrige-la dans la liste ci-dessous)',
    repeat: 'déjà plus haut',
    empty: 'question ou réponse manquante',
  },
  summary: 'Reprendre {take} sur {all} · {dup} déjà présentes ou en double',
  file: 'Importer un fichier',
  fileHint: 'CSV, TSV ou export texte d’Anki (.txt). Le fichier reste sur l’appareil.',
  fromFile: 'Depuis « {name} » : {rows} lignes',
  anki: 'Export Anki reconnu : recto et verso sont repris. Pas les données de révision d’Anki – ANITEW replanifie les cartes ; tes cartes existantes gardent leur historique.',
  apkg: 'ANITEW ne lit pas les paquets Anki (.apkg). Dans Anki, exporte « Notes en texte brut (.txt) » et choisis ce fichier.',
  tooBig: 'Le fichier est trop volumineux (2 Mo au plus).',
  cut: 'Seules les {n} premières lignes sont affichées.',
  unreadable: 'Le fichier n’a pas pu être lu.',
  headerRow: 'La première ligne est un en-tête',
  promptColumn: 'Colonne de la question',
  answerColumn: 'Colonne de la réponse',
  column: 'Colonne {n}',
  close: 'Fermer l’import',
  nothing: 'Le fichier ne contient aucune ligne à deux champs.',
}

export function importCopyFor(language: string): ImportCopy {
  const tag = language.slice(0, 2)
  return tag === 'de' ? DE : tag === 'fr' ? FR : EN
}

export function fillImport(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
