import type { CourseId } from '../core/courses/progress.ts'
import type { CoachId } from '../core/courses/coaches.ts'
import type { SpokenLanguage } from '../core/courses/media.ts'
import type { DownloadAsset } from '../app/courseDownloads.ts'
export interface CourseNarration extends DownloadAsset {
 synthesis?:'qwen-own-name'|'qwen-openvoice'|'kyutai-openvoice'|'kyutai-native'|'kyutai-cml-native'|'qwen-french-shared';
 course:CourseId;coach:CoachId;language:SpokenLanguage;duration:number;
 cues:ReadonlyArray<{start:number;end:number;text:string;spokenText?:string;section?:string}>
}
// Generated recordings are registered only after their content checks.
export const courseNarrations:CourseNarration[]=[
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "de",
    "duration": 104.49,
    "cues": [
      {
        "section": "title",
        "text": "Aktives Abrufen",
        "start": 0.0,
        "end": 4.75,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das aktive Abrufen."
      },
      {
        "section": "purpose",
        "text": "Du versuchst, eine Information ohne Vorlage wiederzugeben. Dabei erkennst du, was du selbst abrufen kannst und wo du noch nacharbeiten musst. Das hilft bei Fakten, Begriffen und Zusammenhängen.",
        "start": 5.05,
        "end": 16.97
      },
      {
        "section": "limit",
        "text": "Dass dir eine gelesene Antwort bekannt vorkommt, heißt nicht, dass du sie selbst abrufen kannst. Ein misslungener Versuch ist kein Endurteil: Prüfe die richtige Antwort, kläre sie und versuche es erneut. Häufiges Raten ohne Rückmeldung kann Fehler festigen.",
        "start": 17.27,
        "end": 33.19
      },
      {
        "section": "step-0",
        "text": "Wähle eine kleine, verstandene Information.",
        "start": 33.49,
        "end": 36.29
      },
      {
        "section": "step-1",
        "text": "Stelle eine klare Frage, die sich aus dem Material beantworten lässt.",
        "start": 36.59,
        "end": 40.67
      },
      {
        "section": "step-2",
        "text": "Lege die Vorlage weg und antworte, bevor du nachsiehst.",
        "start": 40.97,
        "end": 44.49
      },
      {
        "section": "step-3",
        "text": "Vergleiche deine Antwort mit dem Original. Korrigiere fehlende oder falsche Teile.",
        "start": 44.79,
        "end": 50.39
      },
      {
        "section": "step-4",
        "text": "Verdecke die richtige Antwort und versuche den Abruf noch einmal.",
        "start": 50.69,
        "end": 54.53
      },
      {
        "section": "step-5",
        "text": "Prüfe später erneut. Nur sofort wiederholen kann sich leicht anfühlen, ohne dauerhaftes Behalten zu zeigen.",
        "start": 54.83,
        "end": 61.31
      },
      {
        "section": "example",
        "text": "Frage: Warum kühlt verdunstendes Wasser eine Oberfläche?\nAntwort: Zum Verdunsten wird Energie benötigt. Diese Energie wird der Oberfläche und ihrer Umgebung als Wärme entzogen.",
        "start": 61.61,
        "end": 73.13
      },
      {
        "section": "explanation",
        "text": "Lies und verstehe zunächst die Antwort. Decke sie dann ab und beantworte die Frage selbst. „Wasser kühlt“ allein erklärt den Zusammenhang noch nicht; entscheidend sind Energiebedarf und Wärmeentzug.",
        "start": 73.43,
        "end": 85.35
      },
      {
        "section": "recall",
        "text": "Warum kann verdunstendes Wasser eine Oberfläche kühlen? Erkläre den Zusammenhang ohne Vorlage.",
        "start": 85.65,
        "end": 91.33
      },
      {
        "section": "transfer",
        "text": "Formuliere zu deinem eigenen Material eine konkrete Frage. Antworte zunächst ohne Vorlage, vergleiche danach und versuche es später erneut. Die App nutzt Abrufversuche auch in ihren Trainingseinheiten.",
        "start": 91.63,
        "end": 104.19
      }
    ],
    "src": "/course-media/library/atta-active-recall-de-a95511e11809.m4a",
    "bytes": 1379301,
    "sha256": "a95511e11809eb58cfee6ab4b1da84d4a594101a02ddb58665812048bbbcefd5"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "de",
    "duration": 107.99,
    "cues": [
      {
        "section": "title",
        "text": "Passende Vorgehensweisen unterscheiden",
        "start": 0.0,
        "end": 6.35,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "section": "purpose",
        "text": "Beim gezielten Mischen wechselst du zwischen ähnlichen Aufgabentypen und entscheidest selbst, welches Vorgehen passt. So übst du auch die Auswahl einer Methode.",
        "start": 6.65,
        "end": 16.25
      },
      {
        "section": "limit",
        "text": "Lerne neue Vorgehensweisen zuerst an klaren Beispielen. Wahlloses Themenwechseln oder Multitasking ist nicht dasselbe. Ob das Mischen hilft, hängt auch vom Material und deinem Vorwissen ab.",
        "start": 16.55,
        "end": 28.31
      },
      {
        "section": "step-0",
        "text": "Verstehe die einzelnen Vorgehensweisen zunächst getrennt.",
        "start": 28.61,
        "end": 31.89
      },
      {
        "section": "step-1",
        "text": "Mische anschließend wenige verwandte Aufgabentypen.",
        "start": 32.19,
        "end": 35.31
      },
      {
        "section": "step-2",
        "text": "Bestimme vor dem Rechnen oder Antworten, welcher Typ vorliegt und warum.",
        "start": 35.61,
        "end": 39.45
      },
      {
        "section": "step-3",
        "text": "Löse die Aufgabe und prüfe Auswahl und Ergebnis getrennt.",
        "start": 39.75,
        "end": 43.59
      },
      {
        "section": "step-4",
        "text": "Arbeite Fehler gezielt nach und kehre danach zur gemischten Übung zurück.",
        "start": 43.89,
        "end": 47.97
      },
      {
        "section": "example",
        "text": "Rechteck: Fläche = Länge × Breite. Dreieck: Fläche = Grundseite × zugehörige Höhe ÷ 2. Beispiel: Ein Rechteck mit 4 cm Länge und 3 cm Breite hat 12 cm². Ein Dreieck mit 4 cm Grundseite und 3 cm zugehöriger Höhe hat 6 cm².",
        "start": 48.27,
        "end": 70.05
      },
      {
        "section": "explanation",
        "text": "Gleiche Zahlen verlangen nicht automatisch dieselbe Rechnung. Die Figur entscheidet: Beim Dreieck gehört der Faktor ein Halb dazu. In gemischten Aufgaben muss die Aufgabenart erkannt werden, bevor die Regel angewandt wird.",
        "start": 70.35,
        "end": 83.63
      },
      {
        "section": "recall",
        "text": "Aufgabe A: Dreieck mit Grundseite 6 cm und zugehöriger Höhe 4 cm. Aufgabe B: Rechteck mit Länge 6 cm und Breite 4 cm. Nenne jeweils die passende Regel und die Fläche.",
        "start": 83.93,
        "end": 98.19
      },
      {
        "section": "transfer",
        "text": "Wähle zwei oder drei bereits eingeführte, verwandte Aufgabentypen aus deinem Lernstoff. Mische sie und begründe vor jeder Lösung deine Auswahl des Vorgehens.",
        "start": 98.49,
        "end": 107.69
      }
    ],
    "src": "/course-media/library/atta-interleaved-practice-de-ee0aa6a5ddb8.m4a",
    "bytes": 1414527,
    "sha256": "ee0aa6a5ddb8ff3d07f093041434a412a307cbddd9d15ec2929fec381c6a048f"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "de",
    "duration": 90.47,
    "cues": [
      {
        "section": "title",
        "text": "Neue Vokabeln mit Schlüsselwörtern verbinden",
        "start": 0.0,
        "end": 6.35,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, neue Vokabeln mit Schlüsselwörtern zu verbinden."
      },
      {
        "section": "purpose",
        "text": "Ein ähnlich klingendes bekanntes Wort kann als Brücke zu einer fremdsprachigen Bedeutung dienen. Du verknüpfst das Schlüsselwort bildlich mit der Bedeutung und prüfst danach die echte Vokabel.",
        "start": 6.65,
        "end": 17.13
      },
      {
        "section": "limit",
        "text": "Ein ähnlicher Klang ist keine korrekte Aussprache. Nicht für jedes Wort gibt es eine gute Brücke. Die Methode ersetzt weder Ausspracheprüfung noch Schreibweise und Verwendung im Satz.",
        "start": 17.43,
        "end": 28.07
      },
      {
        "section": "step-0",
        "text": "Prüfe Bedeutung und korrekte Aussprache der neuen Vokabel.",
        "start": 28.37,
        "end": 31.73
      },
      {
        "section": "step-1",
        "text": "Suche ein bekanntes Wort mit ähnlichem Klang.",
        "start": 32.03,
        "end": 34.77
      },
      {
        "section": "step-2",
        "text": "Verbinde dieses Schlüsselwort und die Bedeutung durch eine klare Vorstellung.",
        "start": 35.07,
        "end": 39.07
      },
      {
        "section": "step-3",
        "text": "Rufe die Bedeutung aus der Vokabel ab und danach die Vokabel aus der Bedeutung.",
        "start": 39.37,
        "end": 43.93
      },
      {
        "section": "step-4",
        "text": "Prüfe das Original: Aussprache, Schreibweise und ein passender Beispielsatz.",
        "start": 44.23,
        "end": 49.75
      },
      {
        "section": "example",
        "text": "Englisch: bell = Glocke. Beispielsatz: The bell rings. = Die Glocke läutet.",
        "start": 50.05,
        "end": 58.47
      },
      {
        "section": "explanation",
        "text": "Als deutsche Klangbrücke kann „bellen“ dienen: Du stellst dir eine Glocke vor, die wie ein Hund bellt. „Bellen“ ist die Eselsbrücke, nicht die englische Aussprache von bell.",
        "start": 58.77,
        "end": 68.93
      },
      {
        "section": "recall",
        "text": "Welche englische Vokabel bedeutet Glocke? Schreibe die Vokabel, ihre Bedeutung und den Beispielsatz aus dem Gedächtnis.",
        "start": 69.23,
        "end": 76.43
      },
      {
        "section": "transfer",
        "text": "Teste die Technik an einer Vokabel, die du wirklich brauchst. Prüfe auch die Gegenrichtung: Kannst du aus der Bedeutung die fremdsprachige Form abrufen? Verwirrt dich das Schlüsselwort, ändere die Brücke oder nutze direktes Abrufen.",
        "start": 76.73,
        "end": 90.17
      }
    ],
    "src": "/course-media/library/atta-keyword-method-de-32dee73c1818.m4a",
    "bytes": 1168077,
    "sha256": "32dee73c1818c26fd7da6e35ff47f7d820aca02825fd712cabd2dee377308d6e"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "de",
    "duration": 88.49008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Lange Wörter sicher behalten",
        "start": 0.0,
        "end": 5.55,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Wörter sicher zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du zerlegst ein langes Wort in verständliche Bausteine, setzt sie wieder zusammen und übst Bedeutung, Aussprache und Schreibweise.",
        "start": 5.85,
        "end": 13.21
      },
      {
        "section": "limit",
        "text": "Bedeutungsbausteine sind nicht immer Sprechsilben. Nicht jedes Fachwort lässt sich sofort sinnvoll zerlegen. Kläre unbekannte Teile und die korrekte Aussprache, bevor du sie übst.",
        "start": 13.51,
        "end": 23.67
      },
      {
        "section": "step-0",
        "text": "Kläre die Bedeutung des ganzen Wortes.",
        "start": 23.97,
        "end": 26.53
      },
      {
        "section": "step-1",
        "text": "Suche bekannte Bausteine und erkläre ihre Bedeutung.",
        "start": 26.83,
        "end": 30.43
      },
      {
        "section": "step-2",
        "text": "Achte auf Verbindungselemente wie das s in Versicherungsbeitrag.",
        "start": 30.73,
        "end": 34.57
      },
      {
        "section": "step-3",
        "text": "Sprich die Teile langsam und dann das ganze Wort flüssig. Sprechsilben können anders verlaufen als die Bedeutungsgrenzen.",
        "start": 34.87,
        "end": 41.910042
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage, schreibe das ganze Wort und erkläre es.",
        "start": 42.210042,
        "end": 46.370042
      },
      {
        "section": "step-5",
        "text": "Vergleiche Schreibweise und Bedeutung. Übe unsichere Stellen und setze danach wieder das ganze Wort zusammen.",
        "start": 46.670042,
        "end": 53.230042
      },
      {
        "section": "example",
        "text": "Krankenversicherungsbeitrag",
        "start": 53.530042,
        "end": 55.450042
      },
      {
        "section": "explanation",
        "text": "Kranken | versicherung | s | beitrag. Gemeint ist der Beitrag zur Krankenversicherung. Das s verbindet Wortteile; es ist hier kein eigenes Bedeutungswort. Diese Aufteilung zeigt Bausteine, keine Silbentrennung.",
        "start": 55.750042,
        "end": 69.990042
      },
      {
        "section": "recall",
        "text": "Schreibe das vollständige Wort aus dem Gedächtnis. Erkläre anschließend mündlich seine Bedeutung und sprich es flüssig aus.",
        "start": 70.290042,
        "end": 77.410083
      },
      {
        "section": "transfer",
        "text": "Wähle ein langes Wort aus deinem Alltag. Suche sinnvolle Bausteine und prüfe danach das vollständige Wort. Für andere Sprachen gelten deren Wortbildungs- und Ausspracheregeln.",
        "start": 77.710083,
        "end": 88.190083
      }
    ],
    "src": "/course-media/library/atta-long-words-de-bdb673186ab0.m4a",
    "bytes": 1156388,
    "sha256": "bdb673186ab0c7f79f1f2b5f1dfb016b44b58434894bebc6b6105bbce925bd45"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "de",
    "duration": 107.08008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Sinnvolle Einheiten bilden",
        "start": 0.0,
        "end": 5.79,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, sinnvolle Einheiten zu bilden."
      },
      {
        "section": "purpose",
        "text": "Du ordnest einzelne Informationen in verständliche Gruppen. Eine passende Struktur kann dir helfen, Inhalte zu überblicken und beim Abruf systematisch nach ihnen zu suchen.",
        "start": 6.09,
        "end": 16.49
      },
      {
        "section": "limit",
        "text": "Gruppieren allein garantiert keinen vollständigen Abruf. Die Gruppen müssen für dich sinnvoll sein; fremde Fachbegriffe werden nicht durch eine Überschrift verständlich. Wenn die ursprüngliche Reihenfolge zählt, musst du sie zusätzlich üben.",
        "start": 16.79,
        "end": 30.820083
      },
      {
        "section": "step-0",
        "text": "Kläre, was du behalten möchtest: Inhalte, Reihenfolge oder beides.",
        "start": 31.120083,
        "end": 36.480083
      },
      {
        "section": "step-1",
        "text": "Suche Gemeinsamkeiten oder Beziehungen zwischen den Informationen.",
        "start": 36.780083,
        "end": 41.100083
      },
      {
        "section": "step-2",
        "text": "Bilde wenige übersichtliche Gruppen und gib jeder eine aussagekräftige Überschrift.",
        "start": 41.400083,
        "end": 46.360083
      },
      {
        "section": "step-3",
        "text": "Erkläre, warum die einzelnen Teile zu ihrer Gruppe gehören.",
        "start": 46.660083,
        "end": 50.980083
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage. Rufe zuerst die Gruppen und dann ihre Inhalte ab.",
        "start": 51.280083,
        "end": 55.760083
      },
      {
        "section": "step-5",
        "text": "Vergleiche mit dem Original, ergänze fehlende Teile und versuche es später erneut.",
        "start": 56.060083,
        "end": 61.500083
      },
      {
        "section": "example",
        "text": "Apfel · Hammer · Hemd · Birne · Säge · Jacke · Banane · Zange · Hose",
        "start": 61.800083,
        "end": 67.320083
      },
      {
        "section": "explanation",
        "text": "Eine mögliche Ordnung: Obst (Apfel, Birne, Banane), Werkzeug (Hammer, Säge, Zange), Kleidung (Hemd, Jacke, Hose). Die drei Überschriften geben dir Suchhilfen. In dieser Übung zählen alle neun Begriffe; ihre ursprüngliche Reihenfolge ist nicht das Lernziel.",
        "start": 67.620083,
        "end": 86.180083
      },
      {
        "section": "recall",
        "text": "Nenne ohne Vorlage die drei Gruppen und möglichst alle neun Begriffe. Die Reihenfolge innerhalb einer Gruppe ist frei.",
        "start": 86.480083,
        "end": 93.920083
      },
      {
        "section": "transfer",
        "text": "Gliedere einen eigenen Abschnitt nach Gedanken oder eine Liste nach sinnvollen Kategorien. Erfinde keine Gruppen nur für eine bestimmte Anzahl. Prüfe immer auch den vollständigen Inhalt, nicht nur die Überschriften.",
        "start": 94.220083,
        "end": 106.780083
      }
    ],
    "src": "/course-media/library/atta-meaningful-groups-de-3593f5e7e5bc.m4a",
    "bytes": 1378710,
    "sha256": "3593f5e7e5bc8939f2fbb975a285f8979fdb7c59003e227182b13f5ebfcca658"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "de",
    "duration": 90.85,
    "cues": [
      {
        "section": "title",
        "text": "Orte als Gedächtnisstützen nutzen",
        "start": 0.0,
        "end": 6.35,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Orte als Gedächtnisstützen zu nutzen."
      },
      {
        "section": "purpose",
        "text": "Bei der Loci-Methode legst du vorgestellte Inhalte an feste Orte eines vertrauten Weges. Beim gedanklichen Abgehen helfen die Orte, die Inhalte wiederzufinden.",
        "start": 6.65,
        "end": 15.45
      },
      {
        "section": "limit",
        "text": "Lerne zuerst einen stabilen Weg. Zu viele ähnliche Bilder am selben Ort können sich verwechseln. Die Orte unterstützen Struktur und Reihenfolge, nicht automatisch exakte Formulierungen.",
        "start": 15.75,
        "end": 26.87
      },
      {
        "section": "step-0",
        "text": "Wähle einen vertrauten Weg mit klar unterscheidbaren Stationen.",
        "start": 27.17,
        "end": 30.77
      },
      {
        "section": "step-1",
        "text": "Lege eine feste Reihenfolge fest und gehe sie einmal ohne Lerninhalt durch.",
        "start": 31.07,
        "end": 36.03
      },
      {
        "section": "step-2",
        "text": "Verbinde pro Station einen Begriff durch ein deutliches vorgestelltes Ereignis mit dem Ort.",
        "start": 36.33,
        "end": 41.37
      },
      {
        "section": "step-3",
        "text": "Gehe die Stationen ohne Vorlage ab und nenne die Begriffe.",
        "start": 41.67,
        "end": 45.99
      },
      {
        "section": "step-4",
        "text": "Vergleiche den Abruf. Verbessere verwechselbare Orte oder schwache Bilder.",
        "start": 46.29,
        "end": 50.77
      },
      {
        "section": "example",
        "text": "Beispielweg: Haustür → Schuhregal → Küchentisch. Begriffe: Brot → Seife → Kerze.",
        "start": 51.07,
        "end": 58.85
      },
      {
        "section": "explanation",
        "text": "An der Haustür klemmt ein riesiges Brot. Das Schuhregal quillt vor Seifenschaum über. Auf dem Küchentisch steht eine leuchtende Kerze. Der Weg dient hier nur als Beispiel; für eigenes Lernen eignet sich ein tatsächlich vertrauter Weg.",
        "start": 59.15,
        "end": 73.31
      },
      {
        "section": "recall",
        "text": "Gehe die drei Stationen gedanklich ab. Schreibe zu jeder Station den zugehörigen Begriff.",
        "start": 73.61,
        "end": 79.29
      },
      {
        "section": "transfer",
        "text": "Lege im bestehenden Gedächtnispalast der App deinen vertrauten Weg an oder nutze einen vorhandenen. Beginne mit wenigen Stationen und prüfe, ob du jeden Ort sicher unterscheiden kannst.",
        "start": 79.59,
        "end": 90.55
      }
    ],
    "src": "/course-media/library/atta-method-of-loci-de-3291ffdbb91d.m4a",
    "bytes": 1193081,
    "sha256": "3291ffdbb91d06949511a4473646af82036a0821deae82b517847f0fdc4ab3a6"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "de",
    "duration": 90.79,
    "cues": [
      {
        "section": "title",
        "text": "Zahlen in Bilder übersetzen",
        "start": 0.0,
        "end": 5.87,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zahlen in Bilder zu übersetzen."
      },
      {
        "section": "purpose",
        "text": "Das Major-System ordnet Ziffern Konsonantenlaute zu. Daraus bildest du ein Wort und stellst dir ein Bild vor. Dieses Bild soll sich wieder in die Zahl zurückübersetzen lassen.",
        "start": 6.17,
        "end": 16.25
      },
      {
        "section": "limit",
        "text": "Du musst die Zuordnungen zuerst lernen. Ein Bild ohne verlässliche Rückübersetzung hilft beim Zahlenabruf nicht. Dieser Einstieg übt nur zwei Ziffern; die vorhandenen Major-Lektionen vermitteln weitere Zuordnungen.",
        "start": 16.55,
        "end": 29.03
      },
      {
        "section": "step-0",
        "text": "Lerne zunächst wenige feste Ziffer-Laut-Paare.",
        "start": 29.33,
        "end": 32.61
      },
      {
        "section": "step-1",
        "text": "Lies die Laute in der Reihenfolge der Ziffern.",
        "start": 32.91,
        "end": 35.55
      },
      {
        "section": "step-2",
        "text": "Ergänze passende Vokale zu einem bildhaften Wort.",
        "start": 35.85,
        "end": 39.37
      },
      {
        "section": "step-3",
        "text": "Prüfe die Konsonantenlaute: Enthält das Wort zusätzliche zählende Laute?",
        "start": 39.67,
        "end": 44.63
      },
      {
        "section": "step-4",
        "text": "Rufe aus dem Bild das Wort und aus dessen Lauten wieder die Zahl ab.",
        "start": 44.93,
        "end": 49.17
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. Die Zahl 12 kann zum Bild einer Tanne werden: t + n.",
        "start": 49.47,
        "end": 57.33
      },
      {
        "section": "explanation",
        "text": "Die Vokale zählen hier nicht. Das doppelt geschriebene n in Tanne ist ein Konsonantenlaut. Beim Rückweg erhältst du t → 1 und n → 2, also 12. Entscheidend ist der Klang, nicht die Anzahl geschriebener Buchstaben.",
        "start": 57.63,
        "end": 73.41
      },
      {
        "section": "recall",
        "text": "Welche Zahl steckt im Bild Tanne? Erkläre den Rückweg über die beiden Konsonantenlaute.",
        "start": 73.71,
        "end": 78.83
      },
      {
        "section": "transfer",
        "text": "Übe die weiteren festen Zuordnungen in den bestehenden Major-Lektionen. Füge erst dann längere Zahlenfolgen hinzu. Prüfe bei jedem eigenen Bild den Rückweg zur exakten Zahl.",
        "start": 79.13,
        "end": 90.49
      }
    ],
    "src": "/course-media/library/atta-number-images-de-91b29802fd9d.m4a",
    "bytes": 1188368,
    "sha256": "91b29802fd9d89b38269bac70154f6427060116c177522b1d74dcc4fc65a48d4"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "de",
    "duration": 116.75,
    "cues": [
      {
        "section": "title",
        "text": "Zusammenhänge selbst erklären",
        "start": 0.0,
        "end": 5.95,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zusammenhänge selbst zu erklären."
      },
      {
        "section": "purpose",
        "text": "Du erklärst mit eigenen Worten, warum ein Schritt sinnvoll ist oder wie zwei Aussagen zusammenhängen. So kannst du Verständnislücken entdecken, die beim bloßen Lesen unauffällig bleiben.",
        "start": 6.25,
        "end": 16.97
      },
      {
        "section": "limit",
        "text": "Eine flüssige Erklärung kann trotzdem falsch sein. Prüfe sie an einer zuverlässigen Vorlage und kennzeichne Unsicherheit. Die Methode ergänzt das Üben; sie ersetzt weder Fachwissen noch eine Prüfung deiner Erklärung.",
        "start": 17.27,
        "end": 30.07
      },
      {
        "section": "step-0",
        "text": "Wähle einen überschaubaren Zusammenhang, den du verstehen möchtest.",
        "start": 30.37,
        "end": 33.89
      },
      {
        "section": "step-1",
        "text": "Frage: Warum folgt dieser Schritt? Was bleibt gleich? Was würde sich bei anderen Bedingungen ändern?",
        "start": 34.19,
        "end": 41.63
      },
      {
        "section": "step-2",
        "text": "Formuliere deine Erklärung ohne die Vorlage zu kopieren.",
        "start": 41.93,
        "end": 45.53
      },
      {
        "section": "step-3",
        "text": "Vergleiche sie mit der Begründung im Original. Trenne gesicherte Aussagen von Vermutungen.",
        "start": 45.83,
        "end": 51.43
      },
      {
        "section": "step-4",
        "text": "Korrigiere Lücken und wende die Erklärung auf ein ähnliches Beispiel an.",
        "start": 51.73,
        "end": 56.21
      },
      {
        "section": "step-5",
        "text": "Erkläre den Zusammenhang später noch einmal ohne Vorlage.",
        "start": 56.51,
        "end": 60.11
      },
      {
        "section": "example",
        "text": "Drei Viertel sind gleich viel wie sechs Achtel: 3/4 = 6/8. Wenn jedes der vier gleich großen Teile noch einmal halbiert wird, entstehen acht gleich große Teile. Die drei ausgewählten Viertel bestehen dann aus sechs Achteln. Die ausgewählte Menge bleibt gleich.",
        "start": 60.41,
        "end": 78.27
      },
      {
        "section": "explanation",
        "text": "„Oben und unten mal zwei“ beschreibt eine Rechenregel. Die Erklärung mit den halbierten Teilen begründet, warum sich der Wert nicht ändert. Zum Übertragen kannst du überlegen, weshalb 2/3 und 4/6 denselben Anteil beschreiben.",
        "start": 78.57,
        "end": 92.41
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage, warum 3/4 und 6/8 gleich viel sind. Übertrage die Begründung anschließend auf 2/3 und 4/6.",
        "start": 92.71,
        "end": 101.91
      },
      {
        "section": "transfer",
        "text": "Nimm einen Schritt aus deinem Lernstoff und erkläre, warum er gilt. Suche ein ähnliches Beispiel und prüfe deine Erklärung daran. Wenn du die Begründung nicht verlässlich prüfen kannst, halte die offene Frage fest, statt Sicherheit vorzutäuschen.",
        "start": 102.21,
        "end": 116.45
      }
    ],
    "src": "/course-media/library/atta-self-explanation-de-c631b2fc88a2.m4a",
    "bytes": 1529332,
    "sha256": "c631b2fc88a2e7a73cd6f1f4c67a93ef3ea0cb5fec90e571b6ae32715af66bb2"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "de",
    "duration": 118.17,
    "cues": [
      {
        "section": "title",
        "text": "Verteiltes Wiederholen",
        "start": 0.0,
        "end": 4.91,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das verteilte Wiederholen."
      },
      {
        "section": "purpose",
        "text": "Du verteilst Abrufversuche auf mehrere Zeitpunkte. Damit prüfst du das Behalten nach einer Pause, statt eine Antwort nur unmittelbar nach dem Lesen zu wiederholen.",
        "start": 5.21,
        "end": 14.57
      },
      {
        "section": "limit",
        "text": "Es gibt keinen festen Abstand, der für alle Inhalte und Menschen passt. Schwierigkeit, Vorwissen und gewünschte Behaltedauer spielen eine Rolle. Diese kurze Übung erklärt das Vorgehen; langfristiges Behalten zeigt sich erst bei späteren Abrufen.",
        "start": 14.87,
        "end": 29.51
      },
      {
        "section": "step-0",
        "text": "Lerne eine überschaubare Information und prüfe sie einmal ohne Vorlage.",
        "start": 29.81,
        "end": 34.29
      },
      {
        "section": "step-1",
        "text": "Plane einen späteren Abruf mit zeitlichem Abstand.",
        "start": 34.59,
        "end": 37.87
      },
      {
        "section": "step-2",
        "text": "Versuche zuerst selbst zu antworten, bevor du die Lösung öffnest.",
        "start": 38.17,
        "end": 42.09
      },
      {
        "section": "step-3",
        "text": "Bei einem Fehler: Bedeutung klären, korrigieren und wieder abrufen. Wähle den nächsten Abstand kürzer, wenn der Abruf zu schwer war.",
        "start": 42.39,
        "end": 51.67
      },
      {
        "section": "step-4",
        "text": "Wenn der Abruf zuverlässig gelingt, kann der nächste Abstand länger werden.",
        "start": 51.97,
        "end": 56.13
      },
      {
        "section": "step-5",
        "text": "Für gespeicherte Trainingsinhalte nutzt ANITEW bereits ein Wiederholungssystem. Folge den fälligen Wiedersehen statt parallel einen zweiten Plan zu führen.",
        "start": 56.43,
        "end": 65.31
      },
      {
        "section": "example",
        "text": "Mira lernt einen neuen Begriff. Sie erklärt ihn ohne Vorlage. Nach einer Pause versucht sie es erneut und bemerkt eine Lücke. Sie vergleicht mit der richtigen Erklärung, korrigiert die Lücke und setzt den nächsten Abruf früher an. Erst nach zuverlässigen Abrufen vergrößert sie den Abstand.",
        "start": 65.61,
        "end": 82.33
      },
      {
        "section": "explanation",
        "text": "Die Pause und der eigene Abruf sind entscheidend. Zehnmal direkt hintereinander zu lesen ersetzt keinen späteren Abruf. Miras Fehler zeigt ihr, wo sie nacharbeiten und den Abstand anpassen sollte.",
        "start": 82.63,
        "end": 93.99
      },
      {
        "section": "recall",
        "text": "Beschreibe Miras Vorgehen: Was tut sie vor dem Nachsehen? Wie reagiert sie auf die Lücke? Wann kann der Abstand größer werden?",
        "start": 94.29,
        "end": 102.69
      },
      {
        "section": "transfer",
        "text": "Nutze die fälligen Wiedersehen für deine gespeicherten Trainingsinhalte. Für Material außerhalb der App plane einen späteren Selbsttest; passe den Abstand an den tatsächlichen Abruf an. Ein abgeschlossener Lesekurs legt noch keine neuen Wiederholungskarten an.",
        "start": 102.99,
        "end": 117.87
      }
    ],
    "src": "/course-media/library/atta-spaced-practice-de-807c09b4d483.m4a",
    "bytes": 1561786,
    "sha256": "807c09b4d483428175d202a06090614900ab88be533b948235096c08b492fdb3",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "atta",
    "language": "de",
    "duration": 94.21008333333333,
    "cues": [
      {
        "start": 0,
        "end": 2.08,
        "text": "Willkommen bei ANITEW."
      },
      {
        "start": 2.4300000000000006,
        "end": 4.99,
        "text": "Ich bin ein KI-generierter Lerncoach."
      },
      {
        "start": 5.289999999999999,
        "end": 7.369999999999999,
        "text": "Heute geht es um die Geschichten-Methode."
      },
      {
        "start": 7.67,
        "end": 14.730041666666667,
        "text": "Die Geschichten-Methode ist eine Merktechnik: Du verknüpfst einzelne Informationen zu einer zusammenhängenden Geschichte."
      },
      {
        "start": 15.030041666666666,
        "end": 21.990083333333335,
        "text": "Sie kann dir helfen, eine Reihenfolge zu behalten, etwa bei einer Einkaufsliste oder den Stichpunkten eines Vortrags."
      },
      {
        "start": 22.290083333333335,
        "end": 24.530083333333337,
        "text": "Sie ersetzt nicht das Verstehen des Inhalts."
      },
      {
        "start": 24.830083333333334,
        "end": 31.310083333333335,
        "text": "In diesem Kurs lernst du zuerst das Prinzip, siehst ein Beispiel und probierst die Methode anschließend selbst aus."
      },
      {
        "start": 31.610083333333336,
        "end": 35.610083333333336,
        "text": "Dein Ziel: drei Begriffe in der richtigen Reihenfolge erinnern."
      },
      {
        "start": 35.91008333333333,
        "end": 39.75008333333333,
        "text": "Unser Beispiel ist: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 40.05008333333333,
        "end": 44.53008333333333,
        "text": "Zuerst stellst du dir vor, wie ein riesiger Schlüssel eine Zitrone aufdrückt."
      },
      {
        "start": 44.830083333333334,
        "end": 49.31008333333333,
        "text": "Der Zitronensaft spritzt auf ein Fahrrad und setzt seine Räder in Bewegung."
      },
      {
        "start": 49.610083333333336,
        "end": 55.53008333333334,
        "text": "So verbindet eine Handlung den ersten Begriff mit dem zweiten, und eine weitere den zweiten mit dem dritten."
      },
      {
        "start": 55.830083333333334,
        "end": 58.95008333333333,
        "text": "Die ungewöhnliche Geschichte ist nur eine Merkhilfe."
      },
      {
        "start": 59.250083333333336,
        "end": 63.09008333333333,
        "text": "Entscheidend ist, dass du dir die Handlung selbst deutlich vorstellst."
      },
      {
        "start": 63.39008333333334,
        "end": 65.23008333333333,
        "text": "Jetzt verschwinden die Bilder."
      },
      {
        "start": 65.53008333333332,
        "end": 69.85008333333332,
        "text": "Pausiere hier und nenne die drei Begriffe in der richtigen Reihenfolge."
      },
      {
        "start": 70.15008333333333,
        "end": 72.87008333333333,
        "text": "Wenn du bereit bist, blende die Lösung ein."
      },
      {
        "start": 73.17008333333332,
        "end": 76.53008333333332,
        "text": "Es waren: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 76.83008333333332,
        "end": 82.27008333333332,
        "text": "Fehlt dir ein Begriff, schau dir die passende Verbindung noch einmal an und versuche es erneut."
      },
      {
        "start": 82.57008333333332,
        "end": 88.73008333333331,
        "text": "Zum Schluss: Erfinde eine eigene Geschichte mit drei anderen Begriffen und rufe sie ohne Vorlage ab."
      },
      {
        "start": 89.03008333333331,
        "end": 93.9100833333333,
        "text": "Du kannst den gesamten Kurs auch lesen und alle Übungen in deinem eigenen Tempo machen."
      }
    ],
    "src": "/course-media/library/atta-story-method-de-e89c47dbe154.m4a",
    "bytes": 1174395,
    "sha256": "e89c47dbe1541d53d71d970196c7736356de2f450fade5ce91260ea5a53adb6e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "de",
    "duration": 103.93008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Lange Texte inhaltlich behalten",
        "start": 0.0,
        "end": 5.71,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Texte inhaltlich zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du lernst, die Aussagen und Zusammenhänge eines Textes ohne Vorlage wiederzugeben. Das hilft bei Sachtexten, Vorträgen und Prüfungsvorbereitung.",
        "start": 6.01,
        "end": 14.65
      },
      {
        "section": "limit",
        "text": "Eine Zusammenfassung enthält nicht jedes Detail. Wenn genaue Zahlen oder Formulierungen wichtig sind, übe sie zusätzlich. Beginne mit einem kurzen Abschnitt; verlängere ihn erst, wenn du ihn erklären kannst.",
        "start": 14.95,
        "end": 27.75
      },
      {
        "section": "step-0",
        "text": "Lies einen Abschnitt und kläre unbekannte Begriffe.",
        "start": 28.05,
        "end": 31.33
      },
      {
        "section": "step-1",
        "text": "Teile ihn nach Gedanken auf. Gib jedem Gedanken eine kurze Überschrift.",
        "start": 31.63,
        "end": 36.35
      },
      {
        "section": "step-2",
        "text": "Formuliere eine Frage pro Abschnitt: Was passiert? Warum? Welche Folge hat es?",
        "start": 36.65,
        "end": 42.01
      },
      {
        "section": "step-3",
        "text": "Decke die Vorlage ab und beantworte die Fragen in eigenen Worten.",
        "start": 42.31,
        "end": 45.91
      },
      {
        "section": "step-4",
        "text": "Vergleiche mit dem Original: Welche Aussage fehlt, welche Verbindung ist falsch? Korrigiere gezielt.",
        "start": 46.21,
        "end": 52.930042
      },
      {
        "section": "step-5",
        "text": "Rufe den Inhalt später erneut ab. Passe den Abstand daran an, wie sicher der Abruf gelingt.",
        "start": 53.230042,
        "end": 59.790042
      },
      {
        "section": "example",
        "text": "Eine Stadt pflanzt Bäume an einer viel befahrenen Straße. Ihre Kronen spenden Schatten. Wasser verdunstet über die Blätter und trägt zur Kühlung bei. Damit die Bäume bei Trockenheit gesund bleiben, brauchen sie ausreichend Wasser und Platz für ihre Wurzeln.",
        "start": 60.090042,
        "end": 75.130042
      },
      {
        "section": "explanation",
        "text": "Drei Sinnabschnitte: Maßnahme (Bäume pflanzen), Wirkung (Schatten und Verdunstung), Voraussetzung (Wasser und Wurzelraum). Die Gliederung hält den Zusammenhang fest.",
        "start": 75.430042,
        "end": 86.310042
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage: Welche Maßnahme wird beschrieben, wie wirkt sie und was braucht sie?",
        "start": 86.610042,
        "end": 92.610083
      },
      {
        "section": "transfer",
        "text": "Nimm einen eigenen kurzen Sachtext. Erstelle drei Leitfragen, lege den Text weg und beantworte sie. Steigere später die Länge, nicht nur die Anzahl der Wiederholungen.",
        "start": 92.910083,
        "end": 103.630083
      }
    ],
    "src": "/course-media/library/atta-text-meaning-de-a3ecbd410fdc.m4a",
    "bytes": 1352334,
    "sha256": "a3ecbd410fdcfd3022ab8ae82dd0354aa5716c7ddd4bb3ec73cfdc7f954d3074"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "de",
    "duration": 88.89,
    "cues": [
      {
        "section": "title",
        "text": "Texte wortgetreu lernen",
        "start": 0.0,
        "end": 5.63,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Texte wortgetreu zu lernen."
      },
      {
        "section": "purpose",
        "text": "Du übst den genauen Wortlaut, etwa für ein Gedicht, eine Definition oder einen kurzen Vortrag. Dabei zählen auch kleine Wörter und die Reihenfolge.",
        "start": 5.93,
        "end": 15.29
      },
      {
        "section": "limit",
        "text": "Wortgetreuer Abruf beweist nicht, dass du den Inhalt verstanden hast. Kläre zuerst die Bedeutung. Ein Merkbilder-Weg kann die Reihenfolge stützen, ersetzt aber nicht das Üben des Wortlauts.",
        "start": 15.59,
        "end": 26.63
      },
      {
        "section": "step-0",
        "text": "Verstehe den Text und wähle eine kurze Sinneinheit.",
        "start": 26.93,
        "end": 29.89
      },
      {
        "section": "step-1",
        "text": "Lies sie aufmerksam und sprich sie einmal deutlich.",
        "start": 30.19,
        "end": 33.07
      },
      {
        "section": "step-2",
        "text": "Verdecke die Vorlage und sage oder schreibe sie aus dem Gedächtnis.",
        "start": 33.37,
        "end": 37.13
      },
      {
        "section": "step-3",
        "text": "Vergleiche Wort für Wort. Korrigiere Auslassungen, Vertauschungen und hinzugefügte Wörter.",
        "start": 37.43,
        "end": 43.83
      },
      {
        "section": "step-4",
        "text": "Übe die nächste Einheit und danach den Übergang zwischen beiden. Beginne gelegentlich in der Mitte.",
        "start": 44.13,
        "end": 50.21
      },
      {
        "section": "step-5",
        "text": "Wiederhole später ohne Vorlage. Verlängere den Abschnitt erst, wenn der aktuelle sicher gelingt.",
        "start": 50.51,
        "end": 56.11
      },
      {
        "section": "example",
        "text": "Am Morgen öffne ich das Fenster. Frische Luft strömt ins Zimmer. Danach beginne ich meinen Tag.",
        "start": 56.41,
        "end": 62.89
      },
      {
        "section": "explanation",
        "text": "Drei kurze Sätze bilden drei Übungseinheiten. Übe zuerst Satz eins, dann Satz zwei und schließlich ihren Übergang. Starte einen späteren Versuch auch mit „Frische Luft …“.",
        "start": 63.19,
        "end": 74.63
      },
      {
        "section": "recall",
        "text": "Schreibe die drei Sätze möglichst genau aus dem Gedächtnis.",
        "start": 74.93,
        "end": 78.29
      },
      {
        "section": "transfer",
        "text": "Nutze eine eigene kurze Passage, die du wortgetreu brauchst. Prüfe den Wortlaut selbst am Original; eine bloß ähnliche Formulierung erfüllt dieses Lernziel nicht.",
        "start": 78.59,
        "end": 88.59
      }
    ],
    "src": "/course-media/library/atta-text-verbatim-de-b68b7c4076c6.m4a",
    "bytes": 1158013,
    "sha256": "b68b7c4076c6246a37c9fc2128fe1f92b7addf36f2760bb5ce30a399d4d0c170"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "de",
    "duration": 105.02004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Aktives Abrufen",
        "start": 0.0,
        "end": 4.56,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das aktive Abrufen."
      },
      {
        "section": "purpose",
        "text": "Du versuchst, eine Information ohne Vorlage wiederzugeben. Dabei erkennst du, was du selbst abrufen kannst und wo du noch nacharbeiten musst. Das hilft bei Fakten, Begriffen und Zusammenhängen.",
        "start": 4.86,
        "end": 16.78
      },
      {
        "section": "limit",
        "text": "Dass dir eine gelesene Antwort bekannt vorkommt, heißt nicht, dass du sie selbst abrufen kannst. Ein misslungener Versuch ist kein Endurteil: Prüfe die richtige Antwort, kläre sie und versuche es erneut. Häufiges Raten ohne Rückmeldung kann Fehler festigen.",
        "start": 17.08,
        "end": 31.72
      },
      {
        "section": "step-0",
        "text": "Wähle eine kleine, verstandene Information.",
        "start": 32.02,
        "end": 35.300042
      },
      {
        "section": "step-1",
        "text": "Stelle eine klare Frage, die sich aus dem Material beantworten lässt.",
        "start": 35.600042,
        "end": 39.680042
      },
      {
        "section": "step-2",
        "text": "Lege die Vorlage weg und antworte, bevor du nachsiehst.",
        "start": 39.980042,
        "end": 43.740042
      },
      {
        "section": "step-3",
        "text": "Vergleiche deine Antwort mit dem Original. Korrigiere fehlende oder falsche Teile.",
        "start": 44.040042,
        "end": 49.160042
      },
      {
        "section": "step-4",
        "text": "Verdecke die richtige Antwort und versuche den Abruf noch einmal.",
        "start": 49.460042,
        "end": 53.700042
      },
      {
        "section": "step-5",
        "text": "Prüfe später erneut. Nur sofort wiederholen kann sich leicht anfühlen, ohne dauerhaftes Behalten zu zeigen.",
        "start": 54.000042,
        "end": 61.040042
      },
      {
        "section": "example",
        "text": "Frage: Warum kühlt verdunstendes Wasser eine Oberfläche?\nAntwort: Zum Verdunsten wird Energie benötigt. Diese Energie wird der Oberfläche und ihrer Umgebung als Wärme entzogen.",
        "start": 61.340042,
        "end": 72.860042
      },
      {
        "section": "explanation",
        "text": "Lies und verstehe zunächst die Antwort. Decke sie dann ab und beantworte die Frage selbst. „Wasser kühlt“ allein erklärt den Zusammenhang noch nicht; entscheidend sind Energiebedarf und Wärmeentzug.",
        "start": 73.160042,
        "end": 85.080042
      },
      {
        "section": "recall",
        "text": "Warum kann verdunstendes Wasser eine Oberfläche kühlen? Erkläre den Zusammenhang ohne Vorlage.",
        "start": 85.380042,
        "end": 91.940042
      },
      {
        "section": "transfer",
        "text": "Formuliere zu deinem eigenen Material eine konkrete Frage. Antworte zunächst ohne Vorlage, vergleiche danach und versuche es später erneut. Die App nutzt Abrufversuche auch in ihren Trainingseinheiten.",
        "start": 92.240042,
        "end": 104.720042
      }
    ],
    "src": "/course-media/library/lin-active-recall-de-75d66fdf5bdb.m4a",
    "bytes": 1318979,
    "sha256": "75d66fdf5bdb64f032923edb883b92bc9341f51fcc1611e296a598268c32f637"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "de",
    "duration": 108.36004166666666,
    "cues": [
      {
        "section": "title",
        "text": "Passende Vorgehensweisen unterscheiden",
        "start": 0.0,
        "end": 6.16,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "section": "purpose",
        "text": "Beim gezielten Mischen wechselst du zwischen ähnlichen Aufgabentypen und entscheidest selbst, welches Vorgehen passt. So übst du auch die Auswahl einer Methode.",
        "start": 6.46,
        "end": 16.22
      },
      {
        "section": "limit",
        "text": "Lerne neue Vorgehensweisen zuerst an klaren Beispielen. Wahlloses Themenwechseln oder Multitasking ist nicht dasselbe. Ob das Mischen hilft, hängt auch vom Material und deinem Vorwissen ab.",
        "start": 16.52,
        "end": 27.88
      },
      {
        "section": "step-0",
        "text": "Verstehe die einzelnen Vorgehensweisen zunächst getrennt.",
        "start": 28.18,
        "end": 31.460042
      },
      {
        "section": "step-1",
        "text": "Mische anschließend wenige verwandte Aufgabentypen.",
        "start": 31.760042,
        "end": 35.120042
      },
      {
        "section": "step-2",
        "text": "Bestimme vor dem Rechnen oder Antworten, welcher Typ vorliegt und warum.",
        "start": 35.420042,
        "end": 40.220042
      },
      {
        "section": "step-3",
        "text": "Löse die Aufgabe und prüfe Auswahl und Ergebnis getrennt.",
        "start": 40.520042,
        "end": 44.200042
      },
      {
        "section": "step-4",
        "text": "Arbeite Fehler gezielt nach und kehre danach zur gemischten Übung zurück.",
        "start": 44.500042,
        "end": 49.460042
      },
      {
        "section": "example",
        "text": "Rechteck: Fläche = Länge × Breite. Dreieck: Fläche = Grundseite × zugehörige Höhe ÷ 2. Beispiel: Ein Rechteck mit 4 cm Länge und 3 cm Breite hat 12 cm². Ein Dreieck mit 4 cm Grundseite und 3 cm zugehöriger Höhe hat 6 cm².",
        "start": 49.760042,
        "end": 69.220042
      },
      {
        "section": "explanation",
        "text": "Gleiche Zahlen verlangen nicht automatisch dieselbe Rechnung. Die Figur entscheidet: Beim Dreieck gehört der Faktor ein Halb dazu. In gemischten Aufgaben muss die Aufgabenart erkannt werden, bevor die Regel angewandt wird.",
        "start": 69.520042,
        "end": 82.640042
      },
      {
        "section": "recall",
        "text": "Aufgabe A: Dreieck mit Grundseite 6 cm und zugehöriger Höhe 4 cm. Aufgabe B: Rechteck mit Länge 6 cm und Breite 4 cm. Nenne jeweils die passende Regel und die Fläche.",
        "start": 82.940042,
        "end": 98.080042
      },
      {
        "section": "transfer",
        "text": "Wähle zwei oder drei bereits eingeführte, verwandte Aufgabentypen aus deinem Lernstoff. Mische sie und begründe vor jeder Lösung deine Auswahl des Vorgehens.",
        "start": 98.380042,
        "end": 108.060042
      }
    ],
    "src": "/course-media/library/lin-interleaved-practice-de-cabee8ecb078.m4a",
    "bytes": 1363146,
    "sha256": "cabee8ecb07834ec89e3734db5020dc5ec0e98a02c0ed1a4f4a5ab550c6de039"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "de",
    "duration": 94.76004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Neue Vokabeln mit Schlüsselwörtern verbinden",
        "start": 0.0,
        "end": 6.0,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, neue Vokabeln mit Schlüsselwörtern zu verbinden."
      },
      {
        "section": "purpose",
        "text": "Ein ähnlich klingendes bekanntes Wort kann als Brücke zu einer fremdsprachigen Bedeutung dienen. Du verknüpfst das Schlüsselwort bildlich mit der Bedeutung und prüfst danach die echte Vokabel.",
        "start": 6.3,
        "end": 17.34
      },
      {
        "section": "limit",
        "text": "Ein ähnlicher Klang ist keine korrekte Aussprache. Nicht für jedes Wort gibt es eine gute Brücke. Die Methode ersetzt weder Ausspracheprüfung noch Schreibweise und Verwendung im Satz.",
        "start": 17.64,
        "end": 28.84
      },
      {
        "section": "step-0",
        "text": "Prüfe Bedeutung und korrekte Aussprache der neuen Vokabel.",
        "start": 29.14,
        "end": 33.3
      },
      {
        "section": "step-1",
        "text": "Suche ein bekanntes Wort mit ähnlichem Klang.",
        "start": 33.6,
        "end": 36.900042
      },
      {
        "section": "step-2",
        "text": "Verbinde dieses Schlüsselwort und die Bedeutung durch eine klare Vorstellung.",
        "start": 37.200042,
        "end": 41.440042
      },
      {
        "section": "step-3",
        "text": "Rufe die Bedeutung aus der Vokabel ab und danach die Vokabel aus der Bedeutung.",
        "start": 41.740042,
        "end": 47.340042
      },
      {
        "section": "step-4",
        "text": "Prüfe das Original: Aussprache, Schreibweise und ein passender Beispielsatz.",
        "start": 47.640042,
        "end": 53.400042
      },
      {
        "section": "example",
        "text": "Englisch: bell = Glocke. Beispielsatz: The bell rings. = Die Glocke läutet.",
        "start": 53.700042,
        "end": 62.120042
      },
      {
        "section": "explanation",
        "text": "Als deutsche Klangbrücke kann „bellen“ dienen: Du stellst dir eine Glocke vor, die wie ein Hund bellt. „Bellen“ ist die Eselsbrücke, nicht die englische Aussprache von bell.",
        "start": 62.420042,
        "end": 73.860042
      },
      {
        "section": "recall",
        "text": "Welche englische Vokabel bedeutet Glocke? Schreibe die Vokabel, ihre Bedeutung und den Beispielsatz aus dem Gedächtnis.",
        "start": 74.160042,
        "end": 81.920042
      },
      {
        "section": "transfer",
        "text": "Teste die Technik an einer Vokabel, die du wirklich brauchst. Prüfe auch die Gegenrichtung: Kannst du aus der Bedeutung die fremdsprachige Form abrufen? Verwirrt dich das Schlüsselwort, ändere die Brücke oder nutze direktes Abrufen.",
        "start": 82.220042,
        "end": 94.460042
      }
    ],
    "src": "/course-media/library/lin-keyword-method-de-61115b394c31.m4a",
    "bytes": 1132324,
    "sha256": "61115b394c310e2aa2b888bf099bc22194326015d4ac0cc5de327944e3154f84"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "de",
    "duration": 91.90008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Lange Wörter sicher behalten",
        "start": 0.0,
        "end": 5.120042,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Wörter sicher zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du zerlegst ein langes Wort in verständliche Bausteine, setzt sie wieder zusammen und übst Bedeutung, Aussprache und Schreibweise.",
        "start": 5.420042,
        "end": 12.700083
      },
      {
        "section": "limit",
        "text": "Bedeutungsbausteine sind nicht immer Sprechsilben. Nicht jedes Fachwort lässt sich sofort sinnvoll zerlegen. Kläre unbekannte Teile und die korrekte Aussprache, bevor du sie übst.",
        "start": 13.000083,
        "end": 23.400083
      },
      {
        "section": "step-0",
        "text": "Kläre die Bedeutung des ganzen Wortes.",
        "start": 23.700083,
        "end": 26.180083
      },
      {
        "section": "step-1",
        "text": "Suche bekannte Bausteine und erkläre ihre Bedeutung.",
        "start": 26.480083,
        "end": 30.400083
      },
      {
        "section": "step-2",
        "text": "Achte auf Verbindungselemente wie das s in Versicherungsbeitrag.",
        "start": 30.700083,
        "end": 34.860083
      },
      {
        "section": "step-3",
        "text": "Sprich die Teile langsam und dann das ganze Wort flüssig. Sprechsilben können anders verlaufen als die Bedeutungsgrenzen.",
        "start": 35.160083,
        "end": 42.760083
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage, schreibe das ganze Wort und erkläre es.",
        "start": 43.060083,
        "end": 47.220083
      },
      {
        "section": "step-5",
        "text": "Vergleiche Schreibweise und Bedeutung. Übe unsichere Stellen und setze danach wieder das ganze Wort zusammen.",
        "start": 47.520083,
        "end": 55.120083
      },
      {
        "section": "example",
        "text": "Krankenversicherungsbeitrag",
        "start": 55.420083,
        "end": 57.340083
      },
      {
        "section": "explanation",
        "text": "Kranken | versicherung | s | beitrag. Gemeint ist der Beitrag zur Krankenversicherung. Das s verbindet Wortteile; es ist hier kein eigenes Bedeutungswort. Diese Aufteilung zeigt Bausteine, keine Silbentrennung.",
        "start": 57.640083,
        "end": 72.120083
      },
      {
        "section": "recall",
        "text": "Schreibe das vollständige Wort aus dem Gedächtnis. Erkläre anschließend mündlich seine Bedeutung und sprich es flüssig aus.",
        "start": 72.420083,
        "end": 80.180083
      },
      {
        "section": "transfer",
        "text": "Wähle ein langes Wort aus deinem Alltag. Suche sinnvolle Bausteine und prüfe danach das vollständige Wort. Für andere Sprachen gelten deren Wortbildungs- und Ausspracheregeln.",
        "start": 80.480083,
        "end": 91.600083
      }
    ],
    "src": "/course-media/library/lin-long-words-de-4b8a73dc8933.m4a",
    "bytes": 1147278,
    "sha256": "4b8a73dc89331b08d8fc6845bcb5522226e926946511c872a9e298da9b7e8277"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "de",
    "duration": 108.38,
    "cues": [
      {
        "section": "title",
        "text": "Sinnvolle Einheiten bilden",
        "start": 0.0,
        "end": 5.6,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, sinnvolle Einheiten zu bilden."
      },
      {
        "section": "purpose",
        "text": "Du ordnest einzelne Informationen in verständliche Gruppen. Eine passende Struktur kann dir helfen, Inhalte zu überblicken und beim Abruf systematisch nach ihnen zu suchen.",
        "start": 5.9,
        "end": 17.1
      },
      {
        "section": "limit",
        "text": "Gruppieren allein garantiert keinen vollständigen Abruf. Die Gruppen müssen für dich sinnvoll sein; fremde Fachbegriffe werden nicht durch eine Überschrift verständlich. Wenn die ursprüngliche Reihenfolge zählt, musst du sie zusätzlich üben.",
        "start": 17.4,
        "end": 31.32
      },
      {
        "section": "step-0",
        "text": "Kläre, was du behalten möchtest: Inhalte, Reihenfolge oder beides.",
        "start": 31.62,
        "end": 36.98
      },
      {
        "section": "step-1",
        "text": "Suche Gemeinsamkeiten oder Beziehungen zwischen den Informationen.",
        "start": 37.28,
        "end": 41.76
      },
      {
        "section": "step-2",
        "text": "Bilde wenige übersichtliche Gruppen und gib jeder eine aussagekräftige Überschrift.",
        "start": 42.06,
        "end": 46.94
      },
      {
        "section": "step-3",
        "text": "Erkläre, warum die einzelnen Teile zu ihrer Gruppe gehören.",
        "start": 47.24,
        "end": 50.92
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage. Rufe zuerst die Gruppen und dann ihre Inhalte ab.",
        "start": 51.22,
        "end": 56.34
      },
      {
        "section": "step-5",
        "text": "Vergleiche mit dem Original, ergänze fehlende Teile und versuche es später erneut.",
        "start": 56.64,
        "end": 62.48
      },
      {
        "section": "example",
        "text": "Apfel · Hammer · Hemd · Birne · Säge · Jacke · Banane · Zange · Hose",
        "start": 62.78,
        "end": 68.86
      },
      {
        "section": "explanation",
        "text": "Eine mögliche Ordnung: Obst (Apfel, Birne, Banane), Werkzeug (Hammer, Säge, Zange), Kleidung (Hemd, Jacke, Hose). Die drei Überschriften geben dir Suchhilfen. In dieser Übung zählen alle neun Begriffe; ihre ursprüngliche Reihenfolge ist nicht das Lernziel.",
        "start": 69.16,
        "end": 87.32
      },
      {
        "section": "recall",
        "text": "Nenne ohne Vorlage die drei Gruppen und möglichst alle neun Begriffe. Die Reihenfolge innerhalb einer Gruppe ist frei.",
        "start": 87.62,
        "end": 95.14
      },
      {
        "section": "transfer",
        "text": "Gliedere einen eigenen Abschnitt nach Gedanken oder eine Liste nach sinnvollen Kategorien. Erfinde keine Gruppen nur für eine bestimmte Anzahl. Prüfe immer auch den vollständigen Inhalt, nicht nur die Überschriften.",
        "start": 95.44,
        "end": 108.08
      }
    ],
    "src": "/course-media/library/lin-meaningful-groups-de-48b8f09f2465.m4a",
    "bytes": 1317268,
    "sha256": "48b8f09f24657cfb08863183841802de1d81ff60537bfb2f009d684d9f9aa36f"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "de",
    "duration": 93.46004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Orte als Gedächtnisstützen nutzen",
        "start": 0.0,
        "end": 5.92,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Orte als Gedächtnisstützen zu nutzen."
      },
      {
        "section": "purpose",
        "text": "Bei der Loci-Methode legst du vorgestellte Inhalte an feste Orte eines vertrauten Weges. Beim gedanklichen Abgehen helfen die Orte, die Inhalte wiederzufinden.",
        "start": 6.22,
        "end": 16.14
      },
      {
        "section": "limit",
        "text": "Lerne zuerst einen stabilen Weg. Zu viele ähnliche Bilder am selben Ort können sich verwechseln. Die Orte unterstützen Struktur und Reihenfolge, nicht automatisch exakte Formulierungen.",
        "start": 16.44,
        "end": 27.96
      },
      {
        "section": "step-0",
        "text": "Wähle einen vertrauten Weg mit klar unterscheidbaren Stationen.",
        "start": 28.26,
        "end": 32.34
      },
      {
        "section": "step-1",
        "text": "Lege eine feste Reihenfolge fest und gehe sie einmal ohne Lerninhalt durch.",
        "start": 32.64,
        "end": 38.080042
      },
      {
        "section": "step-2",
        "text": "Verbinde pro Station einen Begriff durch ein deutliches vorgestelltes Ereignis mit dem Ort.",
        "start": 38.380042,
        "end": 43.660042
      },
      {
        "section": "step-3",
        "text": "Gehe die Stationen ohne Vorlage ab und nenne die Begriffe.",
        "start": 43.960042,
        "end": 47.800042
      },
      {
        "section": "step-4",
        "text": "Vergleiche den Abruf. Verbessere verwechselbare Orte oder schwache Bilder.",
        "start": 48.100042,
        "end": 53.620042
      },
      {
        "section": "example",
        "text": "Beispielweg: Haustür → Schuhregal → Küchentisch. Begriffe: Brot → Seife → Kerze.",
        "start": 53.920042,
        "end": 61.860042
      },
      {
        "section": "explanation",
        "text": "An der Haustür klemmt ein riesiges Brot. Das Schuhregal quillt vor Seifenschaum über. Auf dem Küchentisch steht eine leuchtende Kerze. Der Weg dient hier nur als Beispiel; für eigenes Lernen eignet sich ein tatsächlich vertrauter Weg.",
        "start": 62.160042,
        "end": 75.840042
      },
      {
        "section": "recall",
        "text": "Gehe die drei Stationen gedanklich ab. Schreibe zu jeder Station den zugehörigen Begriff.",
        "start": 76.140042,
        "end": 81.500042
      },
      {
        "section": "transfer",
        "text": "Lege im bestehenden Gedächtnispalast der App deinen vertrauten Weg an oder nutze einen vorhandenen. Beginne mit wenigen Stationen und prüfe, ob du jeden Ort sicher unterscheiden kannst.",
        "start": 81.800042,
        "end": 93.160042
      }
    ],
    "src": "/course-media/library/lin-method-of-loci-de-e8289a003419.m4a",
    "bytes": 1165301,
    "sha256": "e8289a003419c56b7aa541ad8aca8c5bd9ba5e1b1ba14adf096d896c2d788795"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "de",
    "duration": 91.8,
    "cues": [
      {
        "section": "title",
        "text": "Zahlen in Bilder übersetzen",
        "start": 0.0,
        "end": 5.68,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zahlen in Bilder zu übersetzen."
      },
      {
        "section": "purpose",
        "text": "Das Major-System ordnet Ziffern Konsonantenlaute zu. Daraus bildest du ein Wort und stellst dir ein Bild vor. Dieses Bild soll sich wieder in die Zahl zurückübersetzen lassen.",
        "start": 5.98,
        "end": 16.3
      },
      {
        "section": "limit",
        "text": "Du musst die Zuordnungen zuerst lernen. Ein Bild ohne verlässliche Rückübersetzung hilft beim Zahlenabruf nicht. Dieser Einstieg übt nur zwei Ziffern; die vorhandenen Major-Lektionen vermitteln weitere Zuordnungen.",
        "start": 16.6,
        "end": 29.8
      },
      {
        "section": "step-0",
        "text": "Lerne zunächst wenige feste Ziffer-Laut-Paare.",
        "start": 30.1,
        "end": 33.62
      },
      {
        "section": "step-1",
        "text": "Lies die Laute in der Reihenfolge der Ziffern.",
        "start": 33.92,
        "end": 36.8
      },
      {
        "section": "step-2",
        "text": "Ergänze passende Vokale zu einem bildhaften Wort.",
        "start": 37.1,
        "end": 40.46
      },
      {
        "section": "step-3",
        "text": "Prüfe die Konsonantenlaute: Enthält das Wort zusätzliche zählende Laute?",
        "start": 40.76,
        "end": 46.12
      },
      {
        "section": "step-4",
        "text": "Rufe aus dem Bild das Wort und aus dessen Lauten wieder die Zahl ab.",
        "start": 46.42,
        "end": 50.42
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. Die Zahl 12 kann zum Bild einer Tanne werden: t + n.",
        "start": 50.72,
        "end": 58.42
      },
      {
        "section": "explanation",
        "text": "Die Vokale zählen hier nicht. Das doppelt geschriebene n in Tanne ist ein Konsonantenlaut. Beim Rückweg erhältst du t → 1 und n → 2, also 12. Entscheidend ist der Klang, nicht die Anzahl geschriebener Buchstaben.",
        "start": 58.72,
        "end": 72.9
      },
      {
        "section": "recall",
        "text": "Welche Zahl steckt im Bild Tanne? Erkläre den Rückweg über die beiden Konsonantenlaute.",
        "start": 73.2,
        "end": 79.2
      },
      {
        "section": "transfer",
        "text": "Übe die weiteren festen Zuordnungen in den bestehenden Major-Lektionen. Füge erst dann längere Zahlenfolgen hinzu. Prüfe bei jedem eigenen Bild den Rückweg zur exakten Zahl.",
        "start": 79.5,
        "end": 91.5
      }
    ],
    "src": "/course-media/library/lin-number-images-de-2f20641cb011.m4a",
    "bytes": 1130260,
    "sha256": "2f20641cb0119b68e7440707fddc9bf4574377c1a0b95cd2b8ca43cff80bc5c2"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "de",
    "duration": 117.68,
    "cues": [
      {
        "section": "title",
        "text": "Zusammenhänge selbst erklären",
        "start": 0.0,
        "end": 6.0,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zusammenhänge selbst zu erklären."
      },
      {
        "section": "purpose",
        "text": "Du erklärst mit eigenen Worten, warum ein Schritt sinnvoll ist oder wie zwei Aussagen zusammenhängen. So kannst du Verständnislücken entdecken, die beim bloßen Lesen unauffällig bleiben.",
        "start": 6.3,
        "end": 16.62
      },
      {
        "section": "limit",
        "text": "Eine flüssige Erklärung kann trotzdem falsch sein. Prüfe sie an einer zuverlässigen Vorlage und kennzeichne Unsicherheit. Die Methode ergänzt das Üben; sie ersetzt weder Fachwissen noch eine Prüfung deiner Erklärung.",
        "start": 16.92,
        "end": 30.12
      },
      {
        "section": "step-0",
        "text": "Wähle einen überschaubaren Zusammenhang, den du verstehen möchtest.",
        "start": 30.42,
        "end": 34.58
      },
      {
        "section": "step-1",
        "text": "Frage: Warum folgt dieser Schritt? Was bleibt gleich? Was würde sich bei anderen Bedingungen ändern?",
        "start": 34.88,
        "end": 41.92
      },
      {
        "section": "step-2",
        "text": "Formuliere deine Erklärung ohne die Vorlage zu kopieren.",
        "start": 42.22,
        "end": 46.14
      },
      {
        "section": "step-3",
        "text": "Vergleiche sie mit der Begründung im Original. Trenne gesicherte Aussagen von Vermutungen.",
        "start": 46.44,
        "end": 52.52
      },
      {
        "section": "step-4",
        "text": "Korrigiere Lücken und wende die Erklärung auf ein ähnliches Beispiel an.",
        "start": 52.82,
        "end": 57.46
      },
      {
        "section": "step-5",
        "text": "Erkläre den Zusammenhang später noch einmal ohne Vorlage.",
        "start": 57.76,
        "end": 61.28
      },
      {
        "section": "example",
        "text": "Drei Viertel sind gleich viel wie sechs Achtel: 3/4 = 6/8. Wenn jedes der vier gleich großen Teile noch einmal halbiert wird, entstehen acht gleich große Teile. Die drei ausgewählten Viertel bestehen dann aus sechs Achteln. Die ausgewählte Menge bleibt gleich.",
        "start": 61.58,
        "end": 78.08
      },
      {
        "section": "explanation",
        "text": "„Oben und unten mal zwei“ beschreibt eine Rechenregel. Die Erklärung mit den halbierten Teilen begründet, warum sich der Wert nicht ändert. Zum Übertragen kannst du überlegen, weshalb 2/3 und 4/6 denselben Anteil beschreiben.",
        "start": 78.38,
        "end": 92.46
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage, warum 3/4 und 6/8 gleich viel sind. Übertrage die Begründung anschließend auf 2/3 und 4/6.",
        "start": 92.76,
        "end": 102.52
      },
      {
        "section": "transfer",
        "text": "Nimm einen Schritt aus deinem Lernstoff und erkläre, warum er gilt. Suche ein ähnliches Beispiel und prüfe deine Erklärung daran. Wenn du die Begründung nicht verlässlich prüfen kannst, halte die offene Frage fest, statt Sicherheit vorzutäuschen.",
        "start": 102.82,
        "end": 117.38
      }
    ],
    "src": "/course-media/library/lin-self-explanation-de-f25a1ca44389.m4a",
    "bytes": 1457230,
    "sha256": "f25a1ca443893163899003f3d6da6f1d106bcfd1dfdd21af623b516e57422cc6"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "de",
    "duration": 118.38,
    "cues": [
      {
        "section": "title",
        "text": "Verteiltes Wiederholen",
        "start": 0.0,
        "end": 4.56,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das verteilte Wiederholen."
      },
      {
        "section": "purpose",
        "text": "Du verteilst Abrufversuche auf mehrere Zeitpunkte. Damit prüfst du das Behalten nach einer Pause, statt eine Antwort nur unmittelbar nach dem Lesen zu wiederholen.",
        "start": 4.86,
        "end": 14.3
      },
      {
        "section": "limit",
        "text": "Es gibt keinen festen Abstand, der für alle Inhalte und Menschen passt. Schwierigkeit, Vorwissen und gewünschte Behaltedauer spielen eine Rolle. Diese kurze Übung erklärt das Vorgehen; langfristiges Behalten zeigt sich erst bei späteren Abrufen.",
        "start": 14.6,
        "end": 29.48
      },
      {
        "section": "step-0",
        "text": "Lerne eine überschaubare Information und prüfe sie einmal ohne Vorlage.",
        "start": 29.78,
        "end": 34.82
      },
      {
        "section": "step-1",
        "text": "Plane einen späteren Abruf mit zeitlichem Abstand.",
        "start": 35.12,
        "end": 38.72
      },
      {
        "section": "step-2",
        "text": "Versuche zuerst selbst zu antworten, bevor du die Lösung öffnest.",
        "start": 39.02,
        "end": 42.86
      },
      {
        "section": "step-3",
        "text": "Bei einem Fehler: Bedeutung klären, korrigieren und wieder abrufen. Wähle den nächsten Abstand kürzer, wenn der Abruf zu schwer war.",
        "start": 43.16,
        "end": 52.28
      },
      {
        "section": "step-4",
        "text": "Wenn der Abruf zuverlässig gelingt, kann der nächste Abstand länger werden.",
        "start": 52.58,
        "end": 56.82
      },
      {
        "section": "step-5",
        "text": "Für gespeicherte Trainingsinhalte nutzt ANITEW bereits ein Wiederholungssystem. Folge den fälligen Wiedersehen statt parallel einen zweiten Plan zu führen.",
        "start": 57.12,
        "end": 66.24
      },
      {
        "section": "example",
        "text": "Mira lernt einen neuen Begriff. Sie erklärt ihn ohne Vorlage. Nach einer Pause versucht sie es erneut und bemerkt eine Lücke. Sie vergleicht mit der richtigen Erklärung, korrigiert die Lücke und setzt den nächsten Abruf früher an. Erst nach zuverlässigen Abrufen vergrößert sie den Abstand.",
        "start": 66.54,
        "end": 83.42
      },
      {
        "section": "explanation",
        "text": "Die Pause und der eigene Abruf sind entscheidend. Zehnmal direkt hintereinander zu lesen ersetzt keinen späteren Abruf. Miras Fehler zeigt ihr, wo sie nacharbeiten und den Abstand anpassen sollte.",
        "start": 83.72,
        "end": 94.68
      },
      {
        "section": "recall",
        "text": "Beschreibe Miras Vorgehen: Was tut sie vor dem Nachsehen? Wie reagiert sie auf die Lücke? Wann kann der Abstand größer werden?",
        "start": 94.98,
        "end": 103.22
      },
      {
        "section": "transfer",
        "text": "Nutze die fälligen Wiedersehen für deine gespeicherten Trainingsinhalte. Für Material außerhalb der App plane einen späteren Selbsttest; passe den Abstand an den tatsächlichen Abruf an. Ein abgeschlossener Lesekurs legt noch keine neuen Wiederholungskarten an.",
        "start": 103.52,
        "end": 118.08
      }
    ],
    "src": "/course-media/library/lin-spaced-practice-de-f4d2391f0dd8.m4a",
    "bytes": 1477154,
    "sha256": "f4d2391f0dd8753324628d9e857c81690f18004f26bd62a36f70b86097cd8d08",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "lin",
    "language": "de",
    "duration": 98.54004166666667,
    "cues": [
      {
        "start": 0,
        "end": 1.92,
        "text": "Willkommen bei ANITEW."
      },
      {
        "start": 1.92,
        "end": 3.4,
        "text": "Ich bin ein KI-generierter Lerncoach.",
        "spokenText": "Ich bin ein KI-Coach."
      },
      {
        "start": 3.6999999999999997,
        "end": 5.859999999999999,
        "text": "Heute geht es um die Geschichten-Methode."
      },
      {
        "start": 6.16,
        "end": 13.7,
        "text": "Die Geschichten-Methode ist eine Merktechnik: Du verknüpfst einzelne Informationen zu einer zusammenhängenden Geschichte."
      },
      {
        "start": 14.0,
        "end": 21.36,
        "text": "Sie kann dir helfen, eine Reihenfolge zu behalten, etwa bei einer Einkaufsliste oder den Stichpunkten eines Vortrags."
      },
      {
        "start": 21.66,
        "end": 24.7,
        "text": "Sie ersetzt nicht das Verstehen des Inhalts."
      },
      {
        "start": 25.0,
        "end": 31.720000000000006,
        "text": "In diesem Kurs lernst du zuerst das Prinzip, siehst ein Beispiel und probierst die Methode anschließend selbst aus."
      },
      {
        "start": 32.02,
        "end": 36.18,
        "text": "Dein Ziel: drei Begriffe in der richtigen Reihenfolge erinnern."
      },
      {
        "start": 36.48,
        "end": 41.04,
        "text": "Unser Beispiel ist: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 41.339999999999996,
        "end": 46.13999999999999,
        "text": "Zuerst stellst du dir vor, wie ein riesiger Schlüssel eine Zitrone aufdrückt."
      },
      {
        "start": 46.440000000000005,
        "end": 50.839999999999996,
        "text": "Der Zitronensaft spritzt auf ein Fahrrad und setzt seine Räder in Bewegung."
      },
      {
        "start": 51.14000000000001,
        "end": 57.54,
        "text": "So verbindet eine Handlung den ersten Begriff mit dem zweiten, und eine weitere den zweiten mit dem dritten."
      },
      {
        "start": 57.84000000000001,
        "end": 61.28000000000001,
        "text": "Die ungewöhnliche Geschichte ist nur eine Merkhilfe."
      },
      {
        "start": 61.580000000000005,
        "end": 65.82000000000001,
        "text": "Entscheidend ist, dass du dir die Handlung selbst deutlich vorstellst."
      },
      {
        "start": 66.12,
        "end": 67.96000000000001,
        "text": "Jetzt verschwinden die Bilder."
      },
      {
        "start": 68.26,
        "end": 72.42,
        "text": "Pausiere hier und nenne die drei Begriffe in der richtigen Reihenfolge."
      },
      {
        "start": 72.72,
        "end": 75.67999999999999,
        "text": "Wenn du bereit bist, blende die Lösung ein."
      },
      {
        "start": 75.98,
        "end": 79.58,
        "text": "Es waren: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 79.88000000000001,
        "end": 85.80000000000001,
        "text": "Fehlt dir ein Begriff, schau dir die passende Verbindung noch einmal an und versuche es erneut."
      },
      {
        "start": 86.10000000000001,
        "end": 92.98004166666668,
        "text": "Zum Schluss: Erfinde eine eigene Geschichte mit drei anderen Begriffen und rufe sie ohne Vorlage ab."
      },
      {
        "start": 93.28004166666668,
        "end": 98.24004166666667,
        "text": "Du kannst den gesamten Kurs auch lesen und alle Übungen in deinem eigenen Tempo machen."
      }
    ],
    "src": "/course-media/library/lin-story-method-de-0e95092b83b8.m4a",
    "bytes": 1150905,
    "sha256": "0e95092b83b8cfed745afc0f1eb4e7619f88c0e6bd584cda1322106657b7c7fe",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "de",
    "duration": 105.853375,
    "cues": [
      {
        "section": "title",
        "text": "Lange Texte inhaltlich behalten",
        "start": 0.0,
        "end": 5.44,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Texte inhaltlich zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du lernst, die Aussagen und Zusammenhänge eines Textes ohne Vorlage wiederzugeben. Das hilft bei Sachtexten, Vorträgen und Prüfungsvorbereitung.",
        "start": 5.74,
        "end": 13.9
      },
      {
        "section": "limit",
        "text": "Eine Zusammenfassung enthält nicht jedes Detail. Wenn genaue Zahlen oder Formulierungen wichtig sind, übe sie zusätzlich. Beginne mit einem kurzen Abschnitt; verlängere ihn erst, wenn du ihn erklären kannst.",
        "start": 14.2,
        "end": 26.473333
      },
      {
        "section": "step-0",
        "text": "Lies einen Abschnitt und kläre unbekannte Begriffe.",
        "start": 26.773333,
        "end": 30.693333
      },
      {
        "section": "step-1",
        "text": "Teile ihn nach Gedanken auf. Gib jedem Gedanken eine kurze Überschrift.",
        "start": 30.993333,
        "end": 35.793333
      },
      {
        "section": "step-2",
        "text": "Formuliere eine Frage pro Abschnitt: Was passiert? Warum? Welche Folge hat es?",
        "start": 36.093333,
        "end": 42.413333
      },
      {
        "section": "step-3",
        "text": "Decke die Vorlage ab und beantworte die Fragen in eigenen Worten.",
        "start": 42.713333,
        "end": 47.033333
      },
      {
        "section": "step-4",
        "text": "Vergleiche mit dem Original: Welche Aussage fehlt, welche Verbindung ist falsch? Korrigiere gezielt.",
        "start": 47.333333,
        "end": 53.893333
      },
      {
        "section": "step-5",
        "text": "Rufe den Inhalt später erneut ab. Passe den Abstand daran an, wie sicher der Abruf gelingt.",
        "start": 54.193333,
        "end": 59.553333
      },
      {
        "section": "example",
        "text": "Eine Stadt pflanzt Bäume an einer viel befahrenen Straße. Ihre Kronen spenden Schatten. Wasser verdunstet über die Blätter und trägt zur Kühlung bei. Damit die Bäume bei Trockenheit gesund bleiben, brauchen sie ausreichend Wasser und Platz für ihre Wurzeln.",
        "start": 59.853333,
        "end": 75.213375
      },
      {
        "section": "explanation",
        "text": "Drei Sinnabschnitte: Maßnahme (Bäume pflanzen), Wirkung (Schatten und Verdunstung), Voraussetzung (Wasser und Wurzelraum). Die Gliederung hält den Zusammenhang fest.",
        "start": 75.513375,
        "end": 86.873375
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage: Welche Maßnahme wird beschrieben, wie wirkt sie und was braucht sie?",
        "start": 87.173375,
        "end": 94.373375
      },
      {
        "section": "transfer",
        "text": "Nimm einen eigenen kurzen Sachtext. Erstelle drei Leitfragen, lege den Text weg und beantworte sie. Steigere später die Länge, nicht nur die Anzahl der Wiederholungen.",
        "start": 94.673375,
        "end": 105.553375
      }
    ],
    "src": "/course-media/library/lin-text-meaning-de-7f2a22cd235e.m4a",
    "bytes": 1286334,
    "sha256": "7f2a22cd235e86f1e1fb0644c0abffdae43993b902d3df751e092043051249f2"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "de",
    "duration": 90.94008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Texte wortgetreu lernen",
        "start": 0.0,
        "end": 5.120042,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Texte wortgetreu zu lernen."
      },
      {
        "section": "purpose",
        "text": "Du übst den genauen Wortlaut, etwa für ein Gedicht, eine Definition oder einen kurzen Vortrag. Dabei zählen auch kleine Wörter und die Reihenfolge.",
        "start": 5.420042,
        "end": 13.580042
      },
      {
        "section": "limit",
        "text": "Wortgetreuer Abruf beweist nicht, dass du den Inhalt verstanden hast. Kläre zuerst die Bedeutung. Ein Merkbilder-Weg kann die Reihenfolge stützen, ersetzt aber nicht das Üben des Wortlauts.",
        "start": 13.880042,
        "end": 25.400042
      },
      {
        "section": "step-0",
        "text": "Verstehe den Text und wähle eine kurze Sinneinheit.",
        "start": 25.700042,
        "end": 29.380042
      },
      {
        "section": "step-1",
        "text": "Lies sie aufmerksam und sprich sie einmal deutlich.",
        "start": 29.680042,
        "end": 33.120042
      },
      {
        "section": "step-2",
        "text": "Verdecke die Vorlage und sage oder schreibe sie aus dem Gedächtnis.",
        "start": 33.420042,
        "end": 37.820042
      },
      {
        "section": "step-3",
        "text": "Vergleiche Wort für Wort. Korrigiere Auslassungen, Vertauschungen und hinzugefügte Wörter.",
        "start": 38.120042,
        "end": 44.200042
      },
      {
        "section": "step-4",
        "text": "Übe die nächste Einheit und danach den Übergang zwischen beiden. Beginne gelegentlich in der Mitte.",
        "start": 44.500042,
        "end": 50.580042
      },
      {
        "section": "step-5",
        "text": "Wiederhole später ohne Vorlage. Verlängere den Abschnitt erst, wenn der aktuelle sicher gelingt.",
        "start": 50.880042,
        "end": 57.760083
      },
      {
        "section": "example",
        "text": "Am Morgen öffne ich das Fenster. Frische Luft strömt ins Zimmer. Danach beginne ich meinen Tag.",
        "start": 58.060083,
        "end": 64.460083
      },
      {
        "section": "explanation",
        "text": "Drei kurze Sätze bilden drei Übungseinheiten. Übe zuerst Satz eins, dann Satz zwei und schließlich ihren Übergang. Starte einen späteren Versuch auch mit „Frische Luft …“.",
        "start": 64.760083,
        "end": 76.040083
      },
      {
        "section": "recall",
        "text": "Schreibe die drei Sätze möglichst genau aus dem Gedächtnis.",
        "start": 76.340083,
        "end": 79.940083
      },
      {
        "section": "transfer",
        "text": "Nutze eine eigene kurze Passage, die du wortgetreu brauchst. Prüfe den Wortlaut selbst am Original; eine bloß ähnliche Formulierung erfüllt dieses Lernziel nicht.",
        "start": 80.240083,
        "end": 90.640083
      }
    ],
    "src": "/course-media/library/lin-text-verbatim-de-97d196c04155.m4a",
    "bytes": 1132794,
    "sha256": "97d196c0415504145989867d8dea27880d666aaa84ae43e0cab546f65d9ec64d"
  },
  {
    "course": "story-method",
    "coach": "atta",
    "language": "en",
    "duration": 91.00004166666666,
    "cues": [
      {
        "start": 0.0,
        "end": 1.68,
        "text": "Welcome to ANITEW."
      },
      {
        "start": 2.2299999999999995,
        "end": 5.029999999999999,
        "text": "I am an AI-generated learning coach."
      },
      {
        "start": 5.379999999999999,
        "end": 7.8599999999999985,
        "text": "Today we will explore the story method."
      },
      {
        "start": 8.209999999999999,
        "end": 14.61,
        "text": "The story method is a memory technique: you connect separate pieces of information in a single story."
      },
      {
        "start": 14.959999999999999,
        "end": 20.319999999999997,
        "text": "It can help you remember a sequence, such as a shopping list or the main points of a talk."
      },
      {
        "start": 20.669999999999998,
        "end": 23.63,
        "text": "It does not replace understanding the material."
      },
      {
        "start": 23.98,
        "end": 29.9,
        "text": "In this course, you will first learn the idea, see an example, and then try the method yourself."
      },
      {
        "start": 30.25,
        "end": 33.93004166666667,
        "text": "Your goal is to recall three words in the correct order."
      },
      {
        "start": 34.28004166666667,
        "end": 38.28004166666667,
        "text": "Our example is: key, lemon, bicycle."
      },
      {
        "start": 38.63004166666667,
        "end": 42.23004166666667,
        "text": "First, imagine a giant key squeezing a lemon."
      },
      {
        "start": 42.58004166666667,
        "end": 46.900041666666674,
        "text": "The lemon juice splashes onto a bicycle and makes its wheels turn."
      },
      {
        "start": 47.250041666666675,
        "end": 52.85004166666668,
        "text": "One action connects the first word to the second, and another connects the second to the third."
      },
      {
        "start": 53.20004166666668,
        "end": 56.320041666666675,
        "text": "The unusual story is simply a memory aid."
      },
      {
        "start": 56.67004166666668,
        "end": 60.19004166666668,
        "text": "What matters is imagining the actions clearly for yourself."
      },
      {
        "start": 60.54004166666668,
        "end": 62.70004166666668,
        "text": "Now the pictures will disappear."
      },
      {
        "start": 63.05004166666668,
        "end": 66.97004166666667,
        "text": "Pause here and name the three words in the correct order."
      },
      {
        "start": 67.33004166666667,
        "end": 70.05004166666667,
        "text": "When you are ready, reveal the answer."
      },
      {
        "start": 70.40004166666667,
        "end": 74.24004166666667,
        "text": "The words were: key, lemon, bicycle."
      },
      {
        "start": 74.59004166666666,
        "end": 79.07004166666667,
        "text": "If you missed a word, look at its connection again and have another try."
      },
      {
        "start": 79.42004166666666,
        "end": 85.58004166666666,
        "text": "Finally, make up your own story with three different words and recall them without looking."
      },
      {
        "start": 85.93004166666665,
        "end": 90.65004166666665,
        "text": "You can also read the entire course and do every exercise at your own pace."
      }
    ],
    "src": "/course-media/library/atta-story-method-en-7cf4f466c541.m4a",
    "bytes": 1071788,
    "sha256": "7cf4f466c541435219f0b2e109751f9861b0ae0eb48d91cd0c9f53ee4efb71ad",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "noah",
    "language": "en",
    "duration": 86.80999999999999,
    "cues": [
      {
        "start": 0.0,
        "end": 1.68,
        "text": "Welcome to ANITEW."
      },
      {
        "start": 2.23,
        "end": 4.87,
        "text": "I am an AI-generated learning coach."
      },
      {
        "start": 5.22,
        "end": 7.859999999999999,
        "text": "Today we will explore the story method."
      },
      {
        "start": 8.209999999999999,
        "end": 14.53,
        "text": "The story method is a memory technique: you connect separate pieces of information in a single story."
      },
      {
        "start": 14.879999999999999,
        "end": 20.0,
        "text": "It can help you remember a sequence, such as a shopping list or the main points of a talk."
      },
      {
        "start": 20.35,
        "end": 23.39,
        "text": "It does not replace understanding the material."
      },
      {
        "start": 23.740000000000002,
        "end": 29.5,
        "text": "In this course, you will first learn the idea, see an example, and then try the method yourself."
      },
      {
        "start": 29.85,
        "end": 33.21,
        "text": "Your goal is to recall three words in the correct order."
      },
      {
        "start": 33.56,
        "end": 37.0,
        "text": "Our example is: key, lemon, bicycle."
      },
      {
        "start": 37.35,
        "end": 40.550000000000004,
        "text": "First, imagine a giant key squeezing a lemon."
      },
      {
        "start": 40.900000000000006,
        "end": 45.14000000000001,
        "text": "The lemon juice splashes onto a bicycle and makes its wheels turn."
      },
      {
        "start": 45.49000000000001,
        "end": 51.010000000000005,
        "text": "One action connects the first word to the second, and another connects the second to the third."
      },
      {
        "start": 51.36000000000001,
        "end": 54.32000000000001,
        "text": "The unusual story is simply a memory aid."
      },
      {
        "start": 54.67000000000001,
        "end": 58.59000000000001,
        "text": "What matters is imagining the actions clearly for yourself."
      },
      {
        "start": 58.94000000000001,
        "end": 61.10000000000001,
        "text": "Now the pictures will disappear."
      },
      {
        "start": 61.45000000000001,
        "end": 64.89000000000001,
        "text": "Pause here and name the three words in the correct order."
      },
      {
        "start": 65.25000000000001,
        "end": 67.73000000000002,
        "text": "When you are ready, reveal the answer."
      },
      {
        "start": 68.08000000000001,
        "end": 71.36000000000001,
        "text": "The words were: key, lemon, bicycle."
      },
      {
        "start": 71.71000000000001,
        "end": 75.95,
        "text": "If you missed a word, look at its connection again and have another try."
      },
      {
        "start": 76.3,
        "end": 81.58,
        "text": "Finally, make up your own story with three different words and recall them without looking."
      },
      {
        "start": 81.92999999999999,
        "end": 86.80999999999999,
        "text": "You can also read the entire course and do every exercise at your own pace."
      }
    ],
    "src": "/course-media/library/noah-story-method-en-75183e698836.m4a",
    "bytes": 1009759,
    "sha256": "75183e69883603de0f25b3d3a83d8da40aa409db2568a8bb5a5788d224578d40",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "atta",
    "language": "fr",
    "duration": 85.18983333333334,
    "cues": [
      {
        "start": 0,
        "end": 1.573833,
        "text": "Bienvenue sur ANITEW.",
        "spokenText": "Bienvenue sur ANITEW."
      },
      {
        "start": 2.573833666666667,
        "end": 5.872416666666666,
        "text": "Je suis un coach pédagogique créé par intelligence artificielle.",
        "spokenText": "Je suis un coach pédagogique créé par intelligence artificielle."
      },
      {
        "start": 6.492416666666666,
        "end": 9.319708666666667,
        "text": "Aujourd'hui, nous allons découvrir la méthode des histoires.",
        "spokenText": "Aujourd'hui, nous allons découvrir la méthode des histoires."
      },
      {
        "start": 10.819708666666665,
        "end": 16.482541666666666,
        "text": "La méthode des histoires est une technique de mémorisation : elle relie plusieurs informations dans une même histoire.",
        "spokenText": "La méthode des histoires est une technique de mémorisation. Elle relie plusieurs informations dans une même histoire."
      },
      {
        "start": 17.982542000000002,
        "end": 23.010792000000002,
        "text": "Elle peut aider à retenir un ordre, par exemple une liste de courses ou les points principaux d'un exposé.",
        "spokenText": "Elle peut aider à retenir un ordre. Par exemple une liste de courses ou les points principaux d'un exposé."
      },
      {
        "start": 24.510791333333334,
        "end": 26.325625333333335,
        "text": "Elle ne remplace pas la compréhension du contenu.",
        "spokenText": "Elle ne remplace pas la compréhension du contenu."
      },
      {
        "start": 27.825625333333335,
        "end": 32.958083333333335,
        "text": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même.",
        "spokenText": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même."
      },
      {
        "start": 33.738083333333336,
        "end": 36.26266633333333,
        "text": "Ton objectif : retrouver trois mots dans le bon ordre.",
        "spokenText": "Ton objectif est de retrouver trois mots dans le bon ordre."
      },
      {
        "start": 37.762667,
        "end": 40.643958,
        "text": "Voici notre exemple : clé, citron, vélo.",
        "spokenText": "Voici notre exemple. clé, citron, vélo."
      },
      {
        "start": 42.14395833333333,
        "end": 44.26408333333333,
        "text": "Imagine d'abord une clé géante qui presse un citron.",
        "spokenText": "Imagine d'abord une clé géante qui presse un citron."
      },
      {
        "start": 45.76408333333333,
        "end": 48.19800033333333,
        "text": "Le jus de citron éclabousse un vélo et fait tourner ses roues.",
        "spokenText": "Le jus de citron éclabousse un vélo et fait tourner ses roues."
      },
      {
        "start": 49.69799966666667,
        "end": 53.558416666666666,
        "text": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième.",
        "spokenText": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième."
      },
      {
        "start": 54.17841666666667,
        "end": 56.81841666666667,
        "text": "Cette histoire inhabituelle sert simplement d'aide-mémoire.",
        "spokenText": "Cette histoire inhabituelle sert simplement d'aide-mémoire."
      },
      {
        "start": 57.19841666666667,
        "end": 59.561416666666666,
        "text": "L'essentiel est de te représenter clairement les actions.",
        "spokenText": "L'essentiel est de te représenter clairement les actions."
      },
      {
        "start": 61.061417000000006,
        "end": 62.305,
        "text": "Les images vont maintenant disparaître.",
        "spokenText": "Les images vont maintenant disparaître."
      },
      {
        "start": 62.80500000000001,
        "end": 65.285,
        "text": "Fais une pause et retrouve les trois mots dans le bon ordre.",
        "spokenText": "Fais une pause et retrouve les trois mots dans le bon ordre."
      },
      {
        "start": 65.825,
        "end": 67.744167,
        "text": "Quand tu es prêt, affiche la réponse.",
        "spokenText": "Quand tu es prêt, affiche la réponse."
      },
      {
        "start": 69.244167,
        "end": 71.744625,
        "text": "Les mots étaient : clé, citron, vélo.",
        "spokenText": "Les mots étaient : clé, citron, vélo."
      },
      {
        "start": 72.304625,
        "end": 75.503375,
        "text": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau.",
        "spokenText": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau."
      },
      {
        "start": 77.00337533333334,
        "end": 81.11983333333333,
        "text": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder.",
        "spokenText": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder."
      },
      {
        "start": 82.07983333333334,
        "end": 85.01983333333334,
        "text": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme.",
        "spokenText": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme."
      }
    ],
    "src": "/course-media/library/atta-story-method-fr-48a63ed3842b.m4a",
    "bytes": 987995,
    "sha256": "48a63ed3842b08a99ca48366e13cc1aa507737d881468aa64a62f0d3f071900f",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "en",
    "duration": 94.1,
    "cues": [
      {
        "section": "title",
        "text": "Active recall",
        "start": 0.0,
        "end": 4.87,
        "spokenText": "Welcome to ANITEW. Today we will explore active recall."
      },
      {
        "section": "purpose",
        "text": "Try to retrieve information without looking at its source. This shows what you can bring to mind and what needs more work. Use it for facts, concepts and relationships.",
        "start": 5.42,
        "end": 15.74
      },
      {
        "section": "limit",
        "text": "Recognising an answer while reading it does not mean you can retrieve it yourself. A failed attempt is not a final verdict: check and understand the correct answer, then try again. Repeated guessing without feedback can reinforce errors.",
        "start": 16.09,
        "end": 29.93
      },
      {
        "section": "step-0",
        "text": "Choose a small piece of information you understand.",
        "start": 30.28,
        "end": 33.48
      },
      {
        "section": "step-1",
        "text": "Ask a clear question that the material answers.",
        "start": 33.83,
        "end": 37.19
      },
      {
        "section": "step-2",
        "text": "Put the source away and answer before checking.",
        "start": 37.54,
        "end": 40.34
      },
      {
        "section": "step-3",
        "text": "Compare with the original. Correct missing or mistaken parts.",
        "start": 40.69,
        "end": 45.09
      },
      {
        "section": "step-4",
        "text": "Hide the answer and try retrieving it again.",
        "start": 45.44,
        "end": 48.16
      },
      {
        "section": "step-5",
        "text": "Test yourself later as well. Immediate repetition may feel easy without showing lasting retention.",
        "start": 48.51,
        "end": 54.59
      },
      {
        "section": "example",
        "text": "Question: Why can evaporating water cool a surface?\nAnswer: Evaporation requires energy. That energy is taken from the surface and its surroundings as heat.",
        "start": 54.94,
        "end": 65.82
      },
      {
        "section": "explanation",
        "text": "Read and understand the answer first. Then hide it and answer the question yourself. “Water cools” alone does not explain the relationship: the energy requirement and heat transfer matter.",
        "start": 66.17,
        "end": 76.81
      },
      {
        "section": "recall",
        "text": "Why can evaporating water cool a surface? Explain without looking.",
        "start": 77.16,
        "end": 81.64
      },
      {
        "section": "transfer",
        "text": "Write a specific question about your own material. Answer without looking, compare afterwards, then try again later. ANITEW also uses retrieval attempts in its training sessions.",
        "start": 81.99,
        "end": 93.75
      }
    ],
    "src": "/course-media/library/atta-active-recall-en-1ba4a6ffd786.m4a",
    "bytes": 1192038,
    "sha256": "1ba4a6ffd786ee93dbd44f34a422c6fd0ff9fb8fef2da3cd31967129c676a518",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "en",
    "duration": 98.79008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Choose between related approaches",
        "start": 0.0,
        "end": 5.99,
        "spokenText": "Welcome to ANITEW. Today we will explore how to choose between related approaches."
      },
      {
        "section": "purpose",
        "text": "Mix related types of tasks and choose the appropriate approach yourself. This practises selecting a method as well as applying it.",
        "start": 6.54,
        "end": 13.820042
      },
      {
        "section": "limit",
        "text": "First learn new approaches through clear examples. Random topic switching or multitasking is different. Benefits depend on the material and your prior knowledge.",
        "start": 14.170042,
        "end": 23.530042
      },
      {
        "section": "step-0",
        "text": "Understand each approach separately first.",
        "start": 23.880042,
        "end": 26.520042
      },
      {
        "section": "step-1",
        "text": "Then mix a few related task types.",
        "start": 26.870042,
        "end": 29.510042
      },
      {
        "section": "step-2",
        "text": "Before answering, identify the type and explain your choice.",
        "start": 29.860042,
        "end": 34.420042
      },
      {
        "section": "step-3",
        "text": "Solve the task and check your choice and result separately.",
        "start": 34.770042,
        "end": 38.450083
      },
      {
        "section": "step-4",
        "text": "Work on errors specifically, then return to mixed practice.",
        "start": 38.800083,
        "end": 43.040083
      },
      {
        "section": "example",
        "text": "Rectangle: area = length × width. Triangle: area = base × corresponding height ÷ 2. A rectangle 4 cm long and 3 cm wide has an area of 12 cm². A triangle with base 4 cm and corresponding height 3 cm has an area of 6 cm².",
        "start": 43.390083,
        "end": 64.430083
      },
      {
        "section": "explanation",
        "text": "Identical numbers do not imply identical calculations. The shape determines the rule: the triangle needs the factor one half. Mixed tasks require recognising the type before applying a rule.",
        "start": 64.780083,
        "end": 76.540083
      },
      {
        "section": "recall",
        "text": "Task A: a triangle with base 6 cm and corresponding height 4 cm. Task B: a rectangle 6 cm long and 4 cm wide. Give the rule and area for each.",
        "start": 76.890083,
        "end": 90.490083
      },
      {
        "section": "transfer",
        "text": "Choose two or three related task types you have already studied. Mix them and explain which approach fits before solving each one.",
        "start": 90.840083,
        "end": 98.440083
      }
    ],
    "src": "/course-media/library/atta-interleaved-practice-en-02b4917cc72f.m4a",
    "bytes": 1298191,
    "sha256": "02b4917cc72f19d9ab026c0cf9a2821147820f6c6187da055f055663bb3597a0",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "en",
    "duration": 88.39,
    "cues": [
      {
        "section": "title",
        "text": "Connect vocabulary through keywords",
        "start": 0.0,
        "end": 5.99,
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect vocabulary through keywords."
      },
      {
        "section": "purpose",
        "text": "A familiar word with a similar sound can provide a bridge to a foreign word’s meaning. Connect the keyword and the meaning in an image, then check the actual word.",
        "start": 6.54,
        "end": 15.9
      },
      {
        "section": "limit",
        "text": "A similar sound is not the correct pronunciation. Some words offer no useful keyword. Check pronunciation, spelling and use in a sentence separately.",
        "start": 16.25,
        "end": 25.69
      },
      {
        "section": "step-0",
        "text": "Check the new word’s meaning and correct pronunciation.",
        "start": 26.04,
        "end": 29.8
      },
      {
        "section": "step-1",
        "text": "Find a familiar word with a similar sound.",
        "start": 30.15,
        "end": 33.03
      },
      {
        "section": "step-2",
        "text": "Imagine a clear connection between that keyword and the meaning.",
        "start": 33.38,
        "end": 36.66
      },
      {
        "section": "step-3",
        "text": "Retrieve the meaning from the word, then the word from its meaning.",
        "start": 37.01,
        "end": 41.25
      },
      {
        "section": "step-4",
        "text": "Check the original pronunciation, spelling and an example sentence.",
        "start": 41.6,
        "end": 45.92
      },
      {
        "section": "example",
        "text": "French: pain = bread. Example: Je mange du pain. = I eat bread.",
        "start": 46.27,
        "end": 54.11
      },
      {
        "section": "explanation",
        "text": "The English word “pan” can be a rough sound cue: imagine bread leaping out of a pan. French pain has a nasal vowel and is not pronounced like English pan or pain. The cue is a memory bridge, not a pronunciation model.",
        "start": 54.46,
        "end": 69.5
      },
      {
        "section": "recall",
        "text": "Which French word means bread? Write the word, its meaning and the example sentence from memory.",
        "start": 69.85,
        "end": 76.41
      },
      {
        "section": "transfer",
        "text": "Try a word you actually need. Test the reverse direction too: can you retrieve the foreign form from its meaning? If the keyword confuses you, change the bridge or use direct retrieval.",
        "start": 76.76,
        "end": 88.04
      }
    ],
    "src": "/course-media/library/atta-keyword-method-en-2338fcf8a405.m4a",
    "bytes": 1108961,
    "sha256": "2338fcf8a405cad2884bcc66db27e7d1c0cbc515e8beaf42b960b9c6b4f29380",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "en",
    "duration": 86.62,
    "cues": [
      {
        "section": "title",
        "text": "Remember long words",
        "start": 0.0,
        "end": 5.59,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember long words."
      },
      {
        "section": "purpose",
        "text": "Break a long word into meaningful parts, put them together again and practise its meaning, pronunciation and spelling.",
        "start": 6.14,
        "end": 13.34
      },
      {
        "section": "limit",
        "text": "Meaningful parts are not always spoken syllables. Some technical terms are unfamiliar throughout. Check their meaning and pronunciation before practising.",
        "start": 13.69,
        "end": 23.29
      },
      {
        "section": "step-0",
        "text": "Clarify the meaning of the whole word.",
        "start": 23.64,
        "end": 26.04
      },
      {
        "section": "step-1",
        "text": "Identify familiar parts and explain what they contribute.",
        "start": 26.39,
        "end": 29.99
      },
      {
        "section": "step-2",
        "text": "Notice spelling changes and connecting elements.",
        "start": 30.34,
        "end": 33.54
      },
      {
        "section": "step-3",
        "text": "Say the parts slowly, then say the whole word fluently. Syllable boundaries may differ from meaning boundaries.",
        "start": 33.89,
        "end": 41.49
      },
      {
        "section": "step-4",
        "text": "Hide the example, write the whole word and explain it.",
        "start": 41.84,
        "end": 45.6
      },
      {
        "section": "step-5",
        "text": "Check spelling and meaning. Practise uncertain parts, then put the whole word together again.",
        "start": 45.95,
        "end": 52.27
      },
      {
        "section": "example",
        "text": "unpredictability",
        "start": 52.62,
        "end": 54.22
      },
      {
        "section": "explanation",
        "text": "un | predict | ability: the quality of being difficult or impossible to predict. The final e of “predictable” does not remain in “unpredictability”. These are useful meaning units, not a pronunciation guide.",
        "start": 54.57,
        "end": 69.73
      },
      {
        "section": "recall",
        "text": "Write the complete word from memory. Then explain its meaning aloud and say it fluently.",
        "start": 70.08,
        "end": 75.92
      },
      {
        "section": "transfer",
        "text": "Choose a long word relevant to your life. Find meaningful parts, then practise the whole word. Use the word formation and pronunciation rules of its language.",
        "start": 76.27,
        "end": 86.27
      }
    ],
    "src": "/course-media/library/atta-long-words-en-14fad3345f19.m4a",
    "bytes": 1063439,
    "sha256": "14fad3345f1997dd1bc64316064efaa0ab9cbdd830890f53211d4a7fcedd5143",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "en",
    "duration": 97.78,
    "cues": [
      {
        "section": "title",
        "text": "Build meaningful groups",
        "start": 0.0,
        "end": 5.51,
        "spokenText": "Welcome to ANITEW. Today we will explore how to build meaningful groups."
      },
      {
        "section": "purpose",
        "text": "Organise individual pieces of information into meaningful groups. A useful structure can help you see the material clearly and search for it systematically during recall.",
        "start": 6.06,
        "end": 15.58
      },
      {
        "section": "limit",
        "text": "Grouping alone does not guarantee complete recall. The groups must make sense to you; a heading does not explain unfamiliar technical terms. If the original order matters, practise that separately.",
        "start": 15.93,
        "end": 27.53
      },
      {
        "section": "step-0",
        "text": "Clarify your goal: the content, its order, or both.",
        "start": 27.88,
        "end": 32.36
      },
      {
        "section": "step-1",
        "text": "Look for shared features or relationships.",
        "start": 32.71,
        "end": 35.51
      },
      {
        "section": "step-2",
        "text": "Create a few manageable groups with informative headings.",
        "start": 35.86,
        "end": 39.14
      },
      {
        "section": "step-3",
        "text": "Explain why each item belongs in its group.",
        "start": 39.49,
        "end": 42.45
      },
      {
        "section": "step-4",
        "text": "Hide the source. Recall the groups first, then their contents.",
        "start": 42.8,
        "end": 47.2
      },
      {
        "section": "step-5",
        "text": "Compare with the original, correct missing items and try again later.",
        "start": 47.55,
        "end": 52.43
      },
      {
        "section": "example",
        "text": "Apple · hammer · shirt · pear · saw · jacket · banana · pliers · trousers",
        "start": 52.78,
        "end": 60.62
      },
      {
        "section": "explanation",
        "text": "One possible structure: fruit (apple, pear, banana), tools (hammer, saw, pliers), clothing (shirt, jacket, trousers). The headings provide search cues. This exercise asks you to remember all nine items; their original order is not the learning goal.",
        "start": 60.97,
        "end": 79.37
      },
      {
        "section": "recall",
        "text": "Recall the three groups and as many of the nine items as possible without looking. The order within a group is up to you.",
        "start": 79.72,
        "end": 86.6
      },
      {
        "section": "transfer",
        "text": "Organise your own passage by ideas or a list by meaningful categories. Do not invent groups just to reach a particular number. Check the full content as well as the headings.",
        "start": 86.95,
        "end": 97.43
      }
    ],
    "src": "/course-media/library/atta-meaningful-groups-en-e808338ce0f1.m4a",
    "bytes": 1238308,
    "sha256": "e808338ce0f14fb667d0bfa3cbe85f729dd1fd18ee3fc4d94ca37d085f864baf",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "en",
    "duration": 83.99,
    "cues": [
      {
        "section": "title",
        "text": "Use places as memory cues",
        "start": 0.0,
        "end": 6.23,
        "spokenText": "Welcome to ANITEW. Today we will explore how to use places as memory cues."
      },
      {
        "section": "purpose",
        "text": "In the method of loci, you place imagined content at fixed locations along a familiar route. Walking the route in your mind provides cues for retrieving it.",
        "start": 6.78,
        "end": 16.22
      },
      {
        "section": "limit",
        "text": "Learn a stable route first. Similar images at the same location can be confused. Locations support structure and order, not automatically exact wording.",
        "start": 16.57,
        "end": 26.01
      },
      {
        "section": "step-0",
        "text": "Choose a familiar route with clearly distinct locations.",
        "start": 26.36,
        "end": 29.64
      },
      {
        "section": "step-1",
        "text": "Fix their order and rehearse the route without learning material.",
        "start": 29.99,
        "end": 33.59
      },
      {
        "section": "step-2",
        "text": "Connect one item to each location through a vivid imagined event.",
        "start": 33.94,
        "end": 38.42
      },
      {
        "section": "step-3",
        "text": "Walk the route without looking and name the items.",
        "start": 38.77,
        "end": 41.73
      },
      {
        "section": "step-4",
        "text": "Compare your recall and improve confusing locations or weak images.",
        "start": 42.08,
        "end": 46.32
      },
      {
        "section": "example",
        "text": "Example route: front door → shoe rack → kitchen table. Items: bread → soap → candle.",
        "start": 46.67,
        "end": 54.67
      },
      {
        "section": "explanation",
        "text": "A giant loaf blocks the front door. The shoe rack overflows with soap foam. A candle glows on the kitchen table. This is only an example route; use a genuinely familiar route for your own learning.",
        "start": 55.02,
        "end": 67.9
      },
      {
        "section": "recall",
        "text": "Mentally visit the three locations. Write the item associated with each location.",
        "start": 68.25,
        "end": 73.77
      },
      {
        "section": "transfer",
        "text": "Use the app’s existing memory palace to create a familiar route or use an available one. Start with a few locations and check that you can clearly distinguish them.",
        "start": 74.12,
        "end": 83.64
      }
    ],
    "src": "/course-media/library/atta-method-of-loci-en-0f7a94213dea.m4a",
    "bytes": 1063769,
    "sha256": "0f7a94213dead982c1e1486cab16c289afd289a26fea4dfca4592464451764ff",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "en",
    "duration": 81.91,
    "cues": [
      {
        "section": "title",
        "text": "Turn numbers into images",
        "start": 0.0,
        "end": 5.83,
        "spokenText": "Welcome to ANITEW. Today we will explore how to turn numbers into images."
      },
      {
        "section": "purpose",
        "text": "The Major System assigns consonant sounds to digits. Use them to form a word and imagine an image that can be decoded back into the number.",
        "start": 6.38,
        "end": 14.38
      },
      {
        "section": "limit",
        "text": "Learn the mappings first. An image that cannot be decoded reliably does not help exact number recall. This introduction uses two digits; the existing Major lessons teach further mappings.",
        "start": 14.73,
        "end": 26.57
      },
      {
        "section": "step-0",
        "text": "Learn a few fixed digit-to-sound pairs first.",
        "start": 26.92,
        "end": 29.8
      },
      {
        "section": "step-1",
        "text": "Read the sounds in the order of the digits.",
        "start": 30.15,
        "end": 32.71
      },
      {
        "section": "step-2",
        "text": "Add vowels to form a concrete word.",
        "start": 33.06,
        "end": 35.54
      },
      {
        "section": "step-3",
        "text": "Check whether the word contains additional consonant sounds that would encode extra digits.",
        "start": 35.89,
        "end": 41.17
      },
      {
        "section": "step-4",
        "text": "Retrieve the word from the image and decode its sounds back into the number.",
        "start": 41.52,
        "end": 45.52
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. The number 12 can become an image of a tin: t + n.",
        "start": 45.87,
        "end": 53.63
      },
      {
        "section": "explanation",
        "text": "The vowel does not count here. In the reverse direction, t gives 1 and n gives 2, recovering 12. The sound pattern matters, not merely the written letters.",
        "start": 53.98,
        "end": 65.5
      },
      {
        "section": "recall",
        "text": "Which number does the image of a tin encode? Explain the reverse path through the two consonant sounds.",
        "start": 65.85,
        "end": 71.61
      },
      {
        "section": "transfer",
        "text": "Practise further fixed mappings in the existing Major lessons before tackling longer numbers. Check that every image you create decodes to the exact intended number.",
        "start": 71.96,
        "end": 81.56
      }
    ],
    "src": "/course-media/library/atta-number-images-en-8e6ece3c83d9.m4a",
    "bytes": 1063680,
    "sha256": "8e6ece3c83d93a44ffd7ac9c6fcd844a5048c9fdc27976c0d612a97469799f64",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "en",
    "duration": 100.58004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Explain relationships yourself",
        "start": 0.0,
        "end": 5.75,
        "spokenText": "Welcome to ANITEW. Today we will explore how to explain relationships yourself."
      },
      {
        "section": "purpose",
        "text": "Explain in your own words why a step makes sense or how two statements relate. This can reveal gaps in understanding that are easy to miss while reading.",
        "start": 6.3,
        "end": 15.18
      },
      {
        "section": "limit",
        "text": "A fluent explanation can still be wrong. Check it against a reliable source and acknowledge uncertainty. This method supports practice; it does not replace subject knowledge or checking your explanation.",
        "start": 15.53,
        "end": 26.65
      },
      {
        "section": "step-0",
        "text": "Choose a manageable relationship you want to understand.",
        "start": 27.0,
        "end": 30.04
      },
      {
        "section": "step-1",
        "text": "Ask why the step follows, what stays the same and what would change under different conditions.",
        "start": 30.39,
        "end": 35.91
      },
      {
        "section": "step-2",
        "text": "Formulate an explanation without copying the source.",
        "start": 36.26,
        "end": 39.54
      },
      {
        "section": "step-3",
        "text": "Compare it with the original reasoning. Separate established facts from guesses.",
        "start": 39.89,
        "end": 45.09
      },
      {
        "section": "step-4",
        "text": "Correct gaps and apply your explanation to a similar example.",
        "start": 45.44,
        "end": 49.6
      },
      {
        "section": "step-5",
        "text": "Explain the relationship again later without looking.",
        "start": 49.95,
        "end": 53.23
      },
      {
        "section": "example",
        "text": "Three quarters equals six eighths: 3/4 = 6/8. Halving each of four equal parts creates eight equal parts. The three selected quarters now consist of six eighths. The selected amount stays the same.",
        "start": 53.58,
        "end": 66.7
      },
      {
        "section": "explanation",
        "text": "“Multiply the top and bottom by two” describes a rule. Halving the equal parts explains why the value does not change. To transfer the idea, consider why 2/3 and 4/6 describe the same proportion.",
        "start": 67.05,
        "end": 79.77
      },
      {
        "section": "recall",
        "text": "Explain without looking why 3/4 and 6/8 are equal. Then apply your reasoning to 2/3 and 4/6.",
        "start": 80.12,
        "end": 86.840042
      },
      {
        "section": "transfer",
        "text": "Choose a step in your learning material and explain why it holds. Find a similar example and check your explanation with it. If you cannot verify the reasoning reliably, record the open question instead of pretending to be certain.",
        "start": 87.190042,
        "end": 100.230042
      }
    ],
    "src": "/course-media/library/atta-self-explanation-en-c67b7748eddc.m4a",
    "bytes": 1314815,
    "sha256": "c67b7748eddc23d7fcde21eb6fe17d7e485cdcadbfe0323543e8709b5d16ca8e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "en",
    "duration": 110.26004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Spaced practice",
        "start": 0.0,
        "end": 4.87,
        "spokenText": "Welcome to ANITEW. Today we will explore spaced practice."
      },
      {
        "section": "purpose",
        "text": "Spread retrieval attempts over time. This tests retention after a delay rather than simply repeating an answer immediately after reading it.",
        "start": 5.42,
        "end": 13.98
      },
      {
        "section": "limit",
        "text": "No single interval suits every person and topic. Difficulty, prior knowledge and the desired retention period matter. This short exercise explains the approach; lasting retention can only be checked with later attempts.",
        "start": 14.33,
        "end": 27.85
      },
      {
        "section": "step-0",
        "text": "Learn a manageable piece of information and retrieve it once without looking.",
        "start": 28.2,
        "end": 33.16
      },
      {
        "section": "step-1",
        "text": "Plan another retrieval attempt after a delay.",
        "start": 33.51,
        "end": 36.71
      },
      {
        "section": "step-2",
        "text": "Try answering before you reveal the solution.",
        "start": 37.06,
        "end": 39.86
      },
      {
        "section": "step-3",
        "text": "After an error, clarify the meaning, correct it and retrieve again. Shorten the next interval if retrieval was too difficult.",
        "start": 40.21,
        "end": 49.17
      },
      {
        "section": "step-4",
        "text": "As retrieval becomes reliable, the next interval can increase.",
        "start": 49.52,
        "end": 54.0
      },
      {
        "section": "step-5",
        "text": "ANITEW already schedules reviews for stored training items. Follow the due reviews instead of keeping a competing schedule.",
        "start": 54.35,
        "end": 61.470042
      },
      {
        "section": "example",
        "text": "Mira learns a new concept and explains it without looking. After a break she tries again and finds a gap. She compares with the correct explanation, fixes the gap and schedules the next attempt sooner. Only after reliable retrieval does she increase the interval.",
        "start": 61.820042,
        "end": 76.940042
      },
      {
        "section": "explanation",
        "text": "The delay and the retrieval attempt matter. Reading ten times in a row cannot replace a later retrieval attempt. The error tells Mira what to revisit and helps her adjust the interval.",
        "start": 77.290042,
        "end": 87.690042
      },
      {
        "section": "recall",
        "text": "Describe Mira’s approach: what does she do before checking? How does she respond to the gap? When can she increase the interval?",
        "start": 88.040042,
        "end": 96.840042
      },
      {
        "section": "transfer",
        "text": "Use the due reviews for your stored training items. For material outside the app, plan a later self-test and adjust the interval to actual retrieval. Completing this reading course does not create new review cards.",
        "start": 97.190042,
        "end": 109.910042
      }
    ],
    "src": "/course-media/library/atta-spaced-practice-en-6b8c86e2125c.m4a",
    "bytes": 1430474,
    "sha256": "6b8c86e2125c00ff0f14c889d63f43e7715bcd08d681a8f71750cdd9b4930f79",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "en",
    "duration": 92.10004166666667,
    "cues": [
      {
        "section": "title",
        "text": "Remember the meaning of long texts",
        "start": 0.0,
        "end": 5.99,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember the meaning of long texts."
      },
      {
        "section": "purpose",
        "text": "Learn to recall the ideas and relationships in a text without looking. Use this for factual reading, presentations and exam preparation.",
        "start": 6.54,
        "end": 15.34
      },
      {
        "section": "limit",
        "text": "A summary does not preserve every detail. Practise exact numbers or wording separately when needed. Start with a short passage and increase its length after you can explain it.",
        "start": 15.69,
        "end": 25.85
      },
      {
        "section": "step-0",
        "text": "Read a passage and clarify unfamiliar terms.",
        "start": 26.2,
        "end": 29.48
      },
      {
        "section": "step-1",
        "text": "Group it by ideas and give each group a short heading.",
        "start": 29.83,
        "end": 33.35
      },
      {
        "section": "step-2",
        "text": "Ask a question for each part: what happens, why, and with what result?",
        "start": 33.7,
        "end": 38.74
      },
      {
        "section": "step-3",
        "text": "Hide the source and answer in your own words.",
        "start": 39.09,
        "end": 42.21
      },
      {
        "section": "step-4",
        "text": "Compare with the original. Correct missing ideas and mistaken connections.",
        "start": 42.56,
        "end": 47.52
      },
      {
        "section": "step-5",
        "text": "Recall it again later. Adjust the interval to how reliably you remember.",
        "start": 47.87,
        "end": 53.15
      },
      {
        "section": "example",
        "text": "A town plants trees beside a busy road. Their crowns provide shade. Water evaporates through the leaves and contributes to cooling. To remain healthy during dry weather, the trees need enough water and room for their roots.",
        "start": 53.5,
        "end": 67.1
      },
      {
        "section": "explanation",
        "text": "Three groups: action (planting trees), effects (shade and evaporation), and requirements (water and root space). The outline preserves their relationship.",
        "start": 67.45,
        "end": 77.45
      },
      {
        "section": "recall",
        "text": "Without looking, explain the action, how it works and what it requires.",
        "start": 77.8,
        "end": 82.600042
      },
      {
        "section": "transfer",
        "text": "Choose a short factual text of your own. Write three guiding questions, put the text away and answer them. Gradually increase the length.",
        "start": 82.950042,
        "end": 91.750042
      }
    ],
    "src": "/course-media/library/atta-text-meaning-en-db984a67d3ba.m4a",
    "bytes": 1171354,
    "sha256": "db984a67d3ba680b04cb6ffb5e62bd4e2cf484cf74cd400c0c88049e6bbf0263",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "en",
    "duration": 80.58008333333333,
    "cues": [
      {
        "section": "title",
        "text": "Learn a text word for word",
        "start": 0.0,
        "end": 5.910042,
        "spokenText": "Welcome to ANITEW. Today we will explore how to learn a text word for word."
      },
      {
        "section": "purpose",
        "text": "Practise exact wording for a poem, definition or short speech. Small words and their order matter too.",
        "start": 6.460042,
        "end": 13.900042
      },
      {
        "section": "limit",
        "text": "Exact recall does not prove understanding. Clarify the meaning first. Mental images may support the order of ideas but cannot replace practice of the actual wording.",
        "start": 14.250042,
        "end": 24.810042
      },
      {
        "section": "step-0",
        "text": "Understand the text and choose a short meaningful passage.",
        "start": 25.160042,
        "end": 28.360042
      },
      {
        "section": "step-1",
        "text": "Read it carefully and say it clearly once.",
        "start": 28.710042,
        "end": 31.830042
      },
      {
        "section": "step-2",
        "text": "Hide it and say or write it from memory.",
        "start": 32.180042,
        "end": 34.820042
      },
      {
        "section": "step-3",
        "text": "Compare word for word. Correct omissions, changes in order and added words.",
        "start": 35.170042,
        "end": 41.090042
      },
      {
        "section": "step-4",
        "text": "Practise the next passage, then the transition between them. Sometimes start in the middle.",
        "start": 41.440042,
        "end": 46.800042
      },
      {
        "section": "step-5",
        "text": "Recall it again later without looking. Extend the passage after the current part becomes reliable.",
        "start": 47.150042,
        "end": 53.070042
      },
      {
        "section": "example",
        "text": "In the morning I open the window. Fresh air flows into the room. Then I begin my day.",
        "start": 53.420042,
        "end": 59.340042
      },
      {
        "section": "explanation",
        "text": "The three sentences form three practice units. Learn the first, then the second and their transition. Start a later attempt at “Fresh air …” as well.",
        "start": 59.690042,
        "end": 68.410042
      },
      {
        "section": "recall",
        "text": "Write the three sentences as accurately as you can from memory.",
        "start": 68.760042,
        "end": 72.440083
      },
      {
        "section": "transfer",
        "text": "Choose a short passage whose wording matters to you. Compare it with its source yourself; a paraphrase does not meet this particular goal.",
        "start": 72.790083,
        "end": 80.230083
      }
    ],
    "src": "/course-media/library/atta-text-verbatim-en-e8e41e5fad7f.m4a",
    "bytes": 1012551,
    "sha256": "e8e41e5fad7fa056b844e926093662dae46f47d483a1d5666b715ff66f29871f",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "en",
    "duration": 90.23,
    "cues": [
      {
        "section": "title",
        "text": "Active recall",
        "start": 0.0,
        "end": 4.79,
        "spokenText": "Welcome to ANITEW. Today we will explore active recall."
      },
      {
        "section": "purpose",
        "text": "Try to retrieve information without looking at its source. This shows what you can bring to mind and what needs more work. Use it for facts, concepts and relationships.",
        "start": 5.34,
        "end": 14.86
      },
      {
        "section": "limit",
        "text": "Recognising an answer while reading it does not mean you can retrieve it yourself. A failed attempt is not a final verdict: check and understand the correct answer, then try again. Repeated guessing without feedback can reinforce errors.",
        "start": 15.21,
        "end": 28.49
      },
      {
        "section": "step-0",
        "text": "Choose a small piece of information you understand.",
        "start": 28.84,
        "end": 31.88
      },
      {
        "section": "step-1",
        "text": "Ask a clear question that the material answers.",
        "start": 32.23,
        "end": 35.35
      },
      {
        "section": "step-2",
        "text": "Put the source away and answer before checking.",
        "start": 35.7,
        "end": 38.58
      },
      {
        "section": "step-3",
        "text": "Compare with the original. Correct missing or mistaken parts.",
        "start": 38.93,
        "end": 42.77
      },
      {
        "section": "step-4",
        "text": "Hide the answer and try retrieving it again.",
        "start": 43.12,
        "end": 46.4
      },
      {
        "section": "step-5",
        "text": "Test yourself later as well. Immediate repetition may feel easy without showing lasting retention.",
        "start": 46.75,
        "end": 52.75
      },
      {
        "section": "example",
        "text": "Question: Why can evaporating water cool a surface?\nAnswer: Evaporation requires energy. That energy is taken from the surface and its surroundings as heat.",
        "start": 53.1,
        "end": 63.34
      },
      {
        "section": "explanation",
        "text": "Read and understand the answer first. Then hide it and answer the question yourself. “Water cools” alone does not explain the relationship: the energy requirement and heat transfer matter.",
        "start": 63.69,
        "end": 74.17
      },
      {
        "section": "recall",
        "text": "Why can evaporating water cool a surface? Explain without looking.",
        "start": 74.52,
        "end": 78.84
      },
      {
        "section": "transfer",
        "text": "Write a specific question about your own material. Answer without looking, compare afterwards, then try again later. ANITEW also uses retrieval attempts in its training sessions.",
        "start": 79.19,
        "end": 90.23
      }
    ],
    "src": "/course-media/library/noah-active-recall-en-d559777ee97e.m4a",
    "bytes": 1135595,
    "sha256": "d559777ee97e7bfa5d78b8f87a8b3735bc7a79e53398d7efcca297bc74c50941",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "en",
    "duration": 95.96,
    "cues": [
      {
        "section": "title",
        "text": "Choose between related approaches",
        "start": 0.0,
        "end": 6.07,
        "spokenText": "Welcome to ANITEW. Today we will explore how to choose between related approaches."
      },
      {
        "section": "purpose",
        "text": "Mix related types of tasks and choose the appropriate approach yourself. This practises selecting a method as well as applying it.",
        "start": 6.62,
        "end": 14.14
      },
      {
        "section": "limit",
        "text": "First learn new approaches through clear examples. Random topic switching or multitasking is different. Benefits depend on the material and your prior knowledge.",
        "start": 14.49,
        "end": 24.25
      },
      {
        "section": "step-0",
        "text": "Understand each approach separately first.",
        "start": 24.6,
        "end": 27.4
      },
      {
        "section": "step-1",
        "text": "Then mix a few related task types.",
        "start": 27.75,
        "end": 30.47
      },
      {
        "section": "step-2",
        "text": "Before answering, identify the type and explain your choice.",
        "start": 30.82,
        "end": 34.74
      },
      {
        "section": "step-3",
        "text": "Solve the task and check your choice and result separately.",
        "start": 35.09,
        "end": 38.85
      },
      {
        "section": "step-4",
        "text": "Work on errors specifically, then return to mixed practice.",
        "start": 39.2,
        "end": 43.2
      },
      {
        "section": "example",
        "text": "Rectangle: area = length × width. Triangle: area = base × corresponding height ÷ 2. A rectangle 4 cm long and 3 cm wide has an area of 12 cm². A triangle with base 4 cm and corresponding height 3 cm has an area of 6 cm².",
        "start": 43.55,
        "end": 64.27
      },
      {
        "section": "explanation",
        "text": "Identical numbers do not imply identical calculations. The shape determines the rule: the triangle needs the factor one half. Mixed tasks require recognising the type before applying a rule.",
        "start": 64.62,
        "end": 75.98
      },
      {
        "section": "recall",
        "text": "Task A: a triangle with base 6 cm and corresponding height 4 cm. Task B: a rectangle 6 cm long and 4 cm wide. Give the rule and area for each.",
        "start": 76.33,
        "end": 88.25
      },
      {
        "section": "transfer",
        "text": "Choose two or three related task types you have already studied. Mix them and explain which approach fits before solving each one.",
        "start": 88.6,
        "end": 95.96
      }
    ],
    "src": "/course-media/library/noah-interleaved-practice-en-cdc41845344e.m4a",
    "bytes": 1231210,
    "sha256": "cdc41845344ebf8cc3af1114140ed298b2aaa3eb604a7031f8a388323d07550d",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "en",
    "duration": 84.28,
    "cues": [
      {
        "section": "title",
        "text": "Connect vocabulary through keywords",
        "start": 0.0,
        "end": 6.15,
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect vocabulary through keywords."
      },
      {
        "section": "purpose",
        "text": "A familiar word with a similar sound can provide a bridge to a foreign word’s meaning. Connect the keyword and the meaning in an image, then check the actual word.",
        "start": 6.7,
        "end": 16.3
      },
      {
        "section": "limit",
        "text": "A similar sound is not the correct pronunciation. Some words offer no useful keyword. Check pronunciation, spelling and use in a sentence separately.",
        "start": 16.65,
        "end": 26.89
      },
      {
        "section": "step-0",
        "text": "Check the new word’s meaning and correct pronunciation.",
        "start": 27.24,
        "end": 30.52
      },
      {
        "section": "step-1",
        "text": "Find a familiar word with a similar sound.",
        "start": 30.87,
        "end": 33.67
      },
      {
        "section": "step-2",
        "text": "Imagine a clear connection between that keyword and the meaning.",
        "start": 34.02,
        "end": 37.62
      },
      {
        "section": "step-3",
        "text": "Retrieve the meaning from the word, then the word from its meaning.",
        "start": 37.97,
        "end": 41.89
      },
      {
        "section": "step-4",
        "text": "Check the original pronunciation, spelling and an example sentence.",
        "start": 42.24,
        "end": 46.64
      },
      {
        "section": "example",
        "text": "French: pain = bread. Example: Je mange du pain. = I eat bread.",
        "start": 46.99,
        "end": 52.75
      },
      {
        "section": "explanation",
        "text": "The English word “pan” can be a rough sound cue: imagine bread leaping out of a pan. French pain has a nasal vowel and is not pronounced like English pan or pain. The cue is a memory bridge, not a pronunciation model.",
        "start": 53.1,
        "end": 66.38
      },
      {
        "section": "recall",
        "text": "Which French word means bread? Write the word, its meaning and the example sentence from memory.",
        "start": 66.73,
        "end": 72.73
      },
      {
        "section": "transfer",
        "text": "Try a word you actually need. Test the reverse direction too: can you retrieve the foreign form from its meaning? If the keyword confuses you, change the bridge or use direct retrieval.",
        "start": 73.08,
        "end": 84.28
      }
    ],
    "src": "/course-media/library/noah-keyword-method-en-5cecd86ef223.m4a",
    "bytes": 1038516,
    "sha256": "5cecd86ef223896c986caf8e90c5116446093cccebbbb483457ce7723ae39db0",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "en",
    "duration": 79.51,
    "cues": [
      {
        "section": "title",
        "text": "Remember long words",
        "start": 0.0,
        "end": 5.59,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember long words."
      },
      {
        "section": "purpose",
        "text": "Break a long word into meaningful parts, put them together again and practise its meaning, pronunciation and spelling.",
        "start": 6.14,
        "end": 13.18
      },
      {
        "section": "limit",
        "text": "Meaningful parts are not always spoken syllables. Some technical terms are unfamiliar throughout. Check their meaning and pronunciation before practising.",
        "start": 13.53,
        "end": 22.65
      },
      {
        "section": "step-0",
        "text": "Clarify the meaning of the whole word.",
        "start": 23.0,
        "end": 25.56
      },
      {
        "section": "step-1",
        "text": "Identify familiar parts and explain what they contribute.",
        "start": 25.91,
        "end": 29.59
      },
      {
        "section": "step-2",
        "text": "Notice spelling changes and connecting elements.",
        "start": 29.94,
        "end": 33.14
      },
      {
        "section": "step-3",
        "text": "Say the parts slowly, then say the whole word fluently. Syllable boundaries may differ from meaning boundaries.",
        "start": 33.49,
        "end": 40.13
      },
      {
        "section": "step-4",
        "text": "Hide the example, write the whole word and explain it.",
        "start": 40.48,
        "end": 44.08
      },
      {
        "section": "step-5",
        "text": "Check spelling and meaning. Practise uncertain parts, then put the whole word together again.",
        "start": 44.43,
        "end": 49.63
      },
      {
        "section": "example",
        "text": "unpredictability",
        "start": 49.98,
        "end": 51.5
      },
      {
        "section": "explanation",
        "text": "un | predict | ability: the quality of being difficult or impossible to predict. The final e of “predictable” does not remain in “unpredictability”. These are useful meaning units, not a pronunciation guide.",
        "start": 51.85,
        "end": 64.25
      },
      {
        "section": "recall",
        "text": "Write the complete word from memory. Then explain its meaning aloud and say it fluently.",
        "start": 64.6,
        "end": 70.04
      },
      {
        "section": "transfer",
        "text": "Choose a long word relevant to your life. Find meaningful parts, then practise the whole word. Use the word formation and pronunciation rules of its language.",
        "start": 70.39,
        "end": 79.51
      }
    ],
    "src": "/course-media/library/noah-long-words-en-30a2fbe9b42f.m4a",
    "bytes": 981770,
    "sha256": "30a2fbe9b42fac027731beb71194445f690e6b92154145bddbd269162c2fe209",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "en",
    "duration": 92.79,
    "cues": [
      {
        "section": "title",
        "text": "Build meaningful groups",
        "start": 0.0,
        "end": 5.67,
        "spokenText": "Welcome to ANITEW. Today we will explore how to build meaningful groups."
      },
      {
        "section": "purpose",
        "text": "Organise individual pieces of information into meaningful groups. A useful structure can help you see the material clearly and search for it systematically during recall.",
        "start": 6.22,
        "end": 15.82
      },
      {
        "section": "limit",
        "text": "Grouping alone does not guarantee complete recall. The groups must make sense to you; a heading does not explain unfamiliar technical terms. If the original order matters, practise that separately.",
        "start": 16.17,
        "end": 28.09
      },
      {
        "section": "step-0",
        "text": "Clarify your goal: the content, its order, or both.",
        "start": 28.44,
        "end": 32.44
      },
      {
        "section": "step-1",
        "text": "Look for shared features or relationships.",
        "start": 32.79,
        "end": 35.91
      },
      {
        "section": "step-2",
        "text": "Create a few manageable groups with informative headings.",
        "start": 36.26,
        "end": 39.78
      },
      {
        "section": "step-3",
        "text": "Explain why each item belongs in its group.",
        "start": 40.13,
        "end": 43.09
      },
      {
        "section": "step-4",
        "text": "Hide the source. Recall the groups first, then their contents.",
        "start": 43.44,
        "end": 47.76
      },
      {
        "section": "step-5",
        "text": "Compare with the original, correct missing items and try again later.",
        "start": 48.11,
        "end": 52.27
      },
      {
        "section": "example",
        "text": "Apple · hammer · shirt · pear · saw · jacket · banana · pliers · trousers",
        "start": 52.62,
        "end": 58.78
      },
      {
        "section": "explanation",
        "text": "One possible structure: fruit (apple, pear, banana), tools (hammer, saw, pliers), clothing (shirt, jacket, trousers). The headings provide search cues. This exercise asks you to remember all nine items; their original order is not the learning goal.",
        "start": 59.13,
        "end": 74.97
      },
      {
        "section": "recall",
        "text": "Recall the three groups and as many of the nine items as possible without looking. The order within a group is up to you.",
        "start": 75.32,
        "end": 82.44
      },
      {
        "section": "transfer",
        "text": "Organise your own passage by ideas or a list by meaningful categories. Do not invent groups just to reach a particular number. Check the full content as well as the headings.",
        "start": 82.79,
        "end": 92.79
      }
    ],
    "src": "/course-media/library/noah-meaningful-groups-en-b4993eed3235.m4a",
    "bytes": 1159836,
    "sha256": "b4993eed32359534d96669c29bff1f9b6b75a232b4be523a7fb54eb5b1a5a011",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "en",
    "duration": 79.4,
    "cues": [
      {
        "section": "title",
        "text": "Use places as memory cues",
        "start": 0.0,
        "end": 6.07,
        "spokenText": "Welcome to ANITEW. Today we will explore how to use places as memory cues."
      },
      {
        "section": "purpose",
        "text": "In the method of loci, you place imagined content at fixed locations along a familiar route. Walking the route in your mind provides cues for retrieving it.",
        "start": 6.62,
        "end": 16.38
      },
      {
        "section": "limit",
        "text": "Learn a stable route first. Similar images at the same location can be confused. Locations support structure and order, not automatically exact wording.",
        "start": 16.73,
        "end": 26.33
      },
      {
        "section": "step-0",
        "text": "Choose a familiar route with clearly distinct locations.",
        "start": 26.68,
        "end": 29.8
      },
      {
        "section": "step-1",
        "text": "Fix their order and rehearse the route without learning material.",
        "start": 30.15,
        "end": 33.83
      },
      {
        "section": "step-2",
        "text": "Connect one item to each location through a vivid imagined event.",
        "start": 34.18,
        "end": 38.18
      },
      {
        "section": "step-3",
        "text": "Walk the route without looking and name the items.",
        "start": 38.53,
        "end": 41.49
      },
      {
        "section": "step-4",
        "text": "Compare your recall and improve confusing locations or weak images.",
        "start": 41.84,
        "end": 46.08
      },
      {
        "section": "example",
        "text": "Example route: front door → shoe rack → kitchen table. Items: bread → soap → candle.",
        "start": 46.43,
        "end": 52.75
      },
      {
        "section": "explanation",
        "text": "A giant loaf blocks the front door. The shoe rack overflows with soap foam. A candle glows on the kitchen table. This is only an example route; use a genuinely familiar route for your own learning.",
        "start": 53.1,
        "end": 64.46
      },
      {
        "section": "recall",
        "text": "Mentally visit the three locations. Write the item associated with each location.",
        "start": 64.81,
        "end": 70.09
      },
      {
        "section": "transfer",
        "text": "Use the app’s existing memory palace to create a familiar route or use an available one. Start with a few locations and check that you can clearly distinguish them.",
        "start": 70.44,
        "end": 79.4
      }
    ],
    "src": "/course-media/library/noah-method-of-loci-en-9e0d7295e849.m4a",
    "bytes": 980802,
    "sha256": "9e0d7295e849733750aa81cc29eb956e5d34e902a835991f875059b775e9208e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "en",
    "duration": 79.32,
    "cues": [
      {
        "section": "title",
        "text": "Turn numbers into images",
        "start": 0.0,
        "end": 5.59,
        "spokenText": "Welcome to ANITEW. Today we will explore how to turn numbers into images."
      },
      {
        "section": "purpose",
        "text": "The Major System assigns consonant sounds to digits. Use them to form a word and imagine an image that can be decoded back into the number.",
        "start": 6.14,
        "end": 14.3
      },
      {
        "section": "limit",
        "text": "Learn the mappings first. An image that cannot be decoded reliably does not help exact number recall. This introduction uses two digits; the existing Major lessons teach further mappings.",
        "start": 14.65,
        "end": 26.01
      },
      {
        "section": "step-0",
        "text": "Learn a few fixed digit-to-sound pairs first.",
        "start": 26.36,
        "end": 29.4
      },
      {
        "section": "step-1",
        "text": "Read the sounds in the order of the digits.",
        "start": 29.75,
        "end": 32.39
      },
      {
        "section": "step-2",
        "text": "Add vowels to form a concrete word.",
        "start": 32.74,
        "end": 35.38
      },
      {
        "section": "step-3",
        "text": "Check whether the word contains additional consonant sounds that would encode extra digits.",
        "start": 35.73,
        "end": 40.77
      },
      {
        "section": "step-4",
        "text": "Retrieve the word from the image and decode its sounds back into the number.",
        "start": 41.12,
        "end": 45.36
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. The number 12 can become an image of a tin: t + n.",
        "start": 45.71,
        "end": 52.67
      },
      {
        "section": "explanation",
        "text": "The vowel does not count here. In the reverse direction, t gives 1 and n gives 2, recovering 12. The sound pattern matters, not merely the written letters.",
        "start": 53.02,
        "end": 63.42
      },
      {
        "section": "recall",
        "text": "Which number does the image of a tin encode? Explain the reverse path through the two consonant sounds.",
        "start": 63.77,
        "end": 69.93
      },
      {
        "section": "transfer",
        "text": "Practise further fixed mappings in the existing Major lessons before tackling longer numbers. Check that every image you create decodes to the exact intended number.",
        "start": 70.28,
        "end": 79.32
      }
    ],
    "src": "/course-media/library/noah-number-images-en-641a9bffddfc.m4a",
    "bytes": 992870,
    "sha256": "641a9bffddfc928cb18847d8e403346d11de993bde41d93bd62c43c92fd80186",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "en",
    "duration": 101.03,
    "cues": [
      {
        "section": "title",
        "text": "Explain relationships yourself",
        "start": 0.0,
        "end": 6.23,
        "spokenText": "Welcome to ANITEW. Today we will explore how to explain relationships yourself."
      },
      {
        "section": "purpose",
        "text": "Explain in your own words why a step makes sense or how two statements relate. This can reveal gaps in understanding that are easy to miss while reading.",
        "start": 6.78,
        "end": 15.26
      },
      {
        "section": "limit",
        "text": "A fluent explanation can still be wrong. Check it against a reliable source and acknowledge uncertainty. This method supports practice; it does not replace subject knowledge or checking your explanation.",
        "start": 15.61,
        "end": 27.13
      },
      {
        "section": "step-0",
        "text": "Choose a manageable relationship you want to understand.",
        "start": 27.48,
        "end": 30.76
      },
      {
        "section": "step-1",
        "text": "Ask why the step follows, what stays the same and what would change under different conditions.",
        "start": 31.11,
        "end": 36.71
      },
      {
        "section": "step-2",
        "text": "Formulate an explanation without copying the source.",
        "start": 37.06,
        "end": 40.26
      },
      {
        "section": "step-3",
        "text": "Compare it with the original reasoning. Separate established facts from guesses.",
        "start": 40.61,
        "end": 45.41
      },
      {
        "section": "step-4",
        "text": "Correct gaps and apply your explanation to a similar example.",
        "start": 45.76,
        "end": 49.68
      },
      {
        "section": "step-5",
        "text": "Explain the relationship again later without looking.",
        "start": 50.03,
        "end": 53.31
      },
      {
        "section": "example",
        "text": "Three quarters equals six eighths: 3/4 = 6/8. Halving each of four equal parts creates eight equal parts. The three selected quarters now consist of six eighths. The selected amount stays the same.",
        "start": 53.66,
        "end": 66.78
      },
      {
        "section": "explanation",
        "text": "“Multiply the top and bottom by two” describes a rule. Halving the equal parts explains why the value does not change. To transfer the idea, consider why 2/3 and 4/6 describe the same proportion.",
        "start": 67.13,
        "end": 79.93
      },
      {
        "section": "recall",
        "text": "Explain without looking why 3/4 and 6/8 are equal. Then apply your reasoning to 2/3 and 4/6.",
        "start": 80.28,
        "end": 87.88
      },
      {
        "section": "transfer",
        "text": "Choose a step in your learning material and explain why it holds. Find a similar example and check your explanation with it. If you cannot verify the reasoning reliably, record the open question instead of pretending to be certain.",
        "start": 88.23,
        "end": 101.03
      }
    ],
    "src": "/course-media/library/noah-self-explanation-en-34678f63f5a8.m4a",
    "bytes": 1296212,
    "sha256": "34678f63f5a8f23c0600574daef16de8a268a3fff5ec5f67c7f870d38717fbea",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "en",
    "duration": 107.27,
    "cues": [
      {
        "section": "title",
        "text": "Spaced practice",
        "start": 0.0,
        "end": 5.19,
        "spokenText": "Welcome to ANITEW. Today we will explore spaced practice."
      },
      {
        "section": "purpose",
        "text": "Spread retrieval attempts over time. This tests retention after a delay rather than simply repeating an answer immediately after reading it.",
        "start": 5.74,
        "end": 13.74
      },
      {
        "section": "limit",
        "text": "No single interval suits every person and topic. Difficulty, prior knowledge and the desired retention period matter. This short exercise explains the approach; lasting retention can only be checked with later attempts.",
        "start": 14.09,
        "end": 27.05
      },
      {
        "section": "step-0",
        "text": "Learn a manageable piece of information and retrieve it once without looking.",
        "start": 27.4,
        "end": 31.8
      },
      {
        "section": "step-1",
        "text": "Plan another retrieval attempt after a delay.",
        "start": 32.15,
        "end": 35.27
      },
      {
        "section": "step-2",
        "text": "Try answering before you reveal the solution.",
        "start": 35.62,
        "end": 38.5
      },
      {
        "section": "step-3",
        "text": "After an error, clarify the meaning, correct it and retrieve again. Shorten the next interval if retrieval was too difficult.",
        "start": 38.85,
        "end": 46.77
      },
      {
        "section": "step-4",
        "text": "As retrieval becomes reliable, the next interval can increase.",
        "start": 47.12,
        "end": 51.28
      },
      {
        "section": "step-5",
        "text": "ANITEW already schedules reviews for stored training items. Follow the due reviews instead of keeping a competing schedule.",
        "start": 51.63,
        "end": 58.67
      },
      {
        "section": "example",
        "text": "Mira learns a new concept and explains it without looking. After a break she tries again and finds a gap. She compares with the correct explanation, fixes the gap and schedules the next attempt sooner. Only after reliable retrieval does she increase the interval.",
        "start": 59.02,
        "end": 75.34
      },
      {
        "section": "explanation",
        "text": "The delay and the retrieval attempt matter. Reading ten times in a row cannot replace a later retrieval attempt. The error tells Mira what to revisit and helps her adjust the interval.",
        "start": 75.69,
        "end": 86.49
      },
      {
        "section": "recall",
        "text": "Describe Mira’s approach: what does she do before checking? How does she respond to the gap? When can she increase the interval?",
        "start": 86.84,
        "end": 94.28
      },
      {
        "section": "transfer",
        "text": "Use the due reviews for your stored training items. For material outside the app, plan a later self-test and adjust the interval to actual retrieval. Completing this reading course does not create new review cards.",
        "start": 94.63,
        "end": 107.27
      }
    ],
    "src": "/course-media/library/noah-spaced-practice-en-f2dd3b1d13aa.m4a",
    "bytes": 1361886,
    "sha256": "f2dd3b1d13aab193f00d312426a61d060ac2766387094eb446324f96f1b75fba",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "en",
    "duration": 89.03,
    "cues": [
      {
        "section": "title",
        "text": "Remember the meaning of long texts",
        "start": 0.0,
        "end": 6.15,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember the meaning of long texts."
      },
      {
        "section": "purpose",
        "text": "Learn to recall the ideas and relationships in a text without looking. Use this for factual reading, presentations and exam preparation.",
        "start": 6.7,
        "end": 14.86
      },
      {
        "section": "limit",
        "text": "A summary does not preserve every detail. Practise exact numbers or wording separately when needed. Start with a short passage and increase its length after you can explain it.",
        "start": 15.21,
        "end": 25.69
      },
      {
        "section": "step-0",
        "text": "Read a passage and clarify unfamiliar terms.",
        "start": 26.04,
        "end": 29.24
      },
      {
        "section": "step-1",
        "text": "Group it by ideas and give each group a short heading.",
        "start": 29.59,
        "end": 33.11
      },
      {
        "section": "step-2",
        "text": "Ask a question for each part: what happens, why, and with what result?",
        "start": 33.46,
        "end": 38.18
      },
      {
        "section": "step-3",
        "text": "Hide the source and answer in your own words.",
        "start": 38.53,
        "end": 41.41
      },
      {
        "section": "step-4",
        "text": "Compare with the original. Correct missing ideas and mistaken connections.",
        "start": 41.76,
        "end": 46.72
      },
      {
        "section": "step-5",
        "text": "Recall it again later. Adjust the interval to how reliably you remember.",
        "start": 47.07,
        "end": 51.55
      },
      {
        "section": "example",
        "text": "A town plants trees beside a busy road. Their crowns provide shade. Water evaporates through the leaves and contributes to cooling. To remain healthy during dry weather, the trees need enough water and room for their roots.",
        "start": 51.9,
        "end": 64.14
      },
      {
        "section": "explanation",
        "text": "Three groups: action (planting trees), effects (shade and evaporation), and requirements (water and root space). The outline preserves their relationship.",
        "start": 64.49,
        "end": 74.89
      },
      {
        "section": "recall",
        "text": "Without looking, explain the action, how it works and what it requires.",
        "start": 75.24,
        "end": 80.04
      },
      {
        "section": "transfer",
        "text": "Choose a short factual text of your own. Write three guiding questions, put the text away and answer them. Gradually increase the length.",
        "start": 80.39,
        "end": 89.03
      }
    ],
    "src": "/course-media/library/noah-text-meaning-en-d8a664338d5e.m4a",
    "bytes": 1105775,
    "sha256": "d8a664338d5eed5451ade0ea1d106d7380822985758acfed8d0bfdaee89817d4",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "en",
    "duration": 78.55,
    "cues": [
      {
        "section": "title",
        "text": "Learn a text word for word",
        "start": 0.0,
        "end": 5.59,
        "spokenText": "Welcome to ANITEW. Today we will explore how to learn a text word for word."
      },
      {
        "section": "purpose",
        "text": "Practise exact wording for a poem, definition or short speech. Small words and their order matter too.",
        "start": 6.14,
        "end": 12.94
      },
      {
        "section": "limit",
        "text": "Exact recall does not prove understanding. Clarify the meaning first. Mental images may support the order of ideas but cannot replace practice of the actual wording.",
        "start": 13.29,
        "end": 23.61
      },
      {
        "section": "step-0",
        "text": "Understand the text and choose a short meaningful passage.",
        "start": 23.96,
        "end": 27.4
      },
      {
        "section": "step-1",
        "text": "Read it carefully and say it clearly once.",
        "start": 27.75,
        "end": 30.63
      },
      {
        "section": "step-2",
        "text": "Hide it and say or write it from memory.",
        "start": 30.98,
        "end": 33.86
      },
      {
        "section": "step-3",
        "text": "Compare word for word. Correct omissions, changes in order and added words.",
        "start": 34.21,
        "end": 39.25
      },
      {
        "section": "step-4",
        "text": "Practise the next passage, then the transition between them. Sometimes start in the middle.",
        "start": 39.6,
        "end": 45.04
      },
      {
        "section": "step-5",
        "text": "Recall it again later without looking. Extend the passage after the current part becomes reliable.",
        "start": 45.39,
        "end": 51.07
      },
      {
        "section": "example",
        "text": "In the morning I open the window. Fresh air flows into the room. Then I begin my day.",
        "start": 51.42,
        "end": 57.1
      },
      {
        "section": "explanation",
        "text": "The three sentences form three practice units. Learn the first, then the second and their transition. Start a later attempt at “Fresh air …” as well.",
        "start": 57.45,
        "end": 66.25
      },
      {
        "section": "recall",
        "text": "Write the three sentences as accurately as you can from memory.",
        "start": 66.6,
        "end": 70.52
      },
      {
        "section": "transfer",
        "text": "Choose a short passage whose wording matters to you. Compare it with its source yourself; a paraphrase does not meet this particular goal.",
        "start": 70.87,
        "end": 78.55
      }
    ],
    "src": "/course-media/library/noah-text-verbatim-en-7eedf27414f3.m4a",
    "bytes": 975290,
    "sha256": "7eedf27414f321f8ea2c3ae02d7b39fdc0eb10321aea5df623f572ef4cb8625a",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "fr",
    "duration": 101.68170833333333,
    "cues": [
      {
        "section": "title",
        "text": "Pratiquer le rappel actif",
        "start": 0.0,
        "end": 6.813833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment pratiquer le rappel actif."
      },
      {
        "section": "purpose",
        "text": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi ce que tu peux rappeler toi-même de ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations.",
        "start": 8.313833,
        "end": 20.866124,
        "spokenText": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi deux choses : ce que tu peux rappeler toi-même, et ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations."
      },
      {
        "section": "limit",
        "text": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs.",
        "start": 22.366125,
        "end": 33.786042,
        "spokenText": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs."
      },
      {
        "section": "step-0",
        "text": "Choisis une petite quantité d’information que tu comprends.",
        "start": 35.286041,
        "end": 37.593666,
        "spokenText": "Choisis une petite quantité d’information que tu comprends."
      },
      {
        "section": "step-1",
        "text": "Pose une question précise à laquelle le contenu permet de répondre.",
        "start": 39.093667,
        "end": 41.837417,
        "spokenText": "Pose une question précise à laquelle le contenu permet de répondre."
      },
      {
        "section": "step-2",
        "text": "Écarte la source et réponds avant de vérifier.",
        "start": 43.337416,
        "end": 45.70375,
        "spokenText": "Écarte la source et réponds avant de vérifier."
      },
      {
        "section": "step-3",
        "text": "Compare avec l’original. Corrige les éléments manquants ou erronés.",
        "start": 47.20375,
        "end": 50.74875,
        "spokenText": "Compare avec l’original. Corrige les éléments manquants ou erronés."
      },
      {
        "section": "step-4",
        "text": "Cache la réponse et essaie de la rappeler à nouveau.",
        "start": 52.24875,
        "end": 54.37075,
        "spokenText": "Cache la réponse et essaie de la rappeler à nouveau."
      },
      {
        "section": "step-5",
        "text": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable.",
        "start": 55.870749,
        "end": 61.083874,
        "spokenText": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable."
      },
      {
        "section": "example",
        "text": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement.",
        "start": 62.583875,
        "end": 72.938541,
        "spokenText": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement."
      },
      {
        "section": "explanation",
        "text": "Lis et comprends d’abord la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels.",
        "start": 74.438542,
        "end": 85.32925,
        "spokenText": "Commence par lire et comprendre la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels."
      },
      {
        "section": "recall",
        "text": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder.",
        "start": 86.829249,
        "end": 91.229041,
        "spokenText": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder."
      },
      {
        "section": "transfer",
        "text": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement.",
        "start": 92.729041,
        "end": 101.573291,
        "spokenText": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement."
      }
    ],
    "src": "/course-media/library/atta-active-recall-fr-ddece107fbe1.m4a",
    "bytes": 1197799,
    "sha256": "ddece107fbe10af7d3c3a1376279cfe472a45f1244fcc8e8b8d7d68956c91afb",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "fr",
    "duration": 112.8115,
    "cues": [
      {
        "section": "title",
        "text": "Choisir entre des démarches proches",
        "start": 0.0,
        "end": 6.893833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment choisir entre des démarches proches."
      },
      {
        "section": "purpose",
        "text": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application.",
        "start": 8.393833,
        "end": 16.436416,
        "spokenText": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures.",
        "start": 17.936416,
        "end": 29.415916,
        "spokenText": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures."
      },
      {
        "section": "step-0",
        "text": "Comprends d’abord chaque démarche séparément.",
        "start": 30.915917,
        "end": 32.822625,
        "spokenText": "Comprends d’abord chaque démarche séparément."
      },
      {
        "section": "step-1",
        "text": "Mélange ensuite quelques types d’exercices proches.",
        "start": 34.322625,
        "end": 36.753166,
        "spokenText": "Mélange ensuite quelques types d’exercices proches."
      },
      {
        "section": "step-2",
        "text": "Avant de répondre, identifie le type et explique ton choix.",
        "start": 38.253167,
        "end": 41.42125,
        "spokenText": "Avant de répondre, identifie le type et explique ton choix."
      },
      {
        "section": "step-3",
        "text": "Résous l’exercice et vérifie séparément ton choix et ton résultat.",
        "start": 42.92125,
        "end": 48.658625,
        "spokenText": "Fais le calcul. Vérifie ensuite deux choses séparément : ton choix de méthode et ton résultat."
      },
      {
        "section": "step-4",
        "text": "Retravaille les erreurs, puis reviens aux exercices mélangés.",
        "start": 50.158625,
        "end": 53.290333,
        "spokenText": "Retravaille les erreurs, puis reviens aux exercices mélangés."
      },
      {
        "section": "example",
        "text": "Rectangle : aire = longueur × largeur. Triangle : aire = base × hauteur correspondante ÷ 2. Un rectangle de 4 cm sur 3 cm a une aire de 12 cm². Un triangle de base 4 cm et de hauteur correspondante 3 cm a une aire de 6 cm².",
        "start": 54.790333,
        "end": 75.789,
        "spokenText": "Pour un rectangle, multiplie la longueur par la largeur. Un rectangle de quatre centimètres sur trois centimètres a donc une aire de douze centimètres carrés. Pour un triangle, multiplie la base par la hauteur correspondante. Divise ensuite ce résultat par deux. Avec une base de quatre centimètres et une hauteur de trois centimètres, le calcul donne six centimètres carrés."
      },
      {
        "section": "explanation",
        "text": "Des nombres identiques n’impliquent pas le même calcul. La figure détermine la règle : le triangle demande le facteur un demi. Dans un mélange d’exercices, il faut identifier le type avant d’appliquer la règle.",
        "start": 76.589,
        "end": 90.088917,
        "spokenText": "Des nombres identiques ne donnent pas forcément le même calcul. La figure détermine la règle. Pour le triangle, il faut diviser le produit par deux. Dans un mélange d’exercices, commence par identifier le type de figure avant d’appliquer la règle."
      },
      {
        "section": "recall",
        "text": "Exercice A : triangle de base 6 cm et de hauteur correspondante 4 cm. Exercice B : rectangle de longueur 6 cm et de largeur 4 cm. Donne la règle et l’aire de chaque figure.",
        "start": 91.588916,
        "end": 104.535041,
        "spokenText": "Exercice A. Un triangle de base six centimètres et de hauteur correspondante quatre centimètres. Exercice B. Un rectangle de longueur six centimètres et de largeur quatre centimètres. Donne la règle et l’aire de chaque figure."
      },
      {
        "section": "transfer",
        "text": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution.",
        "start": 106.035042,
        "end": 112.4695,
        "spokenText": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution."
      }
    ],
    "src": "/course-media/library/atta-interleaved-practice-fr-0e3210e09310.m4a",
    "bytes": 1378113,
    "sha256": "0e3210e09310709c27feca4361c518d0bc144c6c16a09adcc2648c110a742e70",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "fr",
    "duration": 89.24141666666667,
    "cues": [
      {
        "section": "title",
        "text": "Relier le vocabulaire à des mots-clés",
        "start": 0.0,
        "end": 7.293875,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier le vocabulaire à des mots-clés."
      },
      {
        "section": "purpose",
        "text": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image, puis vérifie le mot à apprendre.",
        "start": 8.793875,
        "end": 18.122625,
        "spokenText": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image. Puis vérifie le mot à apprendre."
      },
      {
        "section": "limit",
        "text": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase.",
        "start": 19.622625,
        "end": 28.554375,
        "spokenText": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase."
      },
      {
        "section": "step-0",
        "text": "Vérifie le sens et la prononciation correcte du nouveau mot.",
        "start": 30.054375,
        "end": 33.2555,
        "spokenText": "Vérifie le sens et la prononciation correcte du nouveau mot."
      },
      {
        "section": "step-1",
        "text": "Cherche un mot connu au son proche.",
        "start": 34.7555,
        "end": 36.385959,
        "spokenText": "Cherche un mot connu au son proche."
      },
      {
        "section": "step-2",
        "text": "Imagine un lien clair entre ce mot-clé et le sens.",
        "start": 37.885959,
        "end": 40.683625,
        "spokenText": "Imagine un lien clair entre ce mot-clé et le sens."
      },
      {
        "section": "step-3",
        "text": "Retrouve le sens à partir du mot, puis le mot à partir du sens.",
        "start": 42.183626,
        "end": 45.710501,
        "spokenText": "Retrouve le sens à partir du mot, puis le mot à partir du sens."
      },
      {
        "section": "step-4",
        "text": "Vérifie la prononciation, l’orthographe et une phrase d’exemple.",
        "start": 47.2105,
        "end": 50.765959,
        "spokenText": "Vérifie la prononciation, l’orthographe et une phrase d’exemple."
      },
      {
        "section": "example",
        "text": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne.",
        "start": 52.265959,
        "end": 58.640042,
        "spokenText": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne."
      },
      {
        "section": "explanation",
        "text": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell.",
        "start": 59.040042,
        "end": 69.726042,
        "spokenText": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell."
      },
      {
        "section": "recall",
        "text": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire.",
        "start": 71.226042,
        "end": 76.658876,
        "spokenText": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire."
      },
      {
        "section": "transfer",
        "text": "Essaie avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct.",
        "start": 78.158875,
        "end": 89.112125,
        "spokenText": "Fais un essai avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct."
      }
    ],
    "src": "/course-media/library/atta-keyword-method-fr-44b4e625534b.m4a",
    "bytes": 1054724,
    "sha256": "44b4e625534b8171464160075d73bfe93eda70310691c1f0fd4c97dc5670388f",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "fr",
    "duration": 96.283,
    "cues": [
      {
        "section": "title",
        "text": "Retenir les mots longs",
        "start": 0.0,
        "end": 6.493833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir les mots longs."
      },
      {
        "section": "purpose",
        "text": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe.",
        "start": 6.513833,
        "end": 14.756875,
        "spokenText": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe."
      },
      {
        "section": "limit",
        "text": "Les éléments de sens ne correspondent pas toujours aux syllabes prononcées. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler.",
        "start": 16.256875,
        "end": 28.21925,
        "spokenText": "Découper un mot pour comprendre son sens ne revient pas toujours à le découper de la même façon à l’oral. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler."
      },
      {
        "section": "step-0",
        "text": "Clarifie le sens du mot entier.",
        "start": 29.71925,
        "end": 31.306,
        "spokenText": "Clarifie le sens du mot entier."
      },
      {
        "section": "step-1",
        "text": "Repère des éléments connus et explique leur rôle.",
        "start": 32.806,
        "end": 35.175333,
        "spokenText": "Repère des éléments connus et explique leur rôle."
      },
      {
        "section": "step-2",
        "text": "Observe les changements d’orthographe et les éléments de liaison.",
        "start": 35.695333,
        "end": 38.517166,
        "spokenText": "Observe les changements d’orthographe et les éléments de liaison."
      },
      {
        "section": "step-3",
        "text": "Prononce les parties lentement, puis le mot entier avec fluidité. Les frontières syllabiques peuvent être différentes.",
        "start": 40.017167,
        "end": 46.453834,
        "spokenText": "Dis chaque partie lentement. Ensuite, dis le mot entier de façon naturelle. Le découpage à l’oral peut être différent."
      },
      {
        "section": "step-4",
        "text": "Cache le modèle, écris le mot entier et explique-le.",
        "start": 47.953833,
        "end": 50.802958,
        "spokenText": "Cache le modèle, écris le mot entier et explique-le."
      },
      {
        "section": "step-5",
        "text": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot.",
        "start": 52.302958,
        "end": 57.351083,
        "spokenText": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot."
      },
      {
        "section": "example",
        "text": "incompréhensible",
        "start": 58.851083,
        "end": 60.60575,
        "spokenText": "Exemple : incompréhensible."
      },
      {
        "section": "explanation",
        "text": "in | compréhensible : ce qui ne peut pas être compris. Le préfixe in- apporte ici la négation. « Compréhensible » est lié au verbe comprendre. Ce découpage aide à saisir le sens ; il ne constitue pas une transcription de la prononciation.",
        "start": 62.10575,
        "end": 78.792041,
        "spokenText": "Le mot incompréhensible signifie : ce qui ne peut pas être compris. On sépare le préfixe in et le mot compréhensible. Le préfixe in apporte ici la négation. Compréhensible est lié au verbe comprendre. Ce découpage aide à saisir le sens. Il ne constitue pas une transcription de la prononciation."
      },
      {
        "section": "recall",
        "text": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité.",
        "start": 80.292042,
        "end": 85.819417,
        "spokenText": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité."
      },
      {
        "section": "transfer",
        "text": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue.",
        "start": 87.319417,
        "end": 95.843,
        "spokenText": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue."
      }
    ],
    "src": "/course-media/library/atta-long-words-fr-2de8e978df12.m4a",
    "bytes": 1143049,
    "sha256": "2de8e978df12f304696c8f6951dbf56c6e492cb67224fe58439f953fa4d7e9d5",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "fr",
    "duration": 100.47416666666666,
    "cues": [
      {
        "section": "title",
        "text": "Former des groupes cohérents",
        "start": 0.0,
        "end": 6.653833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment former des groupes cohérents."
      },
      {
        "section": "purpose",
        "text": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel.",
        "start": 8.153833,
        "end": 16.425791,
        "spokenText": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel."
      },
      {
        "section": "limit",
        "text": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi.",
        "start": 17.925791,
        "end": 27.862458,
        "spokenText": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi."
      },
      {
        "section": "step-0",
        "text": "Précise ton objectif : le contenu, son ordre ou les deux.",
        "start": 29.362458,
        "end": 32.812166,
        "spokenText": "Précise ton objectif : le contenu, son ordre ou les deux."
      },
      {
        "section": "step-1",
        "text": "Cherche des caractéristiques communes ou des relations.",
        "start": 34.312167,
        "end": 36.626417,
        "spokenText": "Cherche des caractéristiques communes ou des relations."
      },
      {
        "section": "step-2",
        "text": "Crée quelques groupes faciles à parcourir avec des titres informatifs.",
        "start": 38.126416,
        "end": 40.914333,
        "spokenText": "Crée quelques groupes faciles à parcourir avec des titres informatifs."
      },
      {
        "section": "step-3",
        "text": "Explique pourquoi chaque élément appartient à son groupe.",
        "start": 42.414333,
        "end": 44.639125,
        "spokenText": "Explique pourquoi chaque élément appartient à son groupe."
      },
      {
        "section": "step-4",
        "text": "Cache la source. Rappelle d’abord les groupes, puis leur contenu.",
        "start": 46.139125,
        "end": 50.734375,
        "spokenText": "Cache la source. Ensuite, rappelle d’abord les groupes, puis leur contenu."
      },
      {
        "section": "step-5",
        "text": "Compare avec l’original, corrige les omissions et réessaie plus tard.",
        "start": 52.234374,
        "end": 55.896333,
        "spokenText": "Compare avec l’original, corrige les omissions et réessaie plus tard."
      },
      {
        "section": "example",
        "text": "Pomme · marteau · chemise · poire · scie · veste · banane · pince · pantalon",
        "start": 57.396333,
        "end": 66.334042,
        "spokenText": "Une pomme. Un marteau. Une chemise. Une poire. Une scie. Une veste. Une banane. Une pince. Un pantalon."
      },
      {
        "section": "explanation",
        "text": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial.",
        "start": 67.834042,
        "end": 82.184708,
        "spokenText": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial."
      },
      {
        "section": "recall",
        "text": "Rappelle les trois groupes et autant des neuf éléments que possible, sans regarder. L’ordre dans chaque groupe est libre.",
        "start": 83.684708,
        "end": 89.923374,
        "spokenText": "Rappelle les trois groupes et autant des neuf éléments que possible. Fais-le sans regarder la liste. L’ordre dans chaque groupe est libre."
      },
      {
        "section": "transfer",
        "text": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie le contenu complet, pas seulement les titres.",
        "start": 91.423375,
        "end": 100.205958,
        "spokenText": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie tout le contenu. Ne te limite pas aux titres."
      }
    ],
    "src": "/course-media/library/atta-meaningful-groups-fr-1d9d44b1dade.m4a",
    "bytes": 1149714,
    "sha256": "1d9d44b1dade6cb9f3874ec4986f296db2e61b3b841622930b7ab5f6d627f5bf",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "fr",
    "duration": 88.46929166666666,
    "cues": [
      {
        "section": "title",
        "text": "Utiliser les lieux comme indices",
        "start": 0.0,
        "end": 7.453875,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment utiliser les lieux comme indices."
      },
      {
        "section": "purpose",
        "text": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver.",
        "start": 8.453875,
        "end": 17.458125,
        "spokenText": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte.",
        "start": 18.958125,
        "end": 28.0705,
        "spokenText": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte."
      },
      {
        "section": "step-0",
        "text": "Choisis un trajet familier avec des endroits clairement distincts.",
        "start": 29.5705,
        "end": 32.216292,
        "spokenText": "Choisis un trajet familier avec des endroits clairement distincts."
      },
      {
        "section": "step-1",
        "text": "Fixe leur ordre et répète le trajet sans contenu à apprendre.",
        "start": 33.716292,
        "end": 37.17225,
        "spokenText": "Fixe leur ordre. Répète ensuite le trajet sans contenu à apprendre."
      },
      {
        "section": "step-2",
        "text": "Associe un élément à chaque endroit par un événement imaginé marquant.",
        "start": 38.67225,
        "end": 41.616208,
        "spokenText": "Associe un élément à chaque endroit par un événement imaginé marquant."
      },
      {
        "section": "step-3",
        "text": "Parcours le trajet sans modèle et nomme les éléments.",
        "start": 43.116208,
        "end": 45.187875,
        "spokenText": "Parcours le trajet sans modèle et nomme les éléments."
      },
      {
        "section": "step-4",
        "text": "Compare ton rappel et améliore les lieux confus ou les images peu efficaces.",
        "start": 46.687875,
        "end": 52.770666,
        "spokenText": "Vérifie les éléments retrouvés avec la liste initiale. Améliore ensuite les lieux confus ou les images peu efficaces."
      },
      {
        "section": "example",
        "text": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie.",
        "start": 54.270667,
        "end": 60.886375,
        "spokenText": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie."
      },
      {
        "section": "explanation",
        "text": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage.",
        "start": 61.306375,
        "end": 72.620375,
        "spokenText": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage."
      },
      {
        "section": "recall",
        "text": "Visite mentalement les trois endroits. Écris l’élément associé à chacun.",
        "start": 74.120375,
        "end": 77.863583,
        "spokenText": "Visite mentalement les trois endroits. Puis écris l’élément associé à chacun."
      },
      {
        "section": "transfer",
        "text": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement.",
        "start": 79.363583,
        "end": 88.119875,
        "spokenText": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement."
      }
    ],
    "src": "/course-media/library/atta-method-of-loci-fr-73ef82b88ccc.m4a",
    "bytes": 1063853,
    "sha256": "73ef82b88ccc28d19abdb5644d6cfcd845f537b12ee719f5120162dfd7a7c2db",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "fr",
    "duration": 97.784125,
    "cues": [
      {
        "section": "title",
        "text": "Transformer les nombres en images",
        "start": 0.0,
        "end": 7.053833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment transformer les nombres en images."
      },
      {
        "section": "purpose",
        "text": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre.",
        "start": 8.553833,
        "end": 15.716708,
        "spokenText": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances.",
        "start": 17.216709,
        "end": 29.936334,
        "spokenText": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances."
      },
      {
        "section": "step-0",
        "text": "Apprends d’abord quelques correspondances fixes entre chiffres et sons.",
        "start": 31.436333,
        "end": 34.505083,
        "spokenText": "Apprends d’abord quelques correspondances fixes entre chiffres et sons."
      },
      {
        "section": "step-1",
        "text": "Lis les sons dans l’ordre des chiffres.",
        "start": 36.005083,
        "end": 37.824291,
        "spokenText": "Lis les sons, dans l’ordre des chiffres."
      },
      {
        "section": "step-2",
        "text": "Ajoute des voyelles pour former un mot concret.",
        "start": 39.324292,
        "end": 41.398,
        "spokenText": "Ajoute des voyelles pour former un mot concret."
      },
      {
        "section": "step-3",
        "text": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires.",
        "start": 42.898,
        "end": 47.0505,
        "spokenText": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires."
      },
      {
        "section": "step-4",
        "text": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons.",
        "start": 48.5505,
        "end": 51.705917,
        "spokenText": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons."
      },
      {
        "section": "example",
        "text": "1 → t/d ; 2 → n. Le nombre 12 peut devenir l’image d’une tonne de sable : t + n.",
        "start": 53.205917,
        "end": 65.57825,
        "spokenText": "Pour le chiffre un, utilise le premier son de tapis ou de dos. Pour le chiffre deux, utilise le premier son de nez. Pour douze, imagine une tonne de sable. Dans tonne, tu retrouves le son initial de tapis, puis celui de nez."
      },
      {
        "section": "explanation",
        "text": "La voyelle ne compte pas ici. Dans tonne, les deux lettres n représentent un seul son consonantique. Au retour, t donne 1 et n donne 2 : tu retrouves 12. Ce sont les sons qui comptent, pas simplement les lettres écrites.",
        "start": 66.23825,
        "end": 81.119625,
        "spokenText": "Dans cet exercice, les voyelles ne comptent pas. Le mot tonne s’écrit avec deux lettres identiques au milieu, mais elles représentent un seul son. Le premier son consonantique code un. Le second code deux. Tu retrouves douze. On compte les sons, pas le nombre de lettres."
      },
      {
        "section": "recall",
        "text": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées.",
        "start": 82.619625,
        "end": 87.470959,
        "spokenText": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées."
      },
      {
        "section": "transfer",
        "text": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Vérifie que chaque image te ramène exactement au nombre voulu.",
        "start": 88.970958,
        "end": 97.515625,
        "spokenText": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Assure-toi que chaque image te ramène exactement au nombre voulu."
      }
    ],
    "src": "/course-media/library/atta-number-images-fr-296996b784bd.m4a",
    "bytes": 1163657,
    "sha256": "296996b784bd404b0e47994c32ac33b548b8dbca243e12b0b2d60f75514984e3",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "fr",
    "duration": 108.339625,
    "cues": [
      {
        "section": "title",
        "text": "Expliquer soi-même les relations",
        "start": 0.0,
        "end": 6.973833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment expliquer soi-même les relations."
      },
      {
        "section": "purpose",
        "text": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture.",
        "start": 7.933833,
        "end": 16.498,
        "spokenText": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture."
      },
      {
        "section": "limit",
        "text": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification.",
        "start": 17.998,
        "end": 30.176708,
        "spokenText": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification."
      },
      {
        "section": "step-0",
        "text": "Choisis une relation limitée que tu veux comprendre.",
        "start": 31.676709,
        "end": 33.894209,
        "spokenText": "Choisis une relation limitée que tu veux comprendre."
      },
      {
        "section": "step-1",
        "text": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions.",
        "start": 35.394208,
        "end": 40.410416,
        "spokenText": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions."
      },
      {
        "section": "step-2",
        "text": "Formule une explication sans copier la source.",
        "start": 41.910417,
        "end": 45.468584,
        "spokenText": "Maintenant, explique avec tes propres mots. Ne copie pas la source."
      },
      {
        "section": "step-3",
        "text": "Compare avec le raisonnement original. Distingue les faits établis des suppositions.",
        "start": 46.968584,
        "end": 51.260792,
        "spokenText": "Compare avec le raisonnement original. Distingue les faits établis des suppositions."
      },
      {
        "section": "step-4",
        "text": "Corrige les lacunes et applique ton explication à un exemple similaire.",
        "start": 52.760791,
        "end": 56.118125,
        "spokenText": "Corrige les lacunes et applique ton explication à un exemple similaire."
      },
      {
        "section": "step-5",
        "text": "Explique de nouveau la relation plus tard, sans regarder.",
        "start": 57.618125,
        "end": 60.224833,
        "spokenText": "Explique de nouveau la relation plus tard, sans regarder."
      },
      {
        "section": "example",
        "text": "Trois quarts valent six huitièmes : 3/4 = 6/8. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique.",
        "start": 61.724834,
        "end": 74.810917,
        "spokenText": "Trois quarts valent six huitièmes : trois quarts sont égaux à six huitièmes. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique."
      },
      {
        "section": "explanation",
        "text": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi 2/3 et 4/6 représentent la même proportion.",
        "start": 75.370917,
        "end": 88.395917,
        "spokenText": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi deux tiers et quatre sixièmes représentent la même proportion."
      },
      {
        "section": "recall",
        "text": "Explique sans modèle pourquoi 3/4 et 6/8 sont égaux. Applique ensuite ton raisonnement à 2/3 et 4/6.",
        "start": 89.895917,
        "end": 96.104083,
        "spokenText": "Explique sans modèle pourquoi trois quarts et six huitièmes sont égaux. Applique ensuite ton raisonnement à deux tiers et quatre sixièmes."
      },
      {
        "section": "transfer",
        "text": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain.",
        "start": 97.604083,
        "end": 108.019625,
        "spokenText": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain."
      }
    ],
    "src": "/course-media/library/atta-self-explanation-fr-9f2b3edf5ee5.m4a",
    "bytes": 1307825,
    "sha256": "9f2b3edf5ee594a7dfec4fb2dcab1eb2342335b3a2a17b2cc3e820acaddc91d1",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "fr",
    "duration": 123.93433333333333,
    "cues": [
      {
        "section": "title",
        "text": "Espacer les révisions",
        "start": 0.0,
        "end": 6.493833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment espacer les révisions."
      },
      {
        "section": "purpose",
        "text": "Répartis les tentatives de rappel dans le temps. Tu vérifies ainsi ce qui reste après une pause, plutôt que de répéter une réponse juste après l’avoir lue.",
        "start": 7.993833,
        "end": 19.0635,
        "spokenText": "Répartis les tentatives de rappel dans le temps. Après une pause, essaie de retrouver la réponse. Tu vérifies ainsi ce que tu as retenu. Répéter immédiatement une réponse que tu viens de lire ne suffit pas."
      },
      {
        "section": "limit",
        "text": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps.",
        "start": 20.5635,
        "end": 35.392959,
        "spokenText": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps."
      },
      {
        "section": "step-0",
        "text": "Apprends une information limitée et essaie de la rappeler une fois sans modèle.",
        "start": 36.892959,
        "end": 40.427751,
        "spokenText": "Apprends une information limitée et essaie de la rappeler une fois sans modèle."
      },
      {
        "section": "step-1",
        "text": "Prévois une autre tentative après un délai.",
        "start": 41.927751,
        "end": 43.736251,
        "spokenText": "Prévois une autre tentative après un délai."
      },
      {
        "section": "step-2",
        "text": "Essaie de répondre avant d’afficher la solution.",
        "start": 45.23625,
        "end": 47.309167,
        "spokenText": "Essaie de répondre avant d’afficher la solution."
      },
      {
        "section": "step-3",
        "text": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile.",
        "start": 48.809167,
        "end": 56.340792,
        "spokenText": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile."
      },
      {
        "section": "step-4",
        "text": "Lorsque le rappel devient fiable, l’intervalle peut augmenter.",
        "start": 57.840792,
        "end": 60.684834,
        "spokenText": "Lorsque le rappel devient fiable, l’intervalle peut augmenter."
      },
      {
        "section": "step-5",
        "text": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent.",
        "start": 62.184833,
        "end": 69.309417,
        "spokenText": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent."
      },
      {
        "section": "example",
        "text": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable.",
        "start": 70.809417,
        "end": 86.355375,
        "spokenText": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable."
      },
      {
        "section": "explanation",
        "text": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. L’erreur indique à Mira ce qu’elle doit retravailler et l’aide à adapter l’intervalle.",
        "start": 87.855375,
        "end": 100.006667,
        "spokenText": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. Grâce à son erreur, Mira sait ce qu’elle doit retravailler. Elle peut aussi adapter le délai avant son prochain essai."
      },
      {
        "section": "recall",
        "text": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?",
        "start": 101.506667,
        "end": 108.964084,
        "spokenText": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?"
      },
      {
        "section": "transfer",
        "text": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Terminer ce cours ne crée pas de nouvelles cartes de révision.",
        "start": 110.464084,
        "end": 123.847542,
        "spokenText": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Ce cours ne crée aucune nouvelle carte de révision quand tu le termines."
      }
    ],
    "src": "/course-media/library/atta-spaced-practice-fr-92876d6c7871.m4a",
    "bytes": 1496709,
    "sha256": "92876d6c7871f5712771d5d00edfae9803319a036506719bc1bb04cd67f5da70",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "fr",
    "duration": 113.109375,
    "cues": [
      {
        "section": "title",
        "text": "Retenir le sens d’un texte long",
        "start": 0.0,
        "end": 7.373833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir le sens d’un texte long."
      },
      {
        "section": "purpose",
        "text": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen.",
        "start": 8.873833,
        "end": 17.687125,
        "spokenText": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen."
      },
      {
        "section": "limit",
        "text": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage et allonge-le lorsque tu sais l’expliquer.",
        "start": 19.187125,
        "end": 31.62375,
        "spokenText": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage. Allonge ce passage quand tu peux en expliquer le sens."
      },
      {
        "section": "step-0",
        "text": "Lis un passage et clarifie les termes inconnus.",
        "start": 33.12375,
        "end": 36.328167,
        "spokenText": "Commence par lire un passage. Clarifie les termes inconnus."
      },
      {
        "section": "step-1",
        "text": "Découpe-le en idées et donne un titre court à chacune.",
        "start": 37.828167,
        "end": 41.168959,
        "spokenText": "Repère les idées du passage. Donne un titre court à chacune."
      },
      {
        "section": "step-2",
        "text": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?",
        "start": 42.668958,
        "end": 47.076292,
        "spokenText": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?"
      },
      {
        "section": "step-3",
        "text": "Cache le texte et réponds avec tes propres mots.",
        "start": 48.576292,
        "end": 50.609584,
        "spokenText": "Cache le texte et réponds avec tes propres mots."
      },
      {
        "section": "step-4",
        "text": "Compare avec l’original. Corrige les idées manquantes et les liens erronés.",
        "start": 52.109584,
        "end": 58.072459,
        "spokenText": "Compare ton rappel avec le texte original. Ajoute les idées manquantes. Corrige les erreurs dans les liens entre les idées."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard. Adapte l’intervalle à la qualité de ton rappel.",
        "start": 59.572459,
        "end": 64.132667,
        "spokenText": "Plus tard, recommence le rappel. Adapte le délai selon la qualité de ta réponse."
      },
      {
        "section": "example",
        "text": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. L’eau qui s’évapore par les feuilles contribue au refroidissement. Pour rester en bonne santé pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau et d’espace pour leurs racines.",
        "start": 65.632667,
        "end": 82.519084,
        "spokenText": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. Les feuilles rejettent de l’eau par évaporation. Cette évaporation contribue au refroidissement. Pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau. Leurs racines ont aussi besoin d’espace pour rester en bonne santé."
      },
      {
        "section": "explanation",
        "text": "Trois parties : l’action (planter des arbres), les effets (ombre et évaporation) et les conditions (eau et espace pour les racines). Ce plan conserve les liens entre les idées.",
        "start": 84.019084,
        "end": 98.097792,
        "spokenText": "On distingue trois parties. Premièrement, l’action : planter des arbres. Deuxièmement, les effets : l’ombre et l’évaporation. Troisièmement, les conditions : de l’eau et de l’espace pour les racines. Ce plan conserve les liens entre les idées."
      },
      {
        "section": "recall",
        "text": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions.",
        "start": 99.597792,
        "end": 103.518625,
        "spokenText": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions."
      },
      {
        "section": "transfer",
        "text": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage.",
        "start": 105.018625,
        "end": 112.669375,
        "spokenText": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage."
      }
    ],
    "src": "/course-media/library/atta-text-meaning-fr-f5f5215b6dc1.m4a",
    "bytes": 1318296,
    "sha256": "f5f5215b6dc18e210f29f3a2e3cbb1bb8716433f903aa4b9924d0d6a4dceb0cc",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "fr",
    "duration": 91.67316666666666,
    "cues": [
      {
        "section": "title",
        "text": "Apprendre un texte mot pour mot",
        "start": 0.0,
        "end": 6.893833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment apprendre un texte mot pour mot."
      },
      {
        "section": "purpose",
        "text": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi.",
        "start": 8.393833,
        "end": 15.293166,
        "spokenText": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi."
      },
      {
        "section": "limit",
        "text": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots.",
        "start": 16.793166,
        "end": 25.455666,
        "spokenText": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots."
      },
      {
        "section": "step-0",
        "text": "Comprends le texte et choisis un court passage cohérent.",
        "start": 26.955667,
        "end": 29.415125,
        "spokenText": "Comprends le texte et choisis un court passage cohérent."
      },
      {
        "section": "step-1",
        "text": "Lis-le attentivement et prononce-le clairement une fois.",
        "start": 30.915125,
        "end": 35.87825,
        "spokenText": "Commence par lire le passage attentivement. Lis ensuite le passage à voix haute, une seule fois."
      },
      {
        "section": "step-2",
        "text": "Cache-le, puis récite-le ou écris-le de mémoire.",
        "start": 37.37825,
        "end": 40.32725,
        "spokenText": "Cache-le, puis récite-le ou écris-le de mémoire."
      },
      {
        "section": "step-3",
        "text": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts.",
        "start": 41.82725,
        "end": 45.87925,
        "spokenText": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts."
      },
      {
        "section": "step-4",
        "text": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu.",
        "start": 47.37925,
        "end": 52.11725,
        "spokenText": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable.",
        "start": 53.617249,
        "end": 58.015749,
        "spokenText": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable."
      },
      {
        "section": "example",
        "text": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée.",
        "start": 59.515749,
        "end": 65.288666,
        "spokenText": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée."
      },
      {
        "section": "explanation",
        "text": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Lors d’un autre essai, commence aussi par « L’air frais… ».",
        "start": 66.788666,
        "end": 76.647583,
        "spokenText": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Au prochain essai, commence aussi par les mots : l’air frais."
      },
      {
        "section": "recall",
        "text": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible.",
        "start": 78.147583,
        "end": 82.322833,
        "spokenText": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible."
      },
      {
        "section": "transfer",
        "text": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis.",
        "start": 83.822833,
        "end": 91.363833,
        "spokenText": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis."
      }
    ],
    "src": "/course-media/library/atta-text-verbatim-fr-eb40d6c328f2.m4a",
    "bytes": 1053339,
    "sha256": "eb40d6c328f2360f75cee3f9275595e5e2225b6e5bc3c41cbb1600ea8dbd8241",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "story-method",
    "coach": "lin",
    "language": "en",
    "duration": 90.5492970521542,
    "cues": [
      {
        "start": 0.0,
        "end": 1.6718367346938776,
        "text": "Welcome to ANITEW."
      },
      {
        "start": 2.221859410430839,
        "end": 5.019863945578232,
        "text": "I am an AI-generated learning coach."
      },
      {
        "start": 5.36984126984127,
        "end": 7.842766439909296,
        "text": "Today we will explore the story method."
      },
      {
        "start": 8.192743764172334,
        "end": 14.589841269841267,
        "text": "The story method is a memory technique: you connect separate pieces of information in a single story."
      },
      {
        "start": 14.939818594104306,
        "end": 20.29201814058957,
        "text": "It can help you remember a sequence, such as a shopping list or the main points of a talk."
      },
      {
        "start": 20.641995464852606,
        "end": 23.59092970521542,
        "text": "It does not replace understanding the material."
      },
      {
        "start": 23.940907029478456,
        "end": 29.850385487528342,
        "text": "In this course, you will first learn the idea, see an example, and then try the method yourself."
      },
      {
        "start": 30.20036281179138,
        "end": 33.86911564625849,
        "text": "Your goal is to recall three words in the correct order."
      },
      {
        "start": 34.21909297052153,
        "end": 38.21292517006802,
        "text": "Our example is: key, lemon, bicycle."
      },
      {
        "start": 38.562902494331055,
        "end": 42.161995464852595,
        "text": "First, imagine a giant key squeezing a lemon."
      },
      {
        "start": 42.51197278911563,
        "end": 46.83088435374148,
        "text": "The lemon juice splashes onto a bicycle and makes its wheels turn."
      },
      {
        "start": 47.18086167800452,
        "end": 52.7768707482993,
        "text": "One action connects the first word to the second, and another connects the second to the third."
      },
      {
        "start": 53.12684807256234,
        "end": 56.23832199546483,
        "text": "The unusual story is simply a memory aid."
      },
      {
        "start": 56.58829931972787,
        "end": 60.10612244897957,
        "text": "What matters is imagining the actions clearly for yourself."
      },
      {
        "start": 60.456099773242606,
        "end": 62.61555555555553,
        "text": "Now the pictures will disappear."
      },
      {
        "start": 62.96553287981857,
        "end": 66.56462585034011,
        "text": "Pause here and name the three words in the correct order."
      },
      {
        "start": 66.91460317460314,
        "end": 69.6313378684807,
        "text": "When you are ready, reveal the answer."
      },
      {
        "start": 69.98131519274374,
        "end": 73.81260770975054,
        "text": "The words were: key, lemon, bicycle."
      },
      {
        "start": 74.16258503401357,
        "end": 78.63242630385484,
        "text": "If you missed a word, look at its connection again and have another try."
      },
      {
        "start": 78.98240362811788,
        "end": 85.13569160997729,
        "text": "Finally, make up your own story with three different words and recall them without looking."
      },
      {
        "start": 85.48566893424032,
        "end": 90.19931972789112,
        "text": "You can also read the entire course and do every exercise at your own pace."
      }
    ],
    "src": "/course-media/library/lin-story-method-en-25fcfa006adf.m4a",
    "bytes": 1008633,
    "sha256": "25fcfa006adf33ca61bcc48a1fe67b0762d0cc89f70c3ffdaaa331b13ba5ddb6",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "en",
    "duration": 94.01160997732427,
    "cues": [
      {
        "section": "title",
        "text": "Active recall",
        "start": 0.0,
        "end": 4.857324,
        "spokenText": "Welcome to ANITEW. Today we will explore active recall."
      },
      {
        "section": "purpose",
        "text": "Try to retrieve information without looking at its source. This shows what you can bring to mind and what needs more work. Use it for facts, concepts and relationships.",
        "start": 5.407347,
        "end": 15.717007
      },
      {
        "section": "limit",
        "text": "Recognising an answer while reading it does not mean you can retrieve it yourself. A failed attempt is not a final verdict: check and understand the correct answer, then try again. Repeated guessing without feedback can reinforce errors.",
        "start": 16.066984,
        "end": 29.906077
      },
      {
        "section": "step-0",
        "text": "Choose a small piece of information you understand.",
        "start": 30.256054,
        "end": 33.448798
      },
      {
        "section": "step-1",
        "text": "Ask a clear question that the material answers.",
        "start": 33.798776,
        "end": 37.154059
      },
      {
        "section": "step-2",
        "text": "Put the source away and answer before checking.",
        "start": 37.504036,
        "end": 40.302041
      },
      {
        "section": "step-3",
        "text": "Compare with the original. Correct missing or mistaken parts.",
        "start": 40.652018,
        "end": 45.04059
      },
      {
        "section": "step-4",
        "text": "Hide the answer and try retrieving it again.",
        "start": 45.390567,
        "end": 48.107302
      },
      {
        "section": "step-5",
        "text": "Test yourself later as well. Immediate repetition may feel easy without showing lasting retention.",
        "start": 48.457279,
        "end": 54.529297
      },
      {
        "section": "example",
        "text": "Question: Why can evaporating water cool a surface?\nAnswer: Evaporation requires energy. That energy is taken from the surface and its surroundings as heat.",
        "start": 54.879274,
        "end": 65.757823
      },
      {
        "section": "explanation",
        "text": "Read and understand the answer first. Then hide it and answer the question yourself. “Water cools” alone does not explain the relationship: the energy requirement and heat transfer matter.",
        "start": 66.1078,
        "end": 76.74254
      },
      {
        "section": "recall",
        "text": "Why can evaporating water cool a surface? Explain without looking.",
        "start": 77.092517,
        "end": 81.562358
      },
      {
        "section": "transfer",
        "text": "Write a specific question about your own material. Answer without looking, compare afterwards, then try again later. ANITEW also uses retrieval attempts in its training sessions.",
        "start": 81.912336,
        "end": 93.661633
      }
    ],
    "src": "/course-media/library/lin-active-recall-en-804d529ba784.m4a",
    "bytes": 1094464,
    "sha256": "804d529ba7847366f3c800ec9f231ae48125e34c260590ccf56a45085579aa14",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "en",
    "duration": 98.71197278911565,
    "cues": [
      {
        "section": "title",
        "text": "Choose between related approaches",
        "start": 0.0,
        "end": 5.971882,
        "spokenText": "Welcome to ANITEW. Today we will explore how to choose between related approaches."
      },
      {
        "section": "purpose",
        "text": "Mix related types of tasks and choose the appropriate approach yourself. This practises selecting a method as well as applying it.",
        "start": 6.521905,
        "end": 13.801361
      },
      {
        "section": "limit",
        "text": "First learn new approaches through clear examples. Random topic switching or multitasking is different. Benefits depend on the material and your prior knowledge.",
        "start": 14.151338,
        "end": 23.50898
      },
      {
        "section": "step-0",
        "text": "Understand each approach separately first.",
        "start": 23.858957,
        "end": 26.494422
      },
      {
        "section": "step-1",
        "text": "Then mix a few related task types.",
        "start": 26.844399,
        "end": 29.479864
      },
      {
        "section": "step-2",
        "text": "Before answering, identify the type and explain your choice.",
        "start": 29.829841,
        "end": 34.380952
      },
      {
        "section": "step-3",
        "text": "Solve the task and check your choice and result separately.",
        "start": 34.73093,
        "end": 38.399683
      },
      {
        "section": "step-4",
        "text": "Work on errors specifically, then return to mixed practice.",
        "start": 38.74966,
        "end": 42.987302
      },
      {
        "section": "example",
        "text": "Rectangle: area = length × width. Triangle: area = base × corresponding height ÷ 2. A rectangle 4 cm long and 3 cm wide has an area of 12 cm². A triangle with base 4 cm and corresponding height 3 cm has an area of 6 cm².",
        "start": 43.337279,
        "end": 64.374558
      },
      {
        "section": "explanation",
        "text": "Identical numbers do not imply identical calculations. The shape determines the rule: the triangle needs the factor one half. Mixed tasks require recognising the type before applying a rule.",
        "start": 64.724535,
        "end": 76.473832
      },
      {
        "section": "recall",
        "text": "Task A: a triangle with base 6 cm and corresponding height 4 cm. Task B: a rectangle 6 cm long and 4 cm wide. Give the rule and area for each.",
        "start": 76.82381,
        "end": 90.419093
      },
      {
        "section": "transfer",
        "text": "Choose two or three related task types you have already studied. Mix them and explain which approach fits before solving each one.",
        "start": 90.76907,
        "end": 98.361995
      }
    ],
    "src": "/course-media/library/lin-interleaved-practice-en-64959ef67edd.m4a",
    "bytes": 1177802,
    "sha256": "64959ef67edd4b80f8dd23f5fc4d5202a36c48728d51c3ef40d53a16481721c2",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "en",
    "duration": 88.33265306122449,
    "cues": [
      {
        "section": "title",
        "text": "Connect vocabulary through keywords",
        "start": 0.0,
        "end": 5.971882,
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect vocabulary through keywords."
      },
      {
        "section": "purpose",
        "text": "A familiar word with a similar sound can provide a bridge to a foreign word’s meaning. Connect the keyword and the meaning in an image, then check the actual word.",
        "start": 6.521905,
        "end": 15.879546
      },
      {
        "section": "limit",
        "text": "A similar sound is not the correct pronunciation. Some words offer no useful keyword. Check pronunciation, spelling and use in a sentence separately.",
        "start": 16.229524,
        "end": 25.668435
      },
      {
        "section": "step-0",
        "text": "Check the new word’s meaning and correct pronunciation.",
        "start": 26.018413,
        "end": 29.768435
      },
      {
        "section": "step-1",
        "text": "Find a familiar word with a similar sound.",
        "start": 30.118413,
        "end": 32.997687
      },
      {
        "section": "step-2",
        "text": "Imagine a clear connection between that keyword and the meaning.",
        "start": 33.347664,
        "end": 36.621678
      },
      {
        "section": "step-3",
        "text": "Retrieve the meaning from the word, then the word from its meaning.",
        "start": 36.971655,
        "end": 41.209297
      },
      {
        "section": "step-4",
        "text": "Check the original pronunciation, spelling and an example sentence.",
        "start": 41.559274,
        "end": 45.878186
      },
      {
        "section": "example",
        "text": "French: pain = bread. Example: Je mange du pain. = I eat bread.",
        "start": 46.228163,
        "end": 54.064898
      },
      {
        "section": "explanation",
        "text": "The English word “pan” can be a rough sound cue: imagine bread leaping out of a pan. French pain has a nasal vowel and is not pronounced like English pan or pain. The cue is a memory bridge, not a pronunciation model.",
        "start": 54.414875,
        "end": 69.449796
      },
      {
        "section": "recall",
        "text": "Which French word means bread? Write the word, its meaning and the example sentence from memory.",
        "start": 69.799773,
        "end": 76.35941
      },
      {
        "section": "transfer",
        "text": "Try a word you actually need. Test the reverse direction too: can you retrieve the foreign form from its meaning? If the keyword confuses you, change the bridge or use direct retrieval.",
        "start": 76.709388,
        "end": 87.982676
      }
    ],
    "src": "/course-media/library/lin-keyword-method-en-fef5963f6548.m4a",
    "bytes": 1009107,
    "sha256": "fef5963f65482f1be9d87a93f47b55c1bd337f2bac17e5554d0a00ff44a61b7f",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "en",
    "duration": 86.53478458049887,
    "cues": [
      {
        "section": "title",
        "text": "Remember long words",
        "start": 0.0,
        "end": 5.577143,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember long words."
      },
      {
        "section": "purpose",
        "text": "Break a long word into meaningful parts, put them together again and practise its meaning, pronunciation and spelling.",
        "start": 6.127166,
        "end": 13.325351
      },
      {
        "section": "limit",
        "text": "Meaningful parts are not always spoken syllables. Some technical terms are unfamiliar throughout. Check their meaning and pronunciation before practising.",
        "start": 13.675329,
        "end": 23.26517
      },
      {
        "section": "step-0",
        "text": "Clarify the meaning of the whole word.",
        "start": 23.615147,
        "end": 26.006803
      },
      {
        "section": "step-1",
        "text": "Identify familiar parts and explain what they contribute.",
        "start": 26.35678,
        "end": 29.955873
      },
      {
        "section": "step-2",
        "text": "Notice spelling changes and connecting elements.",
        "start": 30.30585,
        "end": 33.498594
      },
      {
        "section": "step-3",
        "text": "Say the parts slowly, then say the whole word fluently. Syllable boundaries may differ from meaning boundaries.",
        "start": 33.848571,
        "end": 41.441497
      },
      {
        "section": "step-4",
        "text": "Hide the example, write the whole word and explain it.",
        "start": 41.791474,
        "end": 45.541497
      },
      {
        "section": "step-5",
        "text": "Check spelling and meaning. Practise uncertain parts, then put the whole word together again.",
        "start": 45.891474,
        "end": 52.207302
      },
      {
        "section": "example",
        "text": "unpredictability",
        "start": 52.557279,
        "end": 54.147846
      },
      {
        "section": "explanation",
        "text": "un | predict | ability: the quality of being difficult or impossible to predict. The final e of “predictable” does not remain in “unpredictability”. These are useful meaning units, not a pronunciation guide.",
        "start": 54.497823,
        "end": 69.648844
      },
      {
        "section": "recall",
        "text": "Write the complete word from memory. Then explain its meaning aloud and say it fluently.",
        "start": 69.998821,
        "end": 75.838639
      },
      {
        "section": "transfer",
        "text": "Choose a long word relevant to your life. Find meaningful parts, then practise the whole word. Use the word formation and pronunciation rules of its language.",
        "start": 76.188617,
        "end": 86.184807
      }
    ],
    "src": "/course-media/library/lin-long-words-en-5a7b9d6c7c81.m4a",
    "bytes": 972017,
    "sha256": "5a7b9d6c7c81a91f61d3debb74b224743066122bac1f8559a00802a3ed31dc80",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "en",
    "duration": 97.68036281179138,
    "cues": [
      {
        "section": "title",
        "text": "Build meaningful groups",
        "start": 0.0,
        "end": 5.495873,
        "spokenText": "Welcome to ANITEW. Today we will explore how to build meaningful groups."
      },
      {
        "section": "purpose",
        "text": "Organise individual pieces of information into meaningful groups. A useful structure can help you see the material clearly and search for it systematically during recall.",
        "start": 6.045896,
        "end": 15.554467
      },
      {
        "section": "limit",
        "text": "Grouping alone does not guarantee complete recall. The groups must make sense to you; a heading does not explain unfamiliar technical terms. If the original order matters, practise that separately.",
        "start": 15.904444,
        "end": 27.502812
      },
      {
        "section": "step-0",
        "text": "Clarify your goal: the content, its order, or both.",
        "start": 27.852789,
        "end": 32.32263
      },
      {
        "section": "step-1",
        "text": "Look for shared features or relationships.",
        "start": 32.672608,
        "end": 35.470612
      },
      {
        "section": "step-2",
        "text": "Create a few manageable groups with informative headings.",
        "start": 35.82059,
        "end": 39.094603
      },
      {
        "section": "step-3",
        "text": "Explain why each item belongs in its group.",
        "start": 39.44458,
        "end": 42.393515
      },
      {
        "section": "step-4",
        "text": "Hide the source. Recall the groups first, then their contents.",
        "start": 42.743492,
        "end": 47.132063
      },
      {
        "section": "step-5",
        "text": "Compare with the original, correct missing items and try again later.",
        "start": 47.482041,
        "end": 52.358231
      },
      {
        "section": "example",
        "text": "Apple · hammer · shirt · pear · saw · jacket · banana · pliers · trousers",
        "start": 52.708209,
        "end": 60.544943
      },
      {
        "section": "explanation",
        "text": "One possible structure: fruit (apple, pear, banana), tools (hammer, saw, pliers), clothing (shirt, jacket, trousers). The headings provide search cues. This exercise asks you to remember all nine items; their original order is not the learning goal.",
        "start": 60.894921,
        "end": 79.285125
      },
      {
        "section": "recall",
        "text": "Recall the three groups and as many of the nine items as possible without looking. The order within a group is up to you.",
        "start": 79.635102,
        "end": 86.508209
      },
      {
        "section": "transfer",
        "text": "Organise your own passage by ideas or a list by meaningful categories. Do not invent groups just to reach a particular number. Check the full content as well as the headings.",
        "start": 86.858186,
        "end": 97.330385
      }
    ],
    "src": "/course-media/library/lin-meaningful-groups-en-1b4d803fc74c.m4a",
    "bytes": 1123354,
    "sha256": "1b4d803fc74cd60728ede88d8027be462a98ffff3e47634392414ef9ebf318cd",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "en",
    "duration": 83.92086167800454,
    "cues": [
      {
        "section": "title",
        "text": "Use places as memory cues",
        "start": 0.0,
        "end": 6.215692,
        "spokenText": "Welcome to ANITEW. Today we will explore how to use places as memory cues."
      },
      {
        "section": "purpose",
        "text": "In the method of loci, you place imagined content at fixed locations along a familiar route. Walking the route in your mind provides cues for retrieving it.",
        "start": 6.765714,
        "end": 16.204626
      },
      {
        "section": "limit",
        "text": "Learn a stable route first. Similar images at the same location can be confused. Locations support structure and order, not automatically exact wording.",
        "start": 16.554603,
        "end": 25.993515
      },
      {
        "section": "step-0",
        "text": "Choose a familiar route with clearly distinct locations.",
        "start": 26.343492,
        "end": 29.617506
      },
      {
        "section": "step-1",
        "text": "Fix their order and rehearse the route without learning material.",
        "start": 29.967483,
        "end": 33.566576
      },
      {
        "section": "step-2",
        "text": "Connect one item to each location through a vivid imagined event.",
        "start": 33.916553,
        "end": 38.386395
      },
      {
        "section": "step-3",
        "text": "Walk the route without looking and name the items.",
        "start": 38.736372,
        "end": 41.685306
      },
      {
        "section": "step-4",
        "text": "Compare your recall and improve confusing locations or weak images.",
        "start": 42.035283,
        "end": 46.272925
      },
      {
        "section": "example",
        "text": "Example route: front door → shoe rack → kitchen table. Items: bread → soap → candle.",
        "start": 46.622902,
        "end": 54.622177
      },
      {
        "section": "explanation",
        "text": "A giant loaf blocks the front door. The shoe rack overflows with soap foam. A candle glows on the kitchen table. This is only an example route; use a genuinely familiar route for your own learning.",
        "start": 54.972154,
        "end": 67.847619
      },
      {
        "section": "recall",
        "text": "Mentally visit the three locations. Write the item associated with each location.",
        "start": 68.197596,
        "end": 73.712336
      },
      {
        "section": "transfer",
        "text": "Use the app’s existing memory palace to create a familiar route or use an available one. Start with a few locations and check that you can clearly distinguish them.",
        "start": 74.062313,
        "end": 83.570884
      }
    ],
    "src": "/course-media/library/lin-method-of-loci-en-b20c15e753e9.m4a",
    "bytes": 970846,
    "sha256": "b20c15e753e97d9c828d58d1876dac2cd9ff6f9efec2756dced007f45914d826",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "en",
    "duration": 81.84267573696145,
    "cues": [
      {
        "section": "title",
        "text": "Turn numbers into images",
        "start": 0.0,
        "end": 5.820952,
        "spokenText": "Welcome to ANITEW. Today we will explore how to turn numbers into images."
      },
      {
        "section": "purpose",
        "text": "The Major System assigns consonant sounds to digits. Use them to form a word and imagine an image that can be decoded back into the number.",
        "start": 6.370975,
        "end": 14.370249
      },
      {
        "section": "limit",
        "text": "Learn the mappings first. An image that cannot be decoded reliably does not help exact number recall. This introduction uses two digits; the existing Major lessons teach further mappings.",
        "start": 14.720227,
        "end": 26.550794
      },
      {
        "section": "step-0",
        "text": "Learn a few fixed digit-to-sound pairs first.",
        "start": 26.900771,
        "end": 29.780045
      },
      {
        "section": "step-1",
        "text": "Read the sounds in the order of the digits.",
        "start": 30.130023,
        "end": 32.684218
      },
      {
        "section": "step-2",
        "text": "Add vowels to form a concrete word.",
        "start": 33.034195,
        "end": 35.50712
      },
      {
        "section": "step-3",
        "text": "Check whether the word contains additional consonant sounds that would encode extra digits.",
        "start": 35.857098,
        "end": 41.128027
      },
      {
        "section": "step-4",
        "text": "Retrieve the word from the image and decode its sounds back into the number.",
        "start": 41.478005,
        "end": 45.471837
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. The number 12 can become an image of a tin: t + n.",
        "start": 45.821814,
        "end": 53.577279
      },
      {
        "section": "explanation",
        "text": "The vowel does not count here. In the reverse direction, t gives 1 and n gives 2, recovering 12. The sound pattern matters, not merely the written letters.",
        "start": 53.927256,
        "end": 65.444354
      },
      {
        "section": "recall",
        "text": "Which number does the image of a tin encode? Explain the reverse path through the two consonant sounds.",
        "start": 65.794331,
        "end": 71.55288
      },
      {
        "section": "transfer",
        "text": "Practise further fixed mappings in the existing Major lessons before tackling longer numbers. Check that every image you create decodes to the exact intended number.",
        "start": 71.902857,
        "end": 81.492698
      }
    ],
    "src": "/course-media/library/lin-number-images-en-ff7d88938de4.m4a",
    "bytes": 960937,
    "sha256": "ff7d88938de444c1bb3d51dc688d6b4d3e90542eeeb19bc79328ed07b4fe21c5",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "en",
    "duration": 100.48997732426304,
    "cues": [
      {
        "section": "title",
        "text": "Explain relationships yourself",
        "start": 0.0,
        "end": 5.739683,
        "spokenText": "Welcome to ANITEW. Today we will explore how to explain relationships yourself."
      },
      {
        "section": "purpose",
        "text": "Explain in your own words why a step makes sense or how two statements relate. This can reveal gaps in understanding that are easy to miss while reading.",
        "start": 6.289705,
        "end": 15.159728
      },
      {
        "section": "limit",
        "text": "A fluent explanation can still be wrong. Check it against a reliable source and acknowledge uncertainty. This method supports practice; it does not replace subject knowledge or checking your explanation.",
        "start": 15.509705,
        "end": 26.620454
      },
      {
        "section": "step-0",
        "text": "Choose a manageable relationship you want to understand.",
        "start": 26.970431,
        "end": 30.000635
      },
      {
        "section": "step-1",
        "text": "Ask why the step follows, what stays the same and what would change under different conditions.",
        "start": 30.350612,
        "end": 35.865351
      },
      {
        "section": "step-2",
        "text": "Formulate an explanation without copying the source.",
        "start": 36.215329,
        "end": 39.489342
      },
      {
        "section": "step-3",
        "text": "Compare it with the original reasoning. Separate established facts from guesses.",
        "start": 39.83932,
        "end": 45.02898
      },
      {
        "section": "step-4",
        "text": "Correct gaps and apply your explanation to a similar example.",
        "start": 45.378957,
        "end": 49.535329
      },
      {
        "section": "step-5",
        "text": "Explain the relationship again later without looking.",
        "start": 49.885306,
        "end": 53.15932
      },
      {
        "section": "example",
        "text": "Three quarters equals six eighths: 3/4 = 6/8. Halving each of four equal parts creates eight equal parts. The three selected quarters now consist of six eighths. The selected amount stays the same.",
        "start": 53.509297,
        "end": 66.628571
      },
      {
        "section": "explanation",
        "text": "“Multiply the top and bottom by two” describes a rule. Halving the equal parts explains why the value does not change. To transfer the idea, consider why 2/3 and 4/6 describe the same proportion.",
        "start": 66.978549,
        "end": 79.691474
      },
      {
        "section": "recall",
        "text": "Explain without looking why 3/4 and 6/8 are equal. Then apply your reasoning to 2/3 and 4/6.",
        "start": 80.041451,
        "end": 86.752018
      },
      {
        "section": "transfer",
        "text": "Choose a step in your learning material and explain why it holds. Find a similar example and check your explanation with it. If you cannot verify the reasoning reliably, record the open question instead of pretending to be certain.",
        "start": 87.101995,
        "end": 100.14
      }
    ],
    "src": "/course-media/library/lin-self-explanation-en-5b714dc8adf0.m4a",
    "bytes": 1201255,
    "sha256": "5b714dc8adf0b4568a0a5fd5d12ec3deb09ea0c929daf0adbd7bb2112bce3f94",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "en",
    "duration": 110.17269841269841,
    "cues": [
      {
        "section": "title",
        "text": "Spaced practice",
        "start": 0.0,
        "end": 4.857324,
        "spokenText": "Welcome to ANITEW. Today we will explore spaced practice."
      },
      {
        "section": "purpose",
        "text": "Spread retrieval attempts over time. This tests retention after a delay rather than simply repeating an answer immediately after reading it.",
        "start": 5.407347,
        "end": 13.9639
      },
      {
        "section": "limit",
        "text": "No single interval suits every person and topic. Difficulty, prior knowledge and the desired retention period matter. This short exercise explains the approach; lasting retention can only be checked with later attempts.",
        "start": 14.313878,
        "end": 27.827891
      },
      {
        "section": "step-0",
        "text": "Learn a manageable piece of information and retrieve it once without looking.",
        "start": 28.177868,
        "end": 33.135329
      },
      {
        "section": "step-1",
        "text": "Plan another retrieval attempt after a delay.",
        "start": 33.485306,
        "end": 36.67805
      },
      {
        "section": "step-2",
        "text": "Try answering before you reveal the solution.",
        "start": 37.028027,
        "end": 39.826032
      },
      {
        "section": "step-3",
        "text": "After an error, clarify the meaning, correct it and retrieve again. Shorten the next interval if retrieval was too difficult.",
        "start": 40.176009,
        "end": 49.127302
      },
      {
        "section": "step-4",
        "text": "As retrieval becomes reliable, the next interval can increase.",
        "start": 49.477279,
        "end": 53.94712
      },
      {
        "section": "step-5",
        "text": "ANITEW already schedules reviews for stored training items. Follow the due reviews instead of keeping a competing schedule.",
        "start": 54.297098,
        "end": 61.414014
      },
      {
        "section": "example",
        "text": "Mira learns a new concept and explains it without looking. After a break she tries again and finds a gap. She compares with the correct explanation, fixes the gap and schedules the next attempt sooner. Only after reliable retrieval does she increase the interval.",
        "start": 61.763991,
        "end": 76.880181
      },
      {
        "section": "explanation",
        "text": "The delay and the retrieval attempt matter. Reading ten times in a row cannot replace a later retrieval attempt. The error tells Mira what to revisit and helps her adjust the interval.",
        "start": 77.230159,
        "end": 87.621088
      },
      {
        "section": "recall",
        "text": "Describe Mira’s approach: what does she do before checking? How does she respond to the gap? When can she increase the interval?",
        "start": 87.971066,
        "end": 96.759819
      },
      {
        "section": "transfer",
        "text": "Use the due reviews for your stored training items. For material outside the app, plan a later self-test and adjust the interval to actual retrieval. Completing this reading course does not create new review cards.",
        "start": 97.109796,
        "end": 109.822721
      }
    ],
    "src": "/course-media/library/lin-spaced-practice-en-5968a72de0f4.m4a",
    "bytes": 1303959,
    "sha256": "5968a72de0f4b7b57dc98d6deabd4f77113a193dde57f8cd4e9758870099991d",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "en",
    "duration": 92.01469387755103,
    "cues": [
      {
        "section": "title",
        "text": "Remember the meaning of long texts",
        "start": 0.0,
        "end": 5.971882,
        "spokenText": "Welcome to ANITEW. Today we will explore how to remember the meaning of long texts."
      },
      {
        "section": "purpose",
        "text": "Learn to recall the ideas and relationships in a text without looking. Use this for factual reading, presentations and exam preparation.",
        "start": 6.521905,
        "end": 15.310658
      },
      {
        "section": "limit",
        "text": "A summary does not preserve every detail. Practise exact numbers or wording separately when needed. Start with a short passage and increase its length after you can explain it.",
        "start": 15.660635,
        "end": 25.819365
      },
      {
        "section": "step-0",
        "text": "Read a passage and clarify unfamiliar terms.",
        "start": 26.169342,
        "end": 29.443356
      },
      {
        "section": "step-1",
        "text": "Group it by ideas and give each group a short heading.",
        "start": 29.793333,
        "end": 33.311156
      },
      {
        "section": "step-2",
        "text": "Ask a question for each part: what happens, why, and with what result?",
        "start": 33.661134,
        "end": 38.699864
      },
      {
        "section": "step-3",
        "text": "Hide the source and answer in your own words.",
        "start": 39.049841,
        "end": 42.161315
      },
      {
        "section": "step-4",
        "text": "Compare with the original. Correct missing ideas and mistaken connections.",
        "start": 42.511293,
        "end": 47.468753
      },
      {
        "section": "step-5",
        "text": "Recall it again later. Adjust the interval to how reliably you remember.",
        "start": 47.81873,
        "end": 53.08966
      },
      {
        "section": "example",
        "text": "A town plants trees beside a busy road. Their crowns provide shade. Water evaporates through the leaves and contributes to cooling. To remain healthy during dry weather, the trees need enough water and room for their roots.",
        "start": 53.439637,
        "end": 67.034921
      },
      {
        "section": "explanation",
        "text": "Three groups: action (planting trees), effects (shade and evaporation), and requirements (water and root space). The outline preserves their relationship.",
        "start": 67.384898,
        "end": 77.381088
      },
      {
        "section": "recall",
        "text": "Without looking, explain the action, how it works and what it requires.",
        "start": 77.731066,
        "end": 82.525986
      },
      {
        "section": "transfer",
        "text": "Choose a short factual text of your own. Write three guiding questions, put the text away and answer them. Gradually increase the length.",
        "start": 82.875964,
        "end": 91.664717
      }
    ],
    "src": "/course-media/library/lin-text-meaning-en-9fa5efb411ef.m4a",
    "bytes": 1063506,
    "sha256": "9fa5efb411ef151f6a3a5d4eb8e6e8411b4cfb9b99739630326ea4d611a3c572",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "en",
    "duration": 80.4627664399093,
    "cues": [
      {
        "section": "title",
        "text": "Learn a text word for word",
        "start": 0.0,
        "end": 5.890612,
        "spokenText": "Welcome to ANITEW. Today we will explore how to learn a text word for word."
      },
      {
        "section": "purpose",
        "text": "Practise exact wording for a poem, definition or short speech. Small words and their order matter too.",
        "start": 6.440635,
        "end": 13.87102
      },
      {
        "section": "limit",
        "text": "Exact recall does not prove understanding. Clarify the meaning first. Mental images may support the order of ideas but cannot replace practice of the actual wording.",
        "start": 14.220998,
        "end": 24.774467
      },
      {
        "section": "step-0",
        "text": "Understand the text and choose a short meaningful passage.",
        "start": 25.124444,
        "end": 28.317188
      },
      {
        "section": "step-1",
        "text": "Read it carefully and say it clearly once.",
        "start": 28.667166,
        "end": 31.778639
      },
      {
        "section": "step-2",
        "text": "Hide it and say or write it from memory.",
        "start": 32.128617,
        "end": 34.764082
      },
      {
        "section": "step-3",
        "text": "Compare word for word. Correct omissions, changes in order and added words.",
        "start": 35.114059,
        "end": 41.023537
      },
      {
        "section": "step-4",
        "text": "Practise the next passage, then the transition between them. Sometimes start in the middle.",
        "start": 41.373515,
        "end": 46.725714
      },
      {
        "section": "step-5",
        "text": "Recall it again later without looking. Extend the passage after the current part becomes reliable.",
        "start": 47.075692,
        "end": 52.98517
      },
      {
        "section": "example",
        "text": "In the morning I open the window. Fresh air flows into the room. Then I begin my day.",
        "start": 53.335147,
        "end": 59.244626
      },
      {
        "section": "explanation",
        "text": "The three sentences form three practice units. Learn the first, then the second and their transition. Start a later attempt at “Fresh air …” as well.",
        "start": 59.594603,
        "end": 68.313696
      },
      {
        "section": "recall",
        "text": "Write the three sentences as accurately as you can from memory.",
        "start": 68.663673,
        "end": 72.332426
      },
      {
        "section": "transfer",
        "text": "Choose a short passage whose wording matters to you. Compare it with its source yourself; a paraphrase does not meet this particular goal.",
        "start": 72.682404,
        "end": 80.112789
      }
    ],
    "src": "/course-media/library/lin-text-verbatim-en-a3cceceef625.m4a",
    "bytes": 930889,
    "sha256": "a3cceceef625a6a933e397512fabfa3b4a5c0aa4f9b9416d57034e56b4611369",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "story-method",
    "coach": "lin",
    "language": "fr",
    "duration": 97.26000000000002,
    "cues": [
      {
        "start": 0.0,
        "end": 1.44,
        "text": "Bienvenue sur ANITEW.",
        "spokenText": "Bienvenue sur ANITEW."
      },
      {
        "start": 2.44,
        "end": 5.8,
        "text": "Je suis un coach pédagogique créé par intelligence artificielle.",
        "spokenText": "Je suis un coach pédagogique créé par intelligence artificielle."
      },
      {
        "start": 6.42,
        "end": 9.3,
        "text": "Aujourd'hui, nous allons découvrir la méthode des histoires.",
        "spokenText": "Aujourd'hui, nous allons découvrir la méthode des histoires."
      },
      {
        "start": 10.8,
        "end": 17.04,
        "text": "La méthode des histoires est une technique de mémorisation : elle relie plusieurs informations dans une même histoire.",
        "spokenText": "La méthode des histoires est une technique de mémorisation. Elle relie plusieurs informations dans une même histoire."
      },
      {
        "start": 18.54,
        "end": 24.7,
        "text": "Elle peut aider à retenir un ordre, par exemple une liste de courses ou les points principaux d'un exposé.",
        "spokenText": "Elle peut aider à retenir un ordre. Par exemple une liste de courses ou les points principaux d'un exposé."
      },
      {
        "start": 26.2,
        "end": 28.599999999999998,
        "text": "Elle ne remplace pas la compréhension du contenu.",
        "spokenText": "Elle ne remplace pas la compréhension du contenu."
      },
      {
        "start": 30.099999999999998,
        "end": 35.94,
        "text": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même.",
        "spokenText": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même."
      },
      {
        "start": 36.72,
        "end": 39.36,
        "text": "Ton objectif : retrouver trois mots dans le bon ordre.",
        "spokenText": "Ton objectif est de retrouver trois mots dans le bon ordre."
      },
      {
        "start": 40.86,
        "end": 44.38,
        "text": "Voici notre exemple : clé, citron, vélo.",
        "spokenText": "Voici notre exemple. clé, citron, vélo."
      },
      {
        "start": 45.88,
        "end": 49.24,
        "text": "Imagine d'abord une clé géante qui presse un citron.",
        "spokenText": "Imagine d'abord une clé géante qui presse un citron."
      },
      {
        "start": 50.74,
        "end": 53.940000000000005,
        "text": "Le jus de citron éclabousse un vélo et fait tourner ses roues.",
        "spokenText": "Le jus de citron éclabousse un vélo et fait tourner ses roues."
      },
      {
        "start": 55.440000000000005,
        "end": 60.00000000000001,
        "text": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième.",
        "spokenText": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième."
      },
      {
        "start": 60.620000000000005,
        "end": 63.42,
        "text": "Cette histoire inhabituelle sert simplement d'aide-mémoire.",
        "spokenText": "Cette histoire inhabituelle sert simplement d'aide-mémoire."
      },
      {
        "start": 63.800000000000004,
        "end": 66.92,
        "text": "L'essentiel est de te représenter clairement les actions.",
        "spokenText": "L'essentiel est de te représenter clairement les actions."
      },
      {
        "start": 68.42,
        "end": 71.14,
        "text": "Les images vont maintenant disparaître.",
        "spokenText": "Les images vont maintenant disparaître."
      },
      {
        "start": 71.64,
        "end": 74.36,
        "text": "Fais une pause et retrouve les trois mots dans le bon ordre.",
        "spokenText": "Fais une pause et retrouve les trois mots dans le bon ordre."
      },
      {
        "start": 74.9,
        "end": 77.38000000000001,
        "text": "Quand tu es prêt, affiche la réponse.",
        "spokenText": "Quand tu es prêt, affiche la réponse."
      },
      {
        "start": 78.88000000000001,
        "end": 81.92000000000002,
        "text": "Les mots étaient : clé, citron, vélo.",
        "spokenText": "Les mots étaient : clé, citron, vélo."
      },
      {
        "start": 82.48000000000002,
        "end": 86.48000000000002,
        "text": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau.",
        "spokenText": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau."
      },
      {
        "start": 87.98000000000002,
        "end": 93.10000000000002,
        "text": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder.",
        "spokenText": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder."
      },
      {
        "start": 94.06000000000002,
        "end": 97.26000000000002,
        "text": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme.",
        "spokenText": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme."
      }
    ],
    "src": "/course-media/library/lin-story-method-fr-bf746af30ab6.m4a",
    "bytes": 941063,
    "sha256": "bf746af30ab6a8fbba1caec59dd680e03c2767ba6719ed9d67ec89d9eedf5882",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "fr",
    "duration": 106.44245833333333,
    "cues": [
      {
        "section": "title",
        "text": "Pratiquer le rappel actif",
        "start": 0.0,
        "end": 4.88,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment pratiquer le rappel actif."
      },
      {
        "section": "purpose",
        "text": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi ce que tu peux rappeler toi-même de ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations.",
        "start": 6.38,
        "end": 18.38,
        "spokenText": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi deux choses : ce que tu peux rappeler toi-même, et ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations."
      },
      {
        "section": "limit",
        "text": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs.",
        "start": 19.88,
        "end": 32.12,
        "spokenText": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs."
      },
      {
        "section": "step-0",
        "text": "Choisis une petite quantité d’information que tu comprends.",
        "start": 33.62,
        "end": 36.9,
        "spokenText": "Choisis une petite quantité d’information que tu comprends."
      },
      {
        "section": "step-1",
        "text": "Pose une question précise à laquelle le contenu permet de répondre.",
        "start": 38.4,
        "end": 41.92,
        "spokenText": "Pose une question précise à laquelle le contenu permet de répondre."
      },
      {
        "section": "step-2",
        "text": "Écarte la source et réponds avant de vérifier.",
        "start": 43.42,
        "end": 45.82,
        "spokenText": "Écarte la source et réponds avant de vérifier."
      },
      {
        "section": "step-3",
        "text": "Compare avec l’original. Corrige les éléments manquants ou erronés.",
        "start": 47.32,
        "end": 51.32,
        "spokenText": "Compare avec l’original. Corrige les éléments manquants ou erronés."
      },
      {
        "section": "step-4",
        "text": "Cache la réponse et essaie de la rappeler à nouveau.",
        "start": 52.82,
        "end": 55.38,
        "spokenText": "Cache la réponse et essaie de la rappeler à nouveau."
      },
      {
        "section": "step-5",
        "text": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable.",
        "start": 56.88,
        "end": 63.2,
        "spokenText": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable."
      },
      {
        "section": "example",
        "text": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement.",
        "start": 64.7,
        "end": 76.14,
        "spokenText": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement."
      },
      {
        "section": "explanation",
        "text": "Lis et comprends d’abord la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels.",
        "start": 77.64,
        "end": 88.44,
        "spokenText": "Commence par lire et comprendre la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels."
      },
      {
        "section": "recall",
        "text": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder.",
        "start": 89.94,
        "end": 95.14,
        "spokenText": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder."
      },
      {
        "section": "transfer",
        "text": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement.",
        "start": 96.64,
        "end": 106.44245833333333,
        "spokenText": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement."
      }
    ],
    "src": "/course-media/library/lin-active-recall-fr-4f03a6e8ab57.m4a",
    "bytes": 1120262,
    "sha256": "4f03a6e8ab57e01560e284d96a648b8a01fb7129568de1d1e10ded8b52fae0b0",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "fr",
    "duration": 108.92,
    "cues": [
      {
        "section": "title",
        "text": "Choisir entre des démarches proches",
        "start": 0.0,
        "end": 4.96,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment choisir entre des démarches proches."
      },
      {
        "section": "purpose",
        "text": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application.",
        "start": 6.46,
        "end": 13.74,
        "spokenText": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures.",
        "start": 15.24,
        "end": 25.8,
        "spokenText": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures."
      },
      {
        "section": "step-0",
        "text": "Comprends d’abord chaque démarche séparément.",
        "start": 27.3,
        "end": 29.7,
        "spokenText": "Comprends d’abord chaque démarche séparément."
      },
      {
        "section": "step-1",
        "text": "Mélange ensuite quelques types d’exercices proches.",
        "start": 31.2,
        "end": 34.24,
        "spokenText": "Mélange ensuite quelques types d’exercices proches."
      },
      {
        "section": "step-2",
        "text": "Avant de répondre, identifie le type et explique ton choix.",
        "start": 35.74,
        "end": 39.42,
        "spokenText": "Avant de répondre, identifie le type et explique ton choix."
      },
      {
        "section": "step-3",
        "text": "Résous l’exercice et vérifie séparément ton choix et ton résultat.",
        "start": 40.92,
        "end": 46.6,
        "spokenText": "Fais le calcul. Vérifie ensuite deux choses séparément : ton choix de méthode et ton résultat."
      },
      {
        "section": "step-4",
        "text": "Retravaille les erreurs, puis reviens aux exercices mélangés.",
        "start": 48.1,
        "end": 51.46,
        "spokenText": "Retravaille les erreurs, puis reviens aux exercices mélangés."
      },
      {
        "section": "example",
        "text": "Rectangle : aire = longueur × largeur. Triangle : aire = base × hauteur correspondante ÷ 2. Un rectangle de 4 cm sur 3 cm a une aire de 12 cm². Un triangle de base 4 cm et de hauteur correspondante 3 cm a une aire de 6 cm².",
        "start": 52.96,
        "end": 73.12,
        "spokenText": "Pour un rectangle, multiplie la longueur par la largeur. Un rectangle de quatre centimètres sur trois centimètres a donc une aire de douze centimètres carrés. Pour un triangle, multiplie la base par la hauteur correspondante. Divise ensuite ce résultat par deux. Avec une base de quatre centimètres et une hauteur de trois centimètres, le calcul donne six centimètres carrés."
      },
      {
        "section": "explanation",
        "text": "Des nombres identiques n’impliquent pas le même calcul. La figure détermine la règle : le triangle demande le facteur un demi. Dans un mélange d’exercices, il faut identifier le type avant d’appliquer la règle.",
        "start": 73.92,
        "end": 86.8,
        "spokenText": "Des nombres identiques ne donnent pas forcément le même calcul. La figure détermine la règle. Pour le triangle, il faut diviser le produit par deux. Dans un mélange d’exercices, commence par identifier le type de figure avant d’appliquer la règle."
      },
      {
        "section": "recall",
        "text": "Exercice A : triangle de base 6 cm et de hauteur correspondante 4 cm. Exercice B : rectangle de longueur 6 cm et de largeur 4 cm. Donne la règle et l’aire de chaque figure.",
        "start": 88.3,
        "end": 100.78,
        "spokenText": "Exercice A. Un triangle de base six centimètres et de hauteur correspondante quatre centimètres. Exercice B. Un rectangle de longueur six centimètres et de largeur quatre centimètres. Donne la règle et l’aire de chaque figure."
      },
      {
        "section": "transfer",
        "text": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution.",
        "start": 102.28,
        "end": 108.92,
        "spokenText": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution."
      }
    ],
    "src": "/course-media/library/lin-interleaved-practice-fr-817e6e5de9eb.m4a",
    "bytes": 1185391,
    "sha256": "817e6e5de9ebef9acc6891af6e47c24e39addf4213cf91a7dc372b84a580ca23",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "fr",
    "duration": 88.39933333333333,
    "cues": [
      {
        "section": "title",
        "text": "Relier le vocabulaire à des mots-clés",
        "start": 0.0,
        "end": 5.68,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier le vocabulaire à des mots-clés."
      },
      {
        "section": "purpose",
        "text": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image, puis vérifie le mot à apprendre.",
        "start": 7.18,
        "end": 15.66,
        "spokenText": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image. Puis vérifie le mot à apprendre."
      },
      {
        "section": "limit",
        "text": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase.",
        "start": 17.16,
        "end": 26.84,
        "spokenText": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase."
      },
      {
        "section": "step-0",
        "text": "Vérifie le sens et la prononciation correcte du nouveau mot.",
        "start": 28.34,
        "end": 32.18,
        "spokenText": "Vérifie le sens et la prononciation correcte du nouveau mot."
      },
      {
        "section": "step-1",
        "text": "Cherche un mot connu au son proche.",
        "start": 33.68,
        "end": 35.92,
        "spokenText": "Cherche un mot connu au son proche."
      },
      {
        "section": "step-2",
        "text": "Imagine un lien clair entre ce mot-clé et le sens.",
        "start": 37.42,
        "end": 40.38,
        "spokenText": "Imagine un lien clair entre ce mot-clé et le sens."
      },
      {
        "section": "step-3",
        "text": "Retrouve le sens à partir du mot, puis le mot à partir du sens.",
        "start": 41.88,
        "end": 45.800000000000004,
        "spokenText": "Retrouve le sens à partir du mot, puis le mot à partir du sens."
      },
      {
        "section": "step-4",
        "text": "Vérifie la prononciation, l’orthographe et une phrase d’exemple.",
        "start": 47.300000000000004,
        "end": 50.980000000000004,
        "spokenText": "Vérifie la prononciation, l’orthographe et une phrase d’exemple."
      },
      {
        "section": "example",
        "text": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne.",
        "start": 52.480000000000004,
        "end": 58.32000000000001,
        "spokenText": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne."
      },
      {
        "section": "explanation",
        "text": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell.",
        "start": 58.720000000000006,
        "end": 68.4,
        "spokenText": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell."
      },
      {
        "section": "recall",
        "text": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire.",
        "start": 69.9,
        "end": 75.42,
        "spokenText": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire."
      },
      {
        "section": "transfer",
        "text": "Essaie avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct.",
        "start": 76.92,
        "end": 88.39933333333333,
        "spokenText": "Fais un essai avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct."
      }
    ],
    "src": "/course-media/library/lin-keyword-method-fr-33a76ad1ceb8.m4a",
    "bytes": 924975,
    "sha256": "33a76ad1ceb8b8c7fc842dbd15c6742dd09c9e6995725cac450ec1d20b8daf7c",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "fr",
    "duration": 99.86,
    "cues": [
      {
        "section": "title",
        "text": "Retenir les mots longs",
        "start": 0.0,
        "end": 5.28,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir les mots longs."
      },
      {
        "section": "purpose",
        "text": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe.",
        "start": 5.3,
        "end": 13.54,
        "spokenText": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe."
      },
      {
        "section": "limit",
        "text": "Les éléments de sens ne correspondent pas toujours aux syllabes prononcées. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler.",
        "start": 15.04,
        "end": 25.68,
        "spokenText": "Découper un mot pour comprendre son sens ne revient pas toujours à le découper de la même façon à l’oral. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler."
      },
      {
        "section": "step-0",
        "text": "Clarifie le sens du mot entier.",
        "start": 27.18,
        "end": 29.66,
        "spokenText": "Clarifie le sens du mot entier."
      },
      {
        "section": "step-1",
        "text": "Repère des éléments connus et explique leur rôle.",
        "start": 31.16,
        "end": 33.96,
        "spokenText": "Repère des éléments connus et explique leur rôle."
      },
      {
        "section": "step-2",
        "text": "Observe les changements d’orthographe et les éléments de liaison.",
        "start": 34.480000000000004,
        "end": 37.68000000000001,
        "spokenText": "Observe les changements d’orthographe et les éléments de liaison."
      },
      {
        "section": "step-3",
        "text": "Prononce les parties lentement, puis le mot entier avec fluidité. Les frontières syllabiques peuvent être différentes.",
        "start": 39.18000000000001,
        "end": 46.540000000000006,
        "spokenText": "Dis chaque partie lentement. Ensuite, dis le mot entier de façon naturelle. Le découpage à l’oral peut être différent."
      },
      {
        "section": "step-4",
        "text": "Cache le modèle, écris le mot entier et explique-le.",
        "start": 48.040000000000006,
        "end": 51.160000000000004,
        "spokenText": "Cache le modèle, écris le mot entier et explique-le."
      },
      {
        "section": "step-5",
        "text": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot.",
        "start": 52.660000000000004,
        "end": 58.74,
        "spokenText": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot."
      },
      {
        "section": "example",
        "text": "incompréhensible",
        "start": 60.24,
        "end": 62.800000000000004,
        "spokenText": "Exemple : incompréhensible."
      },
      {
        "section": "explanation",
        "text": "in | compréhensible : ce qui ne peut pas être compris. Le préfixe in- apporte ici la négation. « Compréhensible » est lié au verbe comprendre. Ce découpage aide à saisir le sens ; il ne constitue pas une transcription de la prononciation.",
        "start": 64.30000000000001,
        "end": 81.9,
        "spokenText": "Le mot incompréhensible signifie : ce qui ne peut pas être compris. On sépare le préfixe in et le mot compréhensible. Le préfixe in apporte ici la négation. Compréhensible est lié au verbe comprendre. Ce découpage aide à saisir le sens. Il ne constitue pas une transcription de la prononciation."
      },
      {
        "section": "recall",
        "text": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité.",
        "start": 83.4,
        "end": 89.64,
        "spokenText": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité."
      },
      {
        "section": "transfer",
        "text": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue.",
        "start": 91.14,
        "end": 99.86,
        "spokenText": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue."
      }
    ],
    "src": "/course-media/library/lin-long-words-fr-4b4f04d99f9b.m4a",
    "bytes": 1065223,
    "sha256": "4b4f04d99f9b383907b831eeda0cf48b5c9ba94c9feac2db111f91ea2ce17df8",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "fr",
    "duration": 106.234625,
    "cues": [
      {
        "section": "title",
        "text": "Former des groupes cohérents",
        "start": 0.0,
        "end": 5.52,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment former des groupes cohérents."
      },
      {
        "section": "purpose",
        "text": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel.",
        "start": 7.02,
        "end": 15.5,
        "spokenText": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel."
      },
      {
        "section": "limit",
        "text": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi.",
        "start": 17.0,
        "end": 27.441208333333336,
        "spokenText": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi."
      },
      {
        "section": "step-0",
        "text": "Précise ton objectif : le contenu, son ordre ou les deux.",
        "start": 28.941208333333336,
        "end": 32.86120833333334,
        "spokenText": "Précise ton objectif : le contenu, son ordre ou les deux."
      },
      {
        "section": "step-1",
        "text": "Cherche des caractéristiques communes ou des relations.",
        "start": 34.36120833333334,
        "end": 37.40120833333334,
        "spokenText": "Cherche des caractéristiques communes ou des relations."
      },
      {
        "section": "step-2",
        "text": "Crée quelques groupes faciles à parcourir avec des titres informatifs.",
        "start": 38.90120833333334,
        "end": 42.10120833333334,
        "spokenText": "Crée quelques groupes faciles à parcourir avec des titres informatifs."
      },
      {
        "section": "step-3",
        "text": "Explique pourquoi chaque élément appartient à son groupe.",
        "start": 43.60120833333334,
        "end": 46.56120833333334,
        "spokenText": "Explique pourquoi chaque élément appartient à son groupe."
      },
      {
        "section": "step-4",
        "text": "Cache la source. Rappelle d’abord les groupes, puis leur contenu.",
        "start": 48.06120833333334,
        "end": 52.70120833333334,
        "spokenText": "Cache la source. Ensuite, rappelle d’abord les groupes, puis leur contenu."
      },
      {
        "section": "step-5",
        "text": "Compare avec l’original, corrige les omissions et réessaie plus tard.",
        "start": 54.20120833333334,
        "end": 58.76120833333334,
        "spokenText": "Compare avec l’original, corrige les omissions et réessaie plus tard."
      },
      {
        "section": "example",
        "text": "Pomme · marteau · chemise · poire · scie · veste · banane · pince · pantalon",
        "start": 60.26120833333334,
        "end": 68.58120833333334,
        "spokenText": "Une pomme. Un marteau. Une chemise. Une poire. Une scie. Une veste. Une banane. Une pince. Un pantalon."
      },
      {
        "section": "explanation",
        "text": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial.",
        "start": 70.08120833333334,
        "end": 85.554625,
        "spokenText": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial."
      },
      {
        "section": "recall",
        "text": "Rappelle les trois groupes et autant des neuf éléments que possible, sans regarder. L’ordre dans chaque groupe est libre.",
        "start": 87.054625,
        "end": 94.414625,
        "spokenText": "Rappelle les trois groupes et autant des neuf éléments que possible. Fais-le sans regarder la liste. L’ordre dans chaque groupe est libre."
      },
      {
        "section": "transfer",
        "text": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie le contenu complet, pas seulement les titres.",
        "start": 95.914625,
        "end": 106.234625,
        "spokenText": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie tout le contenu. Ne te limite pas aux titres."
      }
    ],
    "src": "/course-media/library/lin-meaningful-groups-fr-5c61d6a7af47.m4a",
    "bytes": 1086863,
    "sha256": "5c61d6a7af47f910e2c3cc51f10a9e8352559042ff66f85452bf3ab6b7a57b1d",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "fr",
    "duration": 93.64,
    "cues": [
      {
        "section": "title",
        "text": "Utiliser les lieux comme indices",
        "start": 0.0,
        "end": 5.12,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment utiliser les lieux comme indices."
      },
      {
        "section": "purpose",
        "text": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver.",
        "start": 6.12,
        "end": 14.600000000000001,
        "spokenText": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte.",
        "start": 16.1,
        "end": 25.62,
        "spokenText": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte."
      },
      {
        "section": "step-0",
        "text": "Choisis un trajet familier avec des endroits clairement distincts.",
        "start": 27.12,
        "end": 31.28,
        "spokenText": "Choisis un trajet familier avec des endroits clairement distincts."
      },
      {
        "section": "step-1",
        "text": "Fixe leur ordre et répète le trajet sans contenu à apprendre.",
        "start": 32.78,
        "end": 36.78,
        "spokenText": "Fixe leur ordre. Répète ensuite le trajet sans contenu à apprendre."
      },
      {
        "section": "step-2",
        "text": "Associe un élément à chaque endroit par un événement imaginé marquant.",
        "start": 38.28,
        "end": 42.04,
        "spokenText": "Associe un élément à chaque endroit par un événement imaginé marquant."
      },
      {
        "section": "step-3",
        "text": "Parcours le trajet sans modèle et nomme les éléments.",
        "start": 43.54,
        "end": 46.18,
        "spokenText": "Parcours le trajet sans modèle et nomme les éléments."
      },
      {
        "section": "step-4",
        "text": "Compare ton rappel et améliore les lieux confus ou les images peu efficaces.",
        "start": 47.68,
        "end": 54.8,
        "spokenText": "Vérifie les éléments retrouvés avec la liste initiale. Améliore ensuite les lieux confus ou les images peu efficaces."
      },
      {
        "section": "example",
        "text": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie.",
        "start": 56.3,
        "end": 64.14,
        "spokenText": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie."
      },
      {
        "section": "explanation",
        "text": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage.",
        "start": 64.56,
        "end": 76.72,
        "spokenText": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage."
      },
      {
        "section": "recall",
        "text": "Visite mentalement les trois endroits. Écris l’élément associé à chacun.",
        "start": 78.22,
        "end": 82.3,
        "spokenText": "Visite mentalement les trois endroits. Puis écris l’élément associé à chacun."
      },
      {
        "section": "transfer",
        "text": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement.",
        "start": 83.8,
        "end": 93.64,
        "spokenText": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement."
      }
    ],
    "src": "/course-media/library/lin-method-of-loci-fr-a0163963b9d1.m4a",
    "bytes": 995880,
    "sha256": "a0163963b9d1127a5e9e2d62216bd0df31e9d945e8141b1f6576d397e737422d",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "fr",
    "duration": 101.17358333333334,
    "cues": [
      {
        "section": "title",
        "text": "Transformer les nombres en images",
        "start": 0.0,
        "end": 5.52,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment transformer les nombres en images."
      },
      {
        "section": "purpose",
        "text": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre.",
        "start": 7.02,
        "end": 14.78,
        "spokenText": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances.",
        "start": 16.28,
        "end": 29.117083333333333,
        "spokenText": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances."
      },
      {
        "section": "step-0",
        "text": "Apprends d’abord quelques correspondances fixes entre chiffres et sons.",
        "start": 30.617083333333333,
        "end": 34.05708333333333,
        "spokenText": "Apprends d’abord quelques correspondances fixes entre chiffres et sons."
      },
      {
        "section": "step-1",
        "text": "Lis les sons dans l’ordre des chiffres.",
        "start": 35.55708333333333,
        "end": 37.87708333333333,
        "spokenText": "Lis les sons, dans l’ordre des chiffres."
      },
      {
        "section": "step-2",
        "text": "Ajoute des voyelles pour former un mot concret.",
        "start": 39.37708333333333,
        "end": 42.257083333333334,
        "spokenText": "Ajoute des voyelles pour former un mot concret."
      },
      {
        "section": "step-3",
        "text": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires.",
        "start": 43.757083333333334,
        "end": 48.717083333333335,
        "spokenText": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires."
      },
      {
        "section": "step-4",
        "text": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons.",
        "start": 50.217083333333335,
        "end": 54.37708333333333,
        "spokenText": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons."
      },
      {
        "section": "example",
        "text": "1 → t/d ; 2 → n. Le nombre 12 peut devenir l’image d’une tonne de sable : t + n.",
        "start": 55.87708333333333,
        "end": 69.11358333333334,
        "spokenText": "Pour le chiffre un, utilise le premier son de tapis ou de dos. Pour le chiffre deux, utilise le premier son de nez. Pour douze, imagine une tonne de sable. Dans tonne, tu retrouves le son initial de tapis, puis celui de nez."
      },
      {
        "section": "explanation",
        "text": "La voyelle ne compte pas ici. Dans tonne, les deux lettres n représentent un seul son consonantique. Au retour, t donne 1 et n donne 2 : tu retrouves 12. Ce sont les sons qui comptent, pas simplement les lettres écrites.",
        "start": 69.77358333333333,
        "end": 84.65358333333333,
        "spokenText": "Dans cet exercice, les voyelles ne comptent pas. Le mot tonne s’écrit avec deux lettres identiques au milieu, mais elles représentent un seul son. Le premier son consonantique code un. Le second code deux. Tu retrouves douze. On compte les sons, pas le nombre de lettres."
      },
      {
        "section": "recall",
        "text": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées.",
        "start": 86.15358333333333,
        "end": 91.19358333333334,
        "spokenText": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées."
      },
      {
        "section": "transfer",
        "text": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Vérifie que chaque image te ramène exactement au nombre voulu.",
        "start": 92.69358333333334,
        "end": 101.17358333333334,
        "spokenText": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Assure-toi que chaque image te ramène exactement au nombre voulu."
      }
    ],
    "src": "/course-media/library/lin-number-images-fr-44351f271d7a.m4a",
    "bytes": 1076007,
    "sha256": "44351f271d7a3783ef67aead901ef42f8a0bf557029ed395e9960a73244a6d4e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "fr",
    "duration": 113.48,
    "cues": [
      {
        "section": "title",
        "text": "Expliquer soi-même les relations",
        "start": 0.0,
        "end": 5.68,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment expliquer soi-même les relations."
      },
      {
        "section": "purpose",
        "text": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture.",
        "start": 6.64,
        "end": 15.440000000000001,
        "spokenText": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture."
      },
      {
        "section": "limit",
        "text": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification.",
        "start": 16.94,
        "end": 29.98,
        "spokenText": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification."
      },
      {
        "section": "step-0",
        "text": "Choisis une relation limitée que tu veux comprendre.",
        "start": 31.48,
        "end": 34.6,
        "spokenText": "Choisis une relation limitée que tu veux comprendre."
      },
      {
        "section": "step-1",
        "text": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions.",
        "start": 36.1,
        "end": 42.1,
        "spokenText": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions."
      },
      {
        "section": "step-2",
        "text": "Formule une explication sans copier la source.",
        "start": 43.6,
        "end": 47.52,
        "spokenText": "Maintenant, explique avec tes propres mots. Ne copie pas la source."
      },
      {
        "section": "step-3",
        "text": "Compare avec le raisonnement original. Distingue les faits établis des suppositions.",
        "start": 49.02,
        "end": 53.82,
        "spokenText": "Compare avec le raisonnement original. Distingue les faits établis des suppositions."
      },
      {
        "section": "step-4",
        "text": "Corrige les lacunes et applique ton explication à un exemple similaire.",
        "start": 55.32,
        "end": 59.16,
        "spokenText": "Corrige les lacunes et applique ton explication à un exemple similaire."
      },
      {
        "section": "step-5",
        "text": "Explique de nouveau la relation plus tard, sans regarder.",
        "start": 60.66,
        "end": 64.02,
        "spokenText": "Explique de nouveau la relation plus tard, sans regarder."
      },
      {
        "section": "example",
        "text": "Trois quarts valent six huitièmes : 3/4 = 6/8. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique.",
        "start": 65.52,
        "end": 79.28,
        "spokenText": "Trois quarts valent six huitièmes : trois quarts sont égaux à six huitièmes. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique."
      },
      {
        "section": "explanation",
        "text": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi 2/3 et 4/6 représentent la même proportion.",
        "start": 79.84,
        "end": 92.32000000000001,
        "spokenText": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi deux tiers et quatre sixièmes représentent la même proportion."
      },
      {
        "section": "recall",
        "text": "Explique sans modèle pourquoi 3/4 et 6/8 sont égaux. Applique ensuite ton raisonnement à 2/3 et 4/6.",
        "start": 93.82000000000001,
        "end": 100.46000000000001,
        "spokenText": "Explique sans modèle pourquoi trois quarts et six huitièmes sont égaux. Applique ensuite ton raisonnement à deux tiers et quatre sixièmes."
      },
      {
        "section": "transfer",
        "text": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain.",
        "start": 101.96000000000001,
        "end": 113.48,
        "spokenText": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain."
      }
    ],
    "src": "/course-media/library/lin-self-explanation-fr-f4ebf94f99c6.m4a",
    "bytes": 1231011,
    "sha256": "f4ebf94f99c69d983c5ad123ca0a8a7b90ee99ca7efcd02615ea9f9b6800b3f8",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "fr",
    "duration": 126.48000000000002,
    "cues": [
      {
        "section": "title",
        "text": "Espacer les révisions",
        "start": 0.0,
        "end": 4.88,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment espacer les révisions."
      },
      {
        "section": "purpose",
        "text": "Répartis les tentatives de rappel dans le temps. Tu vérifies ainsi ce qui reste après une pause, plutôt que de répéter une réponse juste après l’avoir lue.",
        "start": 6.38,
        "end": 18.06,
        "spokenText": "Répartis les tentatives de rappel dans le temps. Après une pause, essaie de retrouver la réponse. Tu vérifies ainsi ce que tu as retenu. Répéter immédiatement une réponse que tu viens de lire ne suffit pas."
      },
      {
        "section": "limit",
        "text": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps.",
        "start": 19.56,
        "end": 33.96,
        "spokenText": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps."
      },
      {
        "section": "step-0",
        "text": "Apprends une information limitée et essaie de la rappeler une fois sans modèle.",
        "start": 35.46,
        "end": 39.620000000000005,
        "spokenText": "Apprends une information limitée et essaie de la rappeler une fois sans modèle."
      },
      {
        "section": "step-1",
        "text": "Prévois une autre tentative après un délai.",
        "start": 41.120000000000005,
        "end": 44.00000000000001,
        "spokenText": "Prévois une autre tentative après un délai."
      },
      {
        "section": "step-2",
        "text": "Essaie de répondre avant d’afficher la solution.",
        "start": 45.50000000000001,
        "end": 47.82000000000001,
        "spokenText": "Essaie de répondre avant d’afficher la solution."
      },
      {
        "section": "step-3",
        "text": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile.",
        "start": 49.32000000000001,
        "end": 57.56000000000001,
        "spokenText": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile."
      },
      {
        "section": "step-4",
        "text": "Lorsque le rappel devient fiable, l’intervalle peut augmenter.",
        "start": 59.06000000000001,
        "end": 62.900000000000006,
        "spokenText": "Lorsque le rappel devient fiable, l’intervalle peut augmenter."
      },
      {
        "section": "step-5",
        "text": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent.",
        "start": 64.4,
        "end": 72.0,
        "spokenText": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent."
      },
      {
        "section": "example",
        "text": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable.",
        "start": 73.5,
        "end": 88.46000000000001,
        "spokenText": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable."
      },
      {
        "section": "explanation",
        "text": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. L’erreur indique à Mira ce qu’elle doit retravailler et l’aide à adapter l’intervalle.",
        "start": 89.96000000000001,
        "end": 102.92000000000002,
        "spokenText": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. Grâce à son erreur, Mira sait ce qu’elle doit retravailler. Elle peut aussi adapter le délai avant son prochain essai."
      },
      {
        "section": "recall",
        "text": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?",
        "start": 104.42000000000002,
        "end": 112.10000000000002,
        "spokenText": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?"
      },
      {
        "section": "transfer",
        "text": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Terminer ce cours ne crée pas de nouvelles cartes de révision.",
        "start": 113.60000000000002,
        "end": 126.48000000000002,
        "spokenText": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Ce cours ne crée aucune nouvelle carte de révision quand tu le termines."
      }
    ],
    "src": "/course-media/library/lin-spaced-practice-fr-ec7bed4c26c5.m4a",
    "bytes": 1373383,
    "sha256": "ec7bed4c26c5ecdacbf9e33d2feed2f4fea5f76a7d82ad44beb1172b01c9423f",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "fr",
    "duration": 118.76795833333333,
    "cues": [
      {
        "section": "title",
        "text": "Retenir le sens d’un texte long",
        "start": 0.0,
        "end": 5.36,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir le sens d’un texte long."
      },
      {
        "section": "purpose",
        "text": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen.",
        "start": 6.86,
        "end": 15.98,
        "spokenText": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen."
      },
      {
        "section": "limit",
        "text": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage et allonge-le lorsque tu sais l’expliquer.",
        "start": 17.48,
        "end": 29.72,
        "spokenText": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage. Allonge ce passage quand tu peux en expliquer le sens."
      },
      {
        "section": "step-0",
        "text": "Lis un passage et clarifie les termes inconnus.",
        "start": 31.22,
        "end": 35.379999999999995,
        "spokenText": "Commence par lire un passage. Clarifie les termes inconnus."
      },
      {
        "section": "step-1",
        "text": "Découpe-le en idées et donne un titre court à chacune.",
        "start": 36.879999999999995,
        "end": 40.879999999999995,
        "spokenText": "Repère les idées du passage. Donne un titre court à chacune."
      },
      {
        "section": "step-2",
        "text": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?",
        "start": 42.379999999999995,
        "end": 47.739999999999995,
        "spokenText": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?"
      },
      {
        "section": "step-3",
        "text": "Cache le texte et réponds avec tes propres mots.",
        "start": 49.239999999999995,
        "end": 51.879999999999995,
        "spokenText": "Cache le texte et réponds avec tes propres mots."
      },
      {
        "section": "step-4",
        "text": "Compare avec l’original. Corrige les idées manquantes et les liens erronés.",
        "start": 53.379999999999995,
        "end": 60.78795833333333,
        "spokenText": "Compare ton rappel avec le texte original. Ajoute les idées manquantes. Corrige les erreurs dans les liens entre les idées."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard. Adapte l’intervalle à la qualité de ton rappel.",
        "start": 62.28795833333333,
        "end": 67.16795833333333,
        "spokenText": "Plus tard, recommence le rappel. Adapte le délai selon la qualité de ta réponse."
      },
      {
        "section": "example",
        "text": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. L’eau qui s’évapore par les feuilles contribue au refroidissement. Pour rester en bonne santé pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau et d’espace pour leurs racines.",
        "start": 68.66795833333333,
        "end": 85.70795833333332,
        "spokenText": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. Les feuilles rejettent de l’eau par évaporation. Cette évaporation contribue au refroidissement. Pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau. Leurs racines ont aussi besoin d’espace pour rester en bonne santé."
      },
      {
        "section": "explanation",
        "text": "Trois parties : l’action (planter des arbres), les effets (ombre et évaporation) et les conditions (eau et espace pour les racines). Ce plan conserve les liens entre les idées.",
        "start": 87.20795833333332,
        "end": 103.04795833333333,
        "spokenText": "On distingue trois parties. Premièrement, l’action : planter des arbres. Deuxièmement, les effets : l’ombre et l’évaporation. Troisièmement, les conditions : de l’eau et de l’espace pour les racines. Ce plan conserve les liens entre les idées."
      },
      {
        "section": "recall",
        "text": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions.",
        "start": 104.54795833333333,
        "end": 108.86795833333332,
        "spokenText": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions."
      },
      {
        "section": "transfer",
        "text": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage.",
        "start": 110.36795833333332,
        "end": 118.76795833333333,
        "spokenText": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage."
      }
    ],
    "src": "/course-media/library/lin-text-meaning-fr-f3b57806a8a3.m4a",
    "bytes": 1264807,
    "sha256": "f3b57806a8a3ae108aa27c3a51eba43a8668f70eb093906157dd84188af4c0cf",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "fr",
    "duration": 94.47999999999999,
    "cues": [
      {
        "section": "title",
        "text": "Apprendre un texte mot pour mot",
        "start": 0.0,
        "end": 5.28,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment apprendre un texte mot pour mot."
      },
      {
        "section": "purpose",
        "text": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi.",
        "start": 6.78,
        "end": 14.06,
        "spokenText": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi."
      },
      {
        "section": "limit",
        "text": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots.",
        "start": 15.56,
        "end": 24.44,
        "spokenText": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots."
      },
      {
        "section": "step-0",
        "text": "Comprends le texte et choisis un court passage cohérent.",
        "start": 25.94,
        "end": 29.3,
        "spokenText": "Comprends le texte et choisis un court passage cohérent."
      },
      {
        "section": "step-1",
        "text": "Lis-le attentivement et prononce-le clairement une fois.",
        "start": 30.8,
        "end": 35.92,
        "spokenText": "Commence par lire le passage attentivement. Lis ensuite le passage à voix haute, une seule fois."
      },
      {
        "section": "step-2",
        "text": "Cache-le, puis récite-le ou écris-le de mémoire.",
        "start": 37.42,
        "end": 40.46,
        "spokenText": "Cache-le, puis récite-le ou écris-le de mémoire."
      },
      {
        "section": "step-3",
        "text": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts.",
        "start": 41.96,
        "end": 46.84,
        "spokenText": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts."
      },
      {
        "section": "step-4",
        "text": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu.",
        "start": 48.34,
        "end": 53.06,
        "spokenText": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable.",
        "start": 54.56,
        "end": 59.6,
        "spokenText": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable."
      },
      {
        "section": "example",
        "text": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée.",
        "start": 61.1,
        "end": 67.34,
        "spokenText": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée."
      },
      {
        "section": "explanation",
        "text": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Lors d’un autre essai, commence aussi par « L’air frais… ».",
        "start": 68.84,
        "end": 78.44,
        "spokenText": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Au prochain essai, commence aussi par les mots : l’air frais."
      },
      {
        "section": "recall",
        "text": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible.",
        "start": 79.94,
        "end": 84.74,
        "spokenText": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible."
      },
      {
        "section": "transfer",
        "text": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis.",
        "start": 86.24,
        "end": 94.47999999999999,
        "spokenText": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis."
      }
    ],
    "src": "/course-media/library/lin-text-verbatim-fr-5843b211e31c.m4a",
    "bytes": 965703,
    "sha256": "5843b211e31cc6e06cd6ac4ceb673a2a0e986a8f966a90ea2f47558abace28fa",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "de",
    "duration": 105.72395833333333,
    "cues": [
      {
        "section": "title",
        "text": "Aktives Abrufen",
        "start": 0.0,
        "end": 4.558542,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das aktive Abrufen."
      },
      {
        "section": "purpose",
        "text": "Du versuchst, eine Information ohne Vorlage wiederzugeben. Dabei erkennst du, was du selbst abrufen kannst und wo du noch nacharbeiten musst. Das hilft bei Fakten, Begriffen und Zusammenhängen.",
        "start": 4.858542,
        "end": 16.492583
      },
      {
        "section": "limit",
        "text": "Dass dir eine gelesene Antwort bekannt vorkommt, heißt nicht, dass du sie selbst abrufen kannst. Ein misslungener Versuch ist kein Endurteil: Prüfe die richtige Antwort, kläre sie und versuche es erneut. Häufiges Raten ohne Rückmeldung kann Fehler festigen.",
        "start": 16.792583,
        "end": 32.580833
      },
      {
        "section": "step-0",
        "text": "Wähle eine kleine, verstandene Information.",
        "start": 32.880833,
        "end": 35.979625
      },
      {
        "section": "step-1",
        "text": "Stelle eine klare Frage, die sich aus dem Material beantworten lässt.",
        "start": 36.279625,
        "end": 40.334
      },
      {
        "section": "step-2",
        "text": "Lege die Vorlage weg und antworte, bevor du nachsiehst.",
        "start": 40.634,
        "end": 44.130875
      },
      {
        "section": "step-3",
        "text": "Vergleiche deine Antwort mit dem Original. Korrigiere fehlende oder falsche Teile.",
        "start": 44.430875,
        "end": 49.600833
      },
      {
        "section": "step-4",
        "text": "Verdecke die richtige Antwort und versuche den Abruf noch einmal.",
        "start": 49.900833,
        "end": 54.1145
      },
      {
        "section": "step-5",
        "text": "Prüfe später erneut. Nur sofort wiederholen kann sich leicht anfühlen, ohne dauerhaftes Behalten zu zeigen.",
        "start": 54.4145,
        "end": 61.338833
      },
      {
        "section": "example",
        "text": "Frage: Warum kühlt verdunstendes Wasser eine Oberfläche?\nAntwort: Zum Verdunsten wird Energie benötigt. Diese Energie wird der Oberfläche und ihrer Umgebung als Wärme entzogen.",
        "start": 61.638833,
        "end": 73.193
      },
      {
        "section": "explanation",
        "text": "Lies und verstehe zunächst die Antwort. Decke sie dann ab und beantworte die Frage selbst. „Wasser kühlt“ allein erklärt den Zusammenhang noch nicht; entscheidend sind Energiebedarf und Wärmeentzug.",
        "start": 73.493,
        "end": 86.325125
      },
      {
        "section": "recall",
        "text": "Warum kann verdunstendes Wasser eine Oberfläche kühlen? Erkläre den Zusammenhang ohne Vorlage.",
        "start": 86.625125,
        "end": 92.911333
      },
      {
        "section": "transfer",
        "text": "Formuliere zu deinem eigenen Material eine konkrete Frage. Antworte zunächst ohne Vorlage, vergleiche danach und versuche es später erneut. Die App nutzt Abrufversuche auch in ihren Trainingseinheiten.",
        "start": 93.211333,
        "end": 105.723958
      }
    ],
    "src": "/course-media/library/noah-active-recall-de-80a7cca8a209.m4a",
    "bytes": 1363076,
    "sha256": "80a7cca8a2092fb1881b6da264173a04add70e5c2c2c98eb5bebe4fbce61fbcf",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "de",
    "duration": 107.8395,
    "cues": [
      {
        "section": "title",
        "text": "Passende Vorgehensweisen unterscheiden",
        "start": 0.0,
        "end": 6.309708,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "section": "purpose",
        "text": "Beim gezielten Mischen wechselst du zwischen ähnlichen Aufgabentypen und entscheidest selbst, welches Vorgehen passt. So übst du auch die Auswahl einer Methode.",
        "start": 6.609708,
        "end": 16.486958
      },
      {
        "section": "limit",
        "text": "Lerne neue Vorgehensweisen zuerst an klaren Beispielen. Wahlloses Themenwechseln oder Multitasking ist nicht dasselbe. Ob das Mischen hilft, hängt auch vom Material und deinem Vorwissen ab.",
        "start": 16.786958,
        "end": 28.900208
      },
      {
        "section": "step-0",
        "text": "Verstehe die einzelnen Vorgehensweisen zunächst getrennt.",
        "start": 29.200208,
        "end": 32.537833
      },
      {
        "section": "step-1",
        "text": "Mische anschließend wenige verwandte Aufgabentypen.",
        "start": 32.837833,
        "end": 35.936625
      },
      {
        "section": "step-2",
        "text": "Bestimme vor dem Rechnen oder Antworten, welcher Typ vorliegt und warum.",
        "start": 36.236625,
        "end": 40.609667
      },
      {
        "section": "step-3",
        "text": "Löse die Aufgabe und prüfe Auswahl und Ergebnis getrennt.",
        "start": 40.909667,
        "end": 45.043667
      },
      {
        "section": "step-4",
        "text": "Arbeite Fehler gezielt nach und kehre danach zur gemischten Übung zurück.",
        "start": 45.343667,
        "end": 50.194792
      },
      {
        "section": "example",
        "text": "Rechteck: Fläche = Länge × Breite. Dreieck: Fläche = Grundseite × zugehörige Höhe ÷ 2. Beispiel: Ein Rechteck mit 4 cm Länge und 3 cm Breite hat 12 cm². Ein Dreieck mit 4 cm Grundseite und 3 cm zugehöriger Höhe hat 6 cm².",
        "start": 50.494792,
        "end": 70.438958
      },
      {
        "section": "explanation",
        "text": "Gleiche Zahlen verlangen nicht automatisch dieselbe Rechnung. Die Figur entscheidet: Beim Dreieck gehört der Faktor ein Halb dazu. In gemischten Aufgaben muss die Aufgabenart erkannt werden, bevor die Regel angewandt wird.",
        "start": 70.738958,
        "end": 83.571083
      },
      {
        "section": "recall",
        "text": "Aufgabe A: Dreieck mit Grundseite 6 cm und zugehöriger Höhe 4 cm. Aufgabe B: Rechteck mit Länge 6 cm und Breite 4 cm. Nenne jeweils die passende Regel und die Fläche.",
        "start": 83.871083,
        "end": 98.221083
      },
      {
        "section": "transfer",
        "text": "Wähle zwei oder drei bereits eingeführte, verwandte Aufgabentypen aus deinem Lernstoff. Mische sie und begründe vor jeder Lösung deine Auswahl des Vorgehens.",
        "start": 98.521083,
        "end": 107.8395
      }
    ],
    "src": "/course-media/library/noah-interleaved-practice-de-77fe9c5f5082.m4a",
    "bytes": 1407010,
    "sha256": "77fe9c5f5082741988731921706e01a7871726bb24a690636098bc02cc3cc891",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "de",
    "duration": 92.25908333333334,
    "cues": [
      {
        "section": "title",
        "text": "Neue Vokabeln mit Schlüsselwörtern verbinden",
        "start": 0.0,
        "end": 6.708042,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, neue Vokabeln mit Schlüsselwörtern zu verbinden."
      },
      {
        "section": "purpose",
        "text": "Ein ähnlich klingendes bekanntes Wort kann als Brücke zu einer fremdsprachigen Bedeutung dienen. Du verknüpfst das Schlüsselwort bildlich mit der Bedeutung und prüfst danach die echte Vokabel.",
        "start": 7.008042,
        "end": 18.482333
      },
      {
        "section": "limit",
        "text": "Ein ähnlicher Klang ist keine korrekte Aussprache. Nicht für jedes Wort gibt es eine gute Brücke. Die Methode ersetzt weder Ausspracheprüfung noch Schreibweise und Verwendung im Satz.",
        "start": 18.782333,
        "end": 29.058792
      },
      {
        "section": "step-0",
        "text": "Prüfe Bedeutung und korrekte Aussprache der neuen Vokabel.",
        "start": 29.358792,
        "end": 33.094542
      },
      {
        "section": "step-1",
        "text": "Suche ein bekanntes Wort mit ähnlichem Klang.",
        "start": 33.394542,
        "end": 36.095417
      },
      {
        "section": "step-2",
        "text": "Verbinde dieses Schlüsselwort und die Bedeutung durch eine klare Vorstellung.",
        "start": 36.395417,
        "end": 41.0075
      },
      {
        "section": "step-3",
        "text": "Rufe die Bedeutung aus der Vokabel ab und danach die Vokabel aus der Bedeutung.",
        "start": 41.3075,
        "end": 46.477458
      },
      {
        "section": "step-4",
        "text": "Prüfe das Original: Aussprache, Schreibweise und ein passender Beispielsatz.",
        "start": 46.777458,
        "end": 52.42575
      },
      {
        "section": "example",
        "text": "Englisch: bell = Glocke. Beispielsatz: The bell rings. = Die Glocke läutet.",
        "start": 52.72575,
        "end": 59.490542
      },
      {
        "section": "explanation",
        "text": "Als deutsche Klangbrücke kann „bellen“ dienen: Du stellst dir eine Glocke vor, die wie ein Hund bellt. „Bellen“ ist die Eselsbrücke, nicht die englische Aussprache von bell.",
        "start": 59.790542,
        "end": 70.546125
      },
      {
        "section": "recall",
        "text": "Welche englische Vokabel bedeutet Glocke? Schreibe die Vokabel, ihre Bedeutung und den Beispielsatz aus dem Gedächtnis.",
        "start": 70.846125,
        "end": 79.047083
      },
      {
        "section": "transfer",
        "text": "Teste die Technik an einer Vokabel, die du wirklich brauchst. Prüfe auch die Gegenrichtung: Kannst du aus der Bedeutung die fremdsprachige Form abrufen? Verwirrt dich das Schlüsselwort, ändere die Brücke oder nutze direktes Abrufen.",
        "start": 79.347083,
        "end": 92.259083
      }
    ],
    "src": "/course-media/library/noah-keyword-method-de-352469ac9230.m4a",
    "bytes": 1166529,
    "sha256": "352469ac9230036b477e5c5096b80831d7601a92beb6bc59dad4a07f1b704e6c",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "de",
    "duration": 91.91516666666666,
    "cues": [
      {
        "section": "title",
        "text": "Lange Wörter sicher behalten",
        "start": 0.0,
        "end": 6.309708,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Wörter sicher zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du zerlegst ein langes Wort in verständliche Bausteine, setzt sie wieder zusammen und übst Bedeutung, Aussprache und Schreibweise.",
        "start": 6.609708,
        "end": 14.172292
      },
      {
        "section": "limit",
        "text": "Bedeutungsbausteine sind nicht immer Sprechsilben. Nicht jedes Fachwort lässt sich sofort sinnvoll zerlegen. Kläre unbekannte Teile und die korrekte Aussprache, bevor du sie übst.",
        "start": 14.472292,
        "end": 24.988292
      },
      {
        "section": "step-0",
        "text": "Kläre die Bedeutung des ganzen Wortes.",
        "start": 25.288292,
        "end": 27.989167
      },
      {
        "section": "step-1",
        "text": "Suche bekannte Bausteine und erkläre ihre Bedeutung.",
        "start": 28.289167,
        "end": 31.945292
      },
      {
        "section": "step-2",
        "text": "Achte auf Verbindungselemente wie das s in Versicherungsbeitrag.",
        "start": 32.245292,
        "end": 35.821792
      },
      {
        "section": "step-3",
        "text": "Sprich die Teile langsam und dann das ganze Wort flüssig. Sprechsilben können anders verlaufen als die Bedeutungsgrenzen.",
        "start": 36.121792,
        "end": 43.445
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage, schreibe das ganze Wort und erkläre es.",
        "start": 43.745,
        "end": 48.277375
      },
      {
        "section": "step-5",
        "text": "Vergleiche Schreibweise und Bedeutung. Übe unsichere Stellen und setze danach wieder das ganze Wort zusammen.",
        "start": 48.577375,
        "end": 55.501708
      },
      {
        "section": "example",
        "text": "Krankenversicherungsbeitrag",
        "start": 55.801708,
        "end": 57.627667
      },
      {
        "section": "explanation",
        "text": "Kranken | versicherung | s | beitrag. Gemeint ist der Beitrag zur Krankenversicherung. Das s verbindet Wortteile; es ist hier kein eigenes Bedeutungswort. Diese Aufteilung zeigt Bausteine, keine Silbentrennung.",
        "start": 57.927667,
        "end": 73.076667
      },
      {
        "section": "recall",
        "text": "Schreibe das vollständige Wort aus dem Gedächtnis. Erkläre anschließend mündlich seine Bedeutung und sprich es flüssig aus.",
        "start": 73.376667,
        "end": 80.699875
      },
      {
        "section": "transfer",
        "text": "Wähle ein langes Wort aus deinem Alltag. Suche sinnvolle Bausteine und prüfe danach das vollständige Wort. Für andere Sprachen gelten deren Wortbildungs- und Ausspracheregeln.",
        "start": 80.999875,
        "end": 91.91516666666666
      }
    ],
    "src": "/course-media/library/noah-long-words-de-f22e7330962e.m4a",
    "bytes": 1184646,
    "sha256": "f22e7330962e4cd643fcb59d650491598bf756de1600861dd39e7a3de7720d66",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "de",
    "duration": 104.363875,
    "cues": [
      {
        "section": "title",
        "text": "Sinnvolle Einheiten bilden",
        "start": 0.0,
        "end": 5.9115,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, sinnvolle Einheiten zu bilden."
      },
      {
        "section": "purpose",
        "text": "Du ordnest einzelne Informationen in verständliche Gruppen. Eine passende Struktur kann dir helfen, Inhalte zu überblicken und beim Abruf systematisch nach ihnen zu suchen.",
        "start": 6.2115,
        "end": 16.7275
      },
      {
        "section": "limit",
        "text": "Gruppieren allein garantiert keinen vollständigen Abruf. Die Gruppen müssen für dich sinnvoll sein; fremde Fachbegriffe werden nicht durch eine Überschrift verständlich. Wenn die ursprüngliche Reihenfolge zählt, musst du sie zusätzlich üben.",
        "start": 17.0275,
        "end": 31.21775
      },
      {
        "section": "step-0",
        "text": "Kläre, was du behalten möchtest: Inhalte, Reihenfolge oder beides.",
        "start": 31.51775,
        "end": 36.687708
      },
      {
        "section": "step-1",
        "text": "Suche Gemeinsamkeiten oder Beziehungen zwischen den Informationen.",
        "start": 36.987708,
        "end": 40.88275
      },
      {
        "section": "step-2",
        "text": "Bilde wenige übersichtliche Gruppen und gib jeder eine aussagekräftige Überschrift.",
        "start": 41.18275,
        "end": 46.352708
      },
      {
        "section": "step-3",
        "text": "Erkläre, warum die einzelnen Teile zu ihrer Gruppe gehören.",
        "start": 46.652708,
        "end": 49.910708
      },
      {
        "section": "step-4",
        "text": "Verdecke die Vorlage. Rufe zuerst die Gruppen und dann ihre Inhalte ab.",
        "start": 50.210708,
        "end": 54.822792
      },
      {
        "section": "step-5",
        "text": "Vergleiche mit dem Original, ergänze fehlende Teile und versuche es später erneut.",
        "start": 55.122792,
        "end": 60.531917
      },
      {
        "section": "example",
        "text": "Apfel · Hammer · Hemd · Birne · Säge · Jacke · Banane · Zange · Hose",
        "start": 60.831917,
        "end": 66.001875
      },
      {
        "section": "explanation",
        "text": "Eine mögliche Ordnung: Obst (Apfel, Birne, Banane), Werkzeug (Hammer, Säge, Zange), Kleidung (Hemd, Jacke, Hose). Die drei Überschriften geben dir Suchhilfen. In dieser Übung zählen alle neun Begriffe; ihre ursprüngliche Reihenfolge ist nicht das Lernziel.",
        "start": 66.301875,
        "end": 83.129
      },
      {
        "section": "recall",
        "text": "Nenne ohne Vorlage die drei Gruppen und möglichst alle neun Begriffe. Die Reihenfolge innerhalb einer Gruppe ist frei.",
        "start": 83.429,
        "end": 90.592667
      },
      {
        "section": "transfer",
        "text": "Gliedere einen eigenen Abschnitt nach Gedanken oder eine Liste nach sinnvollen Kategorien. Erfinde keine Gruppen nur für eine bestimmte Anzahl. Prüfe immer auch den vollständigen Inhalt, nicht nur die Überschriften.",
        "start": 90.892667,
        "end": 104.363875
      }
    ],
    "src": "/course-media/library/noah-meaningful-groups-de-109edec449d6.m4a",
    "bytes": 1325546,
    "sha256": "109edec449d6d0c4e02d448c46a411d028738f2e2d069d51634905f94509c485",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "de",
    "duration": 92.41833333333334,
    "cues": [
      {
        "section": "title",
        "text": "Orte als Gedächtnisstützen nutzen",
        "start": 0.0,
        "end": 6.07075,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Orte als Gedächtnisstützen zu nutzen."
      },
      {
        "section": "purpose",
        "text": "Bei der Loci-Methode legst du vorgestellte Inhalte an feste Orte eines vertrauten Weges. Beim gedanklichen Abgehen helfen die Orte, die Inhalte wiederzufinden.",
        "start": 6.37075,
        "end": 16.327833
      },
      {
        "section": "limit",
        "text": "Lerne zuerst einen stabilen Weg. Zu viele ähnliche Bilder am selben Ort können sich verwechseln. Die Orte unterstützen Struktur und Reihenfolge, nicht automatisch exakte Formulierungen.",
        "start": 16.627833,
        "end": 27.46325
      },
      {
        "section": "step-0",
        "text": "Wähle einen vertrauten Weg mit klar unterscheidbaren Stationen.",
        "start": 27.76325,
        "end": 31.578667
      },
      {
        "section": "step-1",
        "text": "Lege eine feste Reihenfolge fest und gehe sie einmal ohne Lerninhalt durch.",
        "start": 31.878667,
        "end": 36.8095
      },
      {
        "section": "step-2",
        "text": "Verbinde pro Station einen Begriff durch ein deutliches vorgestelltes Ereignis mit dem Ort.",
        "start": 37.1095,
        "end": 43.236208
      },
      {
        "section": "step-3",
        "text": "Gehe die Stationen ohne Vorlage ab und nenne die Begriffe.",
        "start": 43.536208,
        "end": 47.590583
      },
      {
        "section": "step-4",
        "text": "Vergleiche den Abruf. Verbessere verwechselbare Orte oder schwache Bilder.",
        "start": 47.890583,
        "end": 52.741708
      },
      {
        "section": "example",
        "text": "Beispielweg: Haustür → Schuhregal → Küchentisch. Begriffe: Brot → Seife → Kerze.",
        "start": 53.041708,
        "end": 59.726708
      },
      {
        "section": "explanation",
        "text": "An der Haustür klemmt ein riesiges Brot. Das Schuhregal quillt vor Seifenschaum über. Auf dem Küchentisch steht eine leuchtende Kerze. Der Weg dient hier nur als Beispiel; für eigenes Lernen eignet sich ein tatsächlich vertrauter Weg.",
        "start": 60.026708,
        "end": 74.456625
      },
      {
        "section": "recall",
        "text": "Gehe die drei Stationen gedanklich ab. Schreibe zu jeder Station den zugehörigen Begriff.",
        "start": 74.756625,
        "end": 80.723875
      },
      {
        "section": "transfer",
        "text": "Lege im bestehenden Gedächtnispalast der App deinen vertrauten Weg an oder nutze einen vorhandenen. Beginne mit wenigen Stationen und prüfe, ob du jeden Ort sicher unterscheiden kannst.",
        "start": 81.023875,
        "end": 92.418333
      }
    ],
    "src": "/course-media/library/noah-method-of-loci-de-85d4d81b0914.m4a",
    "bytes": 1202140,
    "sha256": "85d4d81b0914decc6dfec53f942f87d77740f97123d45c0849c2316b59409770",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "de",
    "duration": 85.08583333333333,
    "cues": [
      {
        "section": "title",
        "text": "Zahlen in Bilder übersetzen",
        "start": 0.0,
        "end": 5.75225,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zahlen in Bilder zu übersetzen."
      },
      {
        "section": "purpose",
        "text": "Das Major-System ordnet Ziffern Konsonantenlaute zu. Daraus bildest du ein Wort und stellst dir ein Bild vor. Dieses Bild soll sich wieder in die Zahl zurückübersetzen lassen.",
        "start": 6.05225,
        "end": 16.328708
      },
      {
        "section": "limit",
        "text": "Du musst die Zuordnungen zuerst lernen. Ein Bild ohne verlässliche Rückübersetzung hilft beim Zahlenabruf nicht. Dieser Einstieg übt nur zwei Ziffern; die vorhandenen Major-Lektionen vermitteln weitere Zuordnungen.",
        "start": 16.628708,
        "end": 28.981583
      },
      {
        "section": "step-0",
        "text": "Lerne zunächst wenige feste Ziffer-Laut-Paare.",
        "start": 29.281583,
        "end": 32.539583
      },
      {
        "section": "step-1",
        "text": "Lies die Laute in der Reihenfolge der Ziffern.",
        "start": 32.839583,
        "end": 35.540458
      },
      {
        "section": "step-2",
        "text": "Ergänze passende Vokale zu einem bildhaften Wort.",
        "start": 35.840458,
        "end": 39.178083
      },
      {
        "section": "step-3",
        "text": "Prüfe die Konsonantenlaute: Enthält das Wort zusätzliche zählende Laute?",
        "start": 39.478083,
        "end": 44.249542
      },
      {
        "section": "step-4",
        "text": "Rufe aus dem Bild das Wort und aus dessen Lauten wieder die Zahl ab.",
        "start": 44.549542,
        "end": 49.161625
      },
      {
        "section": "example",
        "text": "1 → t/d; 2 → n. Die Zahl 12 kann zum Bild einer Tanne werden: t + n.",
        "start": 49.461625,
        "end": 55.747833
      },
      {
        "section": "explanation",
        "text": "Die Vokale zählen hier nicht. Das doppelt geschriebene n in Tanne ist ein Konsonantenlaut. Beim Rückweg erhältst du t → 1 und n → 2, also 12. Entscheidend ist der Klang, nicht die Anzahl geschriebener Buchstaben.",
        "start": 56.047833,
        "end": 68.480583
      },
      {
        "section": "recall",
        "text": "Welche Zahl steckt im Bild Tanne? Erkläre den Rückweg über die beiden Konsonantenlaute.",
        "start": 68.780583,
        "end": 74.03025
      },
      {
        "section": "transfer",
        "text": "Übe die weiteren festen Zuordnungen in den bestehenden Major-Lektionen. Füge erst dann längere Zahlenfolgen hinzu. Prüfe bei jedem eigenen Bild den Rückweg zur exakten Zahl.",
        "start": 74.33025,
        "end": 85.085833
      }
    ],
    "src": "/course-media/library/noah-number-images-de-0c2e772f805c.m4a",
    "bytes": 1096996,
    "sha256": "0c2e772f805c83ec46c2eaddace00ae478d7ff4c8c4febfd767f736a8ba5b12e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "de",
    "duration": 115.94291666666666,
    "cues": [
      {
        "section": "title",
        "text": "Zusammenhänge selbst erklären",
        "start": 0.0,
        "end": 6.07075,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Zusammenhänge selbst zu erklären."
      },
      {
        "section": "purpose",
        "text": "Du erklärst mit eigenen Worten, warum ein Schritt sinnvoll ist oder wie zwei Aussagen zusammenhängen. So kannst du Verständnislücken entdecken, die beim bloßen Lesen unauffällig bleiben.",
        "start": 6.37075,
        "end": 16.647208
      },
      {
        "section": "limit",
        "text": "Eine flüssige Erklärung kann trotzdem falsch sein. Prüfe sie an einer zuverlässigen Vorlage und kennzeichne Unsicherheit. Die Methode ergänzt das Üben; sie ersetzt weder Fachwissen noch eine Prüfung deiner Erklärung.",
        "start": 16.947208,
        "end": 30.338542
      },
      {
        "section": "step-0",
        "text": "Wähle einen überschaubaren Zusammenhang, den du verstehen möchtest.",
        "start": 30.638542,
        "end": 34.294667
      },
      {
        "section": "step-1",
        "text": "Frage: Warum folgt dieser Schritt? Was bleibt gleich? Was würde sich bei anderen Bedingungen ändern?",
        "start": 34.594667,
        "end": 41.040417
      },
      {
        "section": "step-2",
        "text": "Formuliere deine Erklärung ohne die Vorlage zu kopieren.",
        "start": 41.340417,
        "end": 44.439208
      },
      {
        "section": "step-3",
        "text": "Vergleiche sie mit der Begründung im Original. Trenne gesicherte Aussagen von Vermutungen.",
        "start": 44.739208,
        "end": 50.148333
      },
      {
        "section": "step-4",
        "text": "Korrigiere Lücken und wende die Erklärung auf ein ähnliches Beispiel an.",
        "start": 50.448333,
        "end": 54.582333
      },
      {
        "section": "step-5",
        "text": "Erkläre den Zusammenhang später noch einmal ohne Vorlage.",
        "start": 54.882333,
        "end": 58.219958
      },
      {
        "section": "example",
        "text": "Drei Viertel sind gleich viel wie sechs Achtel: 3/4 = 6/8. Wenn jedes der vier gleich großen Teile noch einmal halbiert wird, entstehen acht gleich große Teile. Die drei ausgewählten Viertel bestehen dann aus sechs Achteln. Die ausgewählte Menge bleibt gleich.",
        "start": 58.519958,
        "end": 75.666708
      },
      {
        "section": "explanation",
        "text": "„Oben und unten mal zwei“ beschreibt eine Rechenregel. Die Erklärung mit den halbierten Teilen begründet, warum sich der Wert nicht ändert. Zum Übertragen kannst du überlegen, weshalb 2/3 und 4/6 denselben Anteil beschreiben.",
        "start": 75.966708,
        "end": 90.556417
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage, warum 3/4 und 6/8 gleich viel sind. Übertrage die Begründung anschließend auf 2/3 und 4/6.",
        "start": 90.856417,
        "end": 100.8135
      },
      {
        "section": "transfer",
        "text": "Nimm einen Schritt aus deinem Lernstoff und erkläre, warum er gilt. Suche ein ähnliches Beispiel und prüfe deine Erklärung daran. Wenn du die Begründung nicht verlässlich prüfen kannst, halte die offene Frage fest, statt Sicherheit vorzutäuschen.",
        "start": 101.1135,
        "end": 115.94291666666666
      }
    ],
    "src": "/course-media/library/noah-self-explanation-de-69820cfe0c10.m4a",
    "bytes": 1510725,
    "sha256": "69820cfe0c10aead5695715d87d04b679776779c392544627c93aaf7a9579ca6",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "de",
    "duration": 118.81225,
    "cues": [
      {
        "section": "title",
        "text": "Verteiltes Wiederholen",
        "start": 0.0,
        "end": 4.797167,
        "spokenText": "Willkommen bei ANITEW. Heute geht es um das verteilte Wiederholen."
      },
      {
        "section": "purpose",
        "text": "Du verteilst Abrufversuche auf mehrere Zeitpunkte. Damit prüfst du das Behalten nach einer Pause, statt eine Antwort nur unmittelbar nach dem Lesen zu wiederholen.",
        "start": 5.097167,
        "end": 14.415583
      },
      {
        "section": "limit",
        "text": "Es gibt keinen festen Abstand, der für alle Inhalte und Menschen passt. Schwierigkeit, Vorwissen und gewünschte Behaltedauer spielen eine Rolle. Diese kurze Übung erklärt das Vorgehen; langfristiges Behalten zeigt sich erst bei späteren Abrufen.",
        "start": 14.715583,
        "end": 29.065583
      },
      {
        "section": "step-0",
        "text": "Lerne eine überschaubare Information und prüfe sie einmal ohne Vorlage.",
        "start": 29.365583,
        "end": 33.897958
      },
      {
        "section": "step-1",
        "text": "Plane einen späteren Abruf mit zeitlichem Abstand.",
        "start": 34.197958,
        "end": 37.694833
      },
      {
        "section": "step-2",
        "text": "Versuche zuerst selbst zu antworten, bevor du die Lösung öffnest.",
        "start": 37.994833,
        "end": 41.889875
      },
      {
        "section": "step-3",
        "text": "Bei einem Fehler: Bedeutung klären, korrigieren und wieder abrufen. Wähle den nächsten Abstand kürzer, wenn der Abruf zu schwer war.",
        "start": 42.189875,
        "end": 51.348625
      },
      {
        "section": "step-4",
        "text": "Wenn der Abruf zuverlässig gelingt, kann der nächste Abstand länger werden.",
        "start": 51.648625,
        "end": 55.703
      },
      {
        "section": "step-5",
        "text": "Für gespeicherte Trainingsinhalte nutzt ANITEW bereits ein Wiederholungssystem. Folge den fälligen Wiedersehen statt parallel einen zweiten Plan zu führen.",
        "start": 56.003,
        "end": 65.16175
      },
      {
        "section": "example",
        "text": "Mira lernt einen neuen Begriff. Sie erklärt ihn ohne Vorlage. Nach einer Pause versucht sie es erneut und bemerkt eine Lücke. Sie vergleicht mit der richtigen Erklärung, korrigiert die Lücke und setzt den nächsten Abruf früher an. Erst nach zuverlässigen Abrufen vergrößert sie den Abstand.",
        "start": 65.46175,
        "end": 82.768375
      },
      {
        "section": "explanation",
        "text": "Die Pause und der eigene Abruf sind entscheidend. Zehnmal direkt hintereinander zu lesen ersetzt keinen späteren Abruf. Miras Fehler zeigt ihr, wo sie nacharbeiten und den Abstand anpassen sollte.",
        "start": 83.068375,
        "end": 95.021875
      },
      {
        "section": "recall",
        "text": "Beschreibe Miras Vorgehen: Was tut sie vor dem Nachsehen? Wie reagiert sie auf die Lücke? Wann kann der Abstand größer werden?",
        "start": 95.321875,
        "end": 103.36325
      },
      {
        "section": "transfer",
        "text": "Nutze die fälligen Wiedersehen für deine gespeicherten Trainingsinhalte. Für Material außerhalb der App plane einen späteren Selbsttest; passe den Abstand an den tatsächlichen Abruf an. Ein abgeschlossener Lesekurs legt noch keine neuen Wiederholungskarten an.",
        "start": 103.66325,
        "end": 118.81225
      }
    ],
    "src": "/course-media/library/noah-spaced-practice-de-ababc8c83aa2.m4a",
    "bytes": 1549107,
    "sha256": "ababc8c83aa2d62399591b67854b2004f87c9ed59b60b99e8388b2622c4cd323",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "noah",
    "language": "de",
    "duration": 97.74170833333328,
    "cues": [
      {
        "start": 0.0,
        "end": 1.985,
        "text": "Willkommen bei ANITEW."
      },
      {
        "start": 2.335,
        "end": 4.717625,
        "text": "Ich bin ein KI-generierter Lerncoach."
      },
      {
        "start": 5.017625,
        "end": 7.40025,
        "text": "Heute geht es um die Geschichten-Methode."
      },
      {
        "start": 7.70025,
        "end": 14.704333333333333,
        "text": "Die Geschichten-Methode ist eine Merktechnik: Du verknüpfst einzelne Informationen zu einer zusammenhängenden Geschichte."
      },
      {
        "start": 15.004333333333333,
        "end": 21.769125,
        "text": "Sie kann dir helfen, eine Reihenfolge zu behalten, etwa bei einer Einkaufsliste oder den Stichpunkten eines Vortrags."
      },
      {
        "start": 22.069125,
        "end": 24.929125,
        "text": "Sie ersetzt nicht das Verstehen des Inhalts."
      },
      {
        "start": 25.229125,
        "end": 32.23320833333333,
        "text": "In diesem Kurs lernst du zuerst das Prinzip, siehst ein Beispiel und probierst die Methode anschließend selbst aus."
      },
      {
        "start": 32.53320833333333,
        "end": 36.82654166666666,
        "text": "Dein Ziel: drei Begriffe in der richtigen Reihenfolge erinnern."
      },
      {
        "start": 37.126541666666654,
        "end": 41.180916666666654,
        "text": "Unser Beispiel ist: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 41.48091666666665,
        "end": 45.69458333333332,
        "text": "Zuerst stellst du dir vor, wie ein riesiger Schlüssel eine Zitrone aufdrückt."
      },
      {
        "start": 45.99458333333332,
        "end": 51.084833333333314,
        "text": "Der Zitronensaft spritzt auf ein Fahrrad und setzt seine Räder in Bewegung."
      },
      {
        "start": 51.38483333333331,
        "end": 57.671041666666646,
        "text": "So verbindet eine Handlung den ersten Begriff mit dem zweiten, und eine weitere den zweiten mit dem dritten."
      },
      {
        "start": 57.97104166666664,
        "end": 61.467916666666646,
        "text": "Die ungewöhnliche Geschichte ist nur eine Merkhilfe."
      },
      {
        "start": 61.76791666666664,
        "end": 65.82229166666664,
        "text": "Entscheidend ist, dass du dir die Handlung selbst deutlich vorstellst."
      },
      {
        "start": 66.12229166666664,
        "end": 68.02774999999997,
        "text": "Jetzt verschwinden die Bilder."
      },
      {
        "start": 68.32774999999997,
        "end": 72.38212499999997,
        "text": "Pausiere hier und nenne die drei Begriffe in der richtigen Reihenfolge."
      },
      {
        "start": 72.68212499999997,
        "end": 75.4625833333333,
        "text": "Wenn du bereit bist, blende die Lösung ein."
      },
      {
        "start": 75.7625833333333,
        "end": 80.13562499999996,
        "text": "Es waren: Schlüssel, Zitrone, Fahrrad."
      },
      {
        "start": 80.43562499999996,
        "end": 85.92445833333329,
        "text": "Fehlt dir ein Begriff, schau dir die passende Verbindung noch einmal an und versuche es erneut."
      },
      {
        "start": 86.22445833333329,
        "end": 92.74995833333328,
        "text": "Zum Schluss: Erfinde eine eigene Geschichte mit drei anderen Begriffen und rufe sie ohne Vorlage ab."
      },
      {
        "start": 93.04995833333328,
        "end": 97.74170833333328,
        "text": "Du kannst den gesamten Kurs auch lesen und alle Übungen in deinem eigenen Tempo machen."
      }
    ],
    "src": "/course-media/library/noah-story-method-de-8c54a9520e1d.m4a",
    "bytes": 1158888,
    "sha256": "8c54a9520e1db545cc11c95a9c63fa64dfb08bf5a1f63504a4090a454cceffe0",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "de",
    "duration": 105.55041666666666,
    "cues": [
      {
        "section": "title",
        "text": "Lange Texte inhaltlich behalten",
        "start": 0.0,
        "end": 5.991125,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, lange Texte inhaltlich zu behalten."
      },
      {
        "section": "purpose",
        "text": "Du lernst, die Aussagen und Zusammenhänge eines Textes ohne Vorlage wiederzugeben. Das hilft bei Sachtexten, Vorträgen und Prüfungsvorbereitung.",
        "start": 6.291125,
        "end": 15.689375
      },
      {
        "section": "limit",
        "text": "Eine Zusammenfassung enthält nicht jedes Detail. Wenn genaue Zahlen oder Formulierungen wichtig sind, übe sie zusätzlich. Beginne mit einem kurzen Abschnitt; verlängere ihn erst, wenn du ihn erklären kannst.",
        "start": 15.989375,
        "end": 28.502
      },
      {
        "section": "step-0",
        "text": "Lies einen Abschnitt und kläre unbekannte Begriffe.",
        "start": 28.802,
        "end": 32.139625
      },
      {
        "section": "step-1",
        "text": "Teile ihn nach Gedanken auf. Gib jedem Gedanken eine kurze Überschrift.",
        "start": 32.439625,
        "end": 37.131375
      },
      {
        "section": "step-2",
        "text": "Formuliere eine Frage pro Abschnitt: Was passiert? Warum? Welche Folge hat es?",
        "start": 37.431375,
        "end": 43.318875
      },
      {
        "section": "step-3",
        "text": "Decke die Vorlage ab und beantworte die Fragen in eigenen Worten.",
        "start": 43.618875,
        "end": 47.354625
      },
      {
        "section": "step-4",
        "text": "Vergleiche mit dem Original: Welche Aussage fehlt, welche Verbindung ist falsch? Korrigiere gezielt.",
        "start": 47.654625,
        "end": 54.818292
      },
      {
        "section": "step-5",
        "text": "Rufe den Inhalt später erneut ab. Passe den Abstand daran an, wie sicher der Abruf gelingt.",
        "start": 55.118292,
        "end": 61.803292
      },
      {
        "section": "example",
        "text": "Eine Stadt pflanzt Bäume an einer viel befahrenen Straße. Ihre Kronen spenden Schatten. Wasser verdunstet über die Blätter und trägt zur Kühlung bei. Damit die Bäume bei Trockenheit gesund bleiben, brauchen sie ausreichend Wasser und Platz für ihre Wurzeln.",
        "start": 62.103292,
        "end": 77.172417
      },
      {
        "section": "explanation",
        "text": "Drei Sinnabschnitte: Maßnahme (Bäume pflanzen), Wirkung (Schatten und Verdunstung), Voraussetzung (Wasser und Wurzelraum). Die Gliederung hält den Zusammenhang fest.",
        "start": 77.472417,
        "end": 88.547417
      },
      {
        "section": "recall",
        "text": "Erkläre ohne Vorlage: Welche Maßnahme wird beschrieben, wie wirkt sie und was braucht sie?",
        "start": 88.847417,
        "end": 95.133625
      },
      {
        "section": "transfer",
        "text": "Nimm einen eigenen kurzen Sachtext. Erstelle drei Leitfragen, lege den Text weg und beantworte sie. Steigere später die Länge, nicht nur die Anzahl der Wiederholungen.",
        "start": 95.433625,
        "end": 105.55041666666666
      }
    ],
    "src": "/course-media/library/noah-text-meaning-de-e6e1b56763c7.m4a",
    "bytes": 1348253,
    "sha256": "e6e1b56763c71e978c86ca94e7fc743801e10c28122be08796de8f04fae63840",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "de",
    "duration": 91.986625,
    "cues": [
      {
        "section": "title",
        "text": "Texte wortgetreu lernen",
        "start": 0.0,
        "end": 5.9115,
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Texte wortgetreu zu lernen."
      },
      {
        "section": "purpose",
        "text": "Du übst den genauen Wortlaut, etwa für ein Gedicht, eine Definition oder einen kurzen Vortrag. Dabei zählen auch kleine Wörter und die Reihenfolge.",
        "start": 6.2115,
        "end": 15.689583
      },
      {
        "section": "limit",
        "text": "Wortgetreuer Abruf beweist nicht, dass du den Inhalt verstanden hast. Kläre zuerst die Bedeutung. Ein Merkbilder-Weg kann die Reihenfolge stützen, ersetzt aber nicht das Üben des Wortlauts.",
        "start": 15.989583,
        "end": 27.943083
      },
      {
        "section": "step-0",
        "text": "Verstehe den Text und wähle eine kurze Sinneinheit.",
        "start": 28.243083,
        "end": 31.580708
      },
      {
        "section": "step-1",
        "text": "Lies sie aufmerksam und sprich sie einmal deutlich.",
        "start": 31.880708,
        "end": 34.899917
      },
      {
        "section": "step-2",
        "text": "Verdecke die Vorlage und sage oder schreibe sie aus dem Gedächtnis.",
        "start": 35.199917,
        "end": 39.572958
      },
      {
        "section": "step-3",
        "text": "Vergleiche Wort für Wort. Korrigiere Auslassungen, Vertauschungen und hinzugefügte Wörter.",
        "start": 39.872958,
        "end": 45.52125
      },
      {
        "section": "step-4",
        "text": "Übe die nächste Einheit und danach den Übergang zwischen beiden. Beginne gelegentlich in der Mitte.",
        "start": 45.82125,
        "end": 51.70875
      },
      {
        "section": "step-5",
        "text": "Wiederhole später ohne Vorlage. Verlängere den Abschnitt erst, wenn der aktuelle sicher gelingt.",
        "start": 52.00875,
        "end": 57.976
      },
      {
        "section": "example",
        "text": "Am Morgen öffne ich das Fenster. Frische Luft strömt ins Zimmer. Danach beginne ich meinen Tag.",
        "start": 58.276,
        "end": 64.72175
      },
      {
        "section": "explanation",
        "text": "Drei kurze Sätze bilden drei Übungseinheiten. Übe zuerst Satz eins, dann Satz zwei und schließlich ihren Übergang. Starte einen späteren Versuch auch mit „Frische Luft …“.",
        "start": 65.02175,
        "end": 77.29475
      },
      {
        "section": "recall",
        "text": "Schreibe die drei Sätze möglichst genau aus dem Gedächtnis.",
        "start": 77.59475,
        "end": 81.410167
      },
      {
        "section": "transfer",
        "text": "Nutze eine eigene kurze Passage, die du wortgetreu brauchst. Prüfe den Wortlaut selbst am Original; eine bloß ähnliche Formulierung erfüllt dieses Lernziel nicht.",
        "start": 81.710167,
        "end": 91.986625
      }
    ],
    "src": "/course-media/library/noah-text-verbatim-de-a9a885b8ddf9.m4a",
    "bytes": 1177119,
    "sha256": "a9a885b8ddf92132ae77d9e5ec5de3ec6bb7e2604f37173914e35219058cc240",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "fr",
    "duration": 113.93279166666666,
    "cues": [
      {
        "section": "title",
        "text": "Pratiquer le rappel actif",
        "start": 0.0,
        "end": 6.40925,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment pratiquer le rappel actif."
      },
      {
        "section": "purpose",
        "text": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi ce que tu peux rappeler toi-même de ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations.",
        "start": 7.90925,
        "end": 20.586458,
        "spokenText": "Essaie de retrouver une information sans regarder sa source. Tu distingues ainsi deux choses : ce que tu peux rappeler toi-même, et ce qui demande encore du travail. Cette méthode s’applique aux faits, aux notions et aux relations."
      },
      {
        "section": "limit",
        "text": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs.",
        "start": 22.086458,
        "end": 36.600958,
        "spokenText": "Reconnaître une réponse en la lisant ne signifie pas savoir la retrouver. Un échec n’est pas un verdict : vérifie et comprends la bonne réponse, puis réessaie. Deviner plusieurs fois sans correction peut renforcer des erreurs."
      },
      {
        "section": "step-0",
        "text": "Choisis une petite quantité d’information que tu comprends.",
        "start": 38.100958,
        "end": 41.123708,
        "spokenText": "Choisis une petite quantité d’information que tu comprends."
      },
      {
        "section": "step-1",
        "text": "Pose une question précise à laquelle le contenu permet de répondre.",
        "start": 42.623708,
        "end": 46.52275,
        "spokenText": "Pose une question précise à laquelle le contenu permet de répondre."
      },
      {
        "section": "step-2",
        "text": "Écarte la source et réponds avant de vérifier.",
        "start": 48.02275,
        "end": 50.726958,
        "spokenText": "Écarte la source et réponds avant de vérifier."
      },
      {
        "section": "step-3",
        "text": "Compare avec l’original. Corrige les éléments manquants ou erronés.",
        "start": 52.226958,
        "end": 56.524458,
        "spokenText": "Compare avec l’original. Corrige les éléments manquants ou erronés."
      },
      {
        "section": "step-4",
        "text": "Cache la réponse et essaie de la rappeler à nouveau.",
        "start": 58.024458,
        "end": 60.728667,
        "spokenText": "Cache la réponse et essaie de la rappeler à nouveau."
      },
      {
        "section": "step-5",
        "text": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable.",
        "start": 62.228667,
        "end": 68.599333,
        "spokenText": "Teste-toi aussi plus tard. Répéter immédiatement peut sembler facile sans démontrer une mémorisation durable."
      },
      {
        "section": "example",
        "text": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement.",
        "start": 70.099333,
        "end": 81.977833,
        "spokenText": "Question : pourquoi l’eau qui s’évapore peut-elle refroidir une surface ?\nRéponse : l’évaporation demande de l’énergie. Cette énergie est prélevée sous forme de chaleur dans la surface et son environnement."
      },
      {
        "section": "explanation",
        "text": "Lis et comprends d’abord la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels.",
        "start": 83.477833,
        "end": 95.276458,
        "spokenText": "Commence par lire et comprendre la réponse. Cache-la ensuite et réponds toi-même. « L’eau refroidit » ne suffit pas à expliquer le lien : le besoin d’énergie et le prélèvement de chaleur sont essentiels."
      },
      {
        "section": "recall",
        "text": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder.",
        "start": 96.776458,
        "end": 102.190083,
        "spokenText": "Pourquoi l’eau qui s’évapore peut-elle refroidir une surface ? Explique le lien sans regarder."
      },
      {
        "section": "transfer",
        "text": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement.",
        "start": 103.690083,
        "end": 113.93279166666666,
        "spokenText": "Formule une question précise sur ton propre contenu. Réponds sans regarder, compare ensuite et réessaie plus tard. ANITEW utilise aussi le rappel dans ses séances d’entraînement."
      }
    ],
    "src": "/course-media/library/noah-active-recall-fr-d313a67a8f0e.m4a",
    "bytes": 1214911,
    "sha256": "d313a67a8f0ec05fa0f0a4badd79b53768ae6d1cdba04cbace98cb30b97ff88e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "fr",
    "duration": 116.75945833333333,
    "cues": [
      {
        "section": "title",
        "text": "Choisir entre des démarches proches",
        "start": 0.0,
        "end": 6.807708,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment choisir entre des démarches proches."
      },
      {
        "section": "purpose",
        "text": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application.",
        "start": 8.307708,
        "end": 16.160875,
        "spokenText": "Mélange des types d’exercices proches et choisis toi-même la démarche adaptée. Tu travailles ainsi le choix de la méthode autant que son application."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures.",
        "start": 17.660875,
        "end": 29.29975,
        "spokenText": "Apprends d’abord chaque démarche avec des exemples clairs. Changer de sujet au hasard ou faire plusieurs choses à la fois est différent. L’intérêt du mélange dépend du contenu et de tes connaissances antérieures."
      },
      {
        "section": "step-0",
        "text": "Comprends d’abord chaque démarche séparément.",
        "start": 30.79975,
        "end": 33.424333,
        "spokenText": "Comprends d’abord chaque démarche séparément."
      },
      {
        "section": "step-1",
        "text": "Mélange ensuite quelques types d’exercices proches.",
        "start": 34.924333,
        "end": 38.345333,
        "spokenText": "Mélange ensuite quelques types d’exercices proches."
      },
      {
        "section": "step-2",
        "text": "Avant de répondre, identifie le type et explique ton choix.",
        "start": 39.845333,
        "end": 43.664708,
        "spokenText": "Avant de répondre, identifie le type et explique ton choix."
      },
      {
        "section": "step-3",
        "text": "Résous l’exercice et vérifie séparément ton choix et ton résultat.",
        "start": 45.164708,
        "end": 51.216333,
        "spokenText": "Fais le calcul. Vérifie ensuite deux choses séparément : ton choix de méthode et ton résultat."
      },
      {
        "section": "step-4",
        "text": "Retravaille les erreurs, puis reviens aux exercices mélangés.",
        "start": 52.716333,
        "end": 56.376333,
        "spokenText": "Retravaille les erreurs, puis reviens aux exercices mélangés."
      },
      {
        "section": "example",
        "text": "Rectangle : aire = longueur × largeur. Triangle : aire = base × hauteur correspondante ÷ 2. Un rectangle de 4 cm sur 3 cm a une aire de 12 cm². Un triangle de base 4 cm et de hauteur correspondante 3 cm a une aire de 6 cm².",
        "start": 57.876333,
        "end": 78.599375,
        "spokenText": "Pour un rectangle, multiplie la longueur par la largeur. Un rectangle de quatre centimètres sur trois centimètres a donc une aire de douze centimètres carrés. Pour un triangle, multiplie la base par la hauteur correspondante. Divise ensuite ce résultat par deux. Avec une base de quatre centimètres et une hauteur de trois centimètres, le calcul donne six centimètres carrés."
      },
      {
        "section": "explanation",
        "text": "Des nombres identiques n’impliquent pas le même calcul. La figure détermine la règle : le triangle demande le facteur un demi. Dans un mélange d’exercices, il faut identifier le type avant d’appliquer la règle.",
        "start": 79.399375,
        "end": 92.635708,
        "spokenText": "Des nombres identiques ne donnent pas forcément le même calcul. La figure détermine la règle. Pour le triangle, il faut diviser le produit par deux. Dans un mélange d’exercices, commence par identifier le type de figure avant d’appliquer la règle."
      },
      {
        "section": "recall",
        "text": "Exercice A : triangle de base 6 cm et de hauteur correspondante 4 cm. Exercice B : rectangle de longueur 6 cm et de largeur 4 cm. Donne la règle et l’aire de chaque figure.",
        "start": 94.135708,
        "end": 108.091,
        "spokenText": "Exercice A. Un triangle de base six centimètres et de hauteur correspondante quatre centimètres. Exercice B. Un rectangle de longueur six centimètres et de largeur quatre centimètres. Donne la règle et l’aire de chaque figure."
      },
      {
        "section": "transfer",
        "text": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution.",
        "start": 109.591,
        "end": 116.759458,
        "spokenText": "Choisis deux ou trois types d’exercices proches que tu connais déjà. Mélange-les et justifie ta démarche avant chaque résolution."
      }
    ],
    "src": "/course-media/library/noah-interleaved-practice-fr-5a36ecbcd1e0.m4a",
    "bytes": 1289092,
    "sha256": "5a36ecbcd1e0b985ee02b3e7d8cc63486e82a4f5a2a31ab57787f7d1b5201a75",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "fr",
    "duration": 98.084875,
    "cues": [
      {
        "section": "title",
        "text": "Relier le vocabulaire à des mots-clés",
        "start": 0.0,
        "end": 7.604833,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier le vocabulaire à des mots-clés."
      },
      {
        "section": "purpose",
        "text": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image, puis vérifie le mot à apprendre.",
        "start": 9.104833,
        "end": 18.7475,
        "spokenText": "Un mot connu dont le son est proche peut servir de pont vers le sens d’un mot étranger. Relie ce mot-clé et le sens dans une image. Puis vérifie le mot à apprendre."
      },
      {
        "section": "limit",
        "text": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase.",
        "start": 20.2475,
        "end": 30.84825,
        "spokenText": "Un son proche n’est pas une prononciation correcte. Certains mots ne se prêtent pas à cette technique. Vérifie séparément la prononciation, l’orthographe et l’emploi dans une phrase."
      },
      {
        "section": "step-0",
        "text": "Vérifie le sens et la prononciation correcte du nouveau mot.",
        "start": 32.34825,
        "end": 36.167625,
        "spokenText": "Vérifie le sens et la prononciation correcte du nouveau mot."
      },
      {
        "section": "step-1",
        "text": "Cherche un mot connu au son proche.",
        "start": 37.667625,
        "end": 40.292208,
        "spokenText": "Cherche un mot connu au son proche."
      },
      {
        "section": "step-2",
        "text": "Imagine un lien clair entre ce mot-clé et le sens.",
        "start": 41.792208,
        "end": 44.97425,
        "spokenText": "Imagine un lien clair entre ce mot-clé et le sens."
      },
      {
        "section": "step-3",
        "text": "Retrouve le sens à partir du mot, puis le mot à partir du sens.",
        "start": 46.47425,
        "end": 50.851458,
        "spokenText": "Retrouve le sens à partir du mot, puis le mot à partir du sens."
      },
      {
        "section": "step-4",
        "text": "Vérifie la prononciation, l’orthographe et une phrase d’exemple.",
        "start": 52.351458,
        "end": 56.409875,
        "spokenText": "Vérifie la prononciation, l’orthographe et une phrase d’exemple."
      },
      {
        "section": "example",
        "text": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne.",
        "start": 57.909875,
        "end": 64.360292,
        "spokenText": "Anglais : bell = cloche. Exemple : The bell rings. = La cloche sonne."
      },
      {
        "section": "explanation",
        "text": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell.",
        "start": 64.760292,
        "end": 76.159583,
        "spokenText": "Le mot français « belle » peut servir d’indice sonore : imagine une très belle cloche qui sonne. « Belle » est l’aide-mémoire, pas une transcription de la prononciation anglaise de bell."
      },
      {
        "section": "recall",
        "text": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire.",
        "start": 77.659583,
        "end": 83.9505,
        "spokenText": "Quel mot anglais signifie cloche ? Écris le mot, son sens et la phrase d’exemple de mémoire."
      },
      {
        "section": "transfer",
        "text": "Essaie avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct.",
        "start": 85.4505,
        "end": 98.084875,
        "spokenText": "Fais un essai avec un mot dont tu as réellement besoin. Teste aussi le sens inverse : peux-tu retrouver la forme étrangère à partir du sens ? Si le mot-clé te perturbe, change de lien ou utilise le rappel direct."
      }
    ],
    "src": "/course-media/library/noah-keyword-method-fr-3848b14c5453.m4a",
    "bytes": 1030669,
    "sha256": "3848b14c54539b425988ebfdd4ecf589395df3dfe169b82f3b60f7ac95863a88",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "fr",
    "duration": 104.41279166666666,
    "cues": [
      {
        "section": "title",
        "text": "Retenir les mots longs",
        "start": 0.0,
        "end": 5.931208,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir les mots longs."
      },
      {
        "section": "purpose",
        "text": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe.",
        "start": 5.951208,
        "end": 13.678208,
        "spokenText": "Décompose un mot long en éléments compréhensibles, puis reconstitue-le. Travaille son sens, sa prononciation et son orthographe."
      },
      {
        "section": "limit",
        "text": "Les éléments de sens ne correspondent pas toujours aux syllabes prononcées. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler.",
        "start": 15.178208,
        "end": 27.136542,
        "spokenText": "Découper un mot pour comprendre son sens ne revient pas toujours à le découper de la même façon à l’oral. Certains termes techniques sont entièrement nouveaux. Vérifie leur sens et leur prononciation avant de les travailler."
      },
      {
        "section": "step-0",
        "text": "Clarifie le sens du mot entier.",
        "start": 28.636542,
        "end": 31.022292,
        "spokenText": "Clarifie le sens du mot entier."
      },
      {
        "section": "step-1",
        "text": "Repère des éléments connus et explique leur rôle.",
        "start": 32.522292,
        "end": 35.943292,
        "spokenText": "Repère des éléments connus et explique leur rôle."
      },
      {
        "section": "step-2",
        "text": "Observe les changements d’orthographe et les éléments de liaison.",
        "start": 36.463292,
        "end": 40.043625,
        "spokenText": "Observe les changements d’orthographe et les éléments de liaison."
      },
      {
        "section": "step-3",
        "text": "Prononce les parties lentement, puis le mot entier avec fluidité. Les frontières syllabiques peuvent être différentes.",
        "start": 41.543625,
        "end": 49.03125,
        "spokenText": "Dis chaque partie lentement. Ensuite, dis le mot entier de façon naturelle. Le découpage à l’oral peut être différent."
      },
      {
        "section": "step-4",
        "text": "Cache le modèle, écris le mot entier et explique-le.",
        "start": 50.53125,
        "end": 53.95225,
        "spokenText": "Cache le modèle, écris le mot entier et explique-le."
      },
      {
        "section": "step-5",
        "text": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot.",
        "start": 55.45225,
        "end": 61.583625,
        "spokenText": "Vérifie l’orthographe et le sens. Travaille les parties incertaines, puis rassemble à nouveau le mot."
      },
      {
        "section": "example",
        "text": "incompréhensible",
        "start": 63.083625,
        "end": 65.38975,
        "spokenText": "Exemple : incompréhensible."
      },
      {
        "section": "explanation",
        "text": "in | compréhensible : ce qui ne peut pas être compris. Le préfixe in- apporte ici la négation. « Compréhensible » est lié au verbe comprendre. Ce découpage aide à saisir le sens ; il ne constitue pas une transcription de la prononciation.",
        "start": 66.88975,
        "end": 85.319708,
        "spokenText": "Le mot incompréhensible signifie : ce qui ne peut pas être compris. On sépare le préfixe in et le mot compréhensible. Le préfixe in apporte ici la négation. Compréhensible est lié au verbe comprendre. Ce découpage aide à saisir le sens. Il ne constitue pas une transcription de la prononciation."
      },
      {
        "section": "recall",
        "text": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité.",
        "start": 86.819708,
        "end": 93.270125,
        "spokenText": "Écris le mot entier de mémoire. Explique ensuite son sens à voix haute et prononce-le avec fluidité."
      },
      {
        "section": "transfer",
        "text": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue.",
        "start": 94.770125,
        "end": 104.41279166666666,
        "spokenText": "Choisis un mot long utile dans ta vie. Repère ses éléments de sens, puis travaille le mot entier. Respecte les règles de formation et de prononciation de sa langue."
      }
    ],
    "src": "/course-media/library/noah-long-words-fr-ace35f3c0c35.m4a",
    "bytes": 1114501,
    "sha256": "ace35f3c0c355fa5f4aebb583e430e8f390b4216a3c431fde3ace0be6ee888dd",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "fr",
    "duration": 109.65491666666667,
    "cues": [
      {
        "section": "title",
        "text": "Former des groupes cohérents",
        "start": 0.0,
        "end": 6.249875,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment former des groupes cohérents."
      },
      {
        "section": "purpose",
        "text": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel.",
        "start": 7.749875,
        "end": 15.955708,
        "spokenText": "Organise des informations en groupes compréhensibles. Une structure utile peut t’aider à voir l’ensemble et à chercher les éléments méthodiquement lors du rappel."
      },
      {
        "section": "limit",
        "text": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi.",
        "start": 17.455708,
        "end": 28.695292,
        "spokenText": "Regrouper ne garantit pas un rappel complet. Les groupes doivent avoir un sens pour toi ; un titre ne suffit pas à expliquer des termes inconnus. Si l’ordre initial compte, travaille-le aussi."
      },
      {
        "section": "step-0",
        "text": "Précise ton objectif : le contenu, son ordre ou les deux.",
        "start": 30.195292,
        "end": 34.014667,
        "spokenText": "Précise ton objectif : le contenu, son ordre ou les deux."
      },
      {
        "section": "step-1",
        "text": "Cherche des caractéristiques communes ou des relations.",
        "start": 35.514667,
        "end": 38.935667,
        "spokenText": "Cherche des caractéristiques communes ou des relations."
      },
      {
        "section": "step-2",
        "text": "Crée quelques groupes faciles à parcourir avec des titres informatifs.",
        "start": 40.435667,
        "end": 44.255042,
        "spokenText": "Crée quelques groupes faciles à parcourir avec des titres informatifs."
      },
      {
        "section": "step-3",
        "text": "Explique pourquoi chaque élément appartient à son groupe.",
        "start": 45.755042,
        "end": 48.698167,
        "spokenText": "Explique pourquoi chaque élément appartient à son groupe."
      },
      {
        "section": "step-4",
        "text": "Cache la source. Rappelle d’abord les groupes, puis leur contenu.",
        "start": 50.198167,
        "end": 55.6915,
        "spokenText": "Cache la source. Ensuite, rappelle d’abord les groupes, puis leur contenu."
      },
      {
        "section": "step-5",
        "text": "Compare avec l’original, corrige les omissions et réessaie plus tard.",
        "start": 57.1915,
        "end": 61.807833,
        "spokenText": "Compare avec l’original, corrige les omissions et réessaie plus tard."
      },
      {
        "section": "example",
        "text": "Pomme · marteau · chemise · poire · scie · veste · banane · pince · pantalon",
        "start": 63.307833,
        "end": 71.91275,
        "spokenText": "Une pomme. Un marteau. Une chemise. Une poire. Une scie. Une veste. Une banane. Une pince. Un pantalon."
      },
      {
        "section": "explanation",
        "text": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial.",
        "start": 73.41275,
        "end": 89.045833,
        "spokenText": "Une organisation possible : fruits (pomme, poire, banane), outils (marteau, scie, pince), vêtements (chemise, veste, pantalon). Les titres servent d’indices. L’objectif est de retenir les neuf éléments, pas leur ordre initial."
      },
      {
        "section": "recall",
        "text": "Rappelle les trois groupes et autant des neuf éléments que possible, sans regarder. L’ordre dans chaque groupe est libre.",
        "start": 90.545833,
        "end": 98.432417,
        "spokenText": "Rappelle les trois groupes et autant des neuf éléments que possible. Fais-le sans regarder la liste. L’ordre dans chaque groupe est libre."
      },
      {
        "section": "transfer",
        "text": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie le contenu complet, pas seulement les titres.",
        "start": 99.932417,
        "end": 109.65491666666667,
        "spokenText": "Organise un passage par idées ou une liste par catégories utiles. N’invente pas des groupes pour atteindre un nombre fixé. Vérifie tout le contenu. Ne te limite pas aux titres."
      }
    ],
    "src": "/course-media/library/noah-meaningful-groups-fr-61e7ac8472a3.m4a",
    "bytes": 1132949,
    "sha256": "61e7ac8472a364d7f66f641e6e1d81516124386f708b8aa349481f8ef41b3bb3",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "fr",
    "duration": 102.32941666666666,
    "cues": [
      {
        "section": "title",
        "text": "Utiliser les lieux comme indices",
        "start": 0.0,
        "end": 6.7855,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment utiliser les lieux comme indices."
      },
      {
        "section": "purpose",
        "text": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver.",
        "start": 7.7855,
        "end": 17.508,
        "spokenText": "Avec la méthode des loci, tu places mentalement des contenus à des endroits fixes d’un trajet familier. Parcourir ce trajet dans ta tête fournit des indices pour les retrouver."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte.",
        "start": 19.008,
        "end": 29.049833,
        "spokenText": "Apprends d’abord un trajet stable. Des images semblables au même endroit peuvent se confondre. Les lieux soutiennent la structure et l’ordre, mais pas automatiquement la formulation exacte."
      },
      {
        "section": "step-0",
        "text": "Choisis un trajet familier avec des endroits clairement distincts.",
        "start": 30.549833,
        "end": 34.369208,
        "spokenText": "Choisis un trajet familier avec des endroits clairement distincts."
      },
      {
        "section": "step-1",
        "text": "Fixe leur ordre et répète le trajet sans contenu à apprendre.",
        "start": 35.869208,
        "end": 41.442292,
        "spokenText": "Fixe leur ordre. Répète ensuite le trajet sans contenu à apprendre."
      },
      {
        "section": "step-2",
        "text": "Associe un élément à chaque endroit par un événement imaginé marquant.",
        "start": 42.942292,
        "end": 47.558625,
        "spokenText": "Associe un élément à chaque endroit par un événement imaginé marquant."
      },
      {
        "section": "step-3",
        "text": "Parcours le trajet sans modèle et nomme les éléments.",
        "start": 49.058625,
        "end": 52.161,
        "spokenText": "Parcours le trajet sans modèle et nomme les éléments."
      },
      {
        "section": "step-4",
        "text": "Compare ton rappel et améliore les lieux confus ou les images peu efficaces.",
        "start": 53.661,
        "end": 60.590083,
        "spokenText": "Vérifie les éléments retrouvés avec la liste initiale. Améliore ensuite les lieux confus ou les images peu efficaces."
      },
      {
        "section": "example",
        "text": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie.",
        "start": 62.090083,
        "end": 69.577708,
        "spokenText": "Trajet d’exemple : porte d’entrée → meuble à chaussures → table de cuisine. Éléments : pain → savon → bougie."
      },
      {
        "section": "explanation",
        "text": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage.",
        "start": 69.997708,
        "end": 83.393792,
        "spokenText": "Un pain géant bloque la porte. Le meuble à chaussures déborde de mousse de savon. Une bougie brille sur la table de cuisine. Ce trajet est seulement un exemple ; choisis un trajet réellement familier pour ton propre apprentissage."
      },
      {
        "section": "recall",
        "text": "Visite mentalement les trois endroits. Écris l’élément associé à chacun.",
        "start": 84.893792,
        "end": 89.589833,
        "spokenText": "Visite mentalement les trois endroits. Puis écris l’élément associé à chacun."
      },
      {
        "section": "transfer",
        "text": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement.",
        "start": 91.089833,
        "end": 102.32941666666666,
        "spokenText": "Dans le palais de mémoire existant de l’application, crée un trajet familier ou utilise un trajet proposé. Commence par quelques endroits et vérifie que tu les distingues clairement."
      }
    ],
    "src": "/course-media/library/noah-method-of-loci-fr-bf1b025661ff.m4a",
    "bytes": 1086306,
    "sha256": "bf1b025661ff6742a249e106eaa28b3f7c46b284a7a863c00cc955ca8406245f",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "fr",
    "duration": 110.64120833333334,
    "cues": [
      {
        "section": "title",
        "text": "Transformer les nombres en images",
        "start": 0.0,
        "end": 7.1265,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment transformer les nombres en images."
      },
      {
        "section": "purpose",
        "text": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre.",
        "start": 8.6265,
        "end": 17.710333,
        "spokenText": "Le système majeur associe des sons consonantiques aux chiffres. Tu formes un mot et imagines une image que tu peux ensuite reconvertir en nombre."
      },
      {
        "section": "limit",
        "text": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances.",
        "start": 19.210333,
        "end": 32.846083,
        "spokenText": "Apprends d’abord les correspondances. Une image qui ne permet pas de retrouver exactement le nombre n’aide pas au rappel précis. Cette introduction utilise deux chiffres ; les leçons existantes du système majeur présentent d’autres correspondances."
      },
      {
        "section": "step-0",
        "text": "Apprends d’abord quelques correspondances fixes entre chiffres et sons.",
        "start": 34.346083,
        "end": 38.245125,
        "spokenText": "Apprends d’abord quelques correspondances fixes entre chiffres et sons."
      },
      {
        "section": "step-1",
        "text": "Lis les sons dans l’ordre des chiffres.",
        "start": 39.745125,
        "end": 42.449333,
        "spokenText": "Lis les sons, dans l’ordre des chiffres."
      },
      {
        "section": "step-2",
        "text": "Ajoute des voyelles pour former un mot concret.",
        "start": 43.949333,
        "end": 46.573917,
        "spokenText": "Ajoute des voyelles pour former un mot concret."
      },
      {
        "section": "step-3",
        "text": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires.",
        "start": 48.073917,
        "end": 53.487542,
        "spokenText": "Vérifie si le mot contient d’autres consonnes prononcées qui coderaient des chiffres supplémentaires."
      },
      {
        "section": "step-4",
        "text": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons.",
        "start": 54.987542,
        "end": 59.285042,
        "spokenText": "Retrouve le mot à partir de l’image, puis le nombre à partir de ses sons."
      },
      {
        "section": "example",
        "text": "1 → t/d ; 2 → n. Le nombre 12 peut devenir l’image d’une tonne de sable : t + n.",
        "start": 60.785042,
        "end": 74.855167,
        "spokenText": "Pour le chiffre un, utilise le premier son de tapis ou de dos. Pour le chiffre deux, utilise le premier son de nez. Pour douze, imagine une tonne de sable. Dans tonne, tu retrouves le son initial de tapis, puis celui de nez."
      },
      {
        "section": "explanation",
        "text": "La voyelle ne compte pas ici. Dans tonne, les deux lettres n représentent un seul son consonantique. Au retour, t donne 1 et n donne 2 : tu retrouves 12. Ce sont les sons qui comptent, pas simplement les lettres écrites.",
        "start": 75.515167,
        "end": 91.627667,
        "spokenText": "Dans cet exercice, les voyelles ne comptent pas. Le mot tonne s’écrit avec deux lettres identiques au milieu, mais elles représentent un seul son. Le premier son consonantique code un. Le second code deux. Tu retrouves douze. On compte les sons, pas le nombre de lettres."
      },
      {
        "section": "recall",
        "text": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées.",
        "start": 93.127667,
        "end": 99.259042,
        "spokenText": "Quel nombre code l’image d’une tonne de sable ? Explique le retour par les deux consonnes prononcées."
      },
      {
        "section": "transfer",
        "text": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Vérifie que chaque image te ramène exactement au nombre voulu.",
        "start": 100.759042,
        "end": 110.641208,
        "spokenText": "Travaille les autres correspondances fixes dans les leçons existantes avant de mémoriser des nombres plus longs. Assure-toi que chaque image te ramène exactement au nombre voulu."
      }
    ],
    "src": "/course-media/library/noah-number-images-fr-9ce3b729c6cb.m4a",
    "bytes": 1176249,
    "sha256": "9ce3b729c6cb33d145058fa5494a742b41a79849ab621f948d8cfab709855a86",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "fr",
    "duration": 120.42125,
    "cues": [
      {
        "section": "title",
        "text": "Expliquer soi-même les relations",
        "start": 0.0,
        "end": 6.807708,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment expliquer soi-même les relations."
      },
      {
        "section": "purpose",
        "text": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture.",
        "start": 7.767708,
        "end": 17.170833,
        "spokenText": "Explique avec tes propres mots pourquoi une étape a du sens ou comment deux affirmations sont liées. Tu peux ainsi découvrir des lacunes qui passent inaperçues à la lecture."
      },
      {
        "section": "limit",
        "text": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification.",
        "start": 18.670833,
        "end": 31.268167,
        "spokenText": "Une explication fluide peut être fausse. Vérifie-la dans une source fiable et reconnais les incertitudes. Cette méthode accompagne la pratique ; elle ne remplace ni les connaissances du sujet ni la vérification."
      },
      {
        "section": "step-0",
        "text": "Choisis une relation limitée que tu veux comprendre.",
        "start": 32.768167,
        "end": 35.950208,
        "spokenText": "Choisis une relation limitée que tu veux comprendre."
      },
      {
        "section": "step-1",
        "text": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions.",
        "start": 37.450208,
        "end": 43.103042,
        "spokenText": "Demande-toi pourquoi l’étape suit, ce qui reste identique et ce qui changerait dans d’autres conditions."
      },
      {
        "section": "step-2",
        "text": "Formule une explication sans copier la source.",
        "start": 44.603042,
        "end": 48.661458,
        "spokenText": "Maintenant, explique avec tes propres mots. Ne copie pas la source."
      },
      {
        "section": "step-3",
        "text": "Compare avec le raisonnement original. Distingue les faits établis des suppositions.",
        "start": 50.161458,
        "end": 54.93725,
        "spokenText": "Compare avec le raisonnement original. Distingue les faits établis des suppositions."
      },
      {
        "section": "step-4",
        "text": "Corrige les lacunes et applique ton explication à un exemple similaire.",
        "start": 56.43725,
        "end": 61.053583,
        "spokenText": "Corrige les lacunes et applique ton explication à un exemple similaire."
      },
      {
        "section": "step-5",
        "text": "Explique de nouveau la relation plus tard, sans regarder.",
        "start": 62.553583,
        "end": 66.213583,
        "spokenText": "Explique de nouveau la relation plus tard, sans regarder."
      },
      {
        "section": "example",
        "text": "Trois quarts valent six huitièmes : 3/4 = 6/8. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique.",
        "start": 67.713583,
        "end": 82.182583,
        "spokenText": "Trois quarts valent six huitièmes : trois quarts sont égaux à six huitièmes. En coupant chacune des quatre parts égales en deux, on obtient huit parts égales. Les trois quarts sélectionnés deviennent six huitièmes. La quantité sélectionnée reste identique."
      },
      {
        "section": "explanation",
        "text": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi 2/3 et 4/6 représentent la même proportion.",
        "start": 82.742583,
        "end": 96.538083,
        "spokenText": "« Multiplier le numérateur et le dénominateur par deux » décrit une règle. Couper les parts égales en deux explique pourquoi la valeur ne change pas. Pour transférer l’idée, cherche pourquoi deux tiers et quatre sixièmes représentent la même proportion."
      },
      {
        "section": "recall",
        "text": "Explique sans modèle pourquoi 3/4 et 6/8 sont égaux. Applique ensuite ton raisonnement à 2/3 et 4/6.",
        "start": 98.038083,
        "end": 106.084292,
        "spokenText": "Explique sans modèle pourquoi trois quarts et six huitièmes sont égaux. Applique ensuite ton raisonnement à deux tiers et quatre sixièmes."
      },
      {
        "section": "transfer",
        "text": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain.",
        "start": 107.584292,
        "end": 120.42125,
        "spokenText": "Choisis une étape de ton cours et explique pourquoi elle est valable. Trouve un exemple similaire pour vérifier ton raisonnement. Si tu ne peux pas vérifier de façon fiable, note la question ouverte plutôt que de prétendre être certain."
      }
    ],
    "src": "/course-media/library/noah-self-explanation-fr-bb4a8ccc8ed6.m4a",
    "bytes": 1321633,
    "sha256": "bb4a8ccc8ed637f4a5927943b4bfa5b0eb70951588966d8334f0c9bfc2eaf8d8",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "fr",
    "duration": 134.75795833333333,
    "cues": [
      {
        "section": "title",
        "text": "Espacer les révisions",
        "start": 0.0,
        "end": 6.170208,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment espacer les révisions."
      },
      {
        "section": "purpose",
        "text": "Répartis les tentatives de rappel dans le temps. Tu vérifies ainsi ce qui reste après une pause, plutôt que de répéter une réponse juste après l’avoir lue.",
        "start": 7.670208,
        "end": 19.628542,
        "spokenText": "Répartis les tentatives de rappel dans le temps. Après une pause, essaie de retrouver la réponse. Tu vérifies ainsi ce que tu as retenu. Répéter immédiatement une réponse que tu viens de lire ne suffit pas."
      },
      {
        "section": "limit",
        "text": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps.",
        "start": 21.128542,
        "end": 36.282208,
        "spokenText": "Aucun intervalle ne convient à tous les contenus et à toutes les personnes. La difficulté, les connaissances antérieures et la durée de rétention souhaitée comptent. Cet exercice explique la démarche ; seuls des rappels ultérieurs permettent de vérifier la rétention dans le temps."
      },
      {
        "section": "step-0",
        "text": "Apprends une information limitée et essaie de la rappeler une fois sans modèle.",
        "start": 37.782208,
        "end": 42.239125,
        "spokenText": "Apprends une information limitée et essaie de la rappeler une fois sans modèle."
      },
      {
        "section": "step-1",
        "text": "Prévois une autre tentative après un délai.",
        "start": 43.739125,
        "end": 46.921167,
        "spokenText": "Prévois une autre tentative après un délai."
      },
      {
        "section": "step-2",
        "text": "Essaie de répondre avant d’afficher la solution.",
        "start": 48.421167,
        "end": 51.125375,
        "spokenText": "Essaie de répondre avant d’afficher la solution."
      },
      {
        "section": "step-3",
        "text": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile.",
        "start": 52.625375,
        "end": 60.911,
        "spokenText": "Après une erreur, clarifie le sens, corrige et rappelle à nouveau. Raccourcis l’intervalle suivant si le rappel était trop difficile."
      },
      {
        "section": "step-4",
        "text": "Lorsque le rappel devient fiable, l’intervalle peut augmenter.",
        "start": 62.411,
        "end": 66.071,
        "spokenText": "Lorsque le rappel devient fiable, l’intervalle peut augmenter."
      },
      {
        "section": "step-5",
        "text": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent.",
        "start": 67.571,
        "end": 75.776833,
        "spokenText": "ANITEW planifie déjà les révisions des éléments d’entraînement enregistrés. Suis les révisions dues plutôt que de créer un calendrier concurrent."
      },
      {
        "section": "example",
        "text": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable.",
        "start": 77.276833,
        "end": 93.309417,
        "spokenText": "Mira apprend une nouvelle notion et l’explique sans modèle. Après une pause, elle réessaie et découvre une lacune. Elle compare avec la bonne explication, corrige la lacune et prévoit le prochain essai plus tôt. Elle augmente l’intervalle seulement lorsque le rappel devient fiable."
      },
      {
        "section": "explanation",
        "text": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. L’erreur indique à Mira ce qu’elle doit retravailler et l’aide à adapter l’intervalle.",
        "start": 94.809417,
        "end": 108.04575,
        "spokenText": "Le délai et la tentative de rappel comptent. Relire dix fois de suite ne remplace pas un rappel ultérieur. Grâce à son erreur, Mira sait ce qu’elle doit retravailler. Elle peut aussi adapter le délai avant son prochain essai."
      },
      {
        "section": "recall",
        "text": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?",
        "start": 109.54575,
        "end": 118.070833,
        "spokenText": "Décris la démarche de Mira : que fait-elle avant de vérifier ? Comment réagit-elle à la lacune ? Quand peut-elle augmenter l’intervalle ?"
      },
      {
        "section": "transfer",
        "text": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Terminer ce cours ne crée pas de nouvelles cartes de révision.",
        "start": 119.570833,
        "end": 134.757958,
        "spokenText": "Utilise les révisions dues pour les éléments d’entraînement enregistrés. Pour un contenu extérieur à l’application, prévois un test ultérieur et adapte le délai au rappel réel. Ce cours ne crée aucune nouvelle carte de révision quand tu le termines."
      }
    ],
    "src": "/course-media/library/noah-spaced-practice-fr-e439c8f7f0c0.m4a",
    "bytes": 1477071,
    "sha256": "e439c8f7f0c010b9974f230af29af4bab6cc637e6bc765a31d6a3957240f5a9a",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "story-method",
    "coach": "noah",
    "language": "fr",
    "duration": 104.34837500000002,
    "cues": [
      {
        "start": 0.0,
        "end": 1.589875,
        "text": "Bienvenue sur ANITEW.",
        "spokenText": "Bienvenue sur ANITEW."
      },
      {
        "start": 2.589875,
        "end": 6.807708333333333,
        "text": "Je suis un coach pédagogique créé par intelligence artificielle.",
        "spokenText": "Je suis un coach pédagogique créé par intelligence artificielle."
      },
      {
        "start": 7.427708333333333,
        "end": 10.848708333333333,
        "text": "Aujourd'hui, nous allons découvrir la méthode des histoires.",
        "spokenText": "Aujourd'hui, nous allons découvrir la méthode des histoires."
      },
      {
        "start": 12.348708333333333,
        "end": 18.878916666666665,
        "text": "La méthode des histoires est une technique de mémorisation : elle relie plusieurs informations dans une même histoire.",
        "spokenText": "La méthode des histoires est une technique de mémorisation. Elle relie plusieurs informations dans une même histoire."
      },
      {
        "start": 20.378916666666665,
        "end": 26.350749999999998,
        "text": "Elle peut aider à retenir un ordre, par exemple une liste de courses ou les points principaux d'un exposé.",
        "spokenText": "Elle peut aider à retenir un ordre. Par exemple une liste de courses ou les points principaux d'un exposé."
      },
      {
        "start": 27.850749999999998,
        "end": 30.793875,
        "text": "Elle ne remplace pas la compréhension du contenu.",
        "spokenText": "Elle ne remplace pas la compréhension du contenu."
      },
      {
        "start": 32.293875,
        "end": 38.42525,
        "text": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même.",
        "spokenText": "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même."
      },
      {
        "start": 39.20525,
        "end": 42.307625,
        "text": "Ton objectif : retrouver trois mots dans le bon ordre.",
        "spokenText": "Ton objectif est de retrouver trois mots dans le bon ordre."
      },
      {
        "start": 43.807625,
        "end": 47.627,
        "text": "Voici notre exemple : clé, citron, vélo.",
        "spokenText": "Voici notre exemple. clé, citron, vélo."
      },
      {
        "start": 49.127,
        "end": 52.468333333333334,
        "text": "Imagine d'abord une clé géante qui presse un citron.",
        "spokenText": "Imagine d'abord une clé géante qui presse un citron."
      },
      {
        "start": 53.968333333333334,
        "end": 57.787708333333335,
        "text": "Le jus de citron éclabousse un vélo et fait tourner ses roues.",
        "spokenText": "Le jus de citron éclabousse un vélo et fait tourner ses roues."
      },
      {
        "start": 59.287708333333335,
        "end": 64.30266666666667,
        "text": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième.",
        "spokenText": "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième."
      },
      {
        "start": 64.92266666666667,
        "end": 68.66237500000001,
        "text": "Cette histoire inhabituelle sert simplement d'aide-mémoire.",
        "spokenText": "Cette histoire inhabituelle sert simplement d'aide-mémoire."
      },
      {
        "start": 69.042375,
        "end": 72.38370833333335,
        "text": "L'essentiel est de te représenter clairement les actions.",
        "spokenText": "L'essentiel est de te représenter clairement les actions."
      },
      {
        "start": 73.88370833333335,
        "end": 76.18983333333334,
        "text": "Les images vont maintenant disparaître.",
        "spokenText": "Les images vont maintenant disparaître."
      },
      {
        "start": 76.68983333333334,
        "end": 80.11083333333335,
        "text": "Fais une pause et retrouve les trois mots dans le bon ordre.",
        "spokenText": "Fais une pause et retrouve les trois mots dans le bon ordre."
      },
      {
        "start": 80.65083333333335,
        "end": 83.11616666666669,
        "text": "Quand tu es prêt, affiche la réponse.",
        "spokenText": "Quand tu es prêt, affiche la réponse."
      },
      {
        "start": 84.61616666666669,
        "end": 88.03716666666669,
        "text": "Les mots étaient : clé, citron, vélo.",
        "spokenText": "Les mots étaient : clé, citron, vélo."
      },
      {
        "start": 88.5971666666667,
        "end": 93.29320833333337,
        "text": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau.",
        "spokenText": "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau."
      },
      {
        "start": 94.79320833333337,
        "end": 99.56900000000003,
        "text": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder.",
        "spokenText": "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder."
      },
      {
        "start": 100.52900000000002,
        "end": 104.34837500000002,
        "text": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme.",
        "spokenText": "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme."
      }
    ],
    "src": "/course-media/library/noah-story-method-fr-44954b103a07.m4a",
    "bytes": 997258,
    "sha256": "44954b103a07992900a0768a6dec3bc8ebb4a976ecada14060be54f1d8c36678",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "fr",
    "duration": 121.578375,
    "cues": [
      {
        "section": "title",
        "text": "Retenir le sens d’un texte long",
        "start": 0.0,
        "end": 7.206208,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment retenir le sens d’un texte long."
      },
      {
        "section": "purpose",
        "text": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen.",
        "start": 8.706208,
        "end": 17.710208,
        "spokenText": "Apprends à restituer les idées et les liens d’un texte sans le regarder. Cette méthode convient aux textes documentaires, aux présentations et à la préparation d’un examen."
      },
      {
        "section": "limit",
        "text": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage et allonge-le lorsque tu sais l’expliquer.",
        "start": 19.210208,
        "end": 31.807542,
        "spokenText": "Un résumé ne conserve pas tous les détails. Travaille séparément les chiffres ou les formulations exactes lorsqu’ils sont importants. Commence par un court passage. Allonge ce passage quand tu peux en expliquer le sens."
      },
      {
        "section": "step-0",
        "text": "Lis un passage et clarifie les termes inconnus.",
        "start": 33.307542,
        "end": 37.04725,
        "spokenText": "Commence par lire un passage. Clarifie les termes inconnus."
      },
      {
        "section": "step-1",
        "text": "Découpe-le en idées et donne un titre court à chacune.",
        "start": 38.54725,
        "end": 42.742875,
        "spokenText": "Repère les idées du passage. Donne un titre court à chacune."
      },
      {
        "section": "step-2",
        "text": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?",
        "start": 44.242875,
        "end": 49.018667,
        "spokenText": "Pose une question par partie : que se passe-t-il, pourquoi et avec quelles conséquences ?"
      },
      {
        "section": "step-3",
        "text": "Cache le texte et réponds avec tes propres mots.",
        "start": 50.518667,
        "end": 53.3025,
        "spokenText": "Cache le texte et réponds avec tes propres mots."
      },
      {
        "section": "step-4",
        "text": "Compare avec l’original. Corrige les idées manquantes et les liens erronés.",
        "start": 54.8025,
        "end": 61.780208,
        "spokenText": "Compare ton rappel avec le texte original. Ajoute les idées manquantes. Corrige les erreurs dans les liens entre les idées."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard. Adapte l’intervalle à la qualité de ton rappel.",
        "start": 63.280208,
        "end": 68.374875,
        "spokenText": "Plus tard, recommence le rappel. Adapte le délai selon la qualité de ta réponse."
      },
      {
        "section": "example",
        "text": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. L’eau qui s’évapore par les feuilles contribue au refroidissement. Pour rester en bonne santé pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau et d’espace pour leurs racines.",
        "start": 69.874875,
        "end": 88.704417,
        "spokenText": "Une ville plante des arbres le long d’une route très fréquentée. Leur feuillage apporte de l’ombre. Les feuilles rejettent de l’eau par évaporation. Cette évaporation contribue au refroidissement. Pendant les périodes sèches, les arbres ont besoin de suffisamment d’eau. Leurs racines ont aussi besoin d’espace pour rester en bonne santé."
      },
      {
        "section": "explanation",
        "text": "Trois parties : l’action (planter des arbres), les effets (ombre et évaporation) et les conditions (eau et espace pour les racines). Ce plan conserve les liens entre les idées.",
        "start": 90.204417,
        "end": 104.878708,
        "spokenText": "On distingue trois parties. Premièrement, l’action : planter des arbres. Deuxièmement, les effets : l’ombre et l’évaporation. Troisièmement, les conditions : de l’eau et de l’espace pour les racines. Ce plan conserve les liens entre les idées."
      },
      {
        "section": "recall",
        "text": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions.",
        "start": 106.378708,
        "end": 111.393667,
        "spokenText": "Sans regarder le texte, explique l’action décrite, ses effets et ses conditions."
      },
      {
        "section": "transfer",
        "text": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage.",
        "start": 112.893667,
        "end": 121.578375,
        "spokenText": "Choisis un court texte documentaire. Prépare trois questions, mets le texte de côté et réponds. Augmente progressivement la longueur du passage."
      }
    ],
    "src": "/course-media/library/noah-text-meaning-fr-c9b1c22292b2.m4a",
    "bytes": 1298289,
    "sha256": "c9b1c22292b25e8b66afa2f6bad915dbbb8f864d3f2ecae05573224db2f1d290",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "fr",
    "duration": 101.90454166666666,
    "cues": [
      {
        "section": "title",
        "text": "Apprendre un texte mot pour mot",
        "start": 0.0,
        "end": 6.807708,
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment apprendre un texte mot pour mot."
      },
      {
        "section": "purpose",
        "text": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi.",
        "start": 8.307708,
        "end": 15.954917,
        "spokenText": "Travaille la formulation exacte d’un poème, d’une définition ou d’un court discours. Les petits mots et leur ordre comptent aussi."
      },
      {
        "section": "limit",
        "text": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots.",
        "start": 17.454917,
        "end": 27.416917,
        "spokenText": "Réciter exactement ne prouve pas que tu as compris. Clarifie d’abord le sens. Des images mentales peuvent soutenir l’ordre des idées, mais elles ne remplacent pas le travail sur les mots."
      },
      {
        "section": "step-0",
        "text": "Comprends le texte et choisis un court passage cohérent.",
        "start": 28.916917,
        "end": 32.019292,
        "spokenText": "Comprends le texte et choisis un court passage cohérent."
      },
      {
        "section": "step-1",
        "text": "Lis-le attentivement et prononce-le clairement une fois.",
        "start": 33.519292,
        "end": 39.251875,
        "spokenText": "Commence par lire le passage attentivement. Lis ensuite le passage à voix haute, une seule fois."
      },
      {
        "section": "step-2",
        "text": "Cache-le, puis récite-le ou écris-le de mémoire.",
        "start": 40.751875,
        "end": 44.013583,
        "spokenText": "Cache-le, puis récite-le ou écris-le de mémoire."
      },
      {
        "section": "step-3",
        "text": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts.",
        "start": 45.513583,
        "end": 50.289375,
        "spokenText": "Compare mot à mot. Corrige les omissions, les inversions et les ajouts."
      },
      {
        "section": "step-4",
        "text": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu.",
        "start": 51.789375,
        "end": 57.203,
        "spokenText": "Travaille le passage suivant, puis la transition entre les deux. Commence parfois au milieu."
      },
      {
        "section": "step-5",
        "text": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable.",
        "start": 58.703,
        "end": 64.116625,
        "spokenText": "Essaie de nouveau plus tard sans modèle. Allonge le passage lorsque le rappel devient fiable."
      },
      {
        "section": "example",
        "text": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée.",
        "start": 65.616625,
        "end": 72.226583,
        "spokenText": "Le matin, j’ouvre la fenêtre. L’air frais entre dans la pièce. Ensuite, je commence ma journée."
      },
      {
        "section": "explanation",
        "text": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Lors d’un autre essai, commence aussi par « L’air frais… ».",
        "start": 73.726583,
        "end": 83.84825,
        "spokenText": "Les trois phrases forment trois unités de travail. Apprends la première, puis la deuxième et leur transition. Au prochain essai, commence aussi par les mots : l’air frais."
      },
      {
        "section": "recall",
        "text": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible.",
        "start": 85.34825,
        "end": 90.761875,
        "spokenText": "Écris les trois phrases de mémoire en respectant leur formulation aussi précisément que possible."
      },
      {
        "section": "transfer",
        "text": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis.",
        "start": 92.261875,
        "end": 101.90454166666666,
        "spokenText": "Choisis un court passage dont la formulation compte pour toi. Vérifie les mots dans l’original : une reformulation ne répond pas à cet objectif précis."
      }
    ],
    "src": "/course-media/library/noah-text-verbatim-fr-a86d52649cf0.m4a",
    "bytes": 1041676,
    "sha256": "a86d52649cf0d35d877de5ae94d0db481129af573c30b0b76ba26355e8bfaacd",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "de",
    "duration": 97.53000000000003,
    "cues": [
      {
        "section": "title",
        "text": "Alle zehn Ziffer-Laute",
        "spokenText": "Willkommen bei ANITEW. Heute geht es um alle zehn Ziffer-Laute.",
        "start": 0.0,
        "end": 4.99
      },
      {
        "section": "purpose",
        "text": "Du lernst alle zehn festen Ziffer-Laut-Paare des Major-Systems. Erst damit lässt sich jede Zahl in ein Wort übersetzen, und zurück.",
        "start": 5.59,
        "end": 13.75
      },
      {
        "section": "limit",
        "text": "Zehn Paare auf einmal sind viel. Lerne sie in kleinen Gruppen und wiederhole sie, bis sie ohne Nachdenken sitzen. Es zählen Laute, nicht Buchstaben.",
        "start": 14.2,
        "end": 24.6
      },
      {
        "section": "step-0",
        "text": "Eins ist t oder d, zwei ist n, drei ist m: so viele Abstriche wie die Ziffer.",
        "start": 25.05,
        "end": 31.37
      },
      {
        "section": "step-1",
        "text": "Vier ist r, denn vier endet auf r. Fünf ist l, die Hand mit fünf Fingern bildet ein L. Neun ist p oder b, die Neun gespiegelt ist ein p.",
        "start": 31.82,
        "end": 41.98
      },
      {
        "section": "step-2",
        "text": "Sieben ist k oder g, zwei Siebenen ergeben ein K. Acht ist f oder w, das f hat zwei Schlaufen wie die Acht.",
        "start": 42.43,
        "end": 50.03
      },
      {
        "section": "step-3",
        "text": "Null ist s oder z, die Null ist rund wie ein zischendes S. Sechs ist sch, ch oder j, ein gespiegeltes j ist eine Sechs.",
        "start": 50.48,
        "end": 59.76
      },
      {
        "section": "step-4",
        "text": "Prüfe dich gemischt: von der Ziffer zum Laut und vom Laut zur Ziffer.",
        "start": 60.21,
        "end": 64.45
      },
      {
        "section": "example",
        "text": "Rose, Kamm, Hafen.",
        "start": 64.9,
        "end": 67.46
      },
      {
        "section": "explanation",
        "text": "In Rose stehen r und s, also vier und null: vierzig. In Kamm stehen k und m: dreiundsiebzig, das doppelte m ist ein einziger Laut. In Hafen zählt das h nicht; f und n ergeben zweiundachtzig.",
        "start": 67.91,
        "end": 83.11
      },
      {
        "section": "recall",
        "text": "Übersetze Rose, Kamm und Hafen zurück in Zahlen und nenne zu jeder Ziffer den Laut.",
        "start": 83.56,
        "end": 88.76
      },
      {
        "section": "transfer",
        "text": "Wiederhole die zehn Paare in den nächsten Tagen gemischt. Bilde dann Wörter für eigene Zahlen, etwa eine Hausnummer, und prüfe jedes Mal den Rückweg.",
        "start": 89.21,
        "end": 97.53
      }
    ],
    "src": "/course-media/library/atta-major-digits-de-34edf1d56bd6.m4a",
    "bytes": 1170335,
    "sha256": "34edf1d56bd6336941d9fd246a948580529fcfaeffe1746e4f2075e6920016bc"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "en",
    "duration": 98.370042,
    "cues": [
      {
        "section": "title",
        "text": "All ten digit sounds",
        "spokenText": "Welcome to ANITEW. Today we will explore all ten digit sounds.",
        "start": 0.0,
        "end": 5.35
      },
      {
        "section": "purpose",
        "text": "You learn all ten fixed digit-to-sound pairs of the Major System. Only then can every number be turned into a word, and back.",
        "start": 5.95,
        "end": 13.87
      },
      {
        "section": "limit",
        "text": "Ten pairs at once is a lot. Learn them in small groups and repeat them until they come without thinking. Sounds count, not letters.",
        "start": 14.32,
        "end": 23.68
      },
      {
        "section": "step-0",
        "text": "One is t or d, two is n, three is m: as many downstrokes as the digit.",
        "start": 24.13,
        "end": 30.93
      },
      {
        "section": "step-1",
        "text": "Four is r, because four ends in r. Five is l, the Roman fifty is an L. Nine is p or b, a mirrored nine is a p.",
        "start": 31.38,
        "end": 40.82
      },
      {
        "section": "step-2",
        "text": "Seven is k or hard g, two sevens make a K. Eight is f or v, a written f has two loops like an eight.",
        "start": 41.27,
        "end": 49.67
      },
      {
        "section": "step-3",
        "text": "Zero is s or z, as zero starts with z. Six is sh, ch or j, a mirrored j looks like a six.",
        "start": 50.12,
        "end": 59.48
      },
      {
        "section": "step-4",
        "text": "Test yourself in mixed order: from digit to sound and from sound to digit.",
        "start": 59.93,
        "end": 64.730042
      },
      {
        "section": "example",
        "text": "Rose, comb, fan.",
        "start": 65.180042,
        "end": 67.500042
      },
      {
        "section": "explanation",
        "text": "Rose holds r and z: four and zero, forty. Comb holds k and m: seventy-three, the b is silent and does not count. Fan holds f and n: eighty-two. Only spoken consonant sounds count.",
        "start": 67.950042,
        "end": 82.510042
      },
      {
        "section": "recall",
        "text": "Turn rose, comb and fan back into numbers and name the sound for each digit.",
        "start": 82.960042,
        "end": 88.160042
      },
      {
        "section": "transfer",
        "text": "Repeat the ten pairs in mixed order over the next few days. Then form words for numbers of your own, such as a house number, and check the way back every time.",
        "start": 88.610042,
        "end": 98.370042
      }
    ],
    "src": "/course-media/library/atta-major-digits-en-1981a81d9d71.m4a",
    "bytes": 1169120,
    "sha256": "1981a81d9d71e8d1e522f82c4589a6750e3af3d9c35ba6adcb50ae5760e88cfe",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "fr",
    "duration": 107.67387500000004,
    "cues": [
      {
        "section": "title",
        "text": "Les dix sons des chiffres",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir les dix sons des chiffres.",
        "start": 0.0,
        "end": 6.253833
      },
      {
        "section": "purpose",
        "text": "Tu apprends les dix paires fixes chiffre-son du système Major. C’est seulement ainsi que chaque nombre peut devenir un mot, et inversement.",
        "start": 6.853833,
        "end": 14.933875
      },
      {
        "section": "limit",
        "text": "Dix paires d’un coup, c’est beaucoup. Apprends-les par petits groupes et répète-les jusqu’à ce qu’elles viennent sans réfléchir. Ce sont les sons qui comptent, pas les lettres.",
        "start": 15.383875,
        "end": 24.823875
      },
      {
        "section": "step-0",
        "text": "Un, c’est t ou d, deux c’est n, trois c’est m : autant de jambages que le chiffre.",
        "start": 25.273875,
        "end": 32.873875
      },
      {
        "section": "step-1",
        "text": "Quatre, c’est r, car quatre se termine par r. Cinq, c’est l, le cinquante romain est un L. Neuf, c’est p ou b, un neuf retourné est un p.",
        "start": 33.323875,
        "end": 46.523875
      },
      {
        "section": "step-2",
        "text": "Sept, c’est k ou g dur, deux sept accolés forment un K. Huit, c’est f ou v, le f écrit a deux boucles comme le huit.",
        "start": 46.973875,
        "end": 55.853875
      },
      {
        "section": "step-3",
        "text": "Zéro, c’est s ou z, comme le z de zéro. Six, c’est ch ou j, un j retourné ressemble à un six.",
        "start": 56.303875,
        "end": 66.383875
      },
      {
        "section": "step-4",
        "text": "Teste-toi dans le désordre : du chiffre au son et du son au chiffre.",
        "start": 66.833875,
        "end": 71.873875
      },
      {
        "section": "example",
        "text": "Rose, cime, faune.",
        "start": 72.323875,
        "end": 74.963875
      },
      {
        "section": "explanation",
        "text": "Rose contient r et z : quatre et zéro, quarante. Cime contient k et m : soixante-treize. Faune contient f et n : quatre-vingt-deux. Seuls les sons consonnes prononcés comptent.",
        "start": 75.413875,
        "end": 90.853875
      },
      {
        "section": "recall",
        "text": "Retraduis rose, cime et faune en nombres et donne le son de chaque chiffre.",
        "start": 91.303875,
        "end": 96.263875
      },
      {
        "section": "transfer",
        "text": "Répète les dix paires dans le désordre les jours suivants. Forme ensuite des mots pour tes propres nombres, par exemple un numéro de maison, et vérifie à chaque fois le chemin du retour.",
        "start": 96.713875,
        "end": 107.673875
      }
    ],
    "src": "/course-media/library/atta-major-digits-fr-6df96c8d5d02.m4a",
    "bytes": 1236783,
    "sha256": "6df96c8d5d02c6ce1901cf5055a37c3da98c7de4b6295815a165a429d68eab32",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "de",
    "duration": 100.220042,
    "cues": [
      {
        "section": "title",
        "text": "Alle zehn Ziffer-Laute",
        "spokenText": "Willkommen bei ANITEW. Heute geht es um alle zehn Ziffer-Laute.",
        "start": 0.0,
        "end": 4.64
      },
      {
        "section": "purpose",
        "text": "Du lernst alle zehn festen Ziffer-Laut-Paare des Major-Systems. Erst damit lässt sich jede Zahl in ein Wort übersetzen, und zurück.",
        "start": 5.24,
        "end": 13.48
      },
      {
        "section": "limit",
        "text": "Zehn Paare auf einmal sind viel. Lerne sie in kleinen Gruppen und wiederhole sie, bis sie ohne Nachdenken sitzen. Es zählen Laute, nicht Buchstaben.",
        "start": 13.93,
        "end": 23.77
      },
      {
        "section": "step-0",
        "text": "Eins ist t oder d, zwei ist n, drei ist m: so viele Abstriche wie die Ziffer.",
        "start": 24.22,
        "end": 31.100042
      },
      {
        "section": "step-1",
        "text": "Vier ist r, denn vier endet auf r. Fünf ist l, die Hand mit fünf Fingern bildet ein L. Neun ist p oder b, die Neun gespiegelt ist ein p.",
        "start": 31.550042,
        "end": 42.670042
      },
      {
        "section": "step-2",
        "text": "Sieben ist k oder g, zwei Siebenen ergeben ein K. Acht ist f oder w, das f hat zwei Schlaufen wie die Acht.",
        "start": 43.120042,
        "end": 50.960042
      },
      {
        "section": "step-3",
        "text": "Null ist s oder z, die Null ist rund wie ein zischendes S. Sechs ist sch, ch oder j, ein gespiegeltes j ist eine Sechs.",
        "start": 51.410042,
        "end": 61.090042
      },
      {
        "section": "step-4",
        "text": "Prüfe dich gemischt: von der Ziffer zum Laut und vom Laut zur Ziffer.",
        "start": 61.540042,
        "end": 65.780042
      },
      {
        "section": "example",
        "text": "Rose, Kamm, Hafen.",
        "start": 66.230042,
        "end": 68.870042
      },
      {
        "section": "explanation",
        "text": "In Rose stehen r und s, also vier und null: vierzig. In Kamm stehen k und m: dreiundsiebzig, das doppelte m ist ein einziger Laut. In Hafen zählt das h nicht; f und n ergeben zweiundachtzig.",
        "start": 69.320042,
        "end": 84.040042
      },
      {
        "section": "recall",
        "text": "Übersetze Rose, Kamm und Hafen zurück in Zahlen und nenne zu jeder Ziffer den Laut.",
        "start": 84.490042,
        "end": 90.170042
      },
      {
        "section": "transfer",
        "text": "Wiederhole die zehn Paare in den nächsten Tagen gemischt. Bilde dann Wörter für eigene Zahlen, etwa eine Hausnummer, und prüfe jedes Mal den Rückweg.",
        "start": 90.620042,
        "end": 100.220042
      }
    ],
    "src": "/course-media/library/lin-major-digits-de-edc8bcc63daa.m4a",
    "bytes": 1162263,
    "sha256": "edc8bcc63daada1b299c7e30ec3d055f470f68249b7ab4955623809274419409"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "en",
    "duration": 98.29773242630384,
    "cues": [
      {
        "section": "title",
        "text": "All ten digit sounds",
        "spokenText": "Welcome to ANITEW. Today we will explore all ten digit sounds.",
        "start": 0.0,
        "end": 5.333333
      },
      {
        "section": "purpose",
        "text": "You learn all ten fixed digit-to-sound pairs of the Major System. Only then can every number be turned into a word, and back.",
        "start": 5.933333,
        "end": 13.851338
      },
      {
        "section": "limit",
        "text": "Ten pairs at once is a lot. Learn them in small groups and repeat them until they come without thinking. Sounds count, not letters.",
        "start": 14.301361,
        "end": 23.659002
      },
      {
        "section": "step-0",
        "text": "One is t or d, two is n, three is m: as many downstrokes as the digit.",
        "start": 24.10898,
        "end": 30.900816
      },
      {
        "section": "step-1",
        "text": "Four is r, because four ends in r. Five is l, the Roman fifty is an L. Nine is p or b, a mirrored nine is a p.",
        "start": 31.350794,
        "end": 40.789705
      },
      {
        "section": "step-2",
        "text": "Seven is k or hard g, two sevens make a K. Eight is f or v, a written f has two loops like an eight.",
        "start": 41.239728,
        "end": 49.633741
      },
      {
        "section": "step-3",
        "text": "Zero is s or z, as zero starts with z. Six is sh, ch or j, a mirrored j looks like a six.",
        "start": 50.083719,
        "end": 59.441361
      },
      {
        "section": "step-4",
        "text": "Test yourself in mixed order: from digit to sound and from sound to digit.",
        "start": 59.891383,
        "end": 64.686304
      },
      {
        "section": "example",
        "text": "Rose, comb, fan.",
        "start": 65.136327,
        "end": 67.446712
      },
      {
        "section": "explanation",
        "text": "Rose holds r and z: four and zero, forty. Comb holds k and m: seventy-three, the b is silent and does not count. Fan holds f and n: eighty-two. Only spoken consonant sounds count.",
        "start": 67.896735,
        "end": 82.455646
      },
      {
        "section": "recall",
        "text": "Turn rose, comb and fan back into numbers and name the sound for each digit.",
        "start": 82.905669,
        "end": 88.095329
      },
      {
        "section": "transfer",
        "text": "Repeat the ten pairs in mixed order over the next few days. Then form words for numbers of your own, such as a house number, and check the way back every time.",
        "start": 88.545351,
        "end": 98.297732
      }
    ],
    "src": "/course-media/library/lin-major-digits-en-7751f8022eb2.m4a",
    "bytes": 1107850,
    "sha256": "7751f8022eb21bacd75524b86bfec2cb037277efe7a2ddce5442ea187ea249f2",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "fr",
    "duration": 92.82000000000002,
    "cues": [
      {
        "section": "title",
        "text": "Les dix sons des chiffres",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir les dix sons des chiffres.",
        "start": 0.0,
        "end": 5.8
      },
      {
        "section": "purpose",
        "text": "Tu apprends les dix paires fixes chiffre-son du système Major. C’est seulement ainsi que chaque nombre peut devenir un mot, et inversement.",
        "start": 6.4,
        "end": 14.16
      },
      {
        "section": "limit",
        "text": "Dix paires d’un coup, c’est beaucoup. Apprends-les par petits groupes et répète-les jusqu’à ce qu’elles viennent sans réfléchir. Ce sont les sons qui comptent, pas les lettres.",
        "start": 14.61,
        "end": 24.05
      },
      {
        "section": "step-0",
        "text": "Un, c’est t ou d, deux c’est n, trois c’est m : autant de jambages que le chiffre.",
        "start": 24.5,
        "end": 29.94
      },
      {
        "section": "step-1",
        "text": "Quatre, c’est r, car quatre se termine par r. Cinq, c’est l, le cinquante romain est un L. Neuf, c’est p ou b, un neuf retourné est un p.",
        "start": 30.39,
        "end": 40.79
      },
      {
        "section": "step-2",
        "text": "Sept, c’est k ou g dur, deux sept accolés forment un K. Huit, c’est f ou v, le f écrit a deux boucles comme le huit.",
        "start": 41.24,
        "end": 49.32
      },
      {
        "section": "step-3",
        "text": "Zéro, c’est s ou z, comme le z de zéro. Six, c’est ch ou j, un j retourné ressemble à un six.",
        "start": 49.77,
        "end": 57.53
      },
      {
        "section": "step-4",
        "text": "Teste-toi dans le désordre : du chiffre au son et du son au chiffre.",
        "start": 57.98,
        "end": 62.54
      },
      {
        "section": "example",
        "text": "Rose, cime, faune.",
        "start": 62.99,
        "end": 65.07
      },
      {
        "section": "explanation",
        "text": "Rose contient r et z : quatre et zéro, quarante. Cime contient k et m : soixante-treize. Faune contient f et n : quatre-vingt-deux. Seuls les sons consonnes prononcés comptent.",
        "start": 65.52,
        "end": 78.48
      },
      {
        "section": "recall",
        "text": "Retraduis rose, cime et faune en nombres et donne le son de chaque chiffre.",
        "start": 78.93,
        "end": 83.33
      },
      {
        "section": "transfer",
        "text": "Répète les dix paires dans le désordre les jours suivants. Forme ensuite des mots pour tes propres nombres, par exemple un numéro de maison, et vérifie à chaque fois le chemin du retour.",
        "start": 83.78,
        "end": 92.82
      }
    ],
    "src": "/course-media/library/lin-major-digits-fr-bc439223a8ea.m4a",
    "bytes": 1066761,
    "sha256": "bc439223a8ead12f7f95f5a16ae7ff0f066f3adf83fdb40dcad10e57d1257366",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "de",
    "duration": 100.92145833333335,
    "cues": [
      {
        "section": "title",
        "text": "Alle zehn Ziffer-Laute",
        "spokenText": "Willkommen bei ANITEW. Heute geht es um alle zehn Ziffer-Laute.",
        "start": 0.0,
        "end": 4.956292
      },
      {
        "section": "purpose",
        "text": "Du lernst alle zehn festen Ziffer-Laut-Paare des Major-Systems. Erst damit lässt sich jede Zahl in ein Wort übersetzen, und zurück.",
        "start": 5.556292,
        "end": 14.475583
      },
      {
        "section": "limit",
        "text": "Zehn Paare auf einmal sind viel. Lerne sie in kleinen Gruppen und wiederhole sie, bis sie ohne Nachdenken sitzen. Es zählen Laute, nicht Buchstaben.",
        "start": 14.925583,
        "end": 24.563333
      },
      {
        "section": "step-0",
        "text": "Eins ist t oder d, zwei ist n, drei ist m: so viele Abstriche wie die Ziffer.",
        "start": 25.013333,
        "end": 31.778125
      },
      {
        "section": "step-1",
        "text": "Vier ist r, denn vier endet auf r. Fünf ist l, die Hand mit fünf Fingern bildet ein L. Neun ist p oder b, die Neun gespiegelt ist ein p.",
        "start": 32.228125,
        "end": 43.462833
      },
      {
        "section": "step-2",
        "text": "Sieben ist k oder g, zwei Siebenen ergeben ein K. Acht ist f oder w, das f hat zwei Schlaufen wie die Acht.",
        "start": 43.912833,
        "end": 51.954208
      },
      {
        "section": "step-3",
        "text": "Null ist s oder z, die Null ist rund wie ein zischendes S. Sechs ist sch, ch oder j, ein gespiegeltes j ist eine Sechs.",
        "start": 52.404208,
        "end": 62.121792
      },
      {
        "section": "step-4",
        "text": "Prüfe dich gemischt: von der Ziffer zum Laut und vom Laut zur Ziffer.",
        "start": 62.571792,
        "end": 66.785458
      },
      {
        "section": "example",
        "text": "Rose, Kamm, Hafen.",
        "start": 67.235458,
        "end": 70.095458
      },
      {
        "section": "explanation",
        "text": "In Rose stehen r und s, also vier und null: vierzig. In Kamm stehen k und m: dreiundsiebzig, das doppelte m ist ein einziger Laut. In Hafen zählt das h nicht; f und n ergeben zweiundachtzig.",
        "start": 70.545458,
        "end": 84.895458
      },
      {
        "section": "recall",
        "text": "Übersetze Rose, Kamm und Hafen zurück in Zahlen und nenne zu jeder Ziffer den Laut.",
        "start": 85.345458,
        "end": 91.312708
      },
      {
        "section": "transfer",
        "text": "Wiederhole die zehn Paare in den nächsten Tagen gemischt. Bilde dann Wörter für eigene Zahlen, etwa eine Hausnummer, und prüfe jedes Mal den Rückweg.",
        "start": 91.762708,
        "end": 100.921458
      }
    ],
    "src": "/course-media/library/noah-major-digits-de-e4ecc4efd7c0.m4a",
    "bytes": 1203501,
    "sha256": "e4ecc4efd7c0716372456a9e4b2e60010b8129d9a86849be2bcfee5373cf7bef",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "en",
    "duration": 91.73000000000003,
    "cues": [
      {
        "section": "title",
        "text": "All ten digit sounds",
        "spokenText": "Welcome to ANITEW. Today we will explore all ten digit sounds.",
        "start": 0.0,
        "end": 5.67
      },
      {
        "section": "purpose",
        "text": "You learn all ten fixed digit-to-sound pairs of the Major System. Only then can every number be turned into a word, and back.",
        "start": 6.27,
        "end": 13.47
      },
      {
        "section": "limit",
        "text": "Ten pairs at once is a lot. Learn them in small groups and repeat them until they come without thinking. Sounds count, not letters.",
        "start": 13.92,
        "end": 22.0
      },
      {
        "section": "step-0",
        "text": "One is t or d, two is n, three is m: as many downstrokes as the digit.",
        "start": 22.45,
        "end": 28.37
      },
      {
        "section": "step-1",
        "text": "Four is r, because four ends in r. Five is l, the Roman fifty is an L. Nine is p or b, a mirrored nine is a p.",
        "start": 28.82,
        "end": 37.7
      },
      {
        "section": "step-2",
        "text": "Seven is k or hard g, two sevens make a K. Eight is f or v, a written f has two loops like an eight.",
        "start": 38.15,
        "end": 46.07
      },
      {
        "section": "step-3",
        "text": "Zero is s or z, as zero starts with z. Six is sh, ch or j, a mirrored j looks like a six.",
        "start": 46.52,
        "end": 55.8
      },
      {
        "section": "step-4",
        "text": "Test yourself in mixed order: from digit to sound and from sound to digit.",
        "start": 56.25,
        "end": 61.13
      },
      {
        "section": "example",
        "text": "Rose, comb, fan.",
        "start": 61.58,
        "end": 63.82
      },
      {
        "section": "explanation",
        "text": "Rose holds r and z: four and zero, forty. Comb holds k and m: seventy-three, the b is silent and does not count. Fan holds f and n: eighty-two. Only spoken consonant sounds count.",
        "start": 64.27,
        "end": 77.23
      },
      {
        "section": "recall",
        "text": "Turn rose, comb and fan back into numbers and name the sound for each digit.",
        "start": 77.68,
        "end": 82.72
      },
      {
        "section": "transfer",
        "text": "Repeat the ten pairs in mixed order over the next few days. Then form words for numbers of your own, such as a house number, and check the way back every time.",
        "start": 83.17,
        "end": 91.73
      }
    ],
    "src": "/course-media/library/noah-major-digits-en-a53745d2214f.m4a",
    "bytes": 1084825,
    "sha256": "a53745d2214f5f9b12e7b3d18c35671f0bea83150c62244c33da372b6772428e",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "fr",
    "duration": 95.72320833333333,
    "cues": [
      {
        "section": "title",
        "text": "Les dix sons des chiffres",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir les dix sons des chiffres.",
        "start": 0.0,
        "end": 5.931208
      },
      {
        "section": "purpose",
        "text": "Tu apprends les dix paires fixes chiffre-son du système Major. C’est seulement ainsi que chaque nombre peut devenir un mot, et inversement.",
        "start": 6.531208,
        "end": 14.258208
      },
      {
        "section": "limit",
        "text": "Dix paires d’un coup, c’est beaucoup. Apprends-les par petits groupes et répète-les jusqu’à ce qu’elles viennent sans réfléchir. Ce sont les sons qui comptent, pas les lettres.",
        "start": 14.708208,
        "end": 23.712208
      },
      {
        "section": "step-0",
        "text": "Un, c’est t ou d, deux c’est n, trois c’est m : autant de jambages que le chiffre.",
        "start": 24.162208,
        "end": 30.213833
      },
      {
        "section": "step-1",
        "text": "Quatre, c’est r, car quatre se termine par r. Cinq, c’est l, le cinquante romain est un L. Neuf, c’est p ou b, un neuf retourné est un p.",
        "start": 30.663833,
        "end": 41.18475
      },
      {
        "section": "step-2",
        "text": "Sept, c’est k ou g dur, deux sept accolés forment un K. Huit, c’est f ou v, le f écrit a deux boucles comme le huit.",
        "start": 41.63475,
        "end": 50.399292
      },
      {
        "section": "step-3",
        "text": "Zéro, c’est s ou z, comme le z de zéro. Six, c’est ch ou j, un j retourné ressemble à un six.",
        "start": 50.849292,
        "end": 58.8955
      },
      {
        "section": "step-4",
        "text": "Teste-toi dans le désordre : du chiffre au son et du son au chiffre.",
        "start": 59.3455,
        "end": 63.722708
      },
      {
        "section": "example",
        "text": "Rose, cime, faune.",
        "start": 64.172708,
        "end": 66.478833
      },
      {
        "section": "explanation",
        "text": "Rose contient r et z : quatre et zéro, quarante. Cime contient k et m : soixante-treize. Faune contient f et n : quatre-vingt-deux. Seuls les sons consonnes prononcés comptent.",
        "start": 66.928833,
        "end": 79.845667
      },
      {
        "section": "recall",
        "text": "Retraduis rose, cime et faune en nombres et donne le son de chaque chiffre.",
        "start": 80.295667,
        "end": 84.912
      },
      {
        "section": "transfer",
        "text": "Répète les dix paires dans le désordre les jours suivants. Forme ensuite des mots pour tes propres nombres, par exemple un numéro de maison, et vérifie à chaque fois le chemin du retour.",
        "start": 85.362,
        "end": 95.723208
      }
    ],
    "src": "/course-media/library/noah-major-digits-fr-22e06443815e.m4a",
    "bytes": 1081223,
    "sha256": "22e06443815e278cbf0e8f6170e02d424894dcbf4b18028506ac0af877c6c884",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "de",
    "duration": 79.050042,
    "cues": [
      {
        "section": "title",
        "text": "Namen und Gesichter verbinden",
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Namen und Gesichter zu verbinden.",
        "start": 0.0,
        "end": 5.87
      },
      {
        "section": "purpose",
        "text": "Du verbindest einen Namen mit einem auffälligen Merkmal des Gesichts. Beim Wiedersehen führt dich das Gesicht zum Namen zurück.",
        "start": 6.47,
        "end": 13.11
      },
      {
        "section": "limit",
        "text": "Die Methode braucht beim Kennenlernen einen Moment Aufmerksamkeit. Merkmale, die sich ändern, wie Frisur, Brille oder Kleidung, sind unsichere Haken. Prüfe, ob dein Bild wirklich zum Namen zurückführt.",
        "start": 13.56,
        "end": 26.2
      },
      {
        "section": "step-0",
        "text": "Sprich den Namen beim Kennenlernen einmal nach.",
        "start": 26.65,
        "end": 29.53
      },
      {
        "section": "step-1",
        "text": "Such am Gesicht ein Merkmal, das dir zuerst auffällt und das bleibt.",
        "start": 29.98,
        "end": 34.3
      },
      {
        "section": "step-2",
        "text": "Mach aus dem Namen ein Bild: Eine Rose blüht, ein Stein wiegt.",
        "start": 34.75,
        "end": 38.99
      },
      {
        "section": "step-3",
        "text": "Häng das Bild an das Merkmal, groß, deutlich und in Bewegung.",
        "start": 39.44,
        "end": 43.68
      },
      {
        "section": "step-4",
        "text": "Ruf später vom Gesicht aus den Namen ab und prüfe ihn.",
        "start": 44.13,
        "end": 47.49
      },
      {
        "section": "example",
        "text": "Frau Rosenberg, auffällig hohe Stirn.",
        "start": 47.94,
        "end": 50.82
      },
      {
        "section": "explanation",
        "text": "Auf der hohen Stirn wächst ein Berg voller Rosen. Beim Wiedersehen fällt der Blick zuerst auf die Stirn, und dort stehen die Rosen auf dem Berg: Rosen-berg. Das Bild hängt an einem Merkmal, das bleibt, und führt Silbe für Silbe zum Namen.",
        "start": 51.27,
        "end": 65.67
      },
      {
        "section": "recall",
        "text": "Wie heißt die Frau mit der hohen Stirn? Beschreibe das Bild und wie es zum Namen führt.",
        "start": 66.12,
        "end": 71.32
      },
      {
        "section": "transfer",
        "text": "Probiere es beim nächsten Menschen, den du kennenlernst. Mit „Im Training üben“ übst du Gesichter und Namen gezielt.",
        "start": 71.77,
        "end": 79.050042
      }
    ],
    "src": "/course-media/library/atta-names-faces-de-168bc83268d3.m4a",
    "bytes": 931757,
    "sha256": "168bc83268d3c2727fbf80a054ef2e4bd471cb71c498bcbf4be21cee9000fd1c"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "en",
    "duration": 80.37008333333334,
    "cues": [
      {
        "section": "title",
        "text": "Connect names and faces",
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect names and faces.",
        "start": 0.0,
        "end": 5.59
      },
      {
        "section": "purpose",
        "text": "You link a name to a striking feature of a face. When you meet the person again, the face leads you back to the name.",
        "start": 6.19,
        "end": 13.63
      },
      {
        "section": "limit",
        "text": "The method needs a moment of attention when you are introduced. Features that change, such as hairstyle, glasses or clothes, are unreliable hooks. Check that your image really leads back to the name.",
        "start": 14.08,
        "end": 25.92
      },
      {
        "section": "step-0",
        "text": "Repeat the name once when you are introduced.",
        "start": 26.37,
        "end": 29.09
      },
      {
        "section": "step-1",
        "text": "Find the feature of the face that strikes you first and that stays.",
        "start": 29.54,
        "end": 33.38
      },
      {
        "section": "step-2",
        "text": "Turn the name into an image: a rose blooms, a stone is heavy.",
        "start": 33.83,
        "end": 39.19
      },
      {
        "section": "step-3",
        "text": "Hang the image on the feature, large, clear and moving.",
        "start": 39.64,
        "end": 43.64
      },
      {
        "section": "step-4",
        "text": "Later, recall the name starting from the face, and check it.",
        "start": 44.09,
        "end": 48.01
      },
      {
        "section": "example",
        "text": "Mrs Rosehill, a strikingly high forehead.",
        "start": 48.46,
        "end": 51.58
      },
      {
        "section": "explanation",
        "text": "On the high forehead grows a hill covered in roses. When you meet her again, your eyes go to the forehead first, and there the roses stand on the hill: Rose-hill. The image hangs on a feature that stays and leads to the name syllable by syllable.",
        "start": 52.03,
        "end": 66.19
      },
      {
        "section": "recall",
        "text": "What is the name of the woman with the high forehead? Describe the image and how it leads to the name.",
        "start": 66.64,
        "end": 72.640042
      },
      {
        "section": "transfer",
        "text": "Try it with the next person you meet. With “Practise in training” you can practise faces and names on purpose.",
        "start": 73.090042,
        "end": 80.370083
      }
    ],
    "src": "/course-media/library/atta-names-faces-en-9aafaed604fd.m4a",
    "bytes": 937441,
    "sha256": "9aafaed604fdfdac0b123ce7c76245d4efab3bfc1c912747e5c71b8584cab581",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "fr",
    "duration": 83.43383333333334,
    "cues": [
      {
        "section": "title",
        "text": "Relier les noms aux visages",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier les noms aux visages.",
        "start": 0.0,
        "end": 7.053833
      },
      {
        "section": "purpose",
        "text": "Tu relies un nom à un trait marquant du visage. Quand tu revois la personne, le visage te ramène au nom.",
        "start": 7.653833,
        "end": 14.613833
      },
      {
        "section": "limit",
        "text": "La méthode demande un instant d’attention au moment des présentations. Les traits qui changent, comme la coiffure, les lunettes ou les vêtements, sont des accroches peu sûres. Vérifie que ton image ramène vraiment au nom.",
        "start": 15.063833,
        "end": 28.663833
      },
      {
        "section": "step-0",
        "text": "Répète le nom une fois lors des présentations.",
        "start": 29.113833,
        "end": 32.233833
      },
      {
        "section": "step-1",
        "text": "Cherche sur le visage le trait qui te frappe en premier et qui reste.",
        "start": 32.683833,
        "end": 36.923833
      },
      {
        "section": "step-2",
        "text": "Transforme le nom en image : une rose fleurit, une pierre pèse.",
        "start": 37.373833,
        "end": 42.653833
      },
      {
        "section": "step-3",
        "text": "Accroche l’image au trait, grande, nette et en mouvement.",
        "start": 43.103833,
        "end": 47.583833
      },
      {
        "section": "step-4",
        "text": "Plus tard, retrouve le nom à partir du visage et vérifie-le.",
        "start": 48.033833,
        "end": 52.193833
      },
      {
        "section": "example",
        "text": "Madame Rosemont, un front très haut.",
        "start": 52.643833,
        "end": 55.363833
      },
      {
        "section": "explanation",
        "text": "Sur le front haut s’élève un mont couvert de roses. Quand tu la revois, ton regard va d’abord au front, et les roses y sont sur le mont : Rose-mont. L’image s’accroche à un trait qui reste et mène au nom syllabe par syllabe.",
        "start": 55.813833,
        "end": 69.413833
      },
      {
        "section": "recall",
        "text": "Comment s’appelle la femme au front haut ? Décris l’image et comment elle mène au nom.",
        "start": 69.863833,
        "end": 75.383833
      },
      {
        "section": "transfer",
        "text": "Essaie avec la prochaine personne que tu rencontres. Avec « S’entraîner », tu travailles les visages et les noms de façon ciblée.",
        "start": 75.833833,
        "end": 83.433833
      }
    ],
    "src": "/course-media/library/atta-names-faces-fr-3130ae2e01eb.m4a",
    "bytes": 935577,
    "sha256": "3130ae2e01eb20f6193472b76b35bf2819420ffb026af0ffd4b180ed384fb464",
    "synthesis": "qwen-french-shared"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "de",
    "duration": 80.46000000000001,
    "cues": [
      {
        "section": "title",
        "text": "Namen und Gesichter verbinden",
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Namen und Gesichter zu verbinden.",
        "start": 0.0,
        "end": 5.44
      },
      {
        "section": "purpose",
        "text": "Du verbindest einen Namen mit einem auffälligen Merkmal des Gesichts. Beim Wiedersehen führt dich das Gesicht zum Namen zurück.",
        "start": 6.04,
        "end": 13.0
      },
      {
        "section": "limit",
        "text": "Die Methode braucht beim Kennenlernen einen Moment Aufmerksamkeit. Merkmale, die sich ändern, wie Frisur, Brille oder Kleidung, sind unsichere Haken. Prüfe, ob dein Bild wirklich zum Namen zurückführt.",
        "start": 13.45,
        "end": 25.61
      },
      {
        "section": "step-0",
        "text": "Sprich den Namen beim Kennenlernen einmal nach.",
        "start": 26.06,
        "end": 28.78
      },
      {
        "section": "step-1",
        "text": "Such am Gesicht ein Merkmal, das dir zuerst auffällt und das bleibt.",
        "start": 29.23,
        "end": 33.39
      },
      {
        "section": "step-2",
        "text": "Mach aus dem Namen ein Bild: Eine Rose blüht, ein Stein wiegt.",
        "start": 33.84,
        "end": 38.16
      },
      {
        "section": "step-3",
        "text": "Häng das Bild an das Merkmal, groß, deutlich und in Bewegung.",
        "start": 38.61,
        "end": 42.69
      },
      {
        "section": "step-4",
        "text": "Ruf später vom Gesicht aus den Namen ab und prüfe ihn.",
        "start": 43.14,
        "end": 47.3
      },
      {
        "section": "example",
        "text": "Frau Rosenberg, auffällig hohe Stirn.",
        "start": 47.75,
        "end": 50.87
      },
      {
        "section": "explanation",
        "text": "Auf der hohen Stirn wächst ein Berg voller Rosen. Beim Wiedersehen fällt der Blick zuerst auf die Stirn, und dort stehen die Rosen auf dem Berg: Rosen-berg. Das Bild hängt an einem Merkmal, das bleibt, und führt Silbe für Silbe zum Namen.",
        "start": 51.32,
        "end": 66.44
      },
      {
        "section": "recall",
        "text": "Wie heißt die Frau mit der hohen Stirn? Beschreibe das Bild und wie es zum Namen führt.",
        "start": 66.89,
        "end": 72.41
      },
      {
        "section": "transfer",
        "text": "Probiere es beim nächsten Menschen, den du kennenlernst. Mit „Im Training üben“ übst du Gesichter und Namen gezielt.",
        "start": 72.86,
        "end": 80.46
      }
    ],
    "src": "/course-media/library/lin-names-faces-de-504dbc1ae3e3.m4a",
    "bytes": 919930,
    "sha256": "504dbc1ae3e3288a241d9bc0f7aa467eeb92957eab953454000ee3d8917457e6"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "en",
    "duration": 80.27900226757369,
    "cues": [
      {
        "section": "title",
        "text": "Connect names and faces",
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect names and faces.",
        "start": 0.0,
        "end": 5.577143
      },
      {
        "section": "purpose",
        "text": "You link a name to a striking feature of a face. When you meet the person again, the face leads you back to the name.",
        "start": 6.177143,
        "end": 13.607528
      },
      {
        "section": "limit",
        "text": "The method needs a moment of attention when you are introduced. Features that change, such as hairstyle, glasses or clothes, are unreliable hooks. Check that your image really leads back to the name.",
        "start": 14.057506,
        "end": 25.888073
      },
      {
        "section": "step-0",
        "text": "Repeat the name once when you are introduced.",
        "start": 26.33805,
        "end": 29.054785
      },
      {
        "section": "step-1",
        "text": "Find the feature of the face that strikes you first and that stays.",
        "start": 29.504762,
        "end": 33.336054
      },
      {
        "section": "step-2",
        "text": "Turn the name into an image: a rose blooms, a stone is heavy.",
        "start": 33.786032,
        "end": 39.138231
      },
      {
        "section": "step-3",
        "text": "Hang the image on the feature, large, clear and moving.",
        "start": 39.588254,
        "end": 43.582086
      },
      {
        "section": "step-4",
        "text": "Later, recall the name starting from the face, and check it.",
        "start": 44.032109,
        "end": 47.944671
      },
      {
        "section": "example",
        "text": "Mrs Rosehill, a strikingly high forehead.",
        "start": 48.394694,
        "end": 51.506168
      },
      {
        "section": "explanation",
        "text": "On the high forehead grows a hill covered in roses. When you meet her again, your eyes go to the forehead first, and there the roses stand on the hill: Rose-hill. The image hangs on a feature that stays and leads to the name syllable by syllable.",
        "start": 51.95619,
        "end": 66.108753
      },
      {
        "section": "recall",
        "text": "What is the name of the woman with the high forehead? Describe the image and how it leads to the name.",
        "start": 66.558776,
        "end": 72.549524
      },
      {
        "section": "transfer",
        "text": "Try it with the next person you meet. With “Practise in training” you can practise faces and names on purpose.",
        "start": 72.999546,
        "end": 80.279002
      }
    ],
    "src": "/course-media/library/lin-names-faces-en-6571c1de525b.m4a",
    "bytes": 909898,
    "sha256": "6571c1de525b456c38ea2098964a619bd938d99339d54ce7b8eb59dd1a476854",
    "synthesis": "qwen-openvoice"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "fr",
    "duration": 72.58000000000001,
    "cues": [
      {
        "section": "title",
        "text": "Relier les noms aux visages",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier les noms aux visages.",
        "start": 0.0,
        "end": 6.36
      },
      {
        "section": "purpose",
        "text": "Tu relies un nom à un trait marquant du visage. Quand tu revois la personne, le visage te ramène au nom.",
        "start": 6.96,
        "end": 12.72
      },
      {
        "section": "limit",
        "text": "La méthode demande un instant d’attention au moment des présentations. Les traits qui changent, comme la coiffure, les lunettes ou les vêtements, sont des accroches peu sûres. Vérifie que ton image ramène vraiment au nom.",
        "start": 13.17,
        "end": 23.89
      },
      {
        "section": "step-0",
        "text": "Répète le nom une fois lors des présentations.",
        "start": 24.34,
        "end": 27.14
      },
      {
        "section": "step-1",
        "text": "Cherche sur le visage le trait qui te frappe en premier et qui reste.",
        "start": 27.59,
        "end": 31.19
      },
      {
        "section": "step-2",
        "text": "Transforme le nom en image : une rose fleurit, une pierre pèse.",
        "start": 31.64,
        "end": 36.2
      },
      {
        "section": "step-3",
        "text": "Accroche l’image au trait, grande, nette et en mouvement.",
        "start": 36.65,
        "end": 40.41
      },
      {
        "section": "step-4",
        "text": "Plus tard, retrouve le nom à partir du visage et vérifie-le.",
        "start": 40.86,
        "end": 44.46
      },
      {
        "section": "example",
        "text": "Madame Rosemont, un front très haut.",
        "start": 44.91,
        "end": 47.39
      },
      {
        "section": "explanation",
        "text": "Sur le front haut s’élève un mont couvert de roses. Quand tu la revois, ton regard va d’abord au front, et les roses y sont sur le mont : Rose-mont. L’image s’accroche à un trait qui reste et mène au nom syllabe par syllabe.",
        "start": 47.84,
        "end": 60.4
      },
      {
        "section": "recall",
        "text": "Comment s’appelle la femme au front haut ? Décris l’image et comment elle mène au nom.",
        "start": 60.85,
        "end": 65.49
      },
      {
        "section": "transfer",
        "text": "Essaie avec la prochaine personne que tu rencontres. Avec « S’entraîner », tu travailles les visages et les noms de façon ciblée.",
        "start": 65.94,
        "end": 72.58
      }
    ],
    "src": "/course-media/library/lin-names-faces-fr-a1d25b99e7ac.m4a",
    "bytes": 827142,
    "sha256": "a1d25b99e7ac8d6d236bb8efc1cc273c77af3ca52267a176b2c0d5dbd1d673d1",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "de",
    "duration": 81.697792,
    "cues": [
      {
        "section": "title",
        "text": "Namen und Gesichter verbinden",
        "spokenText": "Willkommen bei ANITEW. Heute geht es darum, Namen und Gesichter zu verbinden.",
        "start": 0.0,
        "end": 6.389375
      },
      {
        "section": "purpose",
        "text": "Du verbindest einen Namen mit einem auffälligen Merkmal des Gesichts. Beim Wiedersehen führt dich das Gesicht zum Namen zurück.",
        "start": 6.989375,
        "end": 13.913708
      },
      {
        "section": "limit",
        "text": "Die Methode braucht beim Kennenlernen einen Moment Aufmerksamkeit. Merkmale, die sich ändern, wie Frisur, Brille oder Kleidung, sind unsichere Haken. Prüfe, ob dein Bild wirklich zum Namen zurückführt.",
        "start": 14.363708,
        "end": 26.237333
      },
      {
        "section": "step-0",
        "text": "Sprich den Namen beim Kennenlernen einmal nach.",
        "start": 26.687333,
        "end": 29.547333
      },
      {
        "section": "step-1",
        "text": "Such am Gesicht ein Merkmal, das dir zuerst auffällt und das bleibt.",
        "start": 29.997333,
        "end": 35.805083
      },
      {
        "section": "step-2",
        "text": "Mach aus dem Namen ein Bild: Eine Rose blüht, ein Stein wiegt.",
        "start": 36.255083,
        "end": 40.707792
      },
      {
        "section": "step-3",
        "text": "Häng das Bild an das Merkmal, groß, deutlich und in Bewegung.",
        "start": 41.157792,
        "end": 45.6105
      },
      {
        "section": "step-4",
        "text": "Ruf später vom Gesicht aus den Namen ab und prüfe ihn.",
        "start": 46.0605,
        "end": 49.79625
      },
      {
        "section": "example",
        "text": "Frau Rosenberg, auffällig hohe Stirn.",
        "start": 50.24625,
        "end": 53.345042
      },
      {
        "section": "explanation",
        "text": "Auf der hohen Stirn wächst ein Berg voller Rosen. Beim Wiedersehen fällt der Blick zuerst auf die Stirn, und dort stehen die Rosen auf dem Berg: Rosen-berg. Das Bild hängt an einem Merkmal, das bleibt, und führt Silbe für Silbe zum Namen.",
        "start": 53.795042,
        "end": 68.304875
      },
      {
        "section": "recall",
        "text": "Wie heißt die Frau mit der hohen Stirn? Beschreibe das Bild und wie es zum Namen führt.",
        "start": 68.754875,
        "end": 74.243708
      },
      {
        "section": "transfer",
        "text": "Probiere es beim nächsten Menschen, den du kennenlernst. Mit „Im Training üben“ übst du Gesichter und Namen gezielt.",
        "start": 74.693708,
        "end": 81.697792
      }
    ],
    "src": "/course-media/library/noah-names-faces-de-51dabfd8421f.m4a",
    "bytes": 960771,
    "sha256": "51dabfd8421f6c319ea28dd6dc620439c57fd26c56e103566a9ac005f20c392b",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "en",
    "duration": 75.41000000000001,
    "cues": [
      {
        "section": "title",
        "text": "Connect names and faces",
        "spokenText": "Welcome to ANITEW. Today we will explore how to connect names and faces.",
        "start": 0.0,
        "end": 5.51
      },
      {
        "section": "purpose",
        "text": "You link a name to a striking feature of a face. When you meet the person again, the face leads you back to the name.",
        "start": 6.11,
        "end": 12.83
      },
      {
        "section": "limit",
        "text": "The method needs a moment of attention when you are introduced. Features that change, such as hairstyle, glasses or clothes, are unreliable hooks. Check that your image really leads back to the name.",
        "start": 13.28,
        "end": 24.24
      },
      {
        "section": "step-0",
        "text": "Repeat the name once when you are introduced.",
        "start": 24.69,
        "end": 27.33
      },
      {
        "section": "step-1",
        "text": "Find the feature of the face that strikes you first and that stays.",
        "start": 27.78,
        "end": 31.54
      },
      {
        "section": "step-2",
        "text": "Turn the name into an image: a rose blooms, a stone is heavy.",
        "start": 31.99,
        "end": 36.07
      },
      {
        "section": "step-3",
        "text": "Hang the image on the feature, large, clear and moving.",
        "start": 36.52,
        "end": 40.76
      },
      {
        "section": "step-4",
        "text": "Later, recall the name starting from the face, and check it.",
        "start": 41.21,
        "end": 45.29
      },
      {
        "section": "example",
        "text": "Mrs Rosehill, a strikingly high forehead.",
        "start": 45.74,
        "end": 48.86
      },
      {
        "section": "explanation",
        "text": "On the high forehead grows a hill covered in roses. When you meet her again, your eyes go to the forehead first, and there the roses stand on the hill: Rose-hill. The image hangs on a feature that stays and leads to the name syllable by syllable.",
        "start": 49.31,
        "end": 63.07
      },
      {
        "section": "recall",
        "text": "What is the name of the woman with the high forehead? Describe the image and how it leads to the name.",
        "start": 63.52,
        "end": 68.96
      },
      {
        "section": "transfer",
        "text": "Try it with the next person you meet. With “Practise in training” you can practise faces and names on purpose.",
        "start": 69.41,
        "end": 75.41
      }
    ],
    "src": "/course-media/library/noah-names-faces-en-b25c25cff4a1.m4a",
    "bytes": 882071,
    "sha256": "b25c25cff4a1940157f41a6027faef5fe3235206fe53186cc219a419baa620de",
    "synthesis": "qwen-own-name"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "fr",
    "duration": 79.21212500000001,
    "cues": [
      {
        "section": "title",
        "text": "Relier les noms aux visages",
        "spokenText": "Bienvenue sur ANITEW. Aujourd'hui, nous allons découvrir comment relier les noms aux visages.",
        "start": 0.0,
        "end": 6.728
      },
      {
        "section": "purpose",
        "text": "Tu relies un nom à un trait marquant du visage. Quand tu revois la personne, le visage te ramène au nom.",
        "start": 7.328,
        "end": 13.698667
      },
      {
        "section": "limit",
        "text": "La méthode demande un instant d’attention au moment des présentations. Les traits qui changent, comme la coiffure, les lunettes ou les vêtements, sont des accroches peu sûres. Vérifie que ton image ramène vraiment au nom.",
        "start": 14.148667,
        "end": 26.90575
      },
      {
        "section": "step-0",
        "text": "Répète le nom une fois lors des présentations.",
        "start": 27.35575,
        "end": 30.537792
      },
      {
        "section": "step-1",
        "text": "Cherche sur le visage le trait qui te frappe en premier et qui reste.",
        "start": 30.987792,
        "end": 35.046208
      },
      {
        "section": "step-2",
        "text": "Transforme le nom en image : une rose fleurit, une pierre pèse.",
        "start": 35.496208,
        "end": 39.873417
      },
      {
        "section": "step-3",
        "text": "Accroche l’image au trait, grande, nette et en mouvement.",
        "start": 40.323417,
        "end": 44.302167
      },
      {
        "section": "step-4",
        "text": "Plus tard, retrouve le nom à partir du visage et vérifie-le.",
        "start": 44.752167,
        "end": 49.129375
      },
      {
        "section": "example",
        "text": "Madame Rosemont, un front très haut.",
        "start": 49.579375,
        "end": 52.363208
      },
      {
        "section": "explanation",
        "text": "Sur le front haut s’élève un mont couvert de roses. Quand tu la revois, ton regard va d’abord au front, et les roses y sont sur le mont : Rose-mont. L’image s’accroche à un trait qui reste et mène au nom syllabe par syllabe.",
        "start": 52.813208,
        "end": 65.730042
      },
      {
        "section": "recall",
        "text": "Comment s’appelle la femme au front haut ? Décris l’image et comment elle mène au nom.",
        "start": 66.180042,
        "end": 71.593667
      },
      {
        "section": "transfer",
        "text": "Essaie avec la prochaine personne que tu rencontres. Avec « S’entraîner », tu travailles les visages et les noms de façon ciblée.",
        "start": 72.043667,
        "end": 79.212125
      }
    ],
    "src": "/course-media/library/noah-names-faces-fr-ddd863bf40d0.m4a",
    "bytes": 874025,
    "sha256": "ddd863bf40d085fb672f489530461ba7770d9c2ad1b82708c75d9be97ff3625f",
    "synthesis": "qwen-own-name"
  }
]
export function courseNarration(course:CourseId,language:SpokenLanguage,coach:CoachId|null){
 if(language==='fr'){
  // A coach's own approved French voice (qwen-own-name, Noah since 2026-11-26) wins.
  // Everyone else keeps the shared French voice: Lin's older kyutai-openvoice packs stay
  // unplayed until the user decides on Lin's French voice.
  const own=coach&&courseNarrations.find(pack=>pack.course===course&&pack.language==='fr'&&pack.coach===coach&&pack.synthesis==='qwen-own-name')
  if(own)return own
  const shared=courseNarrations.find(pack=>pack.course===course&&pack.language==='fr'&&pack.synthesis==='qwen-french-shared')
  if(shared)return shared
 }
 return courseNarrations.find(pack=>pack.course===course&&pack.language===language&&pack.coach===coach)
}
