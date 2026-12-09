# ANITEW-Pilot: Anleitung für die Studienleitung

**Stand: 9.12.2026.** Das Protokoll steht in `docs/STUDIENPLAN.md`, dieses Paket setzt es um. Alles läuft auf
dem Rechner der Studienleitung, nichts geht an ANITEW oder einen anderen Dienst.

Nötig ist Node 24 oder neuer im Ordner des Projekts. Die Befehle laufen ohne Übersetzen:

```bash
node scripts/study/pilot.ts
```

## Übersicht

| Schritt | Wer | Was | Werkzeug |
|---|---|---|---|
| 1 | Person ohne Testkontakt | Zuteilungsliste erstellen, Seed verwahren, Terminliste ohne Gruppe weitergeben | `zuteilung`, `testliste` |
| 2 | Studienleitung | Einwilligung, Kennung vergeben | `einwilligung.md` |
| 3 | Testleitung | Bögen drucken, Gesichter einlegen | `boegen` |
| 4 | Testleitung (verblindet) | T0, T1, T3, T2 durchführen | Lern- und Abrufbögen |
| 5 | Zwei Personen unabhängig | Antworten abtippen, bewerten | `bewerten` |
| 6 | Studienleitung | Studienberichte und Zeitprotokolle einsammeln | `berichte` |
| 7 | Auswertende Person, erst danach entblindet | Auswertung | `auswertung` |

Ausprobieren mit erfundenen Daten:

```bash
node scripts/study/pilot.ts probedaten /tmp/pilot-probe
```

```bash
node scripts/study/pilot.ts auswertung /tmp/pilot-probe/zuteilung.csv /tmp/pilot-probe/tests.csv /tmp/pilot-probe/app-werte.csv /tmp/pilot-probe/protokoll.csv
```

## 1. Zuteilung

```bash
node scripts/study/pilot.ts zuteilung --anzahl 30 --seed "<geheimer Satz>" > zuteilung.csv
```

- Die Zuteilung ist 1:1 in Blöcken zu 4. Bei 30 Personen ergibt das 15 zu 15.
- Innerhalb jeder Gruppe sind die Reihenfolge der Sets (AB/BA) und die Hälfte mit Zwischentest T3
  ausbalanciert.
- Die Liste und der Seed bleiben bei dieser Person. Mit dem Seed lässt sich die Liste später nachprüfen.
- **`zuteilung.csv` nie an die Testleitung geben.** Sie enthält die Gruppe. Die Testleitung bekommt nur die Terminliste.
- Kennungen werden in der Reihenfolge der Aufnahme vergeben: die erste Person bekommt P-001, und so weiter.

### Terminliste für die Testleitung

```bash
node scripts/study/pilot.ts testliste zuteilung.csv termine.csv > testliste.csv
```

- `termine.csv` enthält den ersten Testtag je Person, mit der Kopfzeile `kennung,t0` und dem Datum als `2027-02-01`.
  Ohne diese Datei bleiben die Tage in der Liste leer.
- Die Liste nennt je Person das Set und den Tag für T0, T1 (Tag 28), T3 (Tag 35) und T2 (Tag 58). Gruppe und Block fehlen.
- Termine am Wochenende werden gemeldet. Wer montags bis mittwochs beginnt, hat keine.

## 2. Einwilligung und Kennung

Die Vorlage steht in `docs/pilot/einwilligung.md`.

- Die Einwilligung wird getrennt von allen Testdaten aufbewahrt.
- Die Liste, welche Kennung zu welcher Person gehört, liegt nur bei der Studienleitung.
- Die Kontrollgruppe bekommt `docs/pilot/kontrollaufgabe.md` und das Zeitprotokoll.

## 3. Bögen

```bash
node scripts/study/pilot.ts boegen boegen/
```

Das ergibt je Set einen Lernbogen (nur für die Testleitung) und einen Abrufbogen.

- Die 40 Gesichter liegen in `docs/pilot/bilder` und werden automatisch nach `boegen/bilder/` kopiert.
- Ungerade Nummern sind Frauen, gerade Nummern Männer.
- Die Fotos stammen von Pexels. Die Pexels-Lizenz erlaubt die Nutzung ohne Namensnennung, auch kommerziell. Fotograf, Quelle und Prüfsumme jedes Bildes stehen in `docs/pilot/bilder/manifest.json`.
- Ausgewählt wurden frontale Porträts mit genau einem Gesicht. Doppelte Personen und Hände, Mützen oder Brillen im Gesicht sind ausgeschlossen. Ältere Gesichter sind auf beide Sets verteilt (6 in A, 5 in B).
- Die Bilder sind auf das Gesicht zugeschnitten (4:5, 480 × 600 Pixel). Licht und Hintergrund sind nicht so einheitlich wie in Forschungsdatenbanken, das erhöht das Rauschen etwas.
- **Nie Fotos aus der App verwenden.** Deren Liste steht in `public/portraits/manifest.json`. Ein Test prüft, dass kein Bild und keine Pexels-Kennung doppelt vorkommt; die Fotografen, die in beiden Listen vorkommen, wurden einzeln auf dieselbe Person geprüft.
- Ein Test stellt sicher, dass kein Name und kein Wort der Sets in der App vorkommt.

## 4. Testtermine

