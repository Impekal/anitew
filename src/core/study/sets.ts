/**
 * Testmaterial für den Pilot, Deutsch (docs/STUDIENPLAN.md §5). Zwei gleich gebaute Sets A und B.
 *
 * Regeln, von tests/core/pilotSets.test.ts geprüft:
 * - Kein Name steht in einem Namensvorrat der App, kein Wort im deutschen Wortvorrat der App.
 *   Sonst hätte die ANITEW-Gruppe das Testmaterial geübt.
 * - Je Set 20 Namen (abwechselnd Frau/Mann, ungerade Bildnummern Frauen), 20 Wörter, 10 Fakten.
 * - Die Fakten sind erfunden, damit Vorwissen nicht hilft. Ihre Antworten sind kurz und eindeutig.
 * - Die Gesichter kommen nicht aus der App (deren 186 Pexels-Fotos stehen in
 *   public/portraits/manifest.json), sondern aus einer Forschungsdatenbank mit Lizenz für Studien.
 *
 * Die Sets erscheinen nie in der App. Nichts im App-Code importiert diese Datei.
 */
import type { TestSet } from './scoring.ts'

export const SET_A: TestSet = {
  id: 'A',
  language: 'de',
  names: ['Almut', 'Bertold', 'Cosima', 'Volkmar', 'Edeltraud', 'Florentin', 'Gesine', 'Hartwig', 'Irmgard', 'Jost', 'Kunigunde', 'Leberecht', 'Mechthild', 'Notker', 'Ottilie', 'Pankraz', 'Wiltrud', 'Sigismund', 'Gerlinde', 'Wendelin'],
  words: ['Brosche', 'Blasebalg', 'Dattel', 'Fackel', 'Gießkanne', 'Harfe', 'Iglu', 'Kessel', 'Lupe', 'Mörser', 'Fingerhut', 'Orgel', 'Pinsel', 'Kreisel', 'Rüstung', 'Spindel', 'Trichter', 'Urne', 'Wiege', 'Zange'],
  facts: [
    { question: 'Für welche Frucht ist die Insel Morvane berühmt?', answers: ['Quitte', 'Quitten'] },
    { question: 'Wie heißt der Fluss, der durch Delbrin fließt?', answers: ['Aschel'] },
    { question: 'Welches Tier steht im Wappen von Kalvitz?', answers: ['Dachs'] },
    { question: 'Aus welchem Metall ist die Glocke von Sennhof?', answers: ['Zinn'] },
    { question: 'Wie heißt der Erfinder des Wetterrads mit Nachnamen?', answers: ['Pratt'] },
    { question: 'Welche Farbe hat die Flagge von Tirrano?', answers: ['Ocker'] },
    { question: 'An welchem Wochentag läuten in Ebbersfeld alle Glocken?', answers: ['Dienstag'] },
    { question: 'Welches Instrument spielen die Fischer von Lomar zum Tanz?', answers: ['Schalmei'] },
    { question: 'Wie viele Türme hat die Burg Grauneck?', answers: ['sieben', '7'] },
    { question: 'Welches Gewürz gibt dem Brot von Brunnstedt seinen Namen?', answers: ['Kümmel'] },
  ],
}

export const SET_B: TestSet = {
  id: 'B',
  language: 'de',
  names: ['Adelheid', 'Burkhard', 'Clementine', 'Dietmar', 'Elfriede', 'Fridolin', 'Gunhild', 'Hildebrand', 'Isolde', 'Jodokus', 'Kreszenz', 'Ludger', 'Odilia', 'Nepomuk', 'Philippa', 'Ruprecht', 'Reinhild', 'Eberhard', 'Walburga', 'Wunibald'],
  words: ['Amboss', 'Boje', 'Dolch', 'Fächer', 'Gondel', 'Hobel', 'Juwel', 'Kelle', 'Mühlrad', 'Muschel', 'Netz', 'Oboe', 'Pokal', 'Rabe', 'Schleuder', 'Thron', 'Webstuhl', 'Vase', 'Wimpel', 'Zepter'],
  facts: [
    { question: 'Für welche Blume ist die Stadt Ostrova berühmt?', answers: ['Iris'] },
    { question: 'Wie heißt der See am Fuß des Kammhorns?', answers: ['Lindsee'] },
    { question: 'Welches Tier ist das Zeichen der Händler von Valmont?', answers: ['Reiher'] },
    { question: 'Aus welchem Holz ist die Brücke von Grieben?', answers: ['Lärche', 'Lärchenholz'] },
    { question: 'Wie heißt die Erfinderin der Taschenlaterne mit Nachnamen?', answers: ['Wendler'] },
    { question: 'Welche Farbe haben die Dächer von Sarnou?', answers: ['Türkis'] },
    { question: 'An welchem Wochentag ist in Felsbach Markt?', answers: ['Donnerstag'] },
    { question: 'Welches Spiel spielt man in Torrig an Neujahr?', answers: ['Kegeln'] },
    { question: 'Wie viele Brücken hat die Stadt Wellerau?', answers: ['neun', '9'] },
    { question: 'Welches Gemüse wird in Ruhfeld jedes Jahr gekrönt?', answers: ['Pastinake'] },
  ],
}

export const PILOT_SETS: Readonly<Record<'A' | 'B', TestSet>> = { A: SET_A, B: SET_B }
