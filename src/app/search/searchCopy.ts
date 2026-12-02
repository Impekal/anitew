/** Die Suche (Nutzer 2.12.2026, wie AKIYES und Ganewa) — die Texte in den sechs Sprachen der App. */
export const searchCopy = {
  de: {
    open: 'Suchen', placeholder: 'Seite, Kurs, Frage, Erinnerung …', close: 'Schließen', start: 'Häufig gesucht',
    none: 'Nichts gefunden. Versuche ein Wort wie „Palast“, „Namen“ oder „Sicherung“.',
    page: 'Seiten', course: 'Kurse', help: 'Hilfe', faq: 'Fragen & Antworten', memory: 'Deine Erinnerungen',
  },
  en: {
    open: 'Search', placeholder: 'Page, course, question, memory …', close: 'Close', start: 'Often searched',
    none: 'Nothing found. Try a word like “palace”, “names” or “backup”.',
    page: 'Pages', course: 'Courses', help: 'Help', faq: 'Questions & answers', memory: 'Your memories',
  },
  fr: {
    open: 'Rechercher', placeholder: 'Page, cours, question, souvenir …', close: 'Fermer', start: 'Souvent recherché',
    none: 'Rien trouvé. Essaie un mot comme « palais », « noms » ou « sauvegarde ».',
    page: 'Pages', course: 'Cours', help: 'Aide', faq: 'Questions & réponses', memory: 'Tes souvenirs',
  },
  es: {
    open: 'Buscar', placeholder: 'Página, curso, pregunta, recuerdo …', close: 'Cerrar', start: 'Búsquedas frecuentes',
    none: 'No se encontró nada. Prueba con una palabra como «palacio», «nombres» o «copia».',
    page: 'Páginas', course: 'Cursos', help: 'Ayuda', faq: 'Preguntas y respuestas', memory: 'Tus recuerdos',
  },
  it: {
    open: 'Cerca', placeholder: 'Pagina, corso, domanda, ricordo …', close: 'Chiudi', start: 'Ricerche frequenti',
    none: 'Nessun risultato. Prova una parola come «palazzo», «nomi» o «backup».',
    page: 'Pagine', course: 'Corsi', help: 'Aiuto', faq: 'Domande e risposte', memory: 'I tuoi ricordi',
  },
  pt: {
    open: 'Pesquisar', placeholder: 'Página, curso, pergunta, memória …', close: 'Fechar', start: 'Pesquisas frequentes',
    none: 'Nada encontrado. Experimenta uma palavra como «palácio», «nomes» ou «cópia».',
    page: 'Páginas', course: 'Cursos', help: 'Ajuda', faq: 'Perguntas e respostas', memory: 'As tuas memórias',
  },
} as const

export type SearchLanguage = keyof typeof searchCopy
export function searchCopyFor(language: string) {
  const lang = language.slice(0, 2)
  return lang in searchCopy ? searchCopy[lang as SearchLanguage] : searchCopy.en
}