| Termin | Set | Ablauf |
|---|---|---|
| T0, vor Beginn | erstes Set der Reihenfolge | lernen → 3 min Ablenkung → Abrufbogen |
| T1, Tag 28 | zweites Set | lernen → 3 min Ablenkung → Abrufbogen |
| T3, Tag 35 (nur bei „t3 = ja“) | zweites Set | nur Abrufbogen, nicht neu lernen |
| **T2, Tag 58** | zweites Set | nur Abrufbogen, nicht neu lernen |

So wird gelernt:

- Jedes Gesicht wird mit seinem Namen 6 Sekunden gezeigt, am Bildschirm oder als Karte.
- Jedes Wort wird 3 Sekunden gezeigt.
- Jeder Fakt wird einmal vorgelesen, mit 10 Sekunden Pause danach.
- Zur Ablenkung wird 3 Minuten lang in Dreierschritten von 300 rückwärts gezählt.
- Für den Abruf gibt es keine Zeitgrenze, höchstens aber 15 Minuten.

Wichtig:

- Zwischen T1 und T2 wird das zweite Set nicht geübt.
- Die Teilnehmenden tragen das Testmaterial nicht in ANITEW ein. Sag das bei T1 ausdrücklich.

## 5. Abtippen und Bewerten

Die Antworten kommen in die Datei `antworten.csv`, eine Zeile je Person und Termin:

```
kennung,zeitpunkt,set,namen,woerter,fakten
P-001,t0,A,Almut|Bertold|…(20, nach Bildnummer)|,Harfe|Iglu|…,Quitte|Aschel|…(10, nach Frage)
```

- Namen stehen in der Reihenfolge der Bildnummern, nicht in der Reihenfolge auf dem Abrufbogen.
- Ein leeres Feld zwischen zwei `|` heißt: keine Antwort.

```bash
node scripts/study/pilot.ts bewerten antworten.csv > tests.csv
```

So wird bewertet, mit derselben Regel wie in der App:

- Groß- und Kleinschreibung und Akzente zählen nicht.
- Ab 5 Buchstaben ist ein Tippfehler oder ein vertauschtes Buchstabenpaar erlaubt.
- Kürzere Wörter müssen stimmen.
- Bei Fakten zählen auch die erlaubten Antworten, die im Set stehen, zum Beispiel „7“ statt „sieben“.

Danach:

- Zwei Personen tippen unabhängig ab. Weichen ihre `tests.csv` voneinander ab, wird am Bogen
  nachgesehen.

## 6. Studienberichte und Zeitprotokolle

Beides sammelt die Studienleitung an Tag 28 ein. Es geht nie an die Testleitung und nie zu den Testwerten,
weil schon die Art der Abgabe die Gruppe verrät.

### ANITEW-Gruppe

Die Teilnehmenden speichern den Bericht in der App unter **Sicherung → Studienbericht**, mit ihrer
Kennung, und geben die Datei ab.

```bash
node scripts/study/pilot.ts berichte studienberichte/ > app-werte.csv
```

Abgelehnt wird jede Datei,

- die ein unbekanntes Feld enthält,
- in der an unerwarteter Stelle Text steht,
- die keine Kennung hat,
- deren Kennung doppelt vorkommt.

Der Grund steht in der Ausgabe.

### Kontrollgruppe

Die Summen aus dem Zeitprotokoll kommen in die Datei `protokoll.csv`, eine Zeile je Person:

```
kennung,minuten,trainingstage
P-003,131,25
```

Trainingstage sind die Tage mit mehr als 0 Minuten, höchstens 28.

## 7. Auswertung

```bash
node scripts/study/pilot.ts auswertung zuteilung.csv tests.csv app-werte.csv protokoll.csv > auswertung.md
```

Der Bericht enthält:

- das Flussdiagramm,
- den primären Endpunkt (ANCOVA mit 95-%-KI und d, Kovariaten: Vortest, Reihenfolge, Zwischentest T3),
- die Stoffarten mit Holm-Korrektur,
- T0, T1 und T3,
- den Vergleich von Set A und Set B bei T0 (zeigt bei 30 Personen nur grobe Unterschiede),
- die Trainingszeit mit der 20-%-Grenze und die Trainingstage beider Gruppen,
- die **Zahlen für die Hauptstudie**: Abbruch, Streuung, Korrelation und die neu berechnete Fallzahl.

Der Pilot liefert keine Wirkaussage, auch wenn der Gruppenvergleich gerechnet wird.

## Was geprüft ist

`tests/core/pilotStudy.test.ts`, 28 Tests:

- t- und Normalquantile gegen Tabellenwerte.
- Eine von Hand nachgerechnete Regression.
- Die Fallzahl gegen G*Power: 64 bei d = 0,5 und 26 bei d = 0,8.
- Holm.
- Die ANCOVA findet einen eingebauten Unterschied.
- Die Zuteilung ist gleich verteilt und lässt sich nachprüfen.
- Die Bewertungsregeln.
- Das Testmaterial kommt nicht in der App vor.
- Der App-Code importiert das Paket nicht.
- Die Abrufbögen verraten keine Lösung.
- Die Terminliste verrät weder Gruppe noch Block, und ihre Tage stimmen auch über die Zeitumstellung.
- Der Zwischentest T3 wird herausgerechnet.
- Der Vergleich der Sets findet einen eingebauten Unterschied.
- Zeitprotokolle gelten nur für die Kontrollgruppe und stehen nicht bei den Testwerten.
- Die 40 Gesichter sind vollständig, unverändert und kommen nicht in der App vor.
- Studienberichte mit Zusatzfeldern werden abgelehnt.

Jeder dieser Tests wurde mit einem absichtlich eingebauten Fehler rot.
