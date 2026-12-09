# ANITEW Studienplan: Wirkt das Training auf das Behalten im Alltag?

**Stand: 9.12.2026, vor jedem Studienbeginn** (Änderungen in §13) · Ausbau Schritt 6 · baut auf `docs/EFFECTIVENESS_PILOT.md` auf und ersetzt dort
nichts. Der Pilot-Abschnitt dort bleibt die Grundlage, dieses Dokument legt die Einzelheiten fest.

Dieses Dokument ist ein Studienprotokoll. Es ist kein Nachweis. Bis Ergebnisse vorliegen, sagt ANITEW
öffentlich nur, was es misst, nicht dass es wirkt.

**Pilot-Paket seit 9.12.2026:** `docs/pilot/README.md`. Es enthält Zuteilung, Druckbögen, Testmaterial,
Bewertung, Einsammeln der Studienberichte und Auswertung, außerdem Einwilligung und Kontrollaufgabe. Das
Testmaterial gibt es vorerst nur auf Deutsch. Für weitere Sprachen braucht jede Sprache eigene,
gleich schwere Sets, die der Pilot erst prüft.

## 1. Frage

Behalten Erwachsene, die vier Wochen mit ANITEW trainieren, **neues** Material nach 30 Tagen besser als
Erwachsene, die gleich lange eine aktive Kontrollaufgabe machen?

## 2. Ablauf in zwei Stufen

| Stufe | Zweck | Personen | Dauer |
|---|---|---|---|
| **Pilot** | Machbarkeit: Rekrutierung, Abbrüche, Trainingszeit, Ablauf der Tests, Streuung des Endpunkts | 2 × 15 (30) | 4 Wochen Training + 30 Tage bis zum Abschlusstest |
| **Hauptstudie** | Wirkung prüfen | nach Pilot neu berechnet, Planwert 2 × 62 (124) | wie Pilot |

Aus dem Pilot wird **keine** Wirkaussage abgeleitet. Er liefert nur die Zahlen für die Planung der
Hauptstudie: Streuung, Korrelation zwischen Vor- und Nachtest, Abbruchquote.

## 3. Gruppen: aktive Kontrolle und gleiche Trainingszeit

- **ANITEW-Gruppe:** reguläres Training mit der App, 5 Minuten täglich (Einstellung „5 Minuten“).
  Eigene Inhalte sind erlaubt, aber kein Testmaterial (siehe 5).
- **Aktive Kontrollgruppe:** dieselbe Zeit täglich mit einer glaubwürdigen, nicht gedächtnisbezogenen
  Aufgabe. Beispiele sind kurze Sachtexte lesen und eine Verständnisfrage beantworten oder ein Logikrätsel.
  Sie bekommt dieselben Erinnerungen, dieselbe Ansprache und dieselbe Erwartung („Training für den Kopf“).
- **Gleiche Trainingszeit:** Beide Gruppen haben dasselbe Ziel von 5 Minuten am Tag. Die tatsächliche
  Zeit wird gemessen:
  - ANITEW-Gruppe: im Studienbericht (`trainingTime.totalMinutes`).
  - Kontrollgruppe: mit einem einfachen Protokoll (Minuten und Trainingstage). Es geht nur an die
    Studienleitung und steht nie bei den Testwerten.
  - Weicht die mittlere Zeit der Gruppen um mehr als 20 % ab, wird das berichtet und als Kovariate
    mitgeführt.
- **Zuteilung:** zufällig, 1:1, in Blöcken zu 4. Die Liste erstellt eine Person, die nicht testet. Die
  Testleitung kennt die Gruppe nicht. Sie bekommt nur die Terminliste ohne Gruppe und Block. Die Teilnehmenden kennen sie unvermeidlich.

## 4. Ein- und Ausschluss

- **Ein:**
  - 18 bis 75 Jahre.
  - Eigenes Smartphone.
  - Deutsch, Englisch, Französisch, Spanisch, Italienisch oder Portugiesisch als sichere Sprache.
  - Einwilligung.
- **Aus:**
  - Diagnostizierte neurologische Erkrankung mit Gedächtnisbezug.
  - Aktuelle Teilnahme an einem anderen Gedächtnistraining.
  - Mehr als 4 Wochen ANITEW-Nutzung vor Studienbeginn.

## 5. Messzeitpunkte und Material

