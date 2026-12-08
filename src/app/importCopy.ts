/** Texte für Stapelimport und Vorschau (Ausbau 8.12.2026, Punkt 5). In allen sechs App-Sprachen (es/it/pt seit Punkt 6). */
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

const ES: ImportCopy = {
  take: 'Incluir',
  question: 'Pregunta',
  answer: 'Respuesta',
  status: {
    new: 'nueva',
    same: 'ya existe',
    other: 'la pregunta ya existe con «{answer}» – la tarjeta existente se queda (puedes corregirla abajo en la lista)',
    repeat: 'ya aparece más arriba',
    empty: 'falta la pregunta o la respuesta',
  },
  summary: 'Incluir {take} de {all} · {dup} ya existen o repetidas',
  file: 'Importar archivo',
  fileHint: 'CSV, TSV o exportación de Anki como texto (.txt). El archivo se queda en el dispositivo.',
  fromFile: 'De «{name}»: {rows} filas',
  anki: 'Exportación de Anki reconocida: se toman anverso y reverso. Los datos de repaso de Anki no; ANITEW vuelve a planificar las tarjetas y las tuyas conservan su historial.',
  apkg: 'ANITEW no lee paquetes de Anki (.apkg). En Anki exporta «Notas como texto plano (.txt)» y elige ese archivo.',
  tooBig: 'El archivo es demasiado grande (máximo 2 MB).',
  cut: 'Se muestran las primeras {n} filas.',
  unreadable: 'No se pudo leer el archivo.',
  headerRow: 'La primera fila es un encabezado',
  promptColumn: 'Columna de la pregunta',
  answerColumn: 'Columna de la respuesta',
  column: 'Columna {n}',
  close: 'Cerrar importación',
  nothing: 'El archivo no tiene ninguna fila con dos campos.',
}

const IT: ImportCopy = {
  take: 'Includi',
  question: 'Domanda',
  answer: 'Risposta',
  status: {
    new: 'nuova',
    same: 'già presente',
    other: 'domanda già presente con «{answer}» – la scheda esistente resta (puoi correggerla nell’elenco sotto)',
    repeat: 'già più in alto',
    empty: 'manca la domanda o la risposta',
  },
  summary: 'Includi {take} di {all} · {dup} già presenti o doppie',
  file: 'Importa file',
  fileHint: 'CSV, TSV o esportazione di Anki come testo (.txt). Il file resta sul dispositivo.',
  fromFile: 'Da «{name}»: {rows} righe',
  anki: 'Esportazione Anki riconosciuta: fronte e retro vengono ripresi. I dati di ripasso di Anki no: ANITEW ripianifica le schede e le tue conservano la loro storia.',
  apkg: 'ANITEW non legge i pacchetti Anki (.apkg). In Anki esporta «Note come testo semplice (.txt)» e scegli quel file.',
  tooBig: 'Il file è troppo grande (al massimo 2 MB).',
  cut: 'Sono mostrate le prime {n} righe.',
  unreadable: 'Impossibile leggere il file.',
  headerRow: 'La prima riga è un’intestazione',
  promptColumn: 'Colonna della domanda',
  answerColumn: 'Colonna della risposta',
  column: 'Colonna {n}',
  close: 'Chiudi importazione',
  nothing: 'Nel file non c’è nessuna riga con due campi.',
}

const PT: ImportCopy = {
  take: 'Incluir',
  question: 'Pergunta',
  answer: 'Resposta',
  status: {
    new: 'nova',
    same: 'já existe',
    other: 'a pergunta já existe com «{answer}» – o cartão existente fica (podes corrigi-lo na lista abaixo)',
    repeat: 'já aparece mais acima',
    empty: 'falta a pergunta ou a resposta',
  },
  summary: 'Incluir {take} de {all} · {dup} já existentes ou repetidas',
  file: 'Importar ficheiro',
  fileHint: 'CSV, TSV ou exportação do Anki como texto (.txt). O ficheiro fica no dispositivo.',
  fromFile: 'De «{name}»: {rows} linhas',
  anki: 'Exportação do Anki reconhecida: frente e verso são incluídos. Os dados de revisão do Anki não; a ANITEW volta a planear os cartões e os teus mantêm o histórico.',
  apkg: 'A ANITEW não lê pacotes do Anki (.apkg). No Anki exporta «Notas em texto simples (.txt)» e escolhe esse ficheiro.',
  tooBig: 'O ficheiro é demasiado grande (no máximo 2 MB).',
  cut: 'São mostradas as primeiras {n} linhas.',
  unreadable: 'Não foi possível ler o ficheiro.',
  headerRow: 'A primeira linha é um cabeçalho',
  promptColumn: 'Coluna da pergunta',
  answerColumn: 'Coluna da resposta',
  column: 'Coluna {n}',
  close: 'Fechar importação',
  nothing: 'O ficheiro não tem nenhuma linha com dois campos.',
}

export function importCopyFor(language: string): ImportCopy {
  const tag = language.slice(0, 2)
  return { de: DE, fr: FR, es: ES, it: IT, pt: PT }[tag] ?? EN
}

export function fillImport(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
