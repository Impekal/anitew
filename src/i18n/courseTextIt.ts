import type { CourseText } from "./courseTextType.ts"
// Kurstexte Italienisch. Lokal übersetzt (24.12.2026) aus der englischen und französischen Fassung; muttersprachliche Endprüfung offen.
export const courseTextIt: CourseText = {
 "courses": {
  "text-meaning": {
   "title": "Ricorda il significato dei testi lunghi",
   "purpose": "Impara a richiamare le idee e i loro rapporti in un testo senza guardare. Ti serve per testi informativi, presentazioni e preparazione agli esami.",
   "limit": "Un riassunto non conserva ogni dettaglio. Se servono, esercita a parte numeri o formulazioni esatte. Inizia con un brano breve e allungalo quando sai spiegarlo.",
   "steps": [
    "Leggi un brano e chiarisci i termini che non conosci.",
    "Raggruppalo per idee e dai a ogni gruppo un breve titolo.",
    "Fai una domanda per ogni parte: che cosa succede, perché e con quale risultato?",
    "Nascondi la fonte e rispondi con parole tue.",
    "Confronta con l’originale. Correggi idee mancanti e collegamenti sbagliati.",
    "Richiama il contenuto di nuovo più tardi. Adatta l’intervallo a quanto ricordi con sicurezza."
   ],
   "example": "Un comune pianta alberi lungo una strada trafficata. Le loro chiome fanno ombra. L’acqua evapora attraverso le foglie e contribuisce a rinfrescare. Per restare sani nei periodi di siccità, gli alberi hanno bisogno di acqua a sufficienza e di spazio per le radici.",
   "explanation": "Tre gruppi: azione (piantare alberi), effetti (ombra ed evaporazione) e requisiti (acqua e spazio per le radici). Lo schema conserva il rapporto tra questi elementi.",
   "prompt": "Senza guardare, spiega l’azione, come funziona e che cosa richiede.",
   "criteria": [
    "Gli alberi vengono piantati lungo la strada.",
    "Ombra ed evaporazione contribuiscono a rinfrescare.",
    "Acqua e spazio per le radici sono indicati come requisiti."
   ],
   "transfer": "Scegli tu un breve testo informativo. Scrivi tre domande guida, metti via il testo e rispondi. Aumenta gradualmente la lunghezza.",
   "ownCriteria": [
    "Le idee principali ci sono.",
    "I rapporti tra le idee sono corretti.",
    "Ho controllato sulla fonte le idee mancanti o sbagliate."
   ]
  },
  "text-verbatim": {
   "title": "Impara un testo parola per parola",
   "purpose": "Esercita le parole esatte di una poesia, di una definizione o di un breve discorso. Contano anche le parole piccole e il loro ordine.",
   "limit": "Ricordare le parole esatte non dimostra di aver capito. Chiarisci prima il significato. Le immagini mentali possono sostenere l’ordine delle idee, ma non sostituiscono l’esercizio sulle parole stesse.",
   "steps": [
    "Capisci il testo e scegli un breve brano dotato di senso.",
    "Leggilo con attenzione e pronuncialo chiaramente una volta.",
    "Nascondilo e ripetilo o scrivilo a memoria.",
    "Confronta parola per parola. Correggi omissioni, cambi di ordine e parole aggiunte.",
    "Esercita il brano successivo, poi il passaggio tra i due. Ogni tanto parti da metà.",
    "Richiamalo di nuovo più tardi senza guardare. Allunga il brano quando la parte attuale è sicura."
   ],
   "example": "Al mattino apro la finestra. Nella stanza entra aria fresca. Poi inizio la mia giornata.",
   "explanation": "Le tre frasi formano tre unità di esercizio. Impara la prima, poi la seconda e il passaggio tra le due. In un tentativo successivo parti anche da «Nella stanza …».",
   "prompt": "Scrivi le tre frasi a memoria nel modo più preciso possibile.",
   "criteria": [
    "Ci sono tutte le parole, nell’ordine giusto.",
    "Passo da una frase all’altra senza guardare.",
    "So spiegare che cosa significa il testo."
   ],
   "transfer": "Scegli un breve brano di cui ti servono le parole esatte. Confrontalo tu stesso con la fonte; una parafrasi non raggiunge questo obiettivo."
  },
  "long-words": {
   "title": "Ricorda le parole lunghe",
   "purpose": "Dividi una parola lunga in parti dotate di significato, riuniscile ed esercita significato, pronuncia e grafia.",
   "limit": "Le parti di significato non coincidono sempre con le sillabe pronunciate. Alcuni termini tecnici sono del tutto sconosciuti. Verifica significato e pronuncia prima di esercitarti.",
   "steps": [
    "Chiarisci il significato della parola intera.",
    "Individua le parti familiari e spiega che cosa aggiungono.",
    "Fai attenzione ai cambi di grafia e agli elementi di collegamento.",
    "Pronuncia lentamente le parti, poi la parola intera in modo scorrevole. I confini delle sillabe possono essere diversi da quelli di significato.",
    "Nascondi l’esempio, scrivi la parola intera e spiegala.",
    "Controlla grafia e significato. Esercita le parti incerte, poi ricomponi la parola intera."
   ],
   "example": "unpredictability",
   "explanation": "un | predict | ability – imprevedibilità: la caratteristica di ciò che è difficile o impossibile da prevedere (un = non, predict = prevedere, ability = capacità, qualità). La e finale di «predictable» non resta in «unpredictability». Sono unità di significato utili, non una guida alla pronuncia.",
   "prompt": "Scrivi la parola completa a memoria. Poi spiegane il significato ad alta voce e pronunciala in modo scorrevole.",
   "criteria": [
    "La parola intera è scritta correttamente.",
    "So spiegarne il significato.",
    "Ho pronunciato ad alta voce la parola intera; se non sono sicuro, controllo una fonte di pronuncia affidabile."
   ],
   "transfer": "Scegli una parola lunga importante per la tua vita. Trova le parti di significato, poi esercita la parola intera. Segui le regole di formazione e di pronuncia della sua lingua."
  },
  "active-recall": {
   "title": "Richiamo attivo",
   "purpose": "Prova a recuperare un’informazione senza guardare la fonte. Così vedi che cosa riesci a richiamare e che cosa va ancora esercitato. Usalo per fatti, concetti e rapporti.",
   "limit": "Riconoscere una risposta mentre la leggi non significa saperla recuperare da solo. Un tentativo fallito non è un verdetto definitivo: controlla e capisci la risposta corretta, poi riprova. Tirare a indovinare più volte senza riscontro può rafforzare gli errori.",
   "steps": [
    "Scegli una piccola informazione che hai capito.",
    "Fai una domanda chiara a cui il materiale risponde.",
    "Metti via la fonte e rispondi prima di controllare.",
    "Confronta con l’originale. Correggi le parti mancanti o sbagliate.",
    "Nascondi la risposta e prova di nuovo a recuperarla.",
    "Mettiti alla prova anche più tardi. Ripetere subito può sembrare facile senza dimostrare che ricorderai a lungo."
   ],
   "example": "Domanda: perché l’acqua che evapora può raffreddare una superficie?\nRisposta: l’evaporazione richiede energia. Questa energia viene sottratta alla superficie e all’ambiente circostante sotto forma di calore.",
   "explanation": "Prima leggi e capisci la risposta. Poi nascondila e rispondi da solo alla domanda. Dire solo «l’acqua raffredda» non spiega il rapporto: contano l’energia necessaria e il trasferimento di calore.",
   "prompt": "Perché l’acqua che evapora può raffreddare una superficie? Spiegalo senza guardare.",
   "criteria": [
    "La mia risposta dice che l’evaporazione richiede energia.",
    "La mia risposta spiega che il calore viene sottratto alla superficie e all’ambiente circostante.",
    "Ho confrontato la mia spiegazione con la fonte e corretto gli errori."
   ],
   "ownCriteria": [
    "Ho fatto una domanda chiara sul mio materiale.",
    "Ho provato a rispondere senza guardare.",
    "Ho controllato sulla fonte le parti mancanti o sbagliate e le ho corrette."
   ],
   "transfer": "Scrivi una domanda precisa sul tuo materiale. Rispondi senza guardare, poi confronta e riprova più tardi. Anche ANITEW usa tentativi di richiamo nelle sessioni di allenamento."
  },
  "spaced-practice": {
   "title": "Pratica distanziata",
   "purpose": "Distribuisci i tentativi di richiamo nel tempo. Così verifichi che cosa resta dopo una pausa, invece di ripetere una risposta subito dopo averla letta.",
   "limit": "Nessun intervallo va bene per ogni persona e ogni argomento. Contano difficoltà, conoscenze precedenti e per quanto tempo vuoi ricordare. Questo breve esercizio spiega il metodo; il ricordo duraturo si verifica solo con tentativi successivi.",
   "steps": [
    "Impara un’informazione gestibile e richiamala una volta senza guardare.",
    "Pianifica un altro tentativo di richiamo dopo una pausa.",
    "Prova a rispondere prima di scoprire la soluzione.",
    "Dopo un errore, chiarisci il significato, correggi e richiama di nuovo. Accorcia l’intervallo successivo se il richiamo è stato troppo difficile.",
    "Quando il richiamo diventa sicuro, l’intervallo successivo può allungarsi.",
    "ANITEW pianifica già i ripassi dei contenuti di allenamento salvati. Segui i ripassi in scadenza invece di tenere un calendario parallelo."
   ],
   "example": "Mira impara un concetto nuovo e lo spiega senza guardare. Dopo una pausa riprova e scopre una lacuna. Confronta con la spiegazione corretta, colma la lacuna e anticipa il tentativo successivo. Solo quando il richiamo è sicuro allunga l’intervallo.",
   "explanation": "Contano la pausa e il tentativo di richiamo. Leggere dieci volte di fila non sostituisce un tentativo di richiamo successivo. L’errore indica a Mira che cosa ripassare e la aiuta ad adattare l’intervallo.",
   "prompt": "Descrivi come procede Mira: che cosa fa prima di controllare? Come reagisce alla lacuna? Quando può allungare l’intervallo?",
   "criteria": [
    "Descrivo il richiamo prima del controllo della risposta.",
    "Descrivo confronto, correzione e un intervallo successivo più breve dopo un richiamo difficile.",
    "Allungo gli intervalli dopo un richiamo sicuro e non sostengo che esista un calendario universale."
   ],
   "transfer": "Usa i ripassi in scadenza per i tuoi contenuti di allenamento salvati. Per il materiale fuori dall’app, pianifica una verifica successiva e adatta l’intervallo al richiamo effettivo. Completare questo corso di lettura non crea nuove schede di ripasso."
  },
  "meaningful-groups": {
   "title": "Crea gruppi dotati di senso",
   "purpose": "Organizza singole informazioni in gruppi dotati di senso. Una struttura utile ti aiuta a vedere chiaramente il materiale e a cercarlo in modo sistematico quando lo richiami.",
   "limit": "Raggruppare da solo non garantisce un ricordo completo. I gruppi devono avere senso per te; un titolo non spiega termini tecnici sconosciuti. Se l’ordine originale conta, esercitalo a parte.",
   "steps": [
    "Chiarisci il tuo obiettivo: il contenuto, l’ordine o entrambi.",
    "Cerca caratteristiche o rapporti in comune.",
    "Crea pochi gruppi gestibili con titoli informativi.",
    "Spiega perché ogni elemento appartiene al suo gruppo.",
    "Nascondi la fonte. Richiama prima i gruppi, poi il loro contenuto.",
    "Confronta con l’originale, correggi gli elementi mancanti e riprova più tardi."
   ],
   "example": "Mela · martello · camicia · pera · sega · giacca · banana · pinze · pantaloni",
   "explanation": "Una struttura possibile: frutta (mela, pera, banana), attrezzi (martello, sega, pinze), abbigliamento (camicia, giacca, pantaloni). I titoli offrono indizi per la ricerca. In questo esercizio devi ricordare tutti e nove gli elementi; il loro ordine originale non è l’obiettivo.",
   "prompt": "Richiama i tre gruppi e quanti più elementi possibile dei nove, senza guardare. L’ordine all’interno di un gruppo lo scegli tu.",
   "criteria": [
    "Ho nominato i gruppi frutta, attrezzi e abbigliamento.",
    "Ho controllato tutti e nove gli elementi sulla fonte e corretto quelli mancanti o in più.",
    "So spiegare perché gli elementi stanno nei loro gruppi."
   ],
   "ownCriteria": [
    "I miei gruppi hanno titoli dotati di senso.",
    "Ho richiamato il contenuto senza guardare e l’ho controllato sulla fonte.",
    "Ho verificato che il raggruppamento conservi l’ordine o i rapporti che contano."
   ],
   "transfer": "Organizza un tuo brano per idee o una lista per categorie dotate di senso. Non inventare gruppi solo per arrivare a un certo numero. Controlla il contenuto completo, non solo i titoli."
  },
  "self-explanation": {
   "title": "Spiega i rapporti da solo",
   "purpose": "Spiega con parole tue perché un passaggio ha senso o come si collegano due affermazioni. Così puoi scoprire lacune di comprensione che leggendo sfuggono facilmente.",
   "limit": "Anche una spiegazione scorrevole può essere sbagliata. Controllala su una fonte affidabile e ammetti l’incertezza. Questo metodo sostiene l’esercizio; non sostituisce le conoscenze della materia né il controllo della tua spiegazione.",
   "steps": [
    "Scegli un rapporto circoscritto che vuoi capire.",
    "Chiediti perché il passaggio segue, che cosa resta uguale e che cosa cambierebbe in altre condizioni.",
    "Formula una spiegazione senza copiare la fonte.",
    "Confrontala con il ragionamento originale. Distingui i fatti accertati dalle supposizioni.",
    "Correggi le lacune e applica la tua spiegazione a un esempio simile.",
    "Più tardi spiega di nuovo il rapporto senza guardare."
   ],
   "example": "Tre quarti equivalgono a sei ottavi: 3/4 = 6/8. Dividendo a metà ciascuna delle quattro parti uguali si ottengono otto parti uguali. I tre quarti scelti ora sono formati da sei ottavi. La quantità scelta resta la stessa.",
   "explanation": "«Moltiplica numeratore e denominatore per due» descrive una regola. Dividere a metà le parti uguali spiega perché il valore non cambia. Per trasferire l’idea, chiediti perché 2/3 e 4/6 descrivono la stessa proporzione.",
   "prompt": "Spiega senza guardare perché 3/4 e 6/8 sono uguali. Poi applica il tuo ragionamento a 2/3 e 4/6.",
   "criteria": [
    "Spiego che ogni parte uguale viene di nuovo divisa a metà.",
    "Spiego perché la quantità scelta resta la stessa.",
    "Ho applicato il ragionamento a 2/3 e 4/6 e l’ho verificato con lo stesso principio."
   ],
   "ownCriteria": [
    "Ho risposto a una domanda sul perché o sul come riguardo al mio materiale.",
    "Ho controllato la mia spiegazione sulla fonte invece di trattare supposizioni come fatti.",
    "Ho applicato la mia spiegazione a un esempio simile o ho individuato un limite del suo uso."
   ],
   "transfer": "Scegli un passaggio del tuo materiale di studio e spiega perché è valido. Trova un esempio simile e verifica con esso la tua spiegazione. Se non riesci a verificare il ragionamento con sicurezza, annota la domanda aperta invece di fingerti certo."
  },
  "story-method": {
   "title": "Collega elementi con le storie",
   "purpose": "Collega gli elementi attraverso un’azione immaginata. I collegamenti possono aiutarti a ricordare una breve lista nell’ordine voluto.",
   "limit": "Una storia memorabile non conserva automaticamente le parole esatte di un testo. Controlla che le tue immagini riportino agli elementi voluti.",
   "steps": [
    "Scegli pochi elementi concreti.",
    "Collegali con azioni nell’ordine richiesto.",
    "Immagina le azioni, in modo che ogni immagine porti alla successiva.",
    "Nascondi la lista e ripercorri mentalmente la storia.",
    "Nomina gli elementi, controlla l’ordine e migliora i collegamenti poco chiari."
   ],
   "example": "Chiave → limone → bicicletta",
   "explanation": "Una chiave gigante spreme un limone. Il suo succo fa girare le ruote di una bicicletta. Entrambi i passaggi sono azioni; tre immagini separate non offrirebbero questi collegamenti.",
   "prompt": "Richiama i tre elementi in ordine e descrivi le azioni che li collegano.",
   "criteria": [
    "Ho nominato chiave, limone e bicicletta in quest’ordine.",
    "Ho spiegato l’azione dalla chiave al limone e dal limone alla bicicletta.",
    "Ho controllato il mio ricordo sulla fonte."
   ],
   "transfer": "Prova con una tua breve lista. Se manca un elemento, migliora il collegamento che porta a esso. La lezione sulle storie già presente nell’allenamento resta disponibile.",
   "ownCriteria": [
    "Ho richiamato i miei elementi nell’ordine richiesto.",
    "La mia storia collega gli elementi successivi con azioni chiare.",
    "Ho controllato gli elementi mancanti sulla lista originale."
   ]
  },
  "method-of-loci": {
   "title": "Usa i luoghi come indizi per ricordare",
   "purpose": "Nel metodo dei loci collochi contenuti immaginati in punti fissi lungo un percorso familiare. Percorrerlo mentalmente ti dà gli indizi per recuperarli.",
   "limit": "Impara prima un percorso stabile. Immagini simili nello stesso luogo possono confondersi. I luoghi sostengono struttura e ordine, non automaticamente le parole esatte.",
   "steps": [
    "Scegli un percorso familiare con luoghi ben distinti.",
    "Fissane l’ordine e ripassa il percorso senza materiale da imparare.",
    "Collega un elemento a ogni luogo con un evento immaginato vivido.",
    "Percorri il tragitto senza guardare e nomina gli elementi.",
    "Confronta il tuo ricordo e migliora i luoghi che confondi o le immagini deboli."
   ],
   "example": "Percorso di esempio: porta d’ingresso → scarpiera → tavolo della cucina. Elementi: pane → sapone → candela.",
   "explanation": "Una pagnotta gigante blocca la porta d’ingresso. La scarpiera trabocca di schiuma di sapone. Una candela brilla sul tavolo della cucina. È solo un percorso di esempio; per il tuo studio usa un percorso che conosci davvero.",
   "prompt": "Visita mentalmente i tre luoghi. Scrivi l’elemento associato a ciascun luogo.",
   "criteria": [
    "Ho associato il pane alla porta d’ingresso, il sapone alla scarpiera e la candela al tavolo della cucina.",
    "Ho richiamato i luoghi nel loro ordine fisso.",
    "Ho confrontato le associazioni con la fonte."
   ],
   "transfer": "Usa il palazzo della memoria già presente nell’app per creare un percorso familiare o usane uno disponibile. Inizia con pochi luoghi e verifica di riuscire a distinguerli chiaramente."
  },
  "keyword-method": {
   "title": "Collega i vocaboli con parole chiave",
   "purpose": "Una parola familiare dal suono simile può fare da ponte verso il significato di una parola straniera. Collega in un’immagine la parola chiave e il significato, poi controlla la parola vera.",
   "limit": "Un suono simile non è la pronuncia corretta. Per alcune parole non esiste una parola chiave utile. Verifica a parte pronuncia, grafia e uso in una frase.",
   "steps": [
    "Verifica il significato e la pronuncia corretta della parola nuova.",
    "Trova una parola familiare dal suono simile.",
    "Immagina un collegamento chiaro tra questa parola chiave e il significato.",
    "Recupera il significato dalla parola, poi la parola dal significato.",
    "Controlla pronuncia originale, grafia e una frase di esempio."
   ],
   "example": "Francese: pain = pane. Esempio: Je mange du pain. = Mangio del pane.",
   "explanation": "La parola inglese «pan» (padella) può fare da indizio sonoro approssimativo: immagina il pane che salta fuori da una padella. Il francese pain ha una vocale nasale e non si pronuncia come l’inglese pan o pain. L’indizio è un ponte per la memoria, non un modello di pronuncia.",
   "prompt": "Quale parola francese significa pane? Scrivi a memoria la parola, il suo significato e la frase di esempio.",
   "criteria": [
    "Ho associato correttamente pain a pane.",
    "Ho confrontato «Je mange du pain.» con la fonte.",
    "Distinguo l’indizio sonoro dalla vera pronuncia francese e, se non sono sicuro, controllo una fonte di pronuncia affidabile."
   ],
   "transfer": "Prova con una parola che ti serve davvero. Verifica anche la direzione inversa: riesci a recuperare la forma straniera dal significato? Se la parola chiave ti confonde, cambia ponte o usa il richiamo diretto."
  },
  "number-images": {
   "title": "Trasforma i numeri in immagini",
   "purpose": "Il sistema Major associa suoni consonantici alle cifre. Usali per formare una parola e immagina una scena che puoi ritradurre nel numero.",
   "limit": "Impara prima le corrispondenze. Un’immagine che non si decodifica con sicurezza non aiuta a ricordare i numeri esatti. Questa introduzione usa due cifre; le lezioni Major già presenti insegnano le altre corrispondenze.",
   "steps": [
    "Impara prima alcune coppie fisse cifra-suono.",
    "Leggi i suoni nell’ordine delle cifre.",
    "Aggiungi vocali per formare una parola concreta.",
    "Controlla se la parola contiene altri suoni consonantici che codificherebbero cifre in più.",
    "Recupera la parola dall’immagine e ritraduci i suoi suoni nel numero."
   ],
   "example": "1 → t/d; 2 → n. Il numero 12 può diventare l’immagine di una latta, in inglese «tin»: t + n.",
   "explanation": "Qui la vocale non conta. Nella direzione inversa la t dà 1 e la n dà 2: ritrovi 12. Conta la sequenza dei suoni, non solo le lettere scritte.",
   "prompt": "Quale numero codifica l’immagine di «tin» (latta)? Spiega il percorso inverso attraverso i due suoni consonantici.",
   "criteria": [
    "Ho indicato il numero 12.",
    "Ho associato la t a 1 e la n a 2.",
    "Ho spiegato perché la vocale non aggiunge cifre."
   ],
   "transfer": "Esercita altre corrispondenze fisse nelle lezioni Major già presenti prima di affrontare numeri più lunghi. Controlla che ogni immagine che crei si decodifichi esattamente nel numero voluto."
  },
  "major-digits": {
   "title": "Tutti i dieci suoni delle cifre",
   "purpose": "Impari tutte e dieci le coppie fisse cifra-suono del sistema Major. Solo così ogni numero può diventare una parola, e viceversa.",
   "limit": "Dieci coppie in una volta sono tante. Imparale a piccoli gruppi e ripetile finché vengono senza pensarci. Contano i suoni, non le lettere.",
   "steps": [
    "Uno è t o d, due è n, tre è m: tante aste verticali quanto vale la cifra.",
    "Quattro è r, perché four (quattro in inglese) finisce in r. Cinque è l: il cinquanta romano è una L. Nove è p o b: un nove allo specchio è una p.",
    "Sette è k o g dura: due sette formano una K. Otto è f o v: la f scritta a mano ha due occhielli come un otto.",
    "Zero è s o z, perché zero inizia con la z. Sei è sc, c dolce o g dolce (come in inglese sh, ch, j): una j allo specchio somiglia a un sei.",
    "Mettiti alla prova in ordine misto: dalla cifra al suono e dal suono alla cifra."
   ],
   "example": "Rose (rosa), comb (pettine), fan (ventaglio).",
   "explanation": "Rose contiene r e z (in inglese la s di rose si pronuncia z): quattro e zero, quaranta. Comb contiene k e m: settantatré; la b è muta e non conta. Fan contiene f e n: ottantadue. Contano solo i suoni consonantici pronunciati.",
   "prompt": "Ritraduci rose, comb e fan in numeri e indica il suono di ogni cifra.",
   "criteria": [
    "Ho indicato 40, 73 e 82.",
    "Ho indicato il suono di ogni cifra.",
    "Ho spiegato perché la b muta di comb non aggiunge cifre."
   ],
   "transfer": "Nei prossimi giorni ripeti le dieci coppie in ordine misto. Poi forma parole per numeri tuoi, per esempio un numero civico, e controlla ogni volta il percorso di ritorno."
  },
  "names-faces": {
   "title": "Collega nomi e volti",
   "purpose": "Colleghi un nome a un tratto evidente del volto. Quando rivedi la persona, il volto ti riporta al nome.",
   "limit": "Il metodo richiede un attimo di attenzione quando ti presentano qualcuno. I tratti che cambiano, come acconciatura, occhiali o vestiti, sono appigli poco affidabili. Verifica che la tua immagine riporti davvero al nome.",
   "steps": [
    "Ripeti il nome una volta quando ti presentano la persona.",
    "Cerca il tratto del volto che ti colpisce per primo e che resta.",
    "Trasforma il nome in un’immagine: una rosa fiorisce, una pietra pesa.",
    "Aggancia l’immagine al tratto: grande, chiara e in movimento.",
    "Più tardi richiama il nome partendo dal volto e verificalo."
   ],
   "example": "Signora Rosehill, una fronte molto alta.",
   "explanation": "Sulla fronte alta cresce una collina (in inglese «hill») coperta di rose («rose»). Quando la rivedi, lo sguardo va prima alla fronte, e lì ci sono le rose sulla collina: Rose-hill. L’immagine si aggancia a un tratto che resta e porta al nome sillaba per sillaba.",
   "prompt": "Come si chiama la donna con la fronte alta? Descrivi l’immagine e come porta al nome.",
   "criteria": [
    "Ho detto Rosehill.",
    "Ho descritto il tratto e l’immagine: rose su una collina, sulla fronte.",
    "Ho spiegato come l’immagine porta al nome sillaba per sillaba."
   ],
   "transfer": "Provalo con la prossima persona che conosci. Con «Esercitati nell’allenamento» puoi allenare volti e nomi in modo mirato."
  },
  "interleaved-practice": {
   "title": "Scegli tra approcci simili",
   "purpose": "Alterna tipi di compito simili e scegli tu l’approccio adatto. Così eserciti la scelta del metodo oltre alla sua applicazione.",
   "limit": "Impara prima i nuovi approcci con esempi chiari. Cambiare argomento a caso o fare multitasking è un’altra cosa. I benefici dipendono dal materiale e dalle tue conoscenze precedenti.",
   "steps": [
    "Prima capisci ogni approccio separatamente.",
    "Poi alterna alcuni tipi di compito simili.",
    "Prima di rispondere, riconosci il tipo e motiva la tua scelta.",
    "Risolvi il compito e controlla separatamente la scelta e il risultato.",
    "Lavora in modo mirato sugli errori, poi torna alla pratica alternata."
   ],
   "example": "Rettangolo: area = lunghezza × larghezza. Triangolo: area = base × altezza corrispondente ÷ 2. Un rettangolo lungo 4 cm e largo 3 cm ha un’area di 12 cm². Un triangolo con base 4 cm e altezza corrispondente 3 cm ha un’area di 6 cm².",
   "explanation": "Numeri uguali non significano calcoli uguali. È la figura a determinare la regola: per il triangolo serve il fattore un mezzo. I compiti alternati richiedono di riconoscere il tipo prima di applicare una regola.",
   "prompt": "Compito A: un triangolo con base 6 cm e altezza corrispondente 4 cm. Compito B: un rettangolo lungo 6 cm e largo 4 cm. Indica per ciascuno la regola e l’area.",
   "criteria": [
    "A: ho scelto la regola del triangolo e ottenuto 12 cm².",
    "B: ho scelto la regola del rettangolo e ottenuto 24 cm².",
    "Ho motivato i calcoli diversi con il tipo di compito, non con la sua posizione nell’esercizio."
   ],
   "transfer": "Scegli due o tre tipi di compito simili che hai già studiato. Alternali e, prima di risolvere ciascuno, spiega quale approccio è adatto."
  }
 },
 "advancedReview": [
  "Ho richiamato le informazioni richieste senza guardare.",
  "Ho confrontato ogni parte della mia risposta con il nuovo esempio e corretto gli errori.",
  "Ho spiegato con parole mie come ho usato il metodo."
 ],
 "advanced": {
  "text-meaning": [
   "Una biblioteca prolunga l’orario di apertura del mercoledì. Un sondaggio ha mostrato che molte persone che lavorano possono venire solo di sera. Per una prova di tre mesi, il personale sposta quindi ore di lavoro da una mattina poco frequentata alla sera. Non c’è personale aggiuntivo. La biblioteca conta le visite e raccoglie i pareri. Poi deciderà se l’apertura prolungata risponde alla domanda ed è compatibile con le ore di lavoro disponibili.",
   "Dividi il testo in motivo, misura, vincolo e valutazione. Il prolungamento vale solo il mercoledì ed è per ora una prova.",
   "Spiega il motivo, il cambiamento, il vincolo e i criteri di decisione. Che cosa mancherebbe se dicessi solo «La biblioteca resta aperta più a lungo»?"
  ],
  "text-verbatim": [
   "Prima di partire, controllo la cartina. Poi prendo acqua e una giacca. Al bivio prendo il sentiero a sinistra. Dopo il ponte faccio una breve pausa.",
   "Impara due brevi passaggi. Collega «una giacca» ad «Al bivio». Esercitati anche a partire dalla terza frase. Poi confronta ogni parola, non solo il significato.",
   "Scrivi l’intero brano parola per parola. Controlla separatamente parole, ordine e punteggiatura."
  ],
  "long-words": [
   "incomprensibilmente",
   "Collega in- alla negazione, compren- a comprendere e -sibil(e) a «che si può»; -mente forma un avverbio: in un modo che non si può capire. Attenzione alla grafia: la e finale di «incomprensibile» cade davanti a -mente (non «incomprensibilemente»). Le parti di significato non coincidono per forza con le sillabe.",
   "Scrivi la parola intera e spiegane il significato. Confronta tutta la grafia con il modello, in particolare il passaggio -bil-mente."
  ],
  "active-recall": [
   "Perché un bicchiere freddo si appanna nell’aria calda e umida? L’aria si raffredda vicino alla superficie fredda, dove il vapore acqueo può condensarsi in goccioline liquide. L’acqua viene dall’aria circostante, non dall’interno del bicchiere.",
   "Fai due domande: come si formano le gocce? Da dove viene l’acqua? Rispondi a entrambe senza guardare e correggi in modo mirato una spiegazione sbagliata.",
   "Spiega senza guardare come si formano le goccioline e da dove viene l’acqua. Aggiungi una domanda che ti aiuterebbe a verificare una lacuna nella tua comprensione."
  ],
  "spaced-practice": [
   "Oggi riesci a spiegare un termine solo con un suggerimento. Un secondo lo richiami senza aiuto. Una settimana dopo confondi un dettaglio importante del secondo termine.",
   "Confronta due decisioni: chiarisci il richiamo incerto e riprendilo prima; verifica più tardi il richiamo sicuro. Un successo precedente non toglie la necessità di correggere un errore successivo. I promemoria dell’app restano nel sistema di ripasso esistente.",
   "Descrivi la prossima azione di studio per entrambi i termini. Spiega perché un intervallo fisso più lungo nonostante un errore sarebbe poco utile."
  ],
  "meaningful-groups": [
   "pane, calzini, formaggio, spazzolino, pantaloni, sapone, mela, giacca, asciugamano",
   "Raggruppa in alimenti, abbigliamento e articoli per l’igiene. Poi richiama i singoli elementi di ogni gruppo. Controlla anche la sequenza originale: le categorie non la conservano automaticamente.",
   "Richiama tutti e nove gli elementi con i loro gruppi. Spiega quali collegamenti in più conserverebbero la sequenza originale."
  ],
  "self-explanation": [
   "Due ciotole identiche contengono la stessa quantità d’acqua. Una si trova in un luogo caldo e arieggiato, l’altra in un luogo più fresco con aria ferma. A parità di altre condizioni, l’acqua evapora più in fretta nel primo caso.",
   "Spiega il ruolo del calore e dell’allontanamento dell’aria umida. Includi «a parità di altre condizioni» invece di trasformare l’esempio in un’affermazione su due recipienti qualsiasi.",
   "Spiega la differenza con parole tue e indica un’altra variabile che potrebbe influire su un confronto equo."
  ],
  "story-method": [
   "libro → tazza → nuvola → scala → stella",
   "Un libro si chiude di scatto e catapulta una tazza. Ne sale una nuvola che porta una scala. La scala tocca una stella. Ogni azione collega due elementi vicini.",
   "Richiama tutti e cinque gli elementi in ordine. Descrivi i collegamenti e migliorane uno se manca un elemento."
  ],
  "method-of-loci": [
   "Porta d’ingresso: una mela suona il campanello. Corridoio: un cappello rotola sul pavimento. Cucina: un orologio galleggia nel lavello. Divano: una candela salta su un cuscino. Scrivania: un palloncino solleva la lampada.",
   "Percorri un tragitto fisso attraverso cinque luoghi distinti. Metti un elemento in ogni luogo. Verifica se riesci a nominare sia il luogo sia l’elemento senza guardare la lista.",
   "Percorri mentalmente il tragitto e richiama tutti e cinque gli elementi. Poi prova a partire dalla cucina e spiega come trovi quel luogo."
  ],
  "keyword-method": [
   "Inglese: bell = campana; beach = spiaggia. Immagina una campana bellissima, «bella», per bell, e una bici che corre sulla spiaggia per beach.",
   "Le parole italiane sono indizi sonori approssimativi. Verifica a parte la vera pronuncia inglese e la grafia. Ogni immagine deve portare al significato giusto.",
   "Richiama la parola inglese e il significato di entrambe le coppie. Spiega le immagini e perché gli indizi italiani non sostituiscono la pronuncia inglese."
  ],
  "number-images": [
   "12 → tonno; 21 → nido; 33 → mummia. In questo sistema Major semplificato, t/d = 1, n = 2 e m = 3. Le vocali non portano cifre.",
   "Ritraduci prima i suoni consonantici in cifre: tonno t-n, nido n-d, mummia m-m. Le doppie si pronunciano come un solo suono e contano una volta. Le immagini aiutano solo quando le corrispondenze sono richiamabili.",
   "Scrivi il numero di ogni parola e recupera le parole dai numeri. Spiega la differenza tra un’immagine di supporto e la corrispondenza su cui si basa."
  ],
  "major-digits": [
   "51, 96, 14",
   "Forma una parola per ogni numero, per esempio lido per l e d, bacio per b e c dolce, toro per t e r. In bacio la i non si sente come vocale a sé: segnala solo che la c è dolce, come in ciao. Controlla il percorso di ritorno: nessuna parola deve contenere un suono che conta in più.",
   "Indica una parola per 51, 96 e 14 e ritraducila nel numero."
  ],
  "names-faces": [
   "Signor Pesce, sopracciglia folte. Signora Fontana, fossette.",
   "Nelle sopracciglia folte guizzano piccoli pesci: Pesce. Nelle fossette zampillano due piccole fontane: Fontana. Ogni immagine si aggancia al tratto che noti per primo.",
   "Dai un nome a entrambi i volti. Per ciascuno descrivi il tratto e l’immagine."
  ],
  "interleaved-practice": [
   "Compito A: spiegare gli argomenti principali di un articolo. Compito B: citare esattamente una breve frase. Compito C: ricordare l’ordine di cinque commissioni.",
   "A richiede comprensione e richiamo dei punti principali; B richiede anche un confronto parola per parola; C può trarre vantaggio da una storia o da un percorso fisso. Motiva la tua scelta con l’obiettivo di apprendimento.",
   "Scegli un approccio per A, B e C. Spiega perché una sola storia per immagini non raggiunge automaticamente tutti e tre gli obiettivi."
  ]
 },
 "courseUi": {
  "Saved progress is unavailable.": "Il progresso salvato non è disponibile.",
  "Practise in training": "Esercitati nell’allenamento",
  "How long should the round be? It contains only this method and counts like any training.": "Quanto deve durare il turno? Contiene solo questo metodo e conta come qualsiasi allenamento.",
  "Build your own palace": "Crea il tuo palazzo",
  "Read, recall and compare. These exercises work offline. The existing training lessons remain available.": "Leggi, richiama e confronta. Questi esercizi funzionano offline. Le lezioni di allenamento esistenti restano disponibili.",
  "Completion records practice, not measured memory performance.": "Il completamento registra l’esercizio, non una prestazione di memoria misurata.",
  "Exercise practised": "Esercizio svolto",
  "Open course": "Apri il corso",
  "Progress could not be saved. Your answer is still here; please retry.": "Non è stato possibile salvare il progresso. La tua risposta è ancora qui; riprova.",
  "Back to courses": "Torna ai corsi",
  "What is it for?": "A che cosa serve?",
  "Limits and prerequisites": "Limiti e prerequisiti",
  "How to practise": "Come esercitarti",
  "Worked example": "Esempio guidato",
  "Practise with your own material": "Esercitati con il tuo materiale",
  "Your text or word (for this attempt only)": "Il tuo testo o la tua parola (solo per questo tentativo)",
  "Your material and answer are neither saved nor sent. They are discarded when you leave this course.": "Il tuo materiale e la tua risposta non vengono né salvati né inviati. Vengono eliminati quando esci da questo corso.",
  "Use my material instead of the example": "Usa il mio materiale invece dell’esempio",
  "Hide source and practise": "Nascondi la fonte ed esercitati",
  "Recall your material without looking, following the course goal.": "Richiama il tuo materiale senza guardare, secondo l’obiettivo del corso.",
  "Your answer": "La tua risposta",
  "Compare with the source": "Confronta con la fonte",
  "Study again": "Studia di nuovo",
  "Original": "Originale",
  "Compare for yourself. Check each item after reviewing it and correcting mistakes. This is not an automatic score.": "Confronta tu stesso. Spunta ogni punto dopo averlo verificato e aver corretto gli errori. Non è un punteggio automatico.",
  "Recall again without looking": "Richiama di nuovo senza guardare",
  "Complete exercise": "Completa l’esercizio",
  "Exercise practised and saved.": "Esercizio svolto e salvato.",
  "Try recalling it again later. If it is difficult, shorten the passage or clarify uncertain parts.": "Prova a richiamarlo di nuovo più tardi. Se è difficile, accorcia il brano o chiarisci le parti incerte.",
  "Practise again": "Esercitati di nuovo"
 },
 "stages": {
  "learn": "Impara",
  "recall": "Richiama",
  "compare": "Confronta",
  "done": "Continua a esercitarti"
 },
 "stageUi": {
  "label": "Livello del corso",
  "names": [
   "1 · Esempio guidato",
   "2 · Nuovo esempio",
   "3 · Il tuo materiale"
  ],
  "locked": "Completa prima il livello precedente.",
  "hint": "I livelli registrano l’esercizio svolto, non una padronanza misurata. Ogni corso fa guadagnare 10 AP una sola volta.",
  "own": "Scegli un tuo materiale adatto all’obiettivo di questo corso. Scrivi una domanda di richiamo adatta e inserisci la fonte completa.",
  "criteria": [
   "Ho richiamato il materiale senza guardare.",
   "Ho confrontato il mio ricordo con la mia fonte e colmato le lacune.",
   "So spiegare come ho applicato il metodo al mio materiale."
  ],
  "saved": "Livello del corso salvato."
 },
 "mediaUi": {
  "title": "Ascolta il metodo delle storie",
  "listen": "Ascolta e guarda",
  "read": "Solo lettura",
  "audio": "Lingua parlata",
  "auto": "Automatica",
  "speed": "Velocità di riproduzione",
  "transcript": "Trascrizione completa del parlato",
  "note": "Narrazione sintetica con illustrazioni; il coach resta un ritratto fisso. L’esercizio di richiamo inizia prima della risposta.",
  "draft": "I sottotitoli sono traduzioni provvisorie.",
  "failed": "L’audio al momento non è disponibile. Puoi comunque leggere il corso.",
  "saveFailed": "Non è stato possibile salvare le preferenze multimediali.",
  "captions": "Sottotitoli",
  "intro": "Introduzione",
  "example": "Esempio",
  "exercise": "Esercitati senza la fonte",
  "credits": "Voci e fonti"
 },
 "chapters": [
  "Testi e parole",
  "Fondamenti",
  "Tecniche di memoria",
  "Applicare"
 ],
 "coaches": {
  "title": "I tuoi coach dei corsi",
  "mode": "Assegnazione dei coach",
  "standard": "Predefinito per ogni corso",
  "global": "Un coach per tutti i corsi",
  "custom": "Scegli per ogni corso",
  "all": "Coach per tutti i corsi",
  "inherit": "Predefinito del corso",
  "note": "Coach IA. Ogni coach ha la sua voce e i suoi video dei corsi. La tua assegnazione vale in tutte le lingue dei corsi.",
  "saved": "Scelta del coach salvata.",
  "failed": "Questa scelta vale per questa visita, ma non è stato possibile salvarla. Prova a salvare di nuovo.",
  "loadFailed": "La tua scelta salvata non è disponibile. Puoi scegliere un coach per questa visita.",
  "retry": "Salva di nuovo",
  "portrait": "Coach IA"
 },
 "videoCopy": {
  "illustratedNote": "Illustrazioni con la narrazione del corso. Puoi passare in qualsiasi momento alla lettura o all’audio.",
  "failed": "Il video al momento non è disponibile. Audio e lettura restano disponibili.",
  "format": "Presentazione",
  "audio": "Audio e illustrazioni",
  "video": "Video corso",
  "note": "Con il coach IA che hai scelto e con illustrazioni. Puoi passare in qualsiasi momento alla lettura o all’audio."
 },
 "nav": {
  "previous": "Lezione precedente",
  "next": "Lezione successiva",
  "previousShort": "Indietro",
  "nextShort": "Avanti",
  "autoplay": "Riproduzione automatica",
  "autoplayHint": "Avvia la lezione successiva subito dopo questa – senza l’esercizio in mezzo.",
  "full": "Schermo intero",
  "leave": "Esci da schermo intero",
  "portrait": "Verticale",
  "landscape": "Orizzontale",
  "tap": "Continua la riproduzione"
 },
 "here": {
  "here": "Eri qui",
  "resume": "Continua da lì",
  "elsewhere": "L’ultima volta eri in «{title}», {stage}.",
  "back": "Torna a «{title}»",
  "next": "Avanti: «{title}» · {stage}",
  "nextCourse": "Prossimo corso: «{title}»"
 },
 "downloadVideo": {
  "remove": "Rimuovi il video offline",
  "ready": "Questo video è disponibile offline.",
  "network": "Questo video richiede ancora una connessione. Il corso di lettura funziona offline."
 },
 "download": {
  "download": "Scarica / riprendi per l’uso offline",
  "cancel": "Metti in pausa il download",
  "remove": "Rimuovi l’audio offline",
  "ready": "Questa traccia audio è disponibile offline.",
  "network": "Questa traccia audio richiede ancora una connessione. Il corso di lettura funziona offline.",
  "failed": "Non è stato possibile completare il download. Controlla la connessione e lo spazio libero; le parti già scaricate possono essere riprese.",
  "paused": "Download in pausa. Puoi riprenderlo più tardi."
 },
 "illustration": {
  "labels": {
   "title": "Il metodo in uno schema",
   "meaning": [
    "Azione",
    "Effetto",
    "Condizione"
   ],
   "verbatim": [
    "Frase 1",
    "Frase 2",
    "Frase 3"
   ],
   "recall": [
    "Studia la fonte",
    "Nascondila",
    "Richiama",
    "Confronta"
   ],
   "spaced": [
    "Richiama",
    "Pausa",
    "Richiama di nuovo",
    "Adatta l’intervallo"
   ],
   "groups": [
    "Frutta",
    "Attrezzi",
    "Abbigliamento"
   ],
   "explain": [
    "Affermazione",
    "Motivo",
    "Verifica con un esempio"
   ],
   "loci": [
    "Porta · pane",
    "Scarpiera · sapone",
    "Tavolo · candela"
   ],
   "keyword": [
    "pain",
    "pan",
    "pane"
   ],
   "word": [
    "un",
    "predict",
    "ability"
   ],
   "number": [
    "12",
    "t + n",
    "tin"
   ],
   "mixed": [
    "Riconosci l’obiettivo",
    "Scegli un metodo",
    "Controlla la soluzione"
   ]
  },
  "practicePictures": {
   "recall": "Studia la fonte, nascondila, rispondi a memoria, poi confronta.",
   "later": "Dopo il confronto: chiarisci gli errori e richiama di nuovo più tardi senza la fonte.",
   "hard": "Una lacuna o un richiamo difficile",
   "fix": "Confronta e correggi; scegli un intervallo successivo più breve.",
   "reliable": "Richiamo sicuro",
   "extend": "L’intervallo successivo può essere più lungo.",
   "spacing": "Prima rispondi, poi controlla. Non esiste un intervallo universale; questo corso non crea nuove schede di ripasso."
  },
  "textPictures": {
   "ideas": [
    "Piantare alberi lungo la strada",
    "Ombra ed evaporazione contribuiscono a rinfrescare",
    "Acqua a sufficienza e spazio per le radici"
   ],
   "meaning": "Spiega i rapporti con parole tue. I soli titoli non bastano.",
   "verbatim": "Esercita le frasi e i passaggi tra di esse. Più tardi parti anche dalla frase 2; confronta ogni parola con l’originale.",
   "links": "Esercita i passaggi"
  },
  "keywordBridge": {
   "roles": [
    "Parola straniera",
    "Indizio sonoro",
    "Significato"
   ],
   "scene": "Il pane salta fuori da una padella (in inglese «pan»).",
   "note": "«Pan» (inglese: padella) è solo un aiuto per ricordare. Il francese «pain» ha una vocale nasale; controlla nell’originale pronuncia, grafia e frase di esempio."
  },
  "reconstruction": {
   "word": "Ricomponi le parti della parola",
   "reverse": "Dall’immagine al numero",
   "note": "Conta i suoni consonantici; vocali e lettere doppie non aggiungono cifre."
  },
  "groupedItems": [
   [
    "Mela",
    "Pera",
    "Banana"
   ],
   [
    "Martello",
    "Sega",
    "Pinze"
   ],
   [
    "Camicia",
    "Giacca",
    "Pantaloni"
   ]
  ]
 },
 "verbatim": {
  "title": "Confronta le parole esatte",
  "note": "Vengono confrontate parole, maiuscole e punteggiatura; gli spazi vengono ignorati. Non valuta il significato né la capacità di memoria.",
  "missing": "Manca nella tua risposta",
  "extra": "In più nella tua risposta",
  "same": "Le parole coincidono.",
  "long": "Per questo testo lungo, confronta con la fonte un brano alla volta."
 },
 "intro": {
  "title": "Introduzione",
  "text": "Il tuo coach si presenta e mostra come sono organizzati i corsi: quattro capitoli, quattordici corsi, sempre gli stessi passaggi.",
  "open": "Guarda l’introduzione",
  "close": "Chiudi l’introduzione",
  "transcript": "Trascrizione completa",
  "credits": "Voci e fonti",
  "missing": "L’introduzione non è ancora disponibile per questo coach e questa lingua."
 },
 "inline": {
  "videoDuration": "Durata del video",
  "audio": "Audio",
  "practiceTime": "più il tempo di esercizio",
  "courseVoice": "Voce del corso",
  "missingRecording": "Errore: per questo corso manca la registrazione con {coach} in questa lingua ({language}). Non viene riprodotta nessuna voce sostitutiva. Scegli un’altra lingua parlata o leggi il corso.",
  "exercisesPractised": "{done} esercizi svolti su {total}",
  "interleavedNote": "Stessa base e stessa altezza, figura diversa: il triangolo riempie metà del rettangolo tratteggiato. Scegli la regola in base alla figura.",
  "stepTitle": "Passo dopo passo"
 },
 "introSubtitles": [
  "Benvenuto su ANITEW. Sono il tuo coach di apprendimento generato dall’IA.",
  "Ti guiderò attraverso le tue lezioni.",
  "ANITEW è un allenamento della memoria. L’idea di fondo: la memoria è tecnica, non talento.",
  "Con pochi minuti al giorno eserciti metodi che ti aiutano a ricordare meglio parole, numeri, testi e collegamenti.",
  "E ANITEW misura che cosa c’è davvero ancora il giorno dopo.",
  "I corsi sono organizzati in quattro capitoli, quattordici corsi in tutto.",
  "Il primo capitolo riguarda testi e parole: ricordare il significato dei testi lunghi, imparare un testo parola per parola e ricordare le parole lunghe.",
  "Il secondo capitolo pone le basi: richiamo attivo, pratica distanziata, creare gruppi dotati di senso e spiegare i rapporti da solo.",
  "Nel terzo capitolo impari tecniche di memoria: con storie, luoghi, parole chiave e immagini dei numeri, più tutti i dieci suoni delle cifre e come collegare nomi e volti.",
  "Il quarto capitolo mette tutto insieme: impari a scegliere tra approcci simili.",
  "Ogni corso segue lo stesso schema. Prima ti spiego il metodo con un esempio, in circa due minuti. Poi richiami l’esempio da solo, senza guardare. Dopo lo confronti con l’originale e continui a esercitarti.",
  "Ogni corso ha tre livelli: un esempio guidato, un nuovo esempio e infine il tuo materiale.",
  "Puoi guardare ogni corso come video, solo ascoltarlo o leggerlo. Scegli tu lingua, sottotitoli e velocità, e puoi scaricare i corsi sul tuo dispositivo per quando sei in giro. Scegli anche il tuo coach: Atta, Lin o Noah.",
  "La cosa migliore è iniziare dal primo corso.",
  "Non vedo l’ora di imparare con te."
 ]
}
