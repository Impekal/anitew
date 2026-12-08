# Erststart: erst die erste Erinnerung, dann Installation und Drive

Ausbau 8.12.2026, Punkt 3. Abnahme 4: Eine neue Person legt vor jeder Installationsentscheidung eine
Erinnerung an und ruft sie erstmals ab – ohne Konto und ohne KI-Schlüssel.

## Ablauf für Neue

1. **Willkommen.** Oben steht für Wiederkehrende „Mit Google anmelden – Daten holen“ (Wiederherstellung aus Drive).
   Wer auf „Los geht’s“ tippt, gilt als neu: Der Hinweis verschwindet bis zum ersten Abruf (zurück: wieder da).
2. **Erste Erinnerung.** Ein Name, ein Fakt oder eine kurze Liste.
3. **Zeit pro Tag.**
4. **Erster Abruf** (`src/core/memory/firstRecall.ts`, `FirstRecallStep.tsx`). Der erkannte Anker (z. B. der Name)
   wird zur Lücke, der Rest ist der Hinweis; ohne Anker das längste Wort. Ohne genug Hinweiswörter entfällt der Schritt.
   - frei erinnert: erster Versuch, ohne Hinweis
   - mit Hinweis: nach Anfangsbuchstabe oder im zweiten Versuch
   - gezeigt / nicht erinnert: Lösung angesehen (vorher falsch = „nicht erinnert“)
   Gespeichert als `firstRecall.v1` (Stufe + Zeit), reist mit der Sicherung.
5. **Heute.** Die Karte „App installieren“ erscheint erst nach dem ersten Abruf oder der ersten Einheit.
   Unter „Ich“ und im Menü steht das Installieren immer.

## Tagesroutine

- Eigene fällige Inhalte zuerst (vorher schon so).
- Ein Vortrag mit Datum (`talk.on`): In den 7 Tagen davor rücken seine Stationen über `neededByDay` nach vorn
  (`talkDeadlines`, `withTalkDeadlines`); ohne Datum unverändert.
- Nach einer Pause: begrenzter Wiedereinstieg, Rest sichtbar („today-backlog“, vorher schon so).
- Vorschau und Training nutzen dieselbe Auswahl.

## Prüfungen

`tests/core/firstRecall.test.ts`, `tests/core/talk.test.ts`, `tests/e2e/first-start.spec.ts`
(kalibriert: Installationskarte ohne Sperre → Test rot; Vortrag ohne Fristen → Test rot).
