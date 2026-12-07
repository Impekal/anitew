# Messung: eigener Stoff nach 7 und 30 Tagen

Ausbau Schritt 5, Nutzerauftrag vom 4.12.2026. Die Rechnung steht in `src/core/progress/ownRetention.ts`,
die Anzeige auf der Seite „Messung“ unter dem Benchmark. Alles wird lokal gerechnet.

## Was gemessen wird
Wie viel vom **eigenen** Stoff nach einer Woche und nach einem Monat **frei** abrufbar ist. Namen
(Namenskarten aus „Person merken“) und eigene Karten (eigene Inhalte, Abruffragen) zählen getrennt.
Der Benchmark mit unbekanntem Material bleibt eine eigene Reihe.

## Regeln
1. **Ab wann:** ab dem ersten Lernen eines Stücks, also dem Anlegen seines Wiederholungsplans (`createdAt`).
2. **Messfenster:** Es zählt die erste Abfrage im Fenster.
   - 7 Tage: Tag 7 bis 13 nach dem Lernen.
   - 30 Tage: Tag 30 bis 44 nach dem Lernen.

   Eine verspätete Abfrage innerhalb des Fensters zählt mit. Liegt keine Abfrage im Fenster, gilt das Stück
   für diesen Messpunkt als **„nicht geprüft“**, nicht als vergessen, und wird so angezeigt.
3. **Nur die erste Antwort**, mit ihrer Stufe:
   - frei erinnert (richtig ohne Hilfe),
   - mit Hinweis,
   - Lösung gezeigt,
   - nicht erinnert (frei, aber falsch).

   Antworten ohne gespeicherte Stufe stammen aus der Zeit vor den Hinweisen (vor dem 4.12.2026). Damals gab
   es nur den freien Abruf, sie zählen deshalb als frei (richtig) oder nicht erinnert (falsch).
4. **Geübt dazwischen:** Der Wiederholungsplan übt fast jedes Stück zwischen Lernen und Messpunkt. Die
   Anzeige nennt, wie viele es waren. Die Zahl ist also ein Abruf **nach dem regulären Training** und kein
   Test ohne Übung.
5. **Bewertung der Antwort:** dieselbe wie im Training.
   - Namen und eigene Karten verzeihen einen Tippfehler (`leniencyFor`).
   - Sinngemäß richtige Antworten erkennt ANITEW nicht. Wer sie geben will, nutzt „Lösung zeigen“, und die
     Antwort zählt dann ehrlich als gestützt.
   - Eine Selbstbewertung gibt es bewusst nicht. Die erste Antwort bleibt gespeichert und ist nachvollziehbar.
6. **Fehlende Daten:**
   - Antworten ohne vollständige Kennung (älter als C10) lassen sich keinem Plan sicher zuordnen und bleiben
     außen vor.
   - Gibt es noch nichts, steht da, ab wann es frühestens Daten gibt.
   - Bei weniger als fünf geprüften Stücken steht der Hinweis „Wenige Fälle“ mit dem Zeitraum.

## Was die Zahl nicht ist
Kein Wirksamkeitsnachweis. Dafür bräuchte es eine Vergleichsgruppe mit gleicher Übungszeit und vorher
festgelegtem Endpunkt (Schritt 6, `docs/EFFECTIVENESS_PILOT.md`).
