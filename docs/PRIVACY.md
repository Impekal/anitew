# Datenschutzerklärung

**Stand: 2026-12-10**

> Der kurze Teil zuerst: **ANITEW speichert zuerst auf deinem Gerät.** Es gibt **kein Konto bei ANITEW**,
> keine Werbung, keine externen Analyse-Dienste und keine Tracker. Training,
> Erinnerungen, Messungen und Profil bleiben auf deinem Gerät. Nur Funktionen,
> die du ausdrücklich einschaltest oder auslöst — Google-Drive-Abgleich, KI-
> Funktionen, anonymes Teilen deines Fortschritts, Fotoanalyse und Systembenachrichtigungen — benutzen dafür notwendige
> Netzdienste.

Dieses Dokument beschreibt, was die aktuelle Fassung von ANITEW tatsächlich tut.

---

## 1. Verantwortlicher für den Datenschutz

Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO):

**ANITEW by [Impekal](https://impekal.com)**  
Inhaber: **Dr. Mèhèza Kalibani**  
Holstenwall 24  
20335 Hamburg  
Deutschland

E-Mail: [anitew@impekal.com](mailto:anitew@impekal.com)  
Telefon: +49 151 12784951

Weitere Anbieterangaben stehen im [Impressum](/impressum.html).

## 2. Was auf deinem Gerät gespeichert wird

Im Browserspeicher (vor allem IndexedDB; daneben localStorage/sessionStorage für Gerätevorlieben wie Theme, Erststart-Marken und flüchtige Hinweise) liegen unter anderem:

| Was | Wofür |
|---|---|
| Trainingseinheiten und Antworten | Wiederholungsplan und Auswertungen |
| Wiederholungstermine | Fällige Wiedersehen |
| Messungen | Vergleich deiner eigenen Messreihe |
| Eigene Erinnerungen, Karten und Gedächtnispalast | Persönliches Training |
| Einstellungen wie Sprache, Ton und Erinnerungszeit | Nächster Start |
| Freiwillige Gewohnheits-Einträge (Schlaf, Bewegung, Bildschirmzeit, Atemübung) | „Dein Vergleich“ unter „Gewohnheiten fürs Gedächtnis“ |

Diese Inhalte werden **nicht** für Web Push auf einen ANITEW-Server kopiert.

ANITEW kann zusätzlich auf dem Gerät rein technische Diagnoseinformationen und
aggregierte Beta-Messwerte berechnen. Sie enthalten keine Erinnerungstexte,
Antwortinhalte, API-Schlüssel oder OAuth-Tokens und werden **nicht automatisch
übertragen**. Ein Nutzer muss einen solchen Bericht ausdrücklich exportieren,
bevor er ihn freiwillig weitergeben kann.

Dasselbe gilt für den **Studienbericht** (Sicherung → Studienbericht, für Teilnehmende einer
Wirksamkeitsstudie): nur zusammengezählte Werte zu Teilnahme, Trainingsdauer und Abruf, auf Wunsch mit
einer Pilot-Kennung der Studienleitung – keine Wörter, Namen, Antworten, Kalenderdaten, Fotos, Schlüssel
oder Zugänge. Er wird nur auf ausdrücklichen Fingertipp als Datei gespeichert und nie gesendet.

Ein **Foto als Vorlage für einen eigenen Gedächtnispalast** wird verkleinert und nur auf diesem Gerät
gespeichert. Es ist weder Teil der Sicherungsdatei noch des Google-Drive-Abgleichs.

**Auf einen Blick in der App (seit 9.12.2026):** Unter „Sicherung“ zeigt „Welche Daten gehen wohin?“
die Wege dieses Abschnitts und der Abschnitte 5–10 in Kurzform – nur auf dem Gerät, ANITEW-Server,
anonym geteilter Fortschritt, Erinnerungen (Web Push), Google Drive, KI-Anbieter mit eigenem Schlüssel, PayPal/Stripe, selbst
gespeicherte Dateien – und zu jedem, ob er **auf diesem Gerät gerade an** ist. Dafür liest die App nur
den Drive-Schalter, den Schalter zum anonymen Teilen, die Anbieter der gespeicherten KI-Schlüssel (nie die Schlüssel) und ob der Browser
ein Push-Abonnement hat. Nichts davon wird gesendet.

## 3. Was ANITEW nicht tut

- Keine Werbung, Werbe-ID oder werbliche Profilbildung.
- Keine externen Analyse-Dienste, automatische Nutzungsstatistik oder Tracker. Ob du deinen Fortschritt
  anonym teilst, entscheidest du selbst (Abschnitt 10, „Fortschritt anonym teilen“).
- Kein Upload deiner Trainings- oder Gedächtnisinhalte für Push.
- Kein Zugriff auf Kontakte oder Standort.
- Keine dauerhafte Aufzeichnung von Mikrofon oder Kamera im Hintergrund.
- Keine öffentliche Bestenliste oder soziale Nutzerprofile.

## 4. Mikrofon, Diktat und Fotos

### Diktat

Wenn du die Diktierfunktion ausdrücklich startest, darf ANITEW das Mikrofon für
**einen kurzen Diktatvorgang** verwenden. Die Spracherkennung wird nur gestartet,
wenn der Browser eine lokale Spracherkennung bestätigt und `processLocally`
unterstützt. ANITEW fällt bewusst **nicht** auf einen entfernten Browser-
Sprachdienst zurück. Ist lokale Verarbeitung nicht verfügbar, bleibt Diktat aus.
Der erkannte Text wird wie selbst eingegebener Text behandelt.

### Fotoauswahl und Kamera

„Foto wählen“ öffnet die vom Gerät bereitgestellte Bild-/Kameraauswahl. Das
gewählte Originalfoto bleibt zunächst als flüchtige lokale Arbeitsvorlage im
Browser-Arbeitsspeicher und wird nicht automatisch in IndexedDB, Backup oder
Google Drive gespeichert.

Erst wenn du zusätzlich **„Foto auswerten“** antippst, erzeugt ANITEW im Browser
eine verkleinerte JPEG-Kopie ohne Datei-/EXIF-Metadaten und sendet diese direkt
an den von dir gewählten und mit deinem eigenen API-Schlüssel eingerichteten
KI-Anbieter. Das Originalfoto wird nicht an den Anbieter geschickt. Die KI-
Antwort ist nur ein Vorschlag; gespeichert wird erst nach deiner ausdrücklichen
Bestätigung.

## 5. Was beim Aufruf technisch passiert

Die App wird über Cloudflare Workers/Static Assets ausgeliefert. Wie bei jedem
Webserver fallen dabei technisch Verbindungsdaten wie IP-Adresse, Zeitpunkt,
Browser- und Dateianfrage beim Infrastruktur-Anbieter an. ANITEW baut daraus
kein Nutzungsprofil.

**Klartext:** Nach dem Laden ist das **Training selbst offlinefähig**.
Netzzugriff wird nur für ausdrücklich gewählte Online-Funktionen benötigt.
Drive-Abgleich, KI-Funktionen und Systembenachrichtigungen sind aus,
bis du sie anfasst. Erst eine ausdrückliche Aktivierung oder Aktion startet den
jeweiligen Online-Weg.

## 6. Sicherung und Wiederherstellung

„Sicherung speichern“ erzeugt eine JSON-Datei mit deinem ANITEW-Stand. Du
entscheidest, wo sie liegt. Wer diese Datei besitzt, kann ihren Inhalt lesen.

**Nicht in der Sicherung enthalten** sind gerätegebundene Werte: hinterlegte
KI-API-Schlüssel, die Google-Kontoanzeige des Geräts und der technische
Zustand des Drive-Abgleichs. Sie verlassen das Gerät weder in der Datei noch
beim Drive-Abgleich; auch beim Einlesen einer älteren Datei, die solche Werte
noch enthält, werden sie verworfen.

Beim optionalen Google-Drive-Abgleich legt ANITEW dieselbe Sicherungsdatei in
einem eigenen `Anitew`-Ordner deines Google Drive ab. ANITEW fasst andere
Dateien nicht an.

## 7. Systembenachrichtigungen / Web Push

Wenn du „Benachrichtigungen erlauben“ ausdrücklich antippst und dein Gerät Web
Push unterstützt, erzeugt der Browser eine **technische Push-Adresse** für
dieses Gerät. Für die Zustellung speichert ANITEW serverseitig nur:

- diese technische Push-Adresse,
- die Kennung der Erinnerung (`daily`, `benchmark` oder, wenn du unter „Gewohnheiten fürs Gedächtnis“
  eine einschaltest, `habit-evening`, `habit-winddown`, `habit-move`, `habit-breathe`, `habit-screen`, `habit-social`),
- den fälligen Zeitpunkt,
- bei wiederkehrenden Erinnerungen (täglich; `habit-social` wöchentlich) Uhrzeit,
  IANA-Zeitzone und bei der wöchentlichen den Wochentag,
- den generischen Benachrichtigungstext — auch als kurze Zustell-Notiz, die
  nach dem Auslösen beim Server bereitliegt, bis dein Gerät sie abholt,
  längstens aber 24 Stunden **ab dem fälligen Zeitpunkt** (bei der Messerinnerung 60 Minuten, bei Gewohnheits-Erinnerungen 3 Stunden); danach wird sie gelöscht statt verspätet
  zugestellt. Die Frist zählt ab der Fälligkeit und beginnt durch einen
  erneuten Zustellversuch nicht neu. Diese Frist gilt unabhängig davon,
  ob noch spätere Erinnerungen geplant sind oder ob der Pushdienst gerade
  nicht erreichbar ist. Bleibt weder ein Termin noch eine
  Notiz übrig, wird der gesamte serverseitige Eintrag gelöscht.

**Nicht gespeichert werden dafür:** Trainingsantworten, Gedächtnisinhalte,
Profil, Name, E-Mail-Adresse, Messwerte oder Sicherungsdateien.

Die Speicherung erfolgt in einem nur aus der Push-Adresse abgeleiteten
Cloudflare Durable Object. Es gibt dafür kein ANITEW-Nutzerkonto und keine
plattformübergreifende Nutzer-ID. Der eigentliche Zustellweg läuft über den vom
Browser/Betriebssystem bestimmten Push-Dienst (auf Apple-Geräten die
entsprechende Apple-Infrastruktur).

„Keine Erinnerung“ löscht die tägliche Erinnerung. „Neu anfangen“ versucht,
den serverseitigen Push-Eintrag zu löschen und widerruft zusätzlich das lokale
Push-Abonnement; dadurch wird die bisherige Push-Adresse ungültig, selbst wenn
der Server gerade nicht erreichbar ist. Die Benachrichtigungsberechtigung kann
außerdem jederzeit in den System-/Browser-Einstellungen entzogen werden.

Auf iPhone und iPad funktioniert Web Push nur für eine zum Home-Bildschirm
hinzugefügte Web-App auf unterstützten iOS/iPadOS-Versionen. Wenn Web Push auf
einem Gerät nicht verfügbar ist, verspricht ANITEW keine geschlossene
Systembenachrichtigung und fällt auf den Hinweis „nur solange offen“ zurück.

## 8. Löschen und Übertragbarkeit

- **Übertragbarkeit:** „Sicherung speichern“ exportiert deinen lokalen Stand.
- **Vollständiger Neustart:** „Neu anfangen“ löscht die lokalen ANITEW-Daten,
  schaltet den Google-Abgleich lokal aus und widerruft das Push-Abonnement.
  Optional kann dabei auch ANITEWs eigene Sicherungsdatei in deinem Google
  Drive gelöscht werden. Ist der OAuth-Worker beim Neustart gerade nicht
  erreichbar, wird die technische Browser-Abmeldung beim nächsten erreichbaren
  Start nachgeholt; ein Drive-Abgleich kann in dieser Zwischenzeit nicht mehr
  starten, weil sein lokaler Schalter bereits gelöscht ist.
- **Nur Erinnerung aus:** „Keine Erinnerung“ beendet die tägliche Erinnerung,
  ohne deine Trainingsdaten zu löschen.

## 9. Google-Drive-Abgleich

Google Drive ist aus, bis du ihn selbst einschaltest. Die Anmeldung erfolgt
über Google OAuth. ANITEW fordert dabei neben dem Drive-Zugriff die
Google-Basisauskunft (`openid email profile`) an — nur damit die Oberfläche
zeigen kann, als wer du verbunden bist. Der Cloudflare Worker tauscht den
Google-Autorisierungscode gegen Tokens und hält die Sitzung — einschließlich
des Google-Refresh-Tokens — verschlüsselt in einem `HttpOnly`-Cookie deines
Browsers. Die Laufzeit ist ab Anmeldung fest auf höchstens 180 Tage begrenzt;
die Frist wird durch Nutzung **nicht** verlängert.

Googles Zustimmungsbildschirm führt den Drive-Zugriff als eigenes, nicht
vorausgewähltes Kästchen. Ob du es angehakt hast, sagt Google dem Worker in
seiner Antwort; der Worker merkt sich davon **ein Ja oder Nein** in derselben
verschlüsselten Sitzung und gibt dieses Ja/Nein an die Oberfläche weiter —
nie Googles Freigabeliste selbst. Nur dadurch kann ANITEW dir gleich bei der
Anmeldung sagen, dass das Kästchen leer geblieben ist, statt dich das beim
ersten Speicherversuch an einer Fehlermeldung von Google merken zu lassen.
Ohne dieses Häkchen bleibt alles auf deinem Gerät; verloren geht nichts.

Beim Antippen von „Google-Konto trennen“ wird der Drive-Abgleich auf dem Gerät
**sofort dauerhaft ausgeschaltet** und die lokal angezeigte Kontoidentität
entfernt. Ist der Worker erreichbar, löscht er dabei zugleich den HttpOnly-
Sitzungscookie und versucht den Google-Token zu widerrufen. Ist der Worker
vorübergehend nicht erreichbar — etwa weil das Gerät offline ist — kann der
Browser den HttpOnly-Cookie technisch nicht selbst löschen. ANITEW merkt dann
nur diesen ausstehenden technischen Logout lokal vor und versucht ihn beim
nächsten Start bzw. beim nächsten Online-Werden erneut. Der Drive-Abgleich
bleibt währenddessen aus; der liegengebliebene Cookie allein aktiviert ihn
nicht. Unabhängig davon endet die versiegelte Sitzung spätestens mit ihrer
festen 180-Tage-Frist.

**Übergangsregel für ältere Anmeldungen:** Sitzungen, die vor Einführung
dieser festen Frist entstanden sind, tragen keinen Anmeldezeitpunkt in sich;
er lässt sich nachträglich nicht ermitteln und wird auch nicht geschätzt.
Solche Sitzungen laufen deshalb spätestens **30 Tage** nach der ersten
Nutzung mit der neuen Fassung ab — kürzer als jede Restlaufzeit, die sie
zuvor gehabt hätten. Danach ist eine neue Anmeldung nötig; für diese gilt
dann die feste 180-Tage-Frist ab Anmeldung. Es gibt keine ANITEW-Nutzerdatenbank, in der Tokens
lägen. Das Gerät nutzt den Zugriff anschließend für den ANITEW-Ordner im
eigenen Drive. Name/E-Mail, die in der Oberfläche zur Kontokontrolle
angezeigt werden, werden lokal in ANITEWs Gerätespeicher gehalten und beim
Trennen entfernt.

Für Google gelten zusätzlich Googles Datenschutzbedingungen.

## 10. KI-Funktionen mit eigenem API-Schlüssel

Der Coach überträgt erst etwas, wenn du eigene Schlüssel hinterlegst und eine
Frage stellst. Unterstützt werden **Google Gemini, OpenRouter, Groq, NVIDIA,
ChatGPT (OpenAI) und Claude (Anthropic)**; früher gespeicherte Mistral-Schlüssel
funktionieren weiter. Du kannst mehrere Schlüssel je Anbieter speichern und ihre
Reihenfolge ändern. Bei Fehlern, ausgeschöpften Kontingenten, leeren Antworten
oder Zeitüberschreitungen versucht die App den nächsten verfügbaren Eintrag.
Frage und Zahlenkontext können dadurch an mehrere konfigurierte Anbieter gehen.
Die Oberfläche zeigt den aktuell verwendeten Eintrag. Ein Schlüssel wird nur
an seinen jeweiligen Anbieter übertragen, niemals an einen anderen Anbieter.

Beim Speichern prüft ANITEW einen Schlüssel einmal beim jeweiligen Anbieter
(Abfrage der Modellliste bzw. bei OpenRouter der Schlüsselauskunft, bei NVIDIA
eine Anfrage mit einem einzigen Wort). Die Namen der verfügbaren Modelle — nie
ein Schlüssel — werden bis zu 12 Stunden im Gerätespeicher gemerkt, damit du ein
Modell wählen kannst oder „automatisch“ das beste genommen wird. Ist ein Modell
abgeschaltet, ausgelastet oder ausgeschöpft, versucht ANITEW zuerst ein anderes
Modell **desselben** Schlüssels beim selben Anbieter, erst dann den nächsten
Eintrag. **NVIDIA** nimmt keine Anfragen direkt aus dem Browser an: Nur wenn du
der Weiterleitung ausdrücklich zustimmst, gehen Schlüssel, Frage und
Zahlenkontext über ANITEWs Cloudflare Worker an NVIDIA und die Antwort zurück.
Der Worker speichert und protokolliert davon nichts; die öffentliche
NVIDIA-Modellliste ruft er ohne Schlüssel ab.

Eigene Erinnerungstexte werden nur bei einer von dir ausgelösten
KI-Vorschlagsfunktion übertragen; dafür gilt dieselbe Ausweichfolge. Die
Schlüssel werden lokal gespeichert und aus Dateisicherungen sowie dem
Google-Drive-Abgleich ausgeschlossen. Beim Import alter Sicherungen werden
darin enthaltene KI-Schlüssel ignoriert. Für die Verarbeitung beim jeweiligen
Anbieter gilt dessen Datenschutzerklärung; Kosten und Kontingente regelt dein
Konto dort.

Die Portraitfotos sind Bestandteil der App und werden für Offline-Nutzung
lokal zwischengespeichert. Beim Training werden keine Bilder von Pexels oder
anderen Bilddiensten angefordert. Namen und Szenendetails sind fiktive
Übungsdaten; Bildquellen stehen unter „Portraits und Bildnachweise“.

Für die Fotoanalyse werden ausschließlich Gemini, Anthropic oder OpenAI
unterstützt. Wie in Abschnitt 4 beschrieben, wird dabei erst nach „Foto auswerten“
eine vorbereitete Bildkopie an den ersten konfigurierten Eintrag übertragen.
Fotos werden bei Fehlern nicht automatisch an einen Reserveanbieter geschickt.
Unterstützt der erste Eintrag keine Fotoanalyse, stoppt sie mit einer Erklärung.

Der API-Schlüssel bleibt auf deinem Gerät. Für die Verarbeitung beim jeweiligen
Anbieter gilt zusätzlich dessen Datenschutzerklärung.

**ANITEW unterstützen.** Die Seite lädt die öffentliche Kampagne (Ziel, Stand, Zahlungslinks) von ANITEWs Server; sie enthält keine Nutzerdaten. Bezahlt wird ausschließlich bei PayPal bzw. Stripe nach deren Bedingungen; ANITEW erfährt dabei nichts über dich. Wie oft ANITEW höflich nachgefragt hat und ob du das Unterstützer-Abzeichen trägst, bleibt nur auf diesem Gerät. **Bestätigung über Stripe:** Schickt Stripe dich nach einer Zahlung zurück zu ANITEW, steht in der Adresse die Kennung dieser Zahlung (Checkout-Sitzung). ANITEW nimmt sie sofort aus der Adresse und schickt sie an ANITEWs Server; der fragt bei Stripe nur nach, ob sie bezahlt und nicht älter als 14 Tage ist (nur lesen, keine Namen, keine Beträge). Gespeichert wird nur ein Fingerabdruck (SHA-256) der Kennung und wie oft sie eingelöst wurde (höchstens dreimal, für deine eigenen Geräte) — nichts über dich. „Abo verwalten oder kündigen“ führt zu Stripes Kundenportal bzw. zu deinem PayPal-Konto.

**Verwaltung (nur für das ANITEW-Team).** Bist du mit Google angemeldet, prüft die Seite „ANITEW unterstützen“, ob dein Konto zum Team gehört. Dafür geht nur der SHA-256-Prüfwert deiner Google-Adresse an ANITEWs Server, nicht die Adresse selbst; gespeichert wird dabei nichts. Für Mitglieder des Teams (CEO/Admin) speichert der Server Name, Google-Adresse, Rolle und je Gerät nur den Fingerabdruck einer Sitzung; beim Anmelden fragt er Google, wem der Zugang gehört. Einträge werden gelöscht, sobald jemand aus der Verwaltung entfernt wird.

**Fortschritt anonym teilen (freiwillig, ab Werk aus).** Schaltest du das unter „Sicherung“ ein, schickt die App höchstens zweimal – nach etwa vier und nach etwa zwölf Wochen Training – genau vier Zahlen an ANITEWs Server: den Zeitpunkt (4 oder 12 Wochen), wie viele von 20 Wörtern du am Anfang und wie viele du jetzt am Folgetag behalten hast, und in welche von drei Gruppen deine Trainingstage pro Woche fallen. Dieselben Zahlen zeigt dir die App vorher an. Nicht dabei sind Name, Konto, Geräte- oder Nutzerkennung, Datum, Wörter und Antworten. Der Server rechnet die Zahlen in Summen ein und speichert den einzelnen Beitrag nicht. Deine IP-Adresse ist für die Übertragung technisch nötig und wird kurz benutzt, um massenhafte Anfragen abzuwehren; zu den Zahlen wird sie nicht gespeichert. Die CEOs des ANITEW-Teams sehen nur Durchschnitte, erst ab 20 Beiträgen und danach nur in Schritten von mindestens 10 neuen. Sie können alle Summen löschen. Auf deinem Gerät merkt sich ANITEW, ob du zugestimmt hast (nur auf diesem Gerät), ob du gefragt wurdest und welche der beiden Beiträge gesendet sind (auch in deiner Sicherung, damit ein zweites Gerät nicht noch einmal sendet). Zweck ist allein, zu sehen, ob und wie sich die Merkleistung im Schnitt verändert.

## 11. Rechtsgrundlagen und Speicherdauer

Soweit ANITEW Daten nur auf deinem Gerät verarbeitet, bestimmst du durch Nutzung,
Export und Löschen über ihren Bestand. Bei freiwillig aktivierten Online-
Funktionen erfolgt die Verarbeitung zur Bereitstellung der jeweils ausdrücklich
gewählten Funktion. Konkrete Fristen: Das verschlüsselte Google-Sitzungs-Cookie
läuft spätestens 180 Tage nach Anmeldung ab und wird durch Nutzung nicht
verlängert. Bei einer Abmeldung wird der lokale Drive-Abgleich sofort beendet;
der Worker löscht den Cookie beim bestätigten Logout. Kann der Worker in diesem
Moment nicht erreicht werden, wird genau dieser technische Logout beim nächsten
Online-Start erneut versucht. Sitzungen aus der Zeit vor der 180-Tage-Regel
laufen nach der Übergangsregel in Abschnitt 9 spätestens 30 Tage nach der
ersten Nutzung mit der neuen Fassung ab. Serverseitige Push-Einträge bestehen,
bis der Termin zugestellt und abgeholt ist, du die Erinnerung beendest oder das
Push-Abonnement endet — nicht abgeholte Zustell-Notizen längstens 24 Stunden
(Messerinnerung: 60 Minuten, Gewohnheits-Erinnerungen: 3 Stunden). Technische Infrastrukturprotokolle und Daten bei
externen Anbietern unterliegen zusätzlich deren gesetzlichen und vertraglichen
Aufbewahrungsregeln.

Für „Fortschritt anonym teilen“ ist deine Einwilligung die Grundlage (Art. 6 Abs. 1
Buchst. a DSGVO, § 25 Abs. 1 TDDDG), soweit beim Senden personenbezogene Daten wie die
IP-Adresse verarbeitet werden. Du widerrufst sie jederzeit für die Zukunft, indem du
den Schalter ausschaltest. Die Summen enthalten keinen Personenbezug und bleiben, bis
ANITEW sie löscht; technische Wiederherstellungspunkte der Datenbank bei Cloudflare
verfallen danach innerhalb von 30 Tagen.

## 12. Deine Rechte

Soweit personenbezogene Daten durch den Verantwortlichen verarbeitet werden,
hast du im gesetzlichen Umfang insbesondere Rechte auf Auskunft, Berichtigung,
Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.
Außerdem besteht das Recht, sich bei einer zuständigen Datenschutzaufsichtsbehörde
zu beschweren. Für Anfragen genügt die oben genannte E-Mail-Adresse.

Ein anonym geteilter Beitrag lässt sich nachträglich nicht einzeln nennen, ändern oder
löschen: Niemand, auch ANITEW nicht, kann erkennen, welcher Teil der Summen von dir stammt.

## 13. Kinder

ANITEW hat keine Chatfunktion zwischen Nutzern, keine öffentliche Bestenliste
und keine Werbung. Die oben beschriebenen freiwilligen Online-Funktionen folgen
denselben technischen Regeln unabhängig vom Alter.

## 14. Änderungen

Ändert sich die Verarbeitung, wird diese Erklärung mit neuem Datum angepasst.
Eine Funktion, die zusätzliche Daten überträgt, darf nicht stillschweigend unter
einem alten Datenschutztext erscheinen.