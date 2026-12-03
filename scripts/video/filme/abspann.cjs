/**
 * **Abspann-Texte** (Nutzer 3.12.2026: „wie bei AKIYES soll am Ende jedes Video auch ‚Anitew…
 * [Motto, bitte knackig]‘. Und ganz unten kleiner und leiser ‚Powered by Impekal‘“).
 * Motto = die Tagline der App selbst (`src/i18n/*.ts` app.tagline), damit Film und App dasselbe sagen.
 * „Powered by Impekal“ bleibt in jeder Spur englisch und wird leiser gemischt (wie AKIYES).
 * Den Namen ANITEW spricht der Film nicht — er steht groß im Bild.
 */
module.exports = {
  id: 'abspann',
  titel: 'Abspann',
  abschnitte: [
    { key: 'a1', en: 'Memory is a skill, not a gift.', de: 'Gedächtnis ist Technik, kein Talent.', fr: 'La mémoire est une technique, pas un don.' },
    { key: 'a2', en: 'Powered by Impekal.', de: 'Powered by Impekal.', fr: 'Powered by Impekal.' },
  ],
}