| Zeitpunkt | Wann | Was |
|---|---|---|
| T0 | vor Beginn | Vortest (erstes Set) |
| T1 | Tag 28 | Lerntest: neues Material (zweites Set), sofortiger Abruf |
| **T2** | **Tag 58 (30 Tage nach T1)** | **Abruf des zweiten Sets, ohne Wiederholung dazwischen** |
| T3 (sekundär) | Tag 35 | Abruf des zweiten Sets nach 7 Tagen, nur in einer Hälfte (Zufall). Der Zwischentest kann T2 heben, deshalb ist die Zuteilung zu T3 Kovariate (siehe 9) |

- **Material:** Je Set 20 Namen zu Gesichtern, 20 Wörter, 10 Fakten mit Frage und Antwort.
  - Die Reihenfolge der Sets wird ausbalanciert: Etwa die Hälfte jeder Gruppe beginnt mit Set A, die andere mit Set B.
  - Die Schwierigkeit der Sets wird im Pilot bei T0 verglichen. Mit 15 Personen je Set zeigt das nur
    grobe Unterschiede (Konfidenzintervall in den Probedaten etwa ± 12 Prozentpunkte). Gleichheit ist
    damit nicht nachgewiesen. Der Ausgleich der Reihenfolge fängt Unterschiede auf.
  - Das Testmaterial des Pilots liegt im öffentlichen Projekt. Die Hauptstudie braucht neue Sets, die bis
    zu ihrem Ende nicht veröffentlicht werden.
- **Testmaterial kommt nie in die App.** Gemessen wird außerhalb, auf Papier oder in einem neutralen
  Formular. Sonst misst man nur, was geübt wurde (siehe Pilotprotokoll).
- Zusätzlich liefert der Studienbericht die Messwerte aus der App. Sie sind sekundär und beschreibend:
  - Benchmark (Anzahl richtig sofort, nach 20 Minuten, am nächsten Tag).
  - Eigener Stoff nach 7 und 30 Tagen (`docs/MESSUNG_EIGENER_STOFF.md`).

## 6. Endpunkte (vor Beginn festgelegt)

- **Primär:** Anteil erinnerter Stücke des zweiten Sets bei **T2, 30 Tage nach dem Lernen**, über alle
  drei Stoffarten gemittelt.
  - Wörter: freier Abruf, ohne jeden Hinweis.
  - Namen und Fakten: Abruf mit Hinweisreiz (cued recall). Gezeigt wird das Foto oder die Frage.
  - Nirgends gibt es eine Auswahl oder weitere Hilfen.
  - Die Bewertung folgt einem festen Schlüssel. Kleine Schreibfehler zählen nach derselben Regel wie
    in der App: Der Name muss erkennbar sein.
- **Sekundär:**
  - Namen, Wörter und Fakten getrennt bei T2.
  - Abruf bei T3 (7 Tage).
  - Veränderung von T0 zu T1 beim sofortigen Abruf.
  - Trainingstreue: Trainingstage und Minuten.
  - Benchmark in der App.
  - Eigener Stoff nach 30 Tagen (nur ANITEW-Gruppe, beschreibend).
- Weitere Auswertungen sind erkundend und werden so benannt.

## 7. Fallzahl

- **Pilot:** 15 je Gruppe. Das reicht, um Abbrüche, Zeitaufwand und Streuung zu schätzen. Für einen
  Wirknachweis ist es bewusst zu klein.
- **Hauptstudie:** Planwert 62 je Gruppe.
  - Annahme: Effekt d = 0,5 auf den primären Endpunkt, α = 0,05 zweiseitig, Power 80 %.
  - Ohne Kovariate wären das 64 je Gruppe.
  - Mit dem Vortest als Kovariate und einer angenommenen Korrelation von r = 0,5 sinkt das auf 49
    je Gruppe (Faktor 1 − r², mit demselben Korrekturglied wie die 64).
  - Dazu kommen 20 % erwartete Abbrüche. Daraus ergeben sich 62 je Gruppe, insgesamt 124.
  - *Korrigiert am 9.12.2026, vor jedem Studienbeginn:* Vorher stand hier „etwa 48“ und „60 je Gruppe,
    120“. Die 48 waren ohne das Korrekturglied gerechnet, das in den 64 steckt. Die Rechnung steht jetzt in
    `src/core/study/stats.ts` und ist an G*Power geeicht.
- Nach dem Pilot wird die Zahl mit der beobachteten Streuung, Korrelation und Abbruchquote **vor** Beginn
  der Hauptstudie neu berechnet und mit Datum hier eingetragen. Danach ändert sie sich nicht mehr.

## 8. Abbrüche und fehlende Werte

- Jede zugeteilte Person wird berichtet: zugeteilt, begonnen, T1 erreicht, T2 erreicht. Die Gründe
  stehen in einem Flussdiagramm.
