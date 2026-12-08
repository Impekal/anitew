# Import und neue Übungsformate (Ausbau 8.12.2026, Punkt 5)

## Stapelimport

- **Eingefügte Zeilen** (Tabulator, „ – “, „:“, „=“) wie bisher, jetzt mit Vorschau je Zeile: Frage und Antwort korrigierbar, jede Zeile abwählbar.
- **Datei** unter „Eigene Inhalte → Datei importieren“: CSV (Komma oder Semikolon, Anführungszeichen, Umbruch im Feld), TSV, Ankis Text-Export. Gelesen wird lokal; die Datei wird nicht gespeichert. Höchstens 2 MB, gezeigt die ersten 2000 Zeilen.
- **Zuordnung**: benannte Spalten (Frage/Front/Question/Antwort/Back …) zuerst, sonst die ersten beiden gefüllten Spalten; änderbar, Kopfzeile umschaltbar.
- **Duplikate** sichtbar und nicht wählbar: „schon vorhanden“, „Frage schon vorhanden mit anderer Antwort“ (die vorhandene Karte bleibt, berichtigen geht in der Liste), „steht weiter oben schon“, „Frage oder Antwort fehlt“.
- **Planungs- und Lerndaten bleiben**: vorhandene Karten werden nie überschrieben; ihr FSRS-Verlauf hängt an `frage⟂antwort` und bleibt unberührt.

Kern: `src/core/content/table.ts` · Oberfläche: `ImportPreview.tsx`, `FileImport.tsx` · Tests: `tests/core/table.test.ts`, `tests/e2e/import-formats.spec.ts`.

### Anki: was ein Import bringt

| Weg | Nutzen | Entscheidung |
|---|---|---|
| Text-Export („Notizen als Klartext“, .txt) | Inhalte eines vorhandenen Stapels ohne Abtippen; Kopfzeilen `#separator`, `#html`, `#columns` werden gelesen, HTML wird Text | **umgesetzt** |
| Paket (.apkg) mit Wiederholungsdaten | Ankis Intervalle übernehmen | **nicht umgesetzt**: braucht SQLite im Browser (~1 MB WebAssembly, über dem Kaltstart-Budget nur nachladbar), Ankis Planungsstand passt nicht 1:1 auf ANITEWs FSRS-Zustand und Freiabruf-Messung; ein importierter Verlauf würde die 7-/30-Tage-Messung verfälschen. Die App sagt beim Wählen einer .apkg, wie man den Text-Export macht. |

## Bildabdeckung

- Unter „Eigene Inhalte → Bild mit Beschriftungen“: Beispiel „Innere Planeten“ (Zeichnung im Code) oder eigenes Foto. Felder mit Finger oder Maus ziehen, beschriften; höchstens 24.
- Üben: alles verdeckt, ein Feld aktiv („?“), antworten oder aufdecken; Ergebnis „x von n ohne Aufdecken“.
- Tagestraining: je Feld eine Karte („{Bild} · Feld n“). In der Einheit steht das Bild darüber – beim Einprägen mit markiertem Feld, beim Abruf verdeckt.
- **Bilddaten**: eigene Fotos verkleinert (1280 px, JPEG) unter `occlusion.image.<id>` nur auf dem Gerät – nicht in Sicherung, nicht zu Drive (`isPortableSettingKey`). Felder und Beschriftungen (`occlusion.sets.v1`) reisen mit. Nach einer Wiederherstellung ohne Foto bittet die App, das Bild neu zu wählen; die Karten bleiben Textkarten.
- Kleine Displays: `touch-action: none` nur auf der Zeichenfläche, Felder in Prozent.

Kern: `src/core/content/occlusion.ts` · Daten: `src/data/occlusion.ts` · Oberfläche: `OcclusionPanel.tsx`, `OcclusionImage.tsx`, `OcclusionCue.tsx`.

## Zahl-Reim und PAO

Bestand: Major-System und Kurs „Zahlbilder“. Neu im Zahlenkurs („Alle zehn Ziffer-Laute“, „Zahlen in Bilder übersetzen“) unter „Zahl-Reim und PAO“:

- **Zahl-Reim 0–10** mit festen Bildern je Trainingssprache (de, en, fr, es, it, pt), jedes änderbar.
- **PAO** für 00–99: eigene Person, Aktion, Objekt; die Major-Buchstaben stehen als Brücke daneben. Keine Vorgabeliste – selbst gefundene Bilder sitzen besser.
- **Üben**: alle oder nur unsichere (nie gewusst, zuletzt falsch, öfter falsch als richtig).
- **Lange Folgen**: 6 Ziffern mit Reim oder 12 Ziffern mit PAO (zwei Szenen) einprägen, zudecken, abrufen; Ergebnis je Stelle.
- **Trainingsplanung**: „Als Karten ins Tagestraining“ legt je Reim und PAO-Zahl eine Karte an; geänderte Zuordnungen berichtigen die vorhandene Karte, ihr Verlauf bleibt.
- Gespeichert unter `numbers.pegs.v1`, reist mit Sicherung und Drive.

Kern: `src/core/technique/pegs.ts` · Oberfläche: `NumberPegs.tsx` · Tests: `tests/core/pegs.test.ts`, `tests/e2e/number-pegs.spec.ts`.

## Prüfungen

Kalibriert: Vorschau ohne Abwählen → Import-Test rot; „unsicher“ immer wahr → PAO-Test rot.