- **Hauptauswertung nach Zuteilung** (intention to treat): Fehlende T2-Werte werden mehrfach ergänzt.
  Grundlage sind Gruppe, Vortest und Trainingstreue.
- **Ergänzend:** nur vollständige Fälle, sowie nur Personen mit mindestens 70 % Trainingstagen
  (per protocol). Weichen die Ergebnisse ab, wird das genannt.
- Wer abbricht, darf seinen Studienbericht trotzdem abgeben. Daten werden nur mit Einwilligung genutzt.

## 9. Auswertung

- **Primär:** ANCOVA.
  - Ziel: T2-Anteil.
  - Faktor: Gruppe.
  - Kovariaten: T0-Anteil, Reihenfolge der Sets und Zuteilung zum Zwischentest T3 (ja/nein). Es zählt die
    Zuteilung, nicht das Erscheinen, denn nur die Zuteilung ist zufällig.
- Berichtet werden Gruppenunterschied, 95-%-Konfidenzintervall und standardisierter Effekt (d).
  P-Werte stehen erst danach.
- **Sekundär:** dieselbe Rechnung je Stoffart. Die Grenze für mehrfache Tests wird nach Holm angepasst.
- Rohverteilungen je Gruppe werden immer mit gezeigt.
- Auswertung und Code liegen vor dem Entblinden fest. Die Person, die rechnet, kennt die Gruppen erst
  danach.

## 10. Daten aus der App: der Studienbericht

In der App unter **Sicherung → Studienbericht**. Er wird nur auf ausdrücklichen Fingertipp als Datei
gespeichert. ANITEW sendet ihn nicht.

- **Enthalten (`schema: anitew-study-1`):**
  - Pilot-Kennung, freiwillig, nur `A–Z 0–9 -`, 3–16 Zeichen.
  - Teilnahme: Trainingstage, Einheiten, Rückkehrtage als Abstand in Tagen.
  - Trainingsdauer: Minuten gesamt und je Trainingstag. Eine Einheit zählt höchstens 60 Minuten.
  - Antworten je Übung, nur als Zahl.
  - Benchmark-Abrufe mit Eichung und Gültigkeit.
  - Eigener Stoff nach 7 und 30 Tagen, Namen und Karten getrennt.
- **Nie enthalten:**
  - Wörter, Namen, Antworten, Erinnerungstexte, Item-Kennungen.
  - Kalenderdaten, Fotos.
  - API-Schlüssel, OAuth-Zugänge.
- Die Rechnung steht in `src/core/progress/studyReport.ts`. Ein Test füttert echte Namen hinein und
  prüft, dass keiner in der Datei steht.
- Die Kontrollgruppe nutzt ANITEW während der Studie nicht. Ihr Studienbericht entfällt.

## 11. Datenschutz und Ethik

- Einwilligung schriftlich, getrennt von den Testdaten aufbewahrt. Die Liste, welche Kennung zu welcher
  Person gehört, liegt nur bei der Studienleitung.
- Der Studienbericht ist pseudonym, nicht anonym, denn die Kennung lässt sich über die Liste zuordnen.
  Löschen ist auf Wunsch jederzeit möglich, bis die Daten entblindet werden.
- Vor einer Hauptstudie wird ein Ethikvotum eingeholt. Interessenkonflikt: Die Studie betrifft das
  eigene Produkt. Das wird in jeder Veröffentlichung genannt.

## 12. Was danach gesagt werden darf

- Nur, was aus dem primären Endpunkt folgt, mit Konfidenzintervall und Fallzahl.
- Wenn die Hauptstudie keinen Unterschied zeigt, steht das genauso auf der Website wie ein positives
  Ergebnis.
- Bis dahin gilt die bestehende Regel: Die App zeigt Messwerte, keine Wirkversprechen.

## 13. Änderungen am Protokoll

Alle Änderungen stammen von vor dem ersten Einschluss. Nach Studienbeginn wird hier jede Abweichung mit
Datum und Grund eingetragen.

- **9.12.2026, Fallzahl:** 62 statt 60 je Gruppe (Begründung in §7), jetzt auch in §2.
- **9.12.2026, Auswertung:** Die Zuteilung zu T3 ist zusätzliche Kovariate.
- **9.12.2026, Endpunkt:** Inhalt unverändert, Bezeichnung berichtigt. „Freier Abruf“ traf nur auf die Wörter
  zu. „Set B“ heißt jetzt „zweites Set“, weil die Reihenfolge wechselt.
- **9.12.2026, Kontrollgruppe:** Neben den Minuten werden die Trainingstage erfasst, getrennt von den Testwerten.
