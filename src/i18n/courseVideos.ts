import type { Language } from '../core/index.ts'
import type { CourseId } from '../core/courses/progress.ts'
import type { CoachId } from '../core/courses/coaches.ts'
import type { SpokenLanguage } from '../core/courses/media.ts'
import type { DownloadAsset } from '../app/courseDownloads.ts'
/** Verified attribution for this video's actual production pipeline. */
export interface CourseVideoCredit { name:string; url:string; license:string }
export interface CourseVideo extends DownloadAsset {
 course:CourseId; coach:CoachId; language:SpokenLanguage; mime:'video/mp4'
 /** Illustrated videos use their recorded course voice across coach choices. */
 /** 'lehrvideo': coach-specific lesson video (the chosen coach greets, then animated content; 2026-11-26). */
 presentation?:'illustrated'|'lehrvideo'; recallBoundary?:number
 duration:number; cues:ReadonlyArray<{start:number;end:number}>
 /** Optional complete subtitle tracks for this edited video, in app languages. */
 captions?:Partial<Record<Language,readonly string[]>>
 /** sha256 of the narration this video baked in; stale videos are otherwise silent. */
 narrationSHA256?:string
 credits:readonly CourseVideoCredit[]
}
// Complete locally bundled courses only; each video supplies its edited caption timeline.
export const courseVideos:CourseVideo[]=[
  {
    "course": "story-method",
    "coach": "atta",
    "language": "en",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-story-en-922ac048065b.mp4",
    "bytes": 1600248,
    "sha256": "922ac048065bb3f29dd87c310a7002e55a9ebd50013c7850c50b38c43ff5ed94",
    "duration": 98.67999999999999,
    "cues": [
      {
        "start": 0,
        "end": 2.72
      },
      {
        "start": 2.72,
        "end": 5.76
      },
      {
        "start": 5.76,
        "end": 9
      },
      {
        "start": 9,
        "end": 16.16
      },
      {
        "start": 16.16,
        "end": 22.64
      },
      {
        "start": 22.64,
        "end": 26.72
      },
      {
        "start": 26.72,
        "end": 33.0
      },
      {
        "start": 33.0,
        "end": 37.4
      },
      {
        "start": 37.4,
        "end": 42.44
      },
      {
        "start": 42.44,
        "end": 47.12
      },
      {
        "start": 47.12,
        "end": 52.52
      },
      {
        "start": 52.52,
        "end": 58.48
      },
      {
        "start": 58.48,
        "end": 61.96
      },
      {
        "start": 61.96,
        "end": 66.56
      },
      {
        "start": 66.56,
        "end": 69.08
      },
      {
        "start": 69.08,
        "end": 73.36
      },
      {
        "start": 73.36,
        "end": 76.44
      },
      {
        "start": 76.44,
        "end": 80.63999999999999
      },
      {
        "start": 80.63999999999999,
        "end": 86.08
      },
      {
        "start": 86.08,
        "end": 92.6
      },
      {
        "start": 92.6,
        "end": 98.67999999999999
      }
    ],
    "credits": [
      {
        "name": "MultiTalk",
        "url": "https://github.com/MeiGen-AI/MultiTalk",
        "license": "Apache-2.0"
      },
      {
        "name": "Wan2.1 / city96 GGUF",
        "url": "https://huggingface.co/city96/Wan2.1-I2V-14B-480P-gguf",
        "license": "Apache-2.0"
      },
      {
        "name": "Created with WanGP",
        "url": "https://github.com/deepbeepmeep/Wan2GP",
        "license": "WanGP Community License 2.0 (rendering tool)"
      },
      {
        "name": "Atta voice · Qwen3-TTS",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      }
    ]
  },
  {
    "course": "story-method",
    "coach": "atta",
    "language": "de",
    "mime": "video/mp4",
    "presentation": "illustrated",
    "src": "/course-media/video/atta-story-de-visual-04f09d8aa552.mp4",
    "bytes": 1641297,
    "sha256": "04f09d8aa5520824119183482aa7aa45c42739494cf1f28b261e8afaa7544a3e",
    "duration": 102.6,
    "cues": [
      {
        "start": 0.0,
        "end": 2.6
      },
      {
        "start": 2.6,
        "end": 5.44
      },
      {
        "start": 5.44,
        "end": 8.64
      },
      {
        "start": 8.64,
        "end": 16.6
      },
      {
        "start": 16.6,
        "end": 24.8
      },
      {
        "start": 24.8,
        "end": 28.16
      },
      {
        "start": 28.16,
        "end": 34.96
      },
      {
        "start": 34.96,
        "end": 39.96
      },
      {
        "start": 39.96,
        "end": 45.04
      },
      {
        "start": 45.04,
        "end": 50.76
      },
      {
        "start": 50.76,
        "end": 56.32
      },
      {
        "start": 56.32,
        "end": 62.52
      },
      {
        "start": 62.52,
        "end": 65.96
      },
      {
        "start": 65.96,
        "end": 70.88
      },
      {
        "start": 70.88,
        "end": 73.0
      },
      {
        "start": 73.0,
        "end": 77.64
      },
      {
        "start": 77.64,
        "end": 80.64
      },
      {
        "start": 80.64,
        "end": 84.28
      },
      {
        "start": 84.28,
        "end": 90.96
      },
      {
        "start": 90.96,
        "end": 97.4
      },
      {
        "start": 97.4,
        "end": 102.6
      }
    ],
    "captions": {
      "es": [
        "Bienvenido a ANITEW.",
        "Soy un entrenador de aprendizaje generado por IA.",
        "Hoy conocerás el método de las historias.",
        "Es una técnica de memoria: conectas distintas informaciones en una sola historia.",
        "Puede ayudarte a recordar un orden, como una lista de compras o las ideas de una presentación.",
        "No sustituye la comprensión del contenido.",
        "Primero conocerás el principio, verás un ejemplo y después lo probarás.",
        "Tu objetivo es recordar tres palabras en el orden correcto.",
        "Nuestro ejemplo: llave, limón, bicicleta.",
        "Imagina primero una llave gigante que exprime un limón.",
        "El zumo salpica una bicicleta y hace girar sus ruedas.",
        "Una acción conecta la primera palabra con la segunda y otra conecta la segunda con la tercera.",
        "La historia inusual es solo una ayuda para la memoria.",
        "Lo importante es imaginar claramente las acciones.",
        "Ahora desaparecerán las imágenes.",
        "Haz una pausa y recuerda las tres palabras en orden.",
        "Cuando estés listo, muestra la respuesta.",
        "Eran: llave, limón, bicicleta.",
        "Si falta una palabra, repasa su conexión y vuelve a intentarlo.",
        "Para terminar, inventa una historia con otras tres palabras y recuérdalas sin mirar.",
        "También puedes leer todo el curso y hacer los ejercicios a tu ritmo."
      ],
      "it": [
        "Benvenuto su ANITEW.",
        "Sono un tutor creato con l'intelligenza artificiale.",
        "Oggi scoprirai il metodo delle storie.",
        "È una tecnica di memoria: colleghi informazioni diverse in un'unica storia.",
        "Può aiutarti a ricordare una sequenza, come una lista della spesa o i punti di un discorso.",
        "Non sostituisce la comprensione del contenuto.",
        "Prima scoprirai il principio, vedrai un esempio e poi proverai il metodo.",
        "Il tuo obiettivo è ricordare tre parole nell'ordine giusto.",
        "Il nostro esempio: chiave, limone, bicicletta.",
        "Immagina una chiave gigante che spreme un limone.",
        "Il succo schizza su una bicicletta e ne fa girare le ruote.",
        "Un'azione collega la prima parola alla seconda e un'altra collega la seconda alla terza.",
        "La storia insolita è soltanto un aiuto per la memoria.",
        "Conta immaginare chiaramente le azioni.",
        "Ora le immagini scompariranno.",
        "Fai una pausa e ricorda le tre parole nell'ordine giusto.",
        "Quando sei pronto, mostra la risposta.",
        "Erano: chiave, limone, bicicletta.",
        "Se manca una parola, rivedi il collegamento e riprova.",
        "Infine, inventa una storia con altre tre parole e ricordale senza guardare.",
        "Puoi anche leggere tutto il corso e fare gli esercizi al tuo ritmo."
      ],
      "pt": [
        "Bem-vindo ao ANITEW.",
        "Sou um orientador de aprendizagem gerado por IA.",
        "Hoje vamos conhecer o método das histórias.",
        "É uma técnica de memorização: ligas informações separadas numa única história.",
        "Pode ajudar a recordar uma sequência, como uma lista de compras ou os pontos de uma apresentação.",
        "Não substitui a compreensão do conteúdo.",
        "Primeiro conhecerás o princípio, verás um exemplo e depois experimentarás o método.",
        "O objetivo é recordar três palavras na ordem certa.",
        "O nosso exemplo: chave, limão, bicicleta.",
        "Imagina uma chave gigante a espremer um limão.",
        "O sumo salpica uma bicicleta e faz girar as rodas.",
        "Uma ação liga a primeira palavra à segunda e outra liga a segunda à terceira.",
        "A história invulgar é apenas uma ajuda para a memória.",
        "O importante é imaginar claramente as ações.",
        "Agora as imagens vão desaparecer.",
        "Faz uma pausa e recorda as três palavras pela ordem certa.",
        "Quando estiveres pronto, mostra a resposta.",
        "Eram: chave, limão, bicicleta.",
        "Se faltar uma palavra, revê a ligação e tenta novamente.",
        "Por fim, inventa uma história com outras três palavras e recorda-as sem olhar.",
        "Também podes ler o curso inteiro e fazer os exercícios ao teu ritmo."
      ],
      "nl": [
        "Welkom bij ANITEW.",
        "Ik ben een door AI gemaakte leercoach.",
        "Vandaag ontdek je de verhalenmethode.",
        "Dit is een geheugentechniek: je verbindt losse informatie in één verhaal.",
        "Dat kan helpen om een volgorde te onthouden, zoals een boodschappenlijst of de hoofdpunten van een presentatie.",
        "Het vervangt niet het begrijpen van de inhoud.",
        "Eerst leer je het principe, dan zie je een voorbeeld en probeer je het zelf.",
        "Je doel is drie woorden in de juiste volgorde te herinneren.",
        "Ons voorbeeld: sleutel, citroen, fiets.",
        "Stel je eerst een enorme sleutel voor die een citroen uitperst.",
        "Het sap spat op een fiets en laat de wielen draaien.",
        "Eén handeling verbindt het eerste woord met het tweede; een andere het tweede met het derde.",
        "Het ongewone verhaal is alleen een geheugensteuntje.",
        "Het gaat erom dat je de handelingen zelf duidelijk voor je ziet.",
        "Nu verdwijnen de beelden.",
        "Pauzeer en noem de drie woorden in de juiste volgorde.",
        "Toon het antwoord zodra je klaar bent.",
        "Het waren: sleutel, citroen, fiets.",
        "Mis je een woord, bekijk dan de verbinding opnieuw en probeer het nog eens.",
        "Bedenk tot slot een verhaal met drie andere woorden en herinner ze zonder te kijken.",
        "Je kunt ook de hele cursus lezen en alle oefeningen in je eigen tempo doen."
      ],
      "tr": [
        "ANITEW'e hoş geldin.",
        "Ben yapay zekâyla oluşturulmuş bir öğrenme koçuyum.",
        "Bugün hikâye yöntemini öğreneceksin.",
        "Bu bir hafıza tekniğidir: ayrı bilgileri tek bir hikâyede birleştirirsin.",
        "Alışveriş listesi veya sunum başlıkları gibi bir sırayı hatırlamana yardımcı olabilir.",
        "İçeriği anlamanın yerini tutmaz.",
        "Önce yöntemi öğrenecek, bir örnek görecek, ardından kendin deneyeceksin.",
        "Hedefin üç kelimeyi doğru sırayla hatırlamak.",
        "Örneğimiz: anahtar, limon, bisiklet.",
        "Önce dev bir anahtarın bir limonu sıktığını hayal et.",
        "Limon suyu bir bisiklete sıçrar ve tekerleklerini döndürür.",
        "Bir hareket ilk kelimeyi ikinciye, başka bir hareket ikinciyi üçüncüye bağlar.",
        "Bu alışılmadık hikâye yalnızca bir hatırlama aracıdır.",
        "Önemli olan hareketleri zihninde açıkça canlandırmandır.",
        "Şimdi resimler kaybolacak.",
        "Duraklat ve üç kelimeyi doğru sırayla söyle.",
        "Hazır olduğunda yanıtı göster.",
        "Kelimeler: anahtar, limon, bisiklet.",
        "Bir kelime eksikse ilgili bağlantıya yeniden bak ve tekrar dene.",
        "Son olarak başka üç kelimeyle bir hikâye kur ve bakmadan hatırla.",
        "Kursun tamamını okuyabilir ve alıştırmaları kendi hızında yapabilirsin."
      ],
      "ar": [
        "مرحبًا بك في ANITEW.",
        "أنا مدرب تعلّم مولّد بالذكاء الاصطناعي.",
        "سنتعرّف اليوم على طريقة القصص.",
        "هي تقنية للتذكّر تربط معلومات منفصلة في قصة واحدة.",
        "قد تساعدك على تذكّر ترتيب الأشياء، مثل قائمة مشتريات أو النقاط الأساسية لعرض تقديمي.",
        "لكنها لا تغني عن فهم المحتوى.",
        "ستتعرّف أولًا على الفكرة، ثم تشاهد مثالًا وتجرّب الطريقة بنفسك.",
        "هدفك تذكّر ثلاث كلمات بالترتيب الصحيح.",
        "مثالنا هو: مفتاح، ليمونة، دراجة.",
        "تخيّل أولًا مفتاحًا ضخمًا يعصر ليمونة.",
        "يتناثر عصير الليمون على دراجة فيجعل عجلاتها تدور.",
        "يربط فعلٌ الكلمة الأولى بالثانية، وفعلٌ آخر يربط الثانية بالثالثة.",
        "القصة غير المعتادة مجرد وسيلة مساعدة للتذكّر.",
        "المهم أن تتخيّل الأفعال بوضوح بنفسك.",
        "ستختفي الصور الآن.",
        "توقّف مؤقتًا واذكر الكلمات الثلاث بالترتيب الصحيح.",
        "عندما تكون مستعدًا، أظهر الإجابة.",
        "الكلمات هي: مفتاح، ليمونة، دراجة.",
        "إذا نسيت كلمة، راجع الرابط المتعلق بها ثم حاول مجددًا.",
        "أخيرًا، ابتكر قصة بثلاث كلمات أخرى وتذكّرها دون النظر.",
        "يمكنك أيضًا قراءة الدرس كاملًا وأداء التمارين بالسرعة المناسبة لك."
      ],
      "zh": [
        "欢迎来到 ANITEW。",
        "我是一位由人工智能生成的学习教练。",
        "今天我们来了解故事记忆法。",
        "这是一种记忆技巧：把零散的信息串成一个故事。",
        "它可以帮助你记住顺序，例如购物清单或演讲要点。",
        "但它不能代替对内容的理解。",
        "你将先了解原理，再看一个例子，然后亲自尝试。",
        "你的目标是按正确顺序回忆三个词。",
        "我们的例子是：钥匙、柠檬、自行车。",
        "先想象一把巨大的钥匙挤压一个柠檬。",
        "柠檬汁溅到自行车上，让车轮转动起来。",
        "一个动作连接第一个词和第二个词，另一个动作连接第二个词和第三个词。",
        "这个不寻常的故事只是辅助记忆的工具。",
        "关键是自己清晰地想象这些动作。",
        "现在图片将会消失。",
        "请暂停，按正确顺序说出这三个词。",
        "准备好后再显示答案。",
        "它们是：钥匙、柠檬、自行车。",
        "如果忘了一个词，就再看一遍对应的联系，然后重试。",
        "最后，用另外三个词编一个故事，再不看提示回忆这些词。",
        "你也可以阅读整个课程，按自己的节奏完成所有练习。"
      ],
      "ja": [
        "ANITEWへようこそ。",
        "私はAIで生成された学習コーチです。",
        "今日は物語を使った記憶法を学びます。",
        "これは、別々の情報を一つの物語につなげる記憶の技法です。",
        "買い物リストや発表の要点など、順序を覚えるのに役立つことがあります。",
        "ただし、内容を理解する代わりにはなりません。",
        "まず考え方を知り、例を見てから、自分で試してみましょう。",
        "目標は三つの言葉を正しい順序で思い出すことです。",
        "例は、鍵、レモン、自転車です。",
        "まず、巨大な鍵がレモンを搾るところを想像してください。",
        "レモンの汁が自転車にかかり、車輪を回します。",
        "一つの動作が一番目と二番目の言葉をつなぎ、別の動作が二番目と三番目をつなぎます。",
        "この変わった物語は、記憶を助けるためのものです。",
        "大切なのは、動作を自分ではっきりと想像することです。",
        "これから画像が消えます。",
        "一時停止して、三つの言葉を正しい順序で思い出してください。",
        "準備ができたら答えを表示しましょう。",
        "答えは、鍵、レモン、自転車です。",
        "忘れた言葉があれば、そのつながりをもう一度見て、再び試してください。",
        "最後に、別の三つの言葉で物語を作り、見ずに思い出してください。",
        "コース全体を文章で読み、自分のペースで練習することもできます。"
      ],
      "de": [
        "Willkommen bei ANITEW.",
        "Ich bin ein KI-generierter Lerncoach.",
        "Heute geht es um die Geschichten-Methode.",
        "Die Geschichten-Methode ist eine Merktechnik: Du verknüpfst einzelne Informationen zu einer zusammenhängenden Geschichte.",
        "Sie kann dir helfen, eine Reihenfolge zu behalten, etwa bei einer Einkaufsliste oder den Stichpunkten eines Vortrags.",
        "Sie ersetzt nicht das Verstehen des Inhalts.",
        "In diesem Kurs lernst du zuerst das Prinzip, siehst ein Beispiel und probierst die Methode anschließend selbst aus.",
        "Dein Ziel: drei Begriffe in der richtigen Reihenfolge erinnern.",
        "Unser Beispiel ist: Schlüssel, Zitrone, Fahrrad.",
        "Zuerst stellst du dir vor, wie ein riesiger Schlüssel eine Zitrone aufdrückt.",
        "Der Zitronensaft spritzt auf ein Fahrrad und setzt seine Räder in Bewegung.",
        "So verbindet eine Handlung den ersten Begriff mit dem zweiten, und eine weitere den zweiten mit dem dritten.",
        "Die ungewöhnliche Geschichte ist nur eine Merkhilfe.",
        "Entscheidend ist, dass du dir die Handlung selbst deutlich vorstellst.",
        "Jetzt verschwinden die Bilder.",
        "Pausiere hier und nenne die drei Begriffe in der richtigen Reihenfolge.",
        "Wenn du bereit bist, blende die Lösung ein.",
        "Es waren: Schlüssel, Zitrone, Fahrrad.",
        "Fehlt dir ein Begriff, schau dir die passende Verbindung noch einmal an und versuche es erneut.",
        "Zum Schluss: Erfinde eine eigene Geschichte mit drei anderen Begriffen und rufe sie ohne Vorlage ab.",
        "Du kannst den gesamten Kurs auch lesen und alle Übungen in deinem eigenen Tempo machen."
      ],
      "en": [
        "Welcome to ANITEW.",
        "I am an AI-generated learning coach.",
        "Today we will explore the story method.",
        "The story method is a memory technique: you connect separate pieces of information in a single story.",
        "It can help you remember a sequence, such as a shopping list or the main points of a talk.",
        "It does not replace understanding the material.",
        "In this course, you will first learn the idea, see an example, and then try the method yourself.",
        "Your goal is to recall three words in the correct order.",
        "Our example is: key, lemon, bicycle.",
        "First, imagine a giant key squeezing a lemon.",
        "The lemon juice splashes onto a bicycle and makes its wheels turn.",
        "One action connects the first word to the second, and another connects the second to the third.",
        "The unusual story is simply a memory aid.",
        "What matters is imagining the actions clearly for yourself.",
        "Now the pictures will disappear.",
        "Pause here and name the three words in the correct order.",
        "When you are ready, reveal the answer.",
        "The words were: key, lemon, bicycle.",
        "If you missed a word, look at its connection again and have another try.",
        "Finally, make up your own story with three different words and recall them without looking.",
        "You can also read the entire course and do every exercise at your own pace."
      ],
      "fr": [
        "Bienvenue sur ANITEW.",
        "Je suis un coach pédagogique créé par intelligence artificielle.",
        "Aujourd'hui, nous allons découvrir la méthode des histoires.",
        "La méthode des histoires est une technique de mémorisation : elle relie plusieurs informations dans une même histoire.",
        "Elle peut aider à retenir un ordre, par exemple une liste de courses ou les points principaux d'un exposé.",
        "Elle ne remplace pas la compréhension du contenu.",
        "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même.",
        "Ton objectif : retrouver trois mots dans le bon ordre.",
        "Voici notre exemple : clé, citron, vélo.",
        "Imagine d'abord une clé géante qui presse un citron.",
        "Le jus de citron éclabousse un vélo et fait tourner ses roues.",
        "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième.",
        "Cette histoire inhabituelle sert simplement d'aide-mémoire.",
        "L'essentiel est de te représenter clairement les actions.",
        "Les images vont maintenant disparaître.",
        "Fais une pause et retrouve les trois mots dans le bon ordre.",
        "Quand tu es prêt, affiche la réponse.",
        "Les mots étaient : clé, citron, vélo.",
        "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau.",
        "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder.",
        "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme."
      ]
    },
    "recallBoundary": 77.64,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Atta voice · Qwen3-TTS",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "ANITEW synthetic reference · Qwen VoiceDesign",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "ANITEW AI coach portrait and logo animation",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW assets"
      }
    ],
    "narrationSHA256": "74d05d37735aa85c9721a8c05cd36e5d94d2d0578ed41190e186690c91409021"
  },
  {
    "course": "story-method",
    "coach": "atta",
    "language": "fr",
    "mime": "video/mp4",
    "presentation": "illustrated",
    "src": "/course-media/video/atta-story-fr-visual-fbec7ed69ddf.mp4",
    "bytes": 1347751,
    "sha256": "fbec7ed69ddf53b32a8634014500968f3cff651a51fa42d27d88e2fd24373273",
    "duration": 85.18983333333334,
    "cues": [
      {
        "start": 0,
        "end": 1.573833
      },
      {
        "start": 2.573833666666667,
        "end": 5.872416666666666
      },
      {
        "start": 6.492416666666666,
        "end": 9.319708666666667
      },
      {
        "start": 10.819708666666665,
        "end": 16.482541666666666
      },
      {
        "start": 17.982542000000002,
        "end": 23.010792000000002
      },
      {
        "start": 24.510791333333334,
        "end": 26.325625333333335
      },
      {
        "start": 27.825625333333335,
        "end": 32.958083333333335
      },
      {
        "start": 33.738083333333336,
        "end": 36.26266633333333
      },
      {
        "start": 37.762667,
        "end": 40.643958
      },
      {
        "start": 42.14395833333333,
        "end": 44.26408333333333
      },
      {
        "start": 45.76408333333333,
        "end": 48.19800033333333
      },
      {
        "start": 49.69799966666667,
        "end": 53.558416666666666
      },
      {
        "start": 54.17841666666667,
        "end": 56.81841666666667
      },
      {
        "start": 57.19841666666667,
        "end": 59.561416666666666
      },
      {
        "start": 61.061417000000006,
        "end": 62.305
      },
      {
        "start": 62.80500000000001,
        "end": 65.285
      },
      {
        "start": 65.825,
        "end": 67.744167
      },
      {
        "start": 69.244167,
        "end": 71.744625
      },
      {
        "start": 72.304625,
        "end": 75.503375
      },
      {
        "start": 77.00337533333334,
        "end": 81.11983333333333
      },
      {
        "start": 82.07983333333334,
        "end": 85.01983333333334
      }
    ],
    "captions": {
      "es": [
        "Bienvenido a ANITEW.",
        "Soy un entrenador de aprendizaje generado por IA.",
        "Hoy conocerás el método de las historias.",
        "Es una técnica de memoria: conectas distintas informaciones en una sola historia.",
        "Puede ayudarte a recordar un orden, como una lista de compras o las ideas de una presentación.",
        "No sustituye la comprensión del contenido.",
        "Primero conocerás el principio, verás un ejemplo y después lo probarás.",
        "Tu objetivo es recordar tres palabras en el orden correcto.",
        "Nuestro ejemplo: llave, limón, bicicleta.",
        "Imagina primero una llave gigante que exprime un limón.",
        "El zumo salpica una bicicleta y hace girar sus ruedas.",
        "Una acción conecta la primera palabra con la segunda y otra conecta la segunda con la tercera.",
        "La historia inusual es solo una ayuda para la memoria.",
        "Lo importante es imaginar claramente las acciones.",
        "Ahora desaparecerán las imágenes.",
        "Haz una pausa y recuerda las tres palabras en orden.",
        "Cuando estés listo, muestra la respuesta.",
        "Eran: llave, limón, bicicleta.",
        "Si falta una palabra, repasa su conexión y vuelve a intentarlo.",
        "Para terminar, inventa una historia con otras tres palabras y recuérdalas sin mirar.",
        "También puedes leer todo el curso y hacer los ejercicios a tu ritmo."
      ],
      "it": [
        "Benvenuto su ANITEW.",
        "Sono un tutor creato con l'intelligenza artificiale.",
        "Oggi scoprirai il metodo delle storie.",
        "È una tecnica di memoria: colleghi informazioni diverse in un'unica storia.",
        "Può aiutarti a ricordare una sequenza, come una lista della spesa o i punti di un discorso.",
        "Non sostituisce la comprensione del contenuto.",
        "Prima scoprirai il principio, vedrai un esempio e poi proverai il metodo.",
        "Il tuo obiettivo è ricordare tre parole nell'ordine giusto.",
        "Il nostro esempio: chiave, limone, bicicletta.",
        "Immagina una chiave gigante che spreme un limone.",
        "Il succo schizza su una bicicletta e ne fa girare le ruote.",
        "Un'azione collega la prima parola alla seconda e un'altra collega la seconda alla terza.",
        "La storia insolita è soltanto un aiuto per la memoria.",
        "Conta immaginare chiaramente le azioni.",
        "Ora le immagini scompariranno.",
        "Fai una pausa e ricorda le tre parole nell'ordine giusto.",
        "Quando sei pronto, mostra la risposta.",
        "Erano: chiave, limone, bicicletta.",
        "Se manca una parola, rivedi il collegamento e riprova.",
        "Infine, inventa una storia con altre tre parole e ricordale senza guardare.",
        "Puoi anche leggere tutto il corso e fare gli esercizi al tuo ritmo."
      ],
      "pt": [
        "Bem-vindo ao ANITEW.",
        "Sou um orientador de aprendizagem gerado por IA.",
        "Hoje vamos conhecer o método das histórias.",
        "É uma técnica de memorização: ligas informações separadas numa única história.",
        "Pode ajudar a recordar uma sequência, como uma lista de compras ou os pontos de uma apresentação.",
        "Não substitui a compreensão do conteúdo.",
        "Primeiro conhecerás o princípio, verás um exemplo e depois experimentarás o método.",
        "O objetivo é recordar três palavras na ordem certa.",
        "O nosso exemplo: chave, limão, bicicleta.",
        "Imagina uma chave gigante a espremer um limão.",
        "O sumo salpica uma bicicleta e faz girar as rodas.",
        "Uma ação liga a primeira palavra à segunda e outra liga a segunda à terceira.",
        "A história invulgar é apenas uma ajuda para a memória.",
        "O importante é imaginar claramente as ações.",
        "Agora as imagens vão desaparecer.",
        "Faz uma pausa e recorda as três palavras pela ordem certa.",
        "Quando estiveres pronto, mostra a resposta.",
        "Eram: chave, limão, bicicleta.",
        "Se faltar uma palavra, revê a ligação e tenta novamente.",
        "Por fim, inventa uma história com outras três palavras e recorda-as sem olhar.",
        "Também podes ler o curso inteiro e fazer os exercícios ao teu ritmo."
      ],
      "nl": [
        "Welkom bij ANITEW.",
        "Ik ben een door AI gemaakte leercoach.",
        "Vandaag ontdek je de verhalenmethode.",
        "Dit is een geheugentechniek: je verbindt losse informatie in één verhaal.",
        "Dat kan helpen om een volgorde te onthouden, zoals een boodschappenlijst of de hoofdpunten van een presentatie.",
        "Het vervangt niet het begrijpen van de inhoud.",
        "Eerst leer je het principe, dan zie je een voorbeeld en probeer je het zelf.",
        "Je doel is drie woorden in de juiste volgorde te herinneren.",
        "Ons voorbeeld: sleutel, citroen, fiets.",
        "Stel je eerst een enorme sleutel voor die een citroen uitperst.",
        "Het sap spat op een fiets en laat de wielen draaien.",
        "Eén handeling verbindt het eerste woord met het tweede; een andere het tweede met het derde.",
        "Het ongewone verhaal is alleen een geheugensteuntje.",
        "Het gaat erom dat je de handelingen zelf duidelijk voor je ziet.",
        "Nu verdwijnen de beelden.",
        "Pauzeer en noem de drie woorden in de juiste volgorde.",
        "Toon het antwoord zodra je klaar bent.",
        "Het waren: sleutel, citroen, fiets.",
        "Mis je een woord, bekijk dan de verbinding opnieuw en probeer het nog eens.",
        "Bedenk tot slot een verhaal met drie andere woorden en herinner ze zonder te kijken.",
        "Je kunt ook de hele cursus lezen en alle oefeningen in je eigen tempo doen."
      ],
      "tr": [
        "ANITEW'e hoş geldin.",
        "Ben yapay zekâyla oluşturulmuş bir öğrenme koçuyum.",
        "Bugün hikâye yöntemini öğreneceksin.",
        "Bu bir hafıza tekniğidir: ayrı bilgileri tek bir hikâyede birleştirirsin.",
        "Alışveriş listesi veya sunum başlıkları gibi bir sırayı hatırlamana yardımcı olabilir.",
        "İçeriği anlamanın yerini tutmaz.",
        "Önce yöntemi öğrenecek, bir örnek görecek, ardından kendin deneyeceksin.",
        "Hedefin üç kelimeyi doğru sırayla hatırlamak.",
        "Örneğimiz: anahtar, limon, bisiklet.",
        "Önce dev bir anahtarın bir limonu sıktığını hayal et.",
        "Limon suyu bir bisiklete sıçrar ve tekerleklerini döndürür.",
        "Bir hareket ilk kelimeyi ikinciye, başka bir hareket ikinciyi üçüncüye bağlar.",
        "Bu alışılmadık hikâye yalnızca bir hatırlama aracıdır.",
        "Önemli olan hareketleri zihninde açıkça canlandırmandır.",
        "Şimdi resimler kaybolacak.",
        "Duraklat ve üç kelimeyi doğru sırayla söyle.",
        "Hazır olduğunda yanıtı göster.",
        "Kelimeler: anahtar, limon, bisiklet.",
        "Bir kelime eksikse ilgili bağlantıya yeniden bak ve tekrar dene.",
        "Son olarak başka üç kelimeyle bir hikâye kur ve bakmadan hatırla.",
        "Kursun tamamını okuyabilir ve alıştırmaları kendi hızında yapabilirsin."
      ],
      "ar": [
        "مرحبًا بك في ANITEW.",
        "أنا مدرب تعلّم مولّد بالذكاء الاصطناعي.",
        "سنتعرّف اليوم على طريقة القصص.",
        "هي تقنية للتذكّر تربط معلومات منفصلة في قصة واحدة.",
        "قد تساعدك على تذكّر ترتيب الأشياء، مثل قائمة مشتريات أو النقاط الأساسية لعرض تقديمي.",
        "لكنها لا تغني عن فهم المحتوى.",
        "ستتعرّف أولًا على الفكرة، ثم تشاهد مثالًا وتجرّب الطريقة بنفسك.",
        "هدفك تذكّر ثلاث كلمات بالترتيب الصحيح.",
        "مثالنا هو: مفتاح، ليمونة، دراجة.",
        "تخيّل أولًا مفتاحًا ضخمًا يعصر ليمونة.",
        "يتناثر عصير الليمون على دراجة فيجعل عجلاتها تدور.",
        "يربط فعلٌ الكلمة الأولى بالثانية، وفعلٌ آخر يربط الثانية بالثالثة.",
        "القصة غير المعتادة مجرد وسيلة مساعدة للتذكّر.",
        "المهم أن تتخيّل الأفعال بوضوح بنفسك.",
        "ستختفي الصور الآن.",
        "توقّف مؤقتًا واذكر الكلمات الثلاث بالترتيب الصحيح.",
        "عندما تكون مستعدًا، أظهر الإجابة.",
        "الكلمات هي: مفتاح، ليمونة، دراجة.",
        "إذا نسيت كلمة، راجع الرابط المتعلق بها ثم حاول مجددًا.",
        "أخيرًا، ابتكر قصة بثلاث كلمات أخرى وتذكّرها دون النظر.",
        "يمكنك أيضًا قراءة الدرس كاملًا وأداء التمارين بالسرعة المناسبة لك."
      ],
      "zh": [
        "欢迎来到 ANITEW。",
        "我是一位由人工智能生成的学习教练。",
        "今天我们来了解故事记忆法。",
        "这是一种记忆技巧：把零散的信息串成一个故事。",
        "它可以帮助你记住顺序，例如购物清单或演讲要点。",
        "但它不能代替对内容的理解。",
        "你将先了解原理，再看一个例子，然后亲自尝试。",
        "你的目标是按正确顺序回忆三个词。",
        "我们的例子是：钥匙、柠檬、自行车。",
        "先想象一把巨大的钥匙挤压一个柠檬。",
        "柠檬汁溅到自行车上，让车轮转动起来。",
        "一个动作连接第一个词和第二个词，另一个动作连接第二个词和第三个词。",
        "这个不寻常的故事只是辅助记忆的工具。",
        "关键是自己清晰地想象这些动作。",
        "现在图片将会消失。",
        "请暂停，按正确顺序说出这三个词。",
        "准备好后再显示答案。",
        "它们是：钥匙、柠檬、自行车。",
        "如果忘了一个词，就再看一遍对应的联系，然后重试。",
        "最后，用另外三个词编一个故事，再不看提示回忆这些词。",
        "你也可以阅读整个课程，按自己的节奏完成所有练习。"
      ],
      "ja": [
        "ANITEWへようこそ。",
        "私はAIで生成された学習コーチです。",
        "今日は物語を使った記憶法を学びます。",
        "これは、別々の情報を一つの物語につなげる記憶の技法です。",
        "買い物リストや発表の要点など、順序を覚えるのに役立つことがあります。",
        "ただし、内容を理解する代わりにはなりません。",
        "まず考え方を知り、例を見てから、自分で試してみましょう。",
        "目標は三つの言葉を正しい順序で思い出すことです。",
        "例は、鍵、レモン、自転車です。",
        "まず、巨大な鍵がレモンを搾るところを想像してください。",
        "レモンの汁が自転車にかかり、車輪を回します。",
        "一つの動作が一番目と二番目の言葉をつなぎ、別の動作が二番目と三番目をつなぎます。",
        "この変わった物語は、記憶を助けるためのものです。",
        "大切なのは、動作を自分ではっきりと想像することです。",
        "これから画像が消えます。",
        "一時停止して、三つの言葉を正しい順序で思い出してください。",
        "準備ができたら答えを表示しましょう。",
        "答えは、鍵、レモン、自転車です。",
        "忘れた言葉があれば、そのつながりをもう一度見て、再び試してください。",
        "最後に、別の三つの言葉で物語を作り、見ずに思い出してください。",
        "コース全体を文章で読み、自分のペースで練習することもできます。"
      ],
      "de": [
        "Willkommen bei ANITEW.",
        "Ich bin ein KI-generierter Lerncoach.",
        "Heute geht es um die Geschichten-Methode.",
        "Die Geschichten-Methode ist eine Merktechnik: Du verknüpfst einzelne Informationen zu einer zusammenhängenden Geschichte.",
        "Sie kann dir helfen, eine Reihenfolge zu behalten, etwa bei einer Einkaufsliste oder den Stichpunkten eines Vortrags.",
        "Sie ersetzt nicht das Verstehen des Inhalts.",
        "In diesem Kurs lernst du zuerst das Prinzip, siehst ein Beispiel und probierst die Methode anschließend selbst aus.",
        "Dein Ziel: drei Begriffe in der richtigen Reihenfolge erinnern.",
        "Unser Beispiel ist: Schlüssel, Zitrone, Fahrrad.",
        "Zuerst stellst du dir vor, wie ein riesiger Schlüssel eine Zitrone aufdrückt.",
        "Der Zitronensaft spritzt auf ein Fahrrad und setzt seine Räder in Bewegung.",
        "So verbindet eine Handlung den ersten Begriff mit dem zweiten, und eine weitere den zweiten mit dem dritten.",
        "Die ungewöhnliche Geschichte ist nur eine Merkhilfe.",
        "Entscheidend ist, dass du dir die Handlung selbst deutlich vorstellst.",
        "Jetzt verschwinden die Bilder.",
        "Pause: Nenne die drei Begriffe in richtiger Reihenfolge.",
        "Wenn du bereit bist, blende die Lösung ein.",
        "Es waren: Schlüssel, Zitrone, Fahrrad.",
        "Fehlt dir ein Begriff, schau dir die passende Verbindung noch einmal an und versuche es erneut.",
        "Zum Schluss: Erfinde eine eigene Geschichte mit drei anderen Begriffen und rufe sie ohne Vorlage ab.",
        "Du kannst den ganzen Kurs lesen und alle Übungen im eigenen Tempo machen."
      ],
      "en": [
        "Welcome to ANITEW.",
        "I am an AI-generated learning coach.",
        "Today we will explore the story method.",
        "The story method is a memory technique: you connect separate pieces of information in a single story.",
        "It can help you remember a sequence, such as a shopping list or the main points of a talk.",
        "It does not replace understanding the material.",
        "In this course, you will first learn the idea, see an example, and then try the method yourself.",
        "Your goal is to recall three words in the correct order.",
        "Our example is: key, lemon, bicycle.",
        "First, imagine a giant key squeezing a lemon.",
        "The lemon juice splashes onto a bicycle and makes its wheels turn.",
        "One action connects the first word to the second, and another connects the second to the third.",
        "The unusual story is simply a memory aid.",
        "What matters is imagining the actions clearly for yourself.",
        "Now the pictures will disappear.",
        "Pause here and name the three words in the correct order.",
        "When you are ready, reveal the answer.",
        "The words were: key, lemon, bicycle.",
        "If you missed a word, look at its connection again and have another try.",
        "Finally, make up your own story with three different words and recall them without looking.",
        "You can also read the entire course and do every exercise at your own pace."
      ],
      "fr": [
        "Bienvenue sur ANITEW.",
        "Je suis un coach pédagogique créé par intelligence artificielle.",
        "Aujourd'hui, nous allons découvrir la méthode des histoires.",
        "La méthode des histoires est une technique de mémorisation. Elle relie plusieurs informations dans une même histoire.",
        "Elle peut aider à retenir un ordre. Par exemple une liste de courses ou les points principaux d'un exposé.",
        "Elle ne remplace pas la compréhension du contenu.",
        "Dans ce cours, tu découvriras le principe, tu verras un exemple, puis tu essaieras la méthode toi-même.",
        "Ton objectif est de retrouver trois mots dans le bon ordre.",
        "Voici notre exemple. clé, citron, vélo.",
        "Imagine d'abord une clé géante qui presse un citron.",
        "Le jus de citron éclabousse un vélo et fait tourner ses roues.",
        "Une action relie le premier mot au deuxième, puis une autre relie le deuxième au troisième.",
        "Cette histoire inhabituelle sert simplement d'aide-mémoire.",
        "L'essentiel est de te représenter clairement les actions.",
        "Les images vont maintenant disparaître.",
        "Fais une pause et retrouve les trois mots dans le bon ordre.",
        "Quand tu es prêt, affiche la réponse.",
        "Les mots étaient : clé, citron, vélo.",
        "Si tu as oublié un mot, revois le lien correspondant et essaie à nouveau.",
        "Pour terminer, invente une histoire avec trois autres mots, puis retrouve-les sans regarder.",
        "Tu peux aussi lire tout le cours et faire chaque exercice à ton rythme."
      ]
    },
    "recallBoundary": 65.825,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Atta voice · Qwen3-TTS",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "ANITEW synthetic reference · Qwen VoiceDesign",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "ANITEW AI coach portrait and logo animation",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW assets"
      }
    ],
    "narrationSHA256": "48a63ed3842b08a99ca48366e13cc1aa507737d881468aa64a62f0d3f071900f"
  },
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-active-recall-de-lehrvideo-0e60648b2609.mp4",
    "bytes": 2128709,
    "sha256": "0e60648b2609e2f2ede7c7dbb5e511d7dc22f0cb590a70425a247ab4e75c980a",
    "duration": 107.52,
    "cues": [
      {
        "start": 0.0,
        "end": 4.75
      },
      {
        "start": 5.05,
        "end": 16.97
      },
      {
        "start": 17.27,
        "end": 33.19
      },
      {
        "start": 33.49,
        "end": 36.29
      },
      {
        "start": 36.59,
        "end": 40.67
      },
      {
        "start": 40.97,
        "end": 44.49
      },
      {
        "start": 44.79,
        "end": 50.39
      },
      {
        "start": 50.69,
        "end": 54.53
      },
      {
        "start": 54.83,
        "end": 61.31
      },
      {
        "start": 61.61,
        "end": 73.13
      },
      {
        "start": 73.43,
        "end": 85.35
      },
      {
        "start": 85.65,
        "end": 91.33
      },
      {
        "start": 91.63,
        "end": 104.19
      }
    ],
    "recallBoundary": 91.58,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a95511e11809eb58cfee6ab4b1da84d4a594101a02ddb58665812048bbbcefd5"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-active-recall-de-lehrvideo-3af9ff4447ee.mp4",
    "bytes": 2143469,
    "sha256": "3af9ff4447ee41f1e5b6239e1ff3b203b356b5d9aa719c538cd4443500050143",
    "duration": 108.04,
    "cues": [
      {
        "start": 0.0,
        "end": 4.56
      },
      {
        "start": 4.86,
        "end": 16.78
      },
      {
        "start": 17.08,
        "end": 31.72
      },
      {
        "start": 32.02,
        "end": 35.300042
      },
      {
        "start": 35.600042,
        "end": 39.680042
      },
      {
        "start": 39.980042,
        "end": 43.740042
      },
      {
        "start": 44.040042,
        "end": 49.160042
      },
      {
        "start": 49.460042,
        "end": 53.700042
      },
      {
        "start": 54.000042,
        "end": 61.040042
      },
      {
        "start": 61.340042,
        "end": 72.860042
      },
      {
        "start": 73.160042,
        "end": 85.080042
      },
      {
        "start": 85.380042,
        "end": 91.940042
      },
      {
        "start": 92.240042,
        "end": 104.720042
      }
    ],
    "recallBoundary": 92.190042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "75d66fdf5bdb64f032923edb883b92bc9341f51fcc1611e296a598268c32f637"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-active-recall-de-lehrvideo-b5d336bf04ef.mp4",
    "bytes": 2176986,
    "sha256": "b5d336bf04efad783467fac4da783cff55ea28aa8f61837977062e95f1b650f3",
    "duration": 109.044,
    "cues": [
      {
        "start": 0.0,
        "end": 4.558542
      },
      {
        "start": 4.858542,
        "end": 16.492583
      },
      {
        "start": 16.792583,
        "end": 32.580833
      },
      {
        "start": 32.880833,
        "end": 35.979625
      },
      {
        "start": 36.279625,
        "end": 40.334
      },
      {
        "start": 40.634,
        "end": 44.130875
      },
      {
        "start": 44.430875,
        "end": 49.600833
      },
      {
        "start": 49.900833,
        "end": 54.1145
      },
      {
        "start": 54.4145,
        "end": 61.338833
      },
      {
        "start": 61.638833,
        "end": 73.193
      },
      {
        "start": 73.493,
        "end": 86.325125
      },
      {
        "start": 86.625125,
        "end": 92.911333
      },
      {
        "start": 93.211333,
        "end": 105.723958
      }
    ],
    "recallBoundary": 93.161333,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "80a7cca8a2092fb1881b6da264173a04add70e5c2c2c98eb5bebe4fbce61fbcf"
  },
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-active-recall-en-lehrvideo-8879885d2da0.mp4",
    "bytes": 1928246,
    "sha256": "8879885d2da0e162e5aa31f2af5a2b874625c658470e3f4884d76867547547c3",
    "duration": 97.08,
    "cues": [
      {
        "start": 0.0,
        "end": 4.87
      },
      {
        "start": 5.42,
        "end": 15.74
      },
      {
        "start": 16.09,
        "end": 29.93
      },
      {
        "start": 30.28,
        "end": 33.48
      },
      {
        "start": 33.83,
        "end": 37.19
      },
      {
        "start": 37.54,
        "end": 40.34
      },
      {
        "start": 40.69,
        "end": 45.09
      },
      {
        "start": 45.44,
        "end": 48.16
      },
      {
        "start": 48.51,
        "end": 54.59
      },
      {
        "start": 54.94,
        "end": 65.82
      },
      {
        "start": 66.17,
        "end": 76.81
      },
      {
        "start": 77.16,
        "end": 81.64
      },
      {
        "start": 81.99,
        "end": 93.75
      }
    ],
    "recallBoundary": 81.94,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "1ba4a6ffd786ee93dbd44f34a422c6fd0ff9fb8fef2da3cd31967129c676a518"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-active-recall-en-lehrvideo-80bb8c2c67f4.mp4",
    "bytes": 1938846,
    "sha256": "80bb8c2c67f49ec777b9ec8b18b187cb7f03be1b390fd24db577b966dbf6d603",
    "duration": 97.0,
    "cues": [
      {
        "start": 0.0,
        "end": 4.857324
      },
      {
        "start": 5.407347,
        "end": 15.717007
      },
      {
        "start": 16.066984,
        "end": 29.906077
      },
      {
        "start": 30.256054,
        "end": 33.448798
      },
      {
        "start": 33.798776,
        "end": 37.154059
      },
      {
        "start": 37.504036,
        "end": 40.302041
      },
      {
        "start": 40.652018,
        "end": 45.04059
      },
      {
        "start": 45.390567,
        "end": 48.107302
      },
      {
        "start": 48.457279,
        "end": 54.529297
      },
      {
        "start": 54.879274,
        "end": 65.757823
      },
      {
        "start": 66.1078,
        "end": 76.74254
      },
      {
        "start": 77.092517,
        "end": 81.562358
      },
      {
        "start": 81.912336,
        "end": 93.661633
      }
    ],
    "recallBoundary": 81.862336,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "804d529ba7847366f3c800ec9f231ae48125e34c260590ccf56a45085579aa14"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-active-recall-en-lehrvideo-bbb7b77b18ed.mp4",
    "bytes": 1893407,
    "sha256": "bbb7b77b18ed37be9608fa7b89b302d2246fb0125644dfa7413581b330f487d8",
    "duration": 93.56,
    "cues": [
      {
        "start": 0.0,
        "end": 4.79
      },
      {
        "start": 5.34,
        "end": 14.86
      },
      {
        "start": 15.21,
        "end": 28.49
      },
      {
        "start": 28.84,
        "end": 31.88
      },
      {
        "start": 32.23,
        "end": 35.35
      },
      {
        "start": 35.7,
        "end": 38.58
      },
      {
        "start": 38.93,
        "end": 42.77
      },
      {
        "start": 43.12,
        "end": 46.4
      },
      {
        "start": 46.75,
        "end": 52.75
      },
      {
        "start": 53.1,
        "end": 63.34
      },
      {
        "start": 63.69,
        "end": 74.17
      },
      {
        "start": 74.52,
        "end": 78.84
      },
      {
        "start": 79.19,
        "end": 90.23
      }
    ],
    "recallBoundary": 79.14,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "d559777ee97e7bfa5d78b8f87a8b3735bc7a79e53398d7efcca297bc74c50941"
  },
  {
    "course": "active-recall",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-active-recall-fr-lehrvideo-d4f4ac8ab2bc.mp4",
    "bytes": 2000815,
    "sha256": "d4f4ac8ab2bcaa1d050b54b40896663e5aeebe5db63b8ea83ea2396a124f607b",
    "duration": 104.893,
    "cues": [
      {
        "start": 0.0,
        "end": 6.813833
      },
      {
        "start": 8.313833,
        "end": 20.866124
      },
      {
        "start": 22.366125,
        "end": 33.786042
      },
      {
        "start": 35.286041,
        "end": 37.593666
      },
      {
        "start": 39.093667,
        "end": 41.837417
      },
      {
        "start": 43.337416,
        "end": 45.70375
      },
      {
        "start": 47.20375,
        "end": 50.74875
      },
      {
        "start": 52.24875,
        "end": 54.37075
      },
      {
        "start": 55.870749,
        "end": 61.083874
      },
      {
        "start": 62.583875,
        "end": 72.938541
      },
      {
        "start": 74.438542,
        "end": 85.32925
      },
      {
        "start": 86.829249,
        "end": 91.229041
      },
      {
        "start": 92.729041,
        "end": 101.573291
      }
    ],
    "recallBoundary": 92.679041,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ddece107fbe10af7d3c3a1376279cfe472a45f1244fcc8e8b8d7d68956c91afb"
  },
  {
    "course": "active-recall",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-active-recall-fr-lehrvideo-505b9e7ff8d7.mp4",
    "bytes": 2090712,
    "sha256": "505b9e7ff8d7298997a877c748b80467be7c9250a101c772803e3593633217a8",
    "duration": 117.253,
    "cues": [
      {
        "start": 0.0,
        "end": 6.40925
      },
      {
        "start": 7.90925,
        "end": 20.586458
      },
      {
        "start": 22.086458,
        "end": 36.600958
      },
      {
        "start": 38.100958,
        "end": 41.123708
      },
      {
        "start": 42.623708,
        "end": 46.52275
      },
      {
        "start": 48.02275,
        "end": 50.726958
      },
      {
        "start": 52.226958,
        "end": 56.524458
      },
      {
        "start": 58.024458,
        "end": 60.728667
      },
      {
        "start": 62.228667,
        "end": 68.599333
      },
      {
        "start": 70.099333,
        "end": 81.977833
      },
      {
        "start": 83.477833,
        "end": 95.276458
      },
      {
        "start": 96.776458,
        "end": 102.190083
      },
      {
        "start": 103.690083,
        "end": 113.932792
      }
    ],
    "recallBoundary": 103.640083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "d313a67a8f0ec05fa0f0a4badd79b53768ae6d1cdba04cbace98cb30b97ff88e"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-interleaved-practice-de-lehrvideo-550a2b100499.mp4",
    "bytes": 2295747,
    "sha256": "550a2b1004994bea7278cb62d39af857fc4ceb9b9c41454dc5d06508bf23477b",
    "duration": 111.01,
    "cues": [
      {
        "start": 0.0,
        "end": 6.35
      },
      {
        "start": 6.65,
        "end": 16.25
      },
      {
        "start": 16.55,
        "end": 28.31
      },
      {
        "start": 28.61,
        "end": 31.89
      },
      {
        "start": 32.19,
        "end": 35.31
      },
      {
        "start": 35.61,
        "end": 39.45
      },
      {
        "start": 39.75,
        "end": 43.59
      },
      {
        "start": 43.89,
        "end": 47.97
      },
      {
        "start": 48.27,
        "end": 70.05
      },
      {
        "start": 70.35,
        "end": 83.63
      },
      {
        "start": 83.93,
        "end": 98.19
      },
      {
        "start": 98.49,
        "end": 107.69
      }
    ],
    "recallBoundary": 98.44,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ee0aa6a5ddb8ff3d07f093041434a412a307cbddd9d15ec2929fec381c6a048f"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-interleaved-practice-de-lehrvideo-bf17498ff344.mp4",
    "bytes": 2287449,
    "sha256": "bf17498ff3449ca650b9021257b608583fda4445ac50563d6e28627e63fc4b9a",
    "duration": 111.4,
    "cues": [
      {
        "start": 0.0,
        "end": 6.16
      },
      {
        "start": 6.46,
        "end": 16.22
      },
      {
        "start": 16.52,
        "end": 27.88
      },
      {
        "start": 28.18,
        "end": 31.460042
      },
      {
        "start": 31.760042,
        "end": 35.120042
      },
      {
        "start": 35.420042,
        "end": 40.220042
      },
      {
        "start": 40.520042,
        "end": 44.200042
      },
      {
        "start": 44.500042,
        "end": 49.460042
      },
      {
        "start": 49.760042,
        "end": 69.220042
      },
      {
        "start": 69.520042,
        "end": 82.640042
      },
      {
        "start": 82.940042,
        "end": 98.080042
      },
      {
        "start": 98.380042,
        "end": 108.060042
      }
    ],
    "recallBoundary": 98.330042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "cabee8ecb07834ec89e3734db5020dc5ec0e98a02c0ed1a4f4a5ab550c6de039"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-interleaved-practice-de-lehrvideo-4941b3747ef9.mp4",
    "bytes": 2314689,
    "sha256": "4941b3747ef9caff0c095d60eae2ca0f562c017fb500a890c0dc0e24f6769e01",
    "duration": 111.16,
    "cues": [
      {
        "start": 0.0,
        "end": 6.309708
      },
      {
        "start": 6.609708,
        "end": 16.486958
      },
      {
        "start": 16.786958,
        "end": 28.900208
      },
      {
        "start": 29.200208,
        "end": 32.537833
      },
      {
        "start": 32.837833,
        "end": 35.936625
      },
      {
        "start": 36.236625,
        "end": 40.609667
      },
      {
        "start": 40.909667,
        "end": 45.043667
      },
      {
        "start": 45.343667,
        "end": 50.194792
      },
      {
        "start": 50.494792,
        "end": 70.438958
      },
      {
        "start": 70.738958,
        "end": 83.571083
      },
      {
        "start": 83.871083,
        "end": 98.221083
      },
      {
        "start": 98.521083,
        "end": 107.8395
      }
    ],
    "recallBoundary": 98.471083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "77fe9c5f5082741988731921706e01a7871726bb24a690636098bc02cc3cc891"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-interleaved-practice-en-lehrvideo-5a4a934d137d.mp4",
    "bytes": 2123906,
    "sha256": "5a4a934d137d692d11f3dc57664da92e05435f9f3ea45c908853305f546fa2df",
    "duration": 101.76,
    "cues": [
      {
        "start": 0.0,
        "end": 5.99
      },
      {
        "start": 6.54,
        "end": 13.820042
      },
      {
        "start": 14.170042,
        "end": 23.530042
      },
      {
        "start": 23.880042,
        "end": 26.520042
      },
      {
        "start": 26.870042,
        "end": 29.510042
      },
      {
        "start": 29.860042,
        "end": 34.420042
      },
      {
        "start": 34.770042,
        "end": 38.450083
      },
      {
        "start": 38.800083,
        "end": 43.040083
      },
      {
        "start": 43.390083,
        "end": 64.430083
      },
      {
        "start": 64.780083,
        "end": 76.540083
      },
      {
        "start": 76.890083,
        "end": 90.490083
      },
      {
        "start": 90.840083,
        "end": 98.440083
      }
    ],
    "recallBoundary": 90.790083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "02b4917cc72f19d9ab026c0cf9a2821147820f6c6187da055f055663bb3597a0"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-interleaved-practice-en-lehrvideo-42db23977e5a.mp4",
    "bytes": 2145853,
    "sha256": "42db23977e5a0ee308176da4763e8d3af04aaa9cdf2404065b364811243b35b9",
    "duration": 101.682,
    "cues": [
      {
        "start": 0.0,
        "end": 5.971882
      },
      {
        "start": 6.521905,
        "end": 13.801361
      },
      {
        "start": 14.151338,
        "end": 23.50898
      },
      {
        "start": 23.858957,
        "end": 26.494422
      },
      {
        "start": 26.844399,
        "end": 29.479864
      },
      {
        "start": 29.829841,
        "end": 34.380952
      },
      {
        "start": 34.73093,
        "end": 38.399683
      },
      {
        "start": 38.74966,
        "end": 42.987302
      },
      {
        "start": 43.337279,
        "end": 64.374558
      },
      {
        "start": 64.724535,
        "end": 76.473832
      },
      {
        "start": 76.82381,
        "end": 90.419093
      },
      {
        "start": 90.76907,
        "end": 98.361995
      }
    ],
    "recallBoundary": 90.71907,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "64959ef67edd4b80f8dd23f5fc4d5202a36c48728d51c3ef40d53a16481721c2"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-interleaved-practice-en-lehrvideo-b887c1efa903.mp4",
    "bytes": 2101813,
    "sha256": "b887c1efa903493e6d6ad2568c8f014214721575482003fda8741ae465e36863",
    "duration": 99.28,
    "cues": [
      {
        "start": 0.0,
        "end": 6.07
      },
      {
        "start": 6.62,
        "end": 14.14
      },
      {
        "start": 14.49,
        "end": 24.25
      },
      {
        "start": 24.6,
        "end": 27.4
      },
      {
        "start": 27.75,
        "end": 30.47
      },
      {
        "start": 30.82,
        "end": 34.74
      },
      {
        "start": 35.09,
        "end": 38.85
      },
      {
        "start": 39.2,
        "end": 43.2
      },
      {
        "start": 43.55,
        "end": 64.27
      },
      {
        "start": 64.62,
        "end": 75.98
      },
      {
        "start": 76.33,
        "end": 88.25
      },
      {
        "start": 88.6,
        "end": 95.96
      }
    ],
    "recallBoundary": 88.55,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "cdc41845344ebf8cc3af1114140ed298b2aaa3eb604a7031f8a388323d07550d"
  },
  {
    "course": "interleaved-practice",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-interleaved-practice-fr-lehrvideo-ee4cfd0f0207.mp4",
    "bytes": 2264553,
    "sha256": "ee4cfd0f0207954503bc981b2fa6a1a5dd709329f16c9df5223870db578f9b43",
    "duration": 115.8,
    "cues": [
      {
        "start": 0.0,
        "end": 6.893833
      },
      {
        "start": 8.393833,
        "end": 16.436416
      },
      {
        "start": 17.936416,
        "end": 29.415916
      },
      {
        "start": 30.915917,
        "end": 32.822625
      },
      {
        "start": 34.322625,
        "end": 36.753166
      },
      {
        "start": 38.253167,
        "end": 41.42125
      },
      {
        "start": 42.92125,
        "end": 48.658625
      },
      {
        "start": 50.158625,
        "end": 53.290333
      },
      {
        "start": 54.790333,
        "end": 75.789
      },
      {
        "start": 76.589,
        "end": 90.088917
      },
      {
        "start": 91.588916,
        "end": 104.535041
      },
      {
        "start": 106.035042,
        "end": 112.4695
      }
    ],
    "recallBoundary": 105.985042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "0e3210e09310709c27feca4361c518d0bc144c6c16a09adcc2648c110a742e70"
  },
  {
    "course": "interleaved-practice",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-interleaved-practice-fr-lehrvideo-eedf5b4fcc01.mp4",
    "bytes": 2251495,
    "sha256": "eedf5b4fcc017417ab83f23112a044b693c02a513b3d72c9e97295105f3f7e12",
    "duration": 120.08,
    "cues": [
      {
        "start": 0.0,
        "end": 6.807708
      },
      {
        "start": 8.307708,
        "end": 16.160875
      },
      {
        "start": 17.660875,
        "end": 29.29975
      },
      {
        "start": 30.79975,
        "end": 33.424333
      },
      {
        "start": 34.924333,
        "end": 38.345333
      },
      {
        "start": 39.845333,
        "end": 43.664708
      },
      {
        "start": 45.164708,
        "end": 51.216333
      },
      {
        "start": 52.716333,
        "end": 56.376333
      },
      {
        "start": 57.876333,
        "end": 78.599375
      },
      {
        "start": 79.399375,
        "end": 92.635708
      },
      {
        "start": 94.135708,
        "end": 108.091
      },
      {
        "start": 109.591,
        "end": 116.759458
      }
    ],
    "recallBoundary": 109.541,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "5a36ecbcd1e0b985ee02b3e7d8cc63486e82a4f5a2a31ab57787f7d1b5201a75"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-keyword-method-de-lehrvideo-ca740a8efdf2.mp4",
    "bytes": 1905500,
    "sha256": "ca740a8efdf26aedd701ed3c2069800c7f3f1da3cff480448cfa8cbf2c68e714",
    "duration": 93.49,
    "cues": [
      {
        "start": 0.0,
        "end": 6.35
      },
      {
        "start": 6.65,
        "end": 17.13
      },
      {
        "start": 17.43,
        "end": 28.07
      },
      {
        "start": 28.37,
        "end": 31.73
      },
      {
        "start": 32.03,
        "end": 34.77
      },
      {
        "start": 35.07,
        "end": 39.07
      },
      {
        "start": 39.37,
        "end": 43.93
      },
      {
        "start": 44.23,
        "end": 49.75
      },
      {
        "start": 50.05,
        "end": 58.47
      },
      {
        "start": 58.77,
        "end": 68.93
      },
      {
        "start": 69.23,
        "end": 76.43
      },
      {
        "start": 76.73,
        "end": 90.17
      }
    ],
    "recallBoundary": 76.68,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "32dee73c1818c26fd7da6e35ff47f7d820aca02825fd712cabd2dee377308d6e"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-keyword-method-de-lehrvideo-4660c3116a57.mp4",
    "bytes": 1943838,
    "sha256": "4660c3116a579b5713e6c7144d484ca1e9c9a9ae0d0f5c84c45585c020752487",
    "duration": 97.8,
    "cues": [
      {
        "start": 0.0,
        "end": 6.0
      },
      {
        "start": 6.3,
        "end": 17.34
      },
      {
        "start": 17.64,
        "end": 28.84
      },
      {
        "start": 29.14,
        "end": 33.3
      },
      {
        "start": 33.6,
        "end": 36.900042
      },
      {
        "start": 37.200042,
        "end": 41.440042
      },
      {
        "start": 41.740042,
        "end": 47.340042
      },
      {
        "start": 47.640042,
        "end": 53.400042
      },
      {
        "start": 53.700042,
        "end": 62.120042
      },
      {
        "start": 62.420042,
        "end": 73.860042
      },
      {
        "start": 74.160042,
        "end": 81.920042
      },
      {
        "start": 82.220042,
        "end": 94.460042
      }
    ],
    "recallBoundary": 82.170042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "61115b394c310e2aa2b888bf099bc22194326015d4ac0cc5de327944e3154f84"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-keyword-method-de-lehrvideo-71ef099b8e50.mp4",
    "bytes": 1939031,
    "sha256": "71ef099b8e50877e6b2800010708d1eb28c7e7f9ea1200b2cccefc2003eee85f",
    "duration": 95.579,
    "cues": [
      {
        "start": 0.0,
        "end": 6.708042
      },
      {
        "start": 7.008042,
        "end": 18.482333
      },
      {
        "start": 18.782333,
        "end": 29.058792
      },
      {
        "start": 29.358792,
        "end": 33.094542
      },
      {
        "start": 33.394542,
        "end": 36.095417
      },
      {
        "start": 36.395417,
        "end": 41.0075
      },
      {
        "start": 41.3075,
        "end": 46.477458
      },
      {
        "start": 46.777458,
        "end": 52.42575
      },
      {
        "start": 52.72575,
        "end": 59.490542
      },
      {
        "start": 59.790542,
        "end": 70.546125
      },
      {
        "start": 70.846125,
        "end": 79.047083
      },
      {
        "start": 79.347083,
        "end": 92.259083
      }
    ],
    "recallBoundary": 79.297083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "352469ac9230036b477e5c5096b80831d7601a92beb6bc59dad4a07f1b704e6c"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-keyword-method-en-lehrvideo-a72aeb2c17f4.mp4",
    "bytes": 1819299,
    "sha256": "a72aeb2c17f4bdc3df0f5debb6c4ebc408abb4f074764ddf06bd6a2fd85ff597",
    "duration": 91.36,
    "cues": [
      {
        "start": 0.0,
        "end": 5.99
      },
      {
        "start": 6.54,
        "end": 15.9
      },
      {
        "start": 16.25,
        "end": 25.69
      },
      {
        "start": 26.04,
        "end": 29.8
      },
      {
        "start": 30.15,
        "end": 33.03
      },
      {
        "start": 33.38,
        "end": 36.66
      },
      {
        "start": 37.01,
        "end": 41.25
      },
      {
        "start": 41.6,
        "end": 45.92
      },
      {
        "start": 46.27,
        "end": 54.11
      },
      {
        "start": 54.46,
        "end": 69.5
      },
      {
        "start": 69.85,
        "end": 76.41
      },
      {
        "start": 76.76,
        "end": 88.04
      }
    ],
    "recallBoundary": 76.71,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "2338fcf8a405cad2884bcc66db27e7d1c0cbc515e8beaf42b960b9c6b4f29380"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-keyword-method-en-lehrvideo-22ad98ee8bdb.mp4",
    "bytes": 1837028,
    "sha256": "22ad98ee8bdbd0c01e0ce35e5ed5c9ec3a255f0bb14b76ed2f2a3c3fc1641758",
    "duration": 91.32,
    "cues": [
      {
        "start": 0.0,
        "end": 5.971882
      },
      {
        "start": 6.521905,
        "end": 15.879546
      },
      {
        "start": 16.229524,
        "end": 25.668435
      },
      {
        "start": 26.018413,
        "end": 29.768435
      },
      {
        "start": 30.118413,
        "end": 32.997687
      },
      {
        "start": 33.347664,
        "end": 36.621678
      },
      {
        "start": 36.971655,
        "end": 41.209297
      },
      {
        "start": 41.559274,
        "end": 45.878186
      },
      {
        "start": 46.228163,
        "end": 54.064898
      },
      {
        "start": 54.414875,
        "end": 69.449796
      },
      {
        "start": 69.799773,
        "end": 76.35941
      },
      {
        "start": 76.709388,
        "end": 87.982676
      }
    ],
    "recallBoundary": 76.659388,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "fef5963f65482f1be9d87a93f47b55c1bd337f2bac17e5554d0a00ff44a61b7f"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-keyword-method-en-lehrvideo-5000a3add390.mp4",
    "bytes": 1771219,
    "sha256": "5000a3add390a1901a8a968516a82fe8eced7a4c3e4f9e67cec56374bf21cb59",
    "duration": 87.6,
    "cues": [
      {
        "start": 0.0,
        "end": 6.15
      },
      {
        "start": 6.7,
        "end": 16.3
      },
      {
        "start": 16.65,
        "end": 26.89
      },
      {
        "start": 27.24,
        "end": 30.52
      },
      {
        "start": 30.87,
        "end": 33.67
      },
      {
        "start": 34.02,
        "end": 37.62
      },
      {
        "start": 37.97,
        "end": 41.89
      },
      {
        "start": 42.24,
        "end": 46.64
      },
      {
        "start": 46.99,
        "end": 52.75
      },
      {
        "start": 53.1,
        "end": 66.38
      },
      {
        "start": 66.73,
        "end": 72.73
      },
      {
        "start": 73.08,
        "end": 84.28
      }
    ],
    "recallBoundary": 73.03,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "5cecd86ef223896c986caf8e90c5116446093cccebbbb483457ce7723ae39db0"
  },
  {
    "course": "keyword-method",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-keyword-method-fr-lehrvideo-66e7bd28df36.mp4",
    "bytes": 1824559,
    "sha256": "66e7bd28df36c657f4951d4b6738ff89a662140039aa7b6aed1cf2011536ce71",
    "duration": 92.44,
    "cues": [
      {
        "start": 0.0,
        "end": 7.293875
      },
      {
        "start": 8.793875,
        "end": 18.122625
      },
      {
        "start": 19.622625,
        "end": 28.554375
      },
      {
        "start": 30.054375,
        "end": 33.2555
      },
      {
        "start": 34.7555,
        "end": 36.385959
      },
      {
        "start": 37.885959,
        "end": 40.683625
      },
      {
        "start": 42.183626,
        "end": 45.710501
      },
      {
        "start": 47.2105,
        "end": 50.765959
      },
      {
        "start": 52.265959,
        "end": 58.640042
      },
      {
        "start": 59.040042,
        "end": 69.726042
      },
      {
        "start": 71.226042,
        "end": 76.658876
      },
      {
        "start": 78.158875,
        "end": 89.112125
      }
    ],
    "recallBoundary": 78.108875,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "44b4e625534b8171464160075d73bfe93eda70310691c1f0fd4c97dc5670388f"
  },
  {
    "course": "keyword-method",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-keyword-method-fr-lehrvideo-d1e6f6e9e47f.mp4",
    "bytes": 1879453,
    "sha256": "d1e6f6e9e47f5b4ddf84f6790237243668ca841430a310cbf94b1d79f3fe3ade",
    "duration": 101.405,
    "cues": [
      {
        "start": 0.0,
        "end": 7.604833
      },
      {
        "start": 9.104833,
        "end": 18.7475
      },
      {
        "start": 20.2475,
        "end": 30.84825
      },
      {
        "start": 32.34825,
        "end": 36.167625
      },
      {
        "start": 37.667625,
        "end": 40.292208
      },
      {
        "start": 41.792208,
        "end": 44.97425
      },
      {
        "start": 46.47425,
        "end": 50.851458
      },
      {
        "start": 52.351458,
        "end": 56.409875
      },
      {
        "start": 57.909875,
        "end": 64.360292
      },
      {
        "start": 64.760292,
        "end": 76.159583
      },
      {
        "start": 77.659583,
        "end": 83.9505
      },
      {
        "start": 85.4505,
        "end": 98.084875
      }
    ],
    "recallBoundary": 85.4005,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "3848b14c54539b425988ebfdd4ecf589395df3dfe169b82f3b60f7ac95863a88"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-long-words-de-lehrvideo-308830fcd29e.mp4",
    "bytes": 2079395,
    "sha256": "308830fcd29eedc148685c96a0aeb889d58175ea9c600a32a8d8f3d6354fdfa3",
    "duration": 91.52,
    "cues": [
      {
        "start": 0.0,
        "end": 5.55
      },
      {
        "start": 5.85,
        "end": 13.21
      },
      {
        "start": 13.51,
        "end": 23.67
      },
      {
        "start": 23.97,
        "end": 26.53
      },
      {
        "start": 26.83,
        "end": 30.43
      },
      {
        "start": 30.73,
        "end": 34.57
      },
      {
        "start": 34.87,
        "end": 41.910042
      },
      {
        "start": 42.210042,
        "end": 46.370042
      },
      {
        "start": 46.670042,
        "end": 53.230042
      },
      {
        "start": 53.530042,
        "end": 55.450042
      },
      {
        "start": 55.750042,
        "end": 69.990042
      },
      {
        "start": 70.290042,
        "end": 77.410083
      },
      {
        "start": 77.710083,
        "end": 88.190083
      }
    ],
    "recallBoundary": 77.660083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "bdb673186ab0c7f79f1f2b5f1dfb016b44b58434894bebc6b6105bbce925bd45"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-long-words-de-lehrvideo-7ad53f132959.mp4",
    "bytes": 2105621,
    "sha256": "7ad53f132959ffa9188a01421676f6da1d2bf4a994fe1c296e6fbc1bba51c818",
    "duration": 94.92,
    "cues": [
      {
        "start": 0.0,
        "end": 5.120042
      },
      {
        "start": 5.420042,
        "end": 12.700083
      },
      {
        "start": 13.000083,
        "end": 23.400083
      },
      {
        "start": 23.700083,
        "end": 26.180083
      },
      {
        "start": 26.480083,
        "end": 30.400083
      },
      {
        "start": 30.700083,
        "end": 34.860083
      },
      {
        "start": 35.160083,
        "end": 42.760083
      },
      {
        "start": 43.060083,
        "end": 47.220083
      },
      {
        "start": 47.520083,
        "end": 55.120083
      },
      {
        "start": 55.420083,
        "end": 57.340083
      },
      {
        "start": 57.640083,
        "end": 72.120083
      },
      {
        "start": 72.420083,
        "end": 80.180083
      },
      {
        "start": 80.480083,
        "end": 91.600083
      }
    ],
    "recallBoundary": 80.430083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "4b8a73dc89331b08d8fc6845bcb5522226e926946511c872a9e298da9b7e8277"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-long-words-de-lehrvideo-71ec8fbe882c.mp4",
    "bytes": 2171923,
    "sha256": "71ec8fbe882cc06027c1aaa0e778f7f9f26d75120d2b775981b379795d151053",
    "duration": 95.24,
    "cues": [
      {
        "start": 0.0,
        "end": 6.309708
      },
      {
        "start": 6.609708,
        "end": 14.172292
      },
      {
        "start": 14.472292,
        "end": 24.988292
      },
      {
        "start": 25.288292,
        "end": 27.989167
      },
      {
        "start": 28.289167,
        "end": 31.945292
      },
      {
        "start": 32.245292,
        "end": 35.821792
      },
      {
        "start": 36.121792,
        "end": 43.445
      },
      {
        "start": 43.745,
        "end": 48.277375
      },
      {
        "start": 48.577375,
        "end": 55.501708
      },
      {
        "start": 55.801708,
        "end": 57.627667
      },
      {
        "start": 57.927667,
        "end": 73.076667
      },
      {
        "start": 73.376667,
        "end": 80.699875
      },
      {
        "start": 80.999875,
        "end": 91.915167
      }
    ],
    "recallBoundary": 80.949875,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f22e7330962e4cd643fcb59d650491598bf756de1600861dd39e7a3de7720d66"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-long-words-en-lehrvideo-35ed7438e80b.mp4",
    "bytes": 1834492,
    "sha256": "35ed7438e80b3bf2f8269feb6ead5846751f2bcd18db7dfea90efc497b01b215",
    "duration": 89.6,
    "cues": [
      {
        "start": 0.0,
        "end": 5.59
      },
      {
        "start": 6.14,
        "end": 13.34
      },
      {
        "start": 13.69,
        "end": 23.29
      },
      {
        "start": 23.64,
        "end": 26.04
      },
      {
        "start": 26.39,
        "end": 29.99
      },
      {
        "start": 30.34,
        "end": 33.54
      },
      {
        "start": 33.89,
        "end": 41.49
      },
      {
        "start": 41.84,
        "end": 45.6
      },
      {
        "start": 45.95,
        "end": 52.27
      },
      {
        "start": 52.62,
        "end": 54.22
      },
      {
        "start": 54.57,
        "end": 69.73
      },
      {
        "start": 70.08,
        "end": 75.92
      },
      {
        "start": 76.27,
        "end": 86.27
      }
    ],
    "recallBoundary": 76.22,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "14fad3345f1997dd1bc64316064efaa0ab9cbdd830890f53211d4a7fcedd5143"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-long-words-en-lehrvideo-28237e87cc50.mp4",
    "bytes": 1845266,
    "sha256": "28237e87cc5089f100afb74eb1c29337c2620423cf3e09d7309d894403998575",
    "duration": 89.52,
    "cues": [
      {
        "start": 0.0,
        "end": 5.577143
      },
      {
        "start": 6.127166,
        "end": 13.325351
      },
      {
        "start": 13.675329,
        "end": 23.26517
      },
      {
        "start": 23.615147,
        "end": 26.006803
      },
      {
        "start": 26.35678,
        "end": 29.955873
      },
      {
        "start": 30.30585,
        "end": 33.498594
      },
      {
        "start": 33.848571,
        "end": 41.441497
      },
      {
        "start": 41.791474,
        "end": 45.541497
      },
      {
        "start": 45.891474,
        "end": 52.207302
      },
      {
        "start": 52.557279,
        "end": 54.147846
      },
      {
        "start": 54.497823,
        "end": 69.648844
      },
      {
        "start": 69.998821,
        "end": 75.838639
      },
      {
        "start": 76.188617,
        "end": 86.184807
      }
    ],
    "recallBoundary": 76.138617,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "5a7b9d6c7c81a91f61d3debb74b224743066122bac1f8559a00802a3ed31dc80"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-long-words-en-lehrvideo-c85e91837bc8.mp4",
    "bytes": 1752624,
    "sha256": "c85e91837bc8adbbe66071d44286fbe9f71e92bc4fc4846b3cae0ad4ccb77ccc",
    "duration": 82.84,
    "cues": [
      {
        "start": 0.0,
        "end": 5.59
      },
      {
        "start": 6.14,
        "end": 13.18
      },
      {
        "start": 13.53,
        "end": 22.65
      },
      {
        "start": 23.0,
        "end": 25.56
      },
      {
        "start": 25.91,
        "end": 29.59
      },
      {
        "start": 29.94,
        "end": 33.14
      },
      {
        "start": 33.49,
        "end": 40.13
      },
      {
        "start": 40.48,
        "end": 44.08
      },
      {
        "start": 44.43,
        "end": 49.63
      },
      {
        "start": 49.98,
        "end": 51.5
      },
      {
        "start": 51.85,
        "end": 64.25
      },
      {
        "start": 64.6,
        "end": 70.04
      },
      {
        "start": 70.39,
        "end": 79.51
      }
    ],
    "recallBoundary": 70.34,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "30a2fbe9b42fac027731beb71194445f690e6b92154145bddbd269162c2fe209"
  },
  {
    "course": "long-words",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-long-words-fr-lehrvideo-9618f470600c.mp4",
    "bytes": 2020853,
    "sha256": "9618f470600cdf5e4de4237c245114fb99dc192dd742df7ac4b2d87df970a517",
    "duration": 99.163,
    "cues": [
      {
        "start": 0.0,
        "end": 6.493833
      },
      {
        "start": 6.513833,
        "end": 14.756875
      },
      {
        "start": 16.256875,
        "end": 28.21925
      },
      {
        "start": 29.71925,
        "end": 31.306
      },
      {
        "start": 32.806,
        "end": 35.175333
      },
      {
        "start": 35.695333,
        "end": 38.517166
      },
      {
        "start": 40.017167,
        "end": 46.453834
      },
      {
        "start": 47.953833,
        "end": 50.802958
      },
      {
        "start": 52.302958,
        "end": 57.351083
      },
      {
        "start": 58.851083,
        "end": 60.60575
      },
      {
        "start": 62.10575,
        "end": 78.792041
      },
      {
        "start": 80.292042,
        "end": 85.819417
      },
      {
        "start": 87.319417,
        "end": 95.843
      }
    ],
    "recallBoundary": 87.269417,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "2de8e978df12f304696c8f6951dbf56c6e492cb67224fe58439f953fa4d7e9d5"
  },
  {
    "course": "long-words",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-long-words-fr-lehrvideo-82746604ff35.mp4",
    "bytes": 2073422,
    "sha256": "82746604ff355e0aee4e8f394275cb7ce4bfe8a631eaf35e263c20c4916f7be6",
    "duration": 107.733,
    "cues": [
      {
        "start": 0.0,
        "end": 5.931208
      },
      {
        "start": 5.951208,
        "end": 13.678208
      },
      {
        "start": 15.178208,
        "end": 27.136542
      },
      {
        "start": 28.636542,
        "end": 31.022292
      },
      {
        "start": 32.522292,
        "end": 35.943292
      },
      {
        "start": 36.463292,
        "end": 40.043625
      },
      {
        "start": 41.543625,
        "end": 49.03125
      },
      {
        "start": 50.53125,
        "end": 53.95225
      },
      {
        "start": 55.45225,
        "end": 61.583625
      },
      {
        "start": 63.083625,
        "end": 65.38975
      },
      {
        "start": 66.88975,
        "end": 85.319708
      },
      {
        "start": 86.819708,
        "end": 93.270125
      },
      {
        "start": 94.770125,
        "end": 104.412792
      }
    ],
    "recallBoundary": 94.720125,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ace35f3c0c355fa5f4aebb583e430e8f390b4216a3c431fde3ace0be6ee888dd"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-meaningful-groups-de-lehrvideo-74c21ce861a0.mp4",
    "bytes": 2283606,
    "sha256": "74c21ce861a0af5abb9ca0253e57ecd039919d52b7cb6a52311d8cfad44ced2f",
    "duration": 110.12,
    "cues": [
      {
        "start": 0.0,
        "end": 5.79
      },
      {
        "start": 6.09,
        "end": 16.49
      },
      {
        "start": 16.79,
        "end": 30.820083
      },
      {
        "start": 31.120083,
        "end": 36.480083
      },
      {
        "start": 36.780083,
        "end": 41.100083
      },
      {
        "start": 41.400083,
        "end": 46.360083
      },
      {
        "start": 46.660083,
        "end": 50.980083
      },
      {
        "start": 51.280083,
        "end": 55.760083
      },
      {
        "start": 56.060083,
        "end": 61.500083
      },
      {
        "start": 61.800083,
        "end": 67.320083
      },
      {
        "start": 67.620083,
        "end": 86.180083
      },
      {
        "start": 86.480083,
        "end": 93.920083
      },
      {
        "start": 94.220083,
        "end": 106.780083
      }
    ],
    "recallBoundary": 94.170083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "3593f5e7e5bc8939f2fbb975a285f8979fdb7c59003e227182b13f5ebfcca658"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-meaningful-groups-de-lehrvideo-5db028e188f9.mp4",
    "bytes": 2270594,
    "sha256": "5db028e188f9beb57a532383fe5f6b65b4e4e4022f98dc70448c471b5bf784b6",
    "duration": 111.4,
    "cues": [
      {
        "start": 0.0,
        "end": 5.6
      },
      {
        "start": 5.9,
        "end": 17.1
      },
      {
        "start": 17.4,
        "end": 31.32
      },
      {
        "start": 31.62,
        "end": 36.98
      },
      {
        "start": 37.28,
        "end": 41.76
      },
      {
        "start": 42.06,
        "end": 46.94
      },
      {
        "start": 47.24,
        "end": 50.92
      },
      {
        "start": 51.22,
        "end": 56.34
      },
      {
        "start": 56.64,
        "end": 62.48
      },
      {
        "start": 62.78,
        "end": 68.86
      },
      {
        "start": 69.16,
        "end": 87.32
      },
      {
        "start": 87.62,
        "end": 95.14
      },
      {
        "start": 95.44,
        "end": 108.08
      }
    ],
    "recallBoundary": 95.39,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "48b8f09f24657cfb08863183841802de1d81ff60537bfb2f009d684d9f9aa36f"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-meaningful-groups-de-lehrvideo-d1d1709e04a2.mp4",
    "bytes": 2269194,
    "sha256": "d1d1709e04a29ef72e74703e95b8478ce64b09cb259759c459e6f5fb049e2b2c",
    "duration": 107.684,
    "cues": [
      {
        "start": 0.0,
        "end": 5.9115
      },
      {
        "start": 6.2115,
        "end": 16.7275
      },
      {
        "start": 17.0275,
        "end": 31.21775
      },
      {
        "start": 31.51775,
        "end": 36.687708
      },
      {
        "start": 36.987708,
        "end": 40.88275
      },
      {
        "start": 41.18275,
        "end": 46.352708
      },
      {
        "start": 46.652708,
        "end": 49.910708
      },
      {
        "start": 50.210708,
        "end": 54.822792
      },
      {
        "start": 55.122792,
        "end": 60.531917
      },
      {
        "start": 60.831917,
        "end": 66.001875
      },
      {
        "start": 66.301875,
        "end": 83.129
      },
      {
        "start": 83.429,
        "end": 90.592667
      },
      {
        "start": 90.892667,
        "end": 104.363875
      }
    ],
    "recallBoundary": 90.842667,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "109edec449d6d0c4e02d448c46a411d028738f2e2d069d51634905f94509c485"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-meaningful-groups-en-lehrvideo-c3706679c0a9.mp4",
    "bytes": 2083692,
    "sha256": "c3706679c0a9ab076ad9b20a9dd5d5c482186c8e64d382cbb3c3201c4986a26b",
    "duration": 100.76,
    "cues": [
      {
        "start": 0.0,
        "end": 5.51
      },
      {
        "start": 6.06,
        "end": 15.58
      },
      {
        "start": 15.93,
        "end": 27.53
      },
      {
        "start": 27.88,
        "end": 32.36
      },
      {
        "start": 32.71,
        "end": 35.51
      },
      {
        "start": 35.86,
        "end": 39.14
      },
      {
        "start": 39.49,
        "end": 42.45
      },
      {
        "start": 42.8,
        "end": 47.2
      },
      {
        "start": 47.55,
        "end": 52.43
      },
      {
        "start": 52.78,
        "end": 60.62
      },
      {
        "start": 60.97,
        "end": 79.37
      },
      {
        "start": 79.72,
        "end": 86.6
      },
      {
        "start": 86.95,
        "end": 97.43
      }
    ],
    "recallBoundary": 86.9,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e808338ce0f14fb667d0bfa3cbe85f729dd1fd18ee3fc4d94ca37d085f864baf"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-meaningful-groups-en-lehrvideo-ac21244eb6d4.mp4",
    "bytes": 2095146,
    "sha256": "ac21244eb6d4b6ecd2493bf5e0c8909557f5bfc313dd07d1ceeac3396585c247",
    "duration": 100.65,
    "cues": [
      {
        "start": 0.0,
        "end": 5.495873
      },
      {
        "start": 6.045896,
        "end": 15.554467
      },
      {
        "start": 15.904444,
        "end": 27.502812
      },
      {
        "start": 27.852789,
        "end": 32.32263
      },
      {
        "start": 32.672608,
        "end": 35.470612
      },
      {
        "start": 35.82059,
        "end": 39.094603
      },
      {
        "start": 39.44458,
        "end": 42.393515
      },
      {
        "start": 42.743492,
        "end": 47.132063
      },
      {
        "start": 47.482041,
        "end": 52.358231
      },
      {
        "start": 52.708209,
        "end": 60.544943
      },
      {
        "start": 60.894921,
        "end": 79.285125
      },
      {
        "start": 79.635102,
        "end": 86.508209
      },
      {
        "start": 86.858186,
        "end": 97.330385
      }
    ],
    "recallBoundary": 86.808186,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "1b4d803fc74cd60728ede88d8027be462a98ffff3e47634392414ef9ebf318cd"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-meaningful-groups-en-lehrvideo-e19bba1de8fb.mp4",
    "bytes": 1996805,
    "sha256": "e19bba1de8fbc1b154bc28640d1a50bfe93984af9c08fc7702c0e64396c556d3",
    "duration": 96.12,
    "cues": [
      {
        "start": 0.0,
        "end": 5.67
      },
      {
        "start": 6.22,
        "end": 15.82
      },
      {
        "start": 16.17,
        "end": 28.09
      },
      {
        "start": 28.44,
        "end": 32.44
      },
      {
        "start": 32.79,
        "end": 35.91
      },
      {
        "start": 36.26,
        "end": 39.78
      },
      {
        "start": 40.13,
        "end": 43.09
      },
      {
        "start": 43.44,
        "end": 47.76
      },
      {
        "start": 48.11,
        "end": 52.27
      },
      {
        "start": 52.62,
        "end": 58.78
      },
      {
        "start": 59.13,
        "end": 74.97
      },
      {
        "start": 75.32,
        "end": 82.44
      },
      {
        "start": 82.79,
        "end": 92.79
      }
    ],
    "recallBoundary": 82.74,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "b4993eed32359534d96669c29bff1f9b6b75a232b4be523a7fb54eb5b1a5a011"
  },
  {
    "course": "meaningful-groups",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-meaningful-groups-fr-lehrvideo-6f72753b4e4c.mp4",
    "bytes": 2061247,
    "sha256": "6f72753b4e4c983cd56a2a0f5d023c9cb3a80f311aaf94b87369808c9f710da7",
    "duration": 103.526,
    "cues": [
      {
        "start": 0.0,
        "end": 6.653833
      },
      {
        "start": 8.153833,
        "end": 16.425791
      },
      {
        "start": 17.925791,
        "end": 27.862458
      },
      {
        "start": 29.362458,
        "end": 32.812166
      },
      {
        "start": 34.312167,
        "end": 36.626417
      },
      {
        "start": 38.126416,
        "end": 40.914333
      },
      {
        "start": 42.414333,
        "end": 44.639125
      },
      {
        "start": 46.139125,
        "end": 50.734375
      },
      {
        "start": 52.234374,
        "end": 55.896333
      },
      {
        "start": 57.396333,
        "end": 66.334042
      },
      {
        "start": 67.834042,
        "end": 82.184708
      },
      {
        "start": 83.684708,
        "end": 89.923374
      },
      {
        "start": 91.423375,
        "end": 100.205958
      }
    ],
    "recallBoundary": 91.373375,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "1d9d44b1dade6cb9f3874ec4986f296db2e61b3b841622930b7ab5f6d627f5bf"
  },
  {
    "course": "meaningful-groups",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-meaningful-groups-fr-lehrvideo-c1cbc3a4affb.mp4",
    "bytes": 2111086,
    "sha256": "c1cbc3a4affbc99a7614fbd2f31eae0105a2a925d478ac8205d30de7e1e516d0",
    "duration": 112.975,
    "cues": [
      {
        "start": 0.0,
        "end": 6.249875
      },
      {
        "start": 7.749875,
        "end": 15.955708
      },
      {
        "start": 17.455708,
        "end": 28.695292
      },
      {
        "start": 30.195292,
        "end": 34.014667
      },
      {
        "start": 35.514667,
        "end": 38.935667
      },
      {
        "start": 40.435667,
        "end": 44.255042
      },
      {
        "start": 45.755042,
        "end": 48.698167
      },
      {
        "start": 50.198167,
        "end": 55.6915
      },
      {
        "start": 57.1915,
        "end": 61.807833
      },
      {
        "start": 63.307833,
        "end": 71.91275
      },
      {
        "start": 73.41275,
        "end": 89.045833
      },
      {
        "start": 90.545833,
        "end": 98.432417
      },
      {
        "start": 99.932417,
        "end": 109.654917
      }
    ],
    "recallBoundary": 99.882417,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "61e7ac8472a364d7f66f641e6e1d81516124386f708b8aa349481f8ef41b3bb3"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-method-of-loci-de-lehrvideo-76ad2c8a345f.mp4",
    "bytes": 2147509,
    "sha256": "76ad2c8a345fcb66b74fcf1377b377fd59764235f34eec7140f4cf1855f766d5",
    "duration": 93.88,
    "cues": [
      {
        "start": 0.0,
        "end": 6.35
      },
      {
        "start": 6.65,
        "end": 15.45
      },
      {
        "start": 15.75,
        "end": 26.87
      },
      {
        "start": 27.17,
        "end": 30.77
      },
      {
        "start": 31.07,
        "end": 36.03
      },
      {
        "start": 36.33,
        "end": 41.37
      },
      {
        "start": 41.67,
        "end": 45.99
      },
      {
        "start": 46.29,
        "end": 50.77
      },
      {
        "start": 51.07,
        "end": 58.85
      },
      {
        "start": 59.15,
        "end": 73.31
      },
      {
        "start": 73.61,
        "end": 79.29
      },
      {
        "start": 79.59,
        "end": 90.55
      }
    ],
    "recallBoundary": 79.54,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "3291ffdbb91d06949511a4473646af82036a0821deae82b517847f0fdc4ab3a6"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-method-of-loci-de-lehrvideo-aa65b13a75fa.mp4",
    "bytes": 2156179,
    "sha256": "aa65b13a75fa92373d56c68199868c8791c9df4a9659cb924e4df3d29042be5e",
    "duration": 96.48,
    "cues": [
      {
        "start": 0.0,
        "end": 5.92
      },
      {
        "start": 6.22,
        "end": 16.14
      },
      {
        "start": 16.44,
        "end": 27.96
      },
      {
        "start": 28.26,
        "end": 32.34
      },
      {
        "start": 32.64,
        "end": 38.080042
      },
      {
        "start": 38.380042,
        "end": 43.660042
      },
      {
        "start": 43.960042,
        "end": 47.800042
      },
      {
        "start": 48.100042,
        "end": 53.620042
      },
      {
        "start": 53.920042,
        "end": 61.860042
      },
      {
        "start": 62.160042,
        "end": 75.840042
      },
      {
        "start": 76.140042,
        "end": 81.500042
      },
      {
        "start": 81.800042,
        "end": 93.160042
      }
    ],
    "recallBoundary": 81.750042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e8289a003419c56b7aa541ad8aca8c5bd9ba5e1b1ba14adf096d896c2d788795"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-method-of-loci-de-lehrvideo-132235ee8894.mp4",
    "bytes": 2195019,
    "sha256": "132235ee8894c1bca7bbf24522e29fca86e53221760043e31d272d5063badd63",
    "duration": 95.738,
    "cues": [
      {
        "start": 0.0,
        "end": 6.07075
      },
      {
        "start": 6.37075,
        "end": 16.327833
      },
      {
        "start": 16.627833,
        "end": 27.46325
      },
      {
        "start": 27.76325,
        "end": 31.578667
      },
      {
        "start": 31.878667,
        "end": 36.8095
      },
      {
        "start": 37.1095,
        "end": 43.236208
      },
      {
        "start": 43.536208,
        "end": 47.590583
      },
      {
        "start": 47.890583,
        "end": 52.741708
      },
      {
        "start": 53.041708,
        "end": 59.726708
      },
      {
        "start": 60.026708,
        "end": 74.456625
      },
      {
        "start": 74.756625,
        "end": 80.723875
      },
      {
        "start": 81.023875,
        "end": 92.418333
      }
    ],
    "recallBoundary": 80.973875,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "85d4d81b0914decc6dfec53f942f87d77740f97123d45c0849c2316b59409770"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-method-of-loci-en-lehrvideo-2488f59e0525.mp4",
    "bytes": 1977119,
    "sha256": "2488f59e0525408da3d06b3047ac1a655d95ad47f5a87e3035fcfffa1f573e3b",
    "duration": 86.96,
    "cues": [
      {
        "start": 0.0,
        "end": 6.23
      },
      {
        "start": 6.78,
        "end": 16.22
      },
      {
        "start": 16.57,
        "end": 26.01
      },
      {
        "start": 26.36,
        "end": 29.64
      },
      {
        "start": 29.99,
        "end": 33.59
      },
      {
        "start": 33.94,
        "end": 38.42
      },
      {
        "start": 38.77,
        "end": 41.73
      },
      {
        "start": 42.08,
        "end": 46.32
      },
      {
        "start": 46.67,
        "end": 54.67
      },
      {
        "start": 55.02,
        "end": 67.9
      },
      {
        "start": 68.25,
        "end": 73.77
      },
      {
        "start": 74.12,
        "end": 83.64
      }
    ],
    "recallBoundary": 74.07,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "0f7a94213dead982c1e1486cab16c289afd289a26fea4dfca4592464451764ff"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-method-of-loci-en-lehrvideo-9dfc6999a528.mp4",
    "bytes": 1991988,
    "sha256": "9dfc6999a5285db69d789df97280596b6387ef9dca5f09a784d60e089c754035",
    "duration": 86.891,
    "cues": [
      {
        "start": 0.0,
        "end": 6.215692
      },
      {
        "start": 6.765714,
        "end": 16.204626
      },
      {
        "start": 16.554603,
        "end": 25.993515
      },
      {
        "start": 26.343492,
        "end": 29.617506
      },
      {
        "start": 29.967483,
        "end": 33.566576
      },
      {
        "start": 33.916553,
        "end": 38.386395
      },
      {
        "start": 38.736372,
        "end": 41.685306
      },
      {
        "start": 42.035283,
        "end": 46.272925
      },
      {
        "start": 46.622902,
        "end": 54.622177
      },
      {
        "start": 54.972154,
        "end": 67.847619
      },
      {
        "start": 68.197596,
        "end": 73.712336
      },
      {
        "start": 74.062313,
        "end": 83.570884
      }
    ],
    "recallBoundary": 74.012313,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "b20c15e753e97d9c828d58d1876dac2cd9ff6f9efec2756dced007f45914d826"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-method-of-loci-en-lehrvideo-b7067c41ef78.mp4",
    "bytes": 1873131,
    "sha256": "b7067c41ef7865b01996c5f257850bb7be7d6bab5b44b46d741f52982099d4f7",
    "duration": 82.72,
    "cues": [
      {
        "start": 0.0,
        "end": 6.07
      },
      {
        "start": 6.62,
        "end": 16.38
      },
      {
        "start": 16.73,
        "end": 26.33
      },
      {
        "start": 26.68,
        "end": 29.8
      },
      {
        "start": 30.15,
        "end": 33.83
      },
      {
        "start": 34.18,
        "end": 38.18
      },
      {
        "start": 38.53,
        "end": 41.49
      },
      {
        "start": 41.84,
        "end": 46.08
      },
      {
        "start": 46.43,
        "end": 52.75
      },
      {
        "start": 53.1,
        "end": 64.46
      },
      {
        "start": 64.81,
        "end": 70.09
      },
      {
        "start": 70.44,
        "end": 79.4
      }
    ],
    "recallBoundary": 70.39,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "9e0d7295e849733750aa81cc29eb956e5d34e902a835991f875059b775e9208e"
  },
  {
    "course": "method-of-loci",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-method-of-loci-fr-lehrvideo-59f5b1bb2ff7.mp4",
    "bytes": 2022057,
    "sha256": "59f5b1bb2ff75dd5d4e17eeecc481ad3d11818d57005de5eb2fff938b10cec81",
    "duration": 91.44,
    "cues": [
      {
        "start": 0.0,
        "end": 7.453875
      },
      {
        "start": 8.453875,
        "end": 17.458125
      },
      {
        "start": 18.958125,
        "end": 28.0705
      },
      {
        "start": 29.5705,
        "end": 32.216292
      },
      {
        "start": 33.716292,
        "end": 37.17225
      },
      {
        "start": 38.67225,
        "end": 41.616208
      },
      {
        "start": 43.116208,
        "end": 45.187875
      },
      {
        "start": 46.687875,
        "end": 52.770666
      },
      {
        "start": 54.270667,
        "end": 60.886375
      },
      {
        "start": 61.306375,
        "end": 72.620375
      },
      {
        "start": 74.120375,
        "end": 77.863583
      },
      {
        "start": 79.363583,
        "end": 88.119875
      }
    ],
    "recallBoundary": 79.313583,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "73ef82b88ccc28d19abdb5644d6cfcd845f537b12ee719f5120162dfd7a7c2db"
  },
  {
    "course": "method-of-loci",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-method-of-loci-fr-lehrvideo-b287a9bb1063.mp4",
    "bytes": 2156248,
    "sha256": "b287a9bb1063cc937540ffb371629119802db36b343ad38ec3c638060e2132a1",
    "duration": 105.649,
    "cues": [
      {
        "start": 0.0,
        "end": 6.7855
      },
      {
        "start": 7.7855,
        "end": 17.508
      },
      {
        "start": 19.008,
        "end": 29.049833
      },
      {
        "start": 30.549833,
        "end": 34.369208
      },
      {
        "start": 35.869208,
        "end": 41.442292
      },
      {
        "start": 42.942292,
        "end": 47.558625
      },
      {
        "start": 49.058625,
        "end": 52.161
      },
      {
        "start": 53.661,
        "end": 60.590083
      },
      {
        "start": 62.090083,
        "end": 69.577708
      },
      {
        "start": 69.997708,
        "end": 83.393792
      },
      {
        "start": 84.893792,
        "end": 89.589833
      },
      {
        "start": 91.089833,
        "end": 102.329417
      }
    ],
    "recallBoundary": 91.039833,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "bf1b025661ff6742a249e106eaa28b3f7c46b284a7a863c00cc955ca8406245f"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-number-images-de-lehrvideo-915b24c256db.mp4",
    "bytes": 1863587,
    "sha256": "915b24c256dbbbf1dd40dab3d04a5eef9dc6b26743257d20599860e0374a7020",
    "duration": 93.81,
    "cues": [
      {
        "start": 0.0,
        "end": 5.87
      },
      {
        "start": 6.17,
        "end": 16.25
      },
      {
        "start": 16.55,
        "end": 29.03
      },
      {
        "start": 29.33,
        "end": 32.61
      },
      {
        "start": 32.91,
        "end": 35.55
      },
      {
        "start": 35.85,
        "end": 39.37
      },
      {
        "start": 39.67,
        "end": 44.63
      },
      {
        "start": 44.93,
        "end": 49.17
      },
      {
        "start": 49.47,
        "end": 57.33
      },
      {
        "start": 57.63,
        "end": 73.41
      },
      {
        "start": 73.71,
        "end": 78.83
      },
      {
        "start": 79.13,
        "end": 90.49
      }
    ],
    "recallBoundary": 79.08,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "91b29802fd9d89b38269bac70154f6427060116c177522b1d74dcc4fc65a48d4"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-number-images-de-lehrvideo-8c1a634f580d.mp4",
    "bytes": 1831345,
    "sha256": "8c1a634f580df075203ce0b72acc58dbe06df746db07a3c9f5103fa1e7210d0e",
    "duration": 94.82,
    "cues": [
      {
        "start": 0.0,
        "end": 5.68
      },
      {
        "start": 5.98,
        "end": 16.3
      },
      {
        "start": 16.6,
        "end": 29.8
      },
      {
        "start": 30.1,
        "end": 33.62
      },
      {
        "start": 33.92,
        "end": 36.8
      },
      {
        "start": 37.1,
        "end": 40.46
      },
      {
        "start": 40.76,
        "end": 46.12
      },
      {
        "start": 46.42,
        "end": 50.42
      },
      {
        "start": 50.72,
        "end": 58.42
      },
      {
        "start": 58.72,
        "end": 72.9
      },
      {
        "start": 73.2,
        "end": 79.2
      },
      {
        "start": 79.5,
        "end": 91.5
      }
    ],
    "recallBoundary": 79.45,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "2f20641cb0119b68e7440707fddc9bf4574377c1a0b95cd2b8ca43cff80bc5c2"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-number-images-de-lehrvideo-186d7ba987c6.mp4",
    "bytes": 1787415,
    "sha256": "186d7ba987c6190a3560dd858bea673ceb276327d02a8df9d950424aacbb4149",
    "duration": 88.406,
    "cues": [
      {
        "start": 0.0,
        "end": 5.75225
      },
      {
        "start": 6.05225,
        "end": 16.328708
      },
      {
        "start": 16.628708,
        "end": 28.981583
      },
      {
        "start": 29.281583,
        "end": 32.539583
      },
      {
        "start": 32.839583,
        "end": 35.540458
      },
      {
        "start": 35.840458,
        "end": 39.178083
      },
      {
        "start": 39.478083,
        "end": 44.249542
      },
      {
        "start": 44.549542,
        "end": 49.161625
      },
      {
        "start": 49.461625,
        "end": 55.747833
      },
      {
        "start": 56.047833,
        "end": 68.480583
      },
      {
        "start": 68.780583,
        "end": 74.03025
      },
      {
        "start": 74.33025,
        "end": 85.085833
      }
    ],
    "recallBoundary": 74.28025,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "0c2e772f805c83ec46c2eaddace00ae478d7ff4c8c4febfd767f736a8ba5b12e"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-number-images-en-lehrvideo-3bbdb62d6778.mp4",
    "bytes": 1644473,
    "sha256": "3bbdb62d677898ba6c17fb8a9f5ba2c054b7725ff32a4c4f6a427cda0a22ae6e",
    "duration": 84.88,
    "cues": [
      {
        "start": 0.0,
        "end": 5.83
      },
      {
        "start": 6.38,
        "end": 14.38
      },
      {
        "start": 14.73,
        "end": 26.57
      },
      {
        "start": 26.92,
        "end": 29.8
      },
      {
        "start": 30.15,
        "end": 32.71
      },
      {
        "start": 33.06,
        "end": 35.54
      },
      {
        "start": 35.89,
        "end": 41.17
      },
      {
        "start": 41.52,
        "end": 45.52
      },
      {
        "start": 45.87,
        "end": 53.63
      },
      {
        "start": 53.98,
        "end": 65.5
      },
      {
        "start": 65.85,
        "end": 71.61
      },
      {
        "start": 71.96,
        "end": 81.56
      }
    ],
    "recallBoundary": 71.91,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "8e6ece3c83d93a44ffd7ac9c6fcd844a5048c9fdc27976c0d612a97469799f64"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-number-images-en-lehrvideo-78721aec2f62.mp4",
    "bytes": 1664818,
    "sha256": "78721aec2f62242255e8a5be02e9b9b42a2fc07933b4e22662eb34a4e3a4f1d4",
    "duration": 84.813,
    "cues": [
      {
        "start": 0.0,
        "end": 5.820952
      },
      {
        "start": 6.370975,
        "end": 14.370249
      },
      {
        "start": 14.720227,
        "end": 26.550794
      },
      {
        "start": 26.900771,
        "end": 29.780045
      },
      {
        "start": 30.130023,
        "end": 32.684218
      },
      {
        "start": 33.034195,
        "end": 35.50712
      },
      {
        "start": 35.857098,
        "end": 41.128027
      },
      {
        "start": 41.478005,
        "end": 45.471837
      },
      {
        "start": 45.821814,
        "end": 53.577279
      },
      {
        "start": 53.927256,
        "end": 65.444354
      },
      {
        "start": 65.794331,
        "end": 71.55288
      },
      {
        "start": 71.902857,
        "end": 81.492698
      }
    ],
    "recallBoundary": 71.852857,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "ff7d88938de444c1bb3d51dc688d6b4d3e90542eeeb19bc79328ed07b4fe21c5"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-number-images-en-lehrvideo-8cd65a770bc2.mp4",
    "bytes": 1619764,
    "sha256": "8cd65a770bc2af0d3c8160cca4e424f2de160b55bb1531a96d67b7c658a6a603",
    "duration": 82.64,
    "cues": [
      {
        "start": 0.0,
        "end": 5.59
      },
      {
        "start": 6.14,
        "end": 14.3
      },
      {
        "start": 14.65,
        "end": 26.01
      },
      {
        "start": 26.36,
        "end": 29.4
      },
      {
        "start": 29.75,
        "end": 32.39
      },
      {
        "start": 32.74,
        "end": 35.38
      },
      {
        "start": 35.73,
        "end": 40.77
      },
      {
        "start": 41.12,
        "end": 45.36
      },
      {
        "start": 45.71,
        "end": 52.67
      },
      {
        "start": 53.02,
        "end": 63.42
      },
      {
        "start": 63.77,
        "end": 69.93
      },
      {
        "start": 70.28,
        "end": 79.32
      }
    ],
    "recallBoundary": 70.23,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "641a9bffddfc928cb18847d8e403346d11de993bde41d93bd62c43c92fd80186"
  },
  {
    "course": "number-images",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-number-images-fr-lehrvideo-3f3b337a69da.mp4",
    "bytes": 1861307,
    "sha256": "3f3b337a69da74051a56721110b1d63fb7c9d8f309fca6a2cafc30b195a2c7f5",
    "duration": 100.84,
    "cues": [
      {
        "start": 0.0,
        "end": 7.053833
      },
      {
        "start": 8.553833,
        "end": 15.716708
      },
      {
        "start": 17.216709,
        "end": 29.936334
      },
      {
        "start": 31.436333,
        "end": 34.505083
      },
      {
        "start": 36.005083,
        "end": 37.824291
      },
      {
        "start": 39.324292,
        "end": 41.398
      },
      {
        "start": 42.898,
        "end": 47.0505
      },
      {
        "start": 48.5505,
        "end": 51.705917
      },
      {
        "start": 53.205917,
        "end": 65.57825
      },
      {
        "start": 66.23825,
        "end": 81.119625
      },
      {
        "start": 82.619625,
        "end": 87.470959
      },
      {
        "start": 88.970958,
        "end": 97.515625
      }
    ],
    "recallBoundary": 88.920958,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "296996b784bd404b0e47994c32ac33b548b8dbca243e12b0b2d60f75514984e3"
  },
  {
    "course": "number-images",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-number-images-fr-lehrvideo-a0498fae9c88.mp4",
    "bytes": 1971517,
    "sha256": "a0498fae9c882ca8915d4268bf83acbcb3e3dfa7581b2610831edbd3442dc77f",
    "duration": 113.961,
    "cues": [
      {
        "start": 0.0,
        "end": 7.1265
      },
      {
        "start": 8.6265,
        "end": 17.710333
      },
      {
        "start": 19.210333,
        "end": 32.846083
      },
      {
        "start": 34.346083,
        "end": 38.245125
      },
      {
        "start": 39.745125,
        "end": 42.449333
      },
      {
        "start": 43.949333,
        "end": 46.573917
      },
      {
        "start": 48.073917,
        "end": 53.487542
      },
      {
        "start": 54.987542,
        "end": 59.285042
      },
      {
        "start": 60.785042,
        "end": 74.855167
      },
      {
        "start": 75.515167,
        "end": 91.627667
      },
      {
        "start": 93.127667,
        "end": 99.259042
      },
      {
        "start": 100.759042,
        "end": 110.641208
      }
    ],
    "recallBoundary": 100.709042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "9ce3b729c6cb33d145058fa5494a742b41a79849ab621f948d8cfab709855a86"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-self-explanation-de-lehrvideo-59f069d2c088.mp4",
    "bytes": 2241161,
    "sha256": "59f069d2c08858e264309868c39f26b4857c86d31a003e002be85610dbf997d1",
    "duration": 119.77,
    "cues": [
      {
        "start": 0.0,
        "end": 5.95
      },
      {
        "start": 6.25,
        "end": 16.97
      },
      {
        "start": 17.27,
        "end": 30.07
      },
      {
        "start": 30.37,
        "end": 33.89
      },
      {
        "start": 34.19,
        "end": 41.63
      },
      {
        "start": 41.93,
        "end": 45.53
      },
      {
        "start": 45.83,
        "end": 51.43
      },
      {
        "start": 51.73,
        "end": 56.21
      },
      {
        "start": 56.51,
        "end": 60.11
      },
      {
        "start": 60.41,
        "end": 78.27
      },
      {
        "start": 78.57,
        "end": 92.41
      },
      {
        "start": 92.71,
        "end": 101.91
      },
      {
        "start": 102.21,
        "end": 116.45
      }
    ],
    "recallBoundary": 102.16,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "c631b2fc88a2e7a73cd6f1f4c67a93ef3ea0cb5fec90e571b6ae32715af66bb2"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-self-explanation-de-lehrvideo-a2b55bb854e8.mp4",
    "bytes": 2206625,
    "sha256": "a2b55bb854e8fa366023f7a32a0034088438a0e50900137fee50f5dd4f06bc1e",
    "duration": 120.7,
    "cues": [
      {
        "start": 0.0,
        "end": 6.0
      },
      {
        "start": 6.3,
        "end": 16.62
      },
      {
        "start": 16.92,
        "end": 30.12
      },
      {
        "start": 30.42,
        "end": 34.58
      },
      {
        "start": 34.88,
        "end": 41.92
      },
      {
        "start": 42.22,
        "end": 46.14
      },
      {
        "start": 46.44,
        "end": 52.52
      },
      {
        "start": 52.82,
        "end": 57.46
      },
      {
        "start": 57.76,
        "end": 61.28
      },
      {
        "start": 61.58,
        "end": 78.08
      },
      {
        "start": 78.38,
        "end": 92.46
      },
      {
        "start": 92.76,
        "end": 102.52
      },
      {
        "start": 102.82,
        "end": 117.38
      }
    ],
    "recallBoundary": 102.77,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f25a1ca443893163899003f3d6da6f1d106bcfd1dfdd21af623b516e57422cc6"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-self-explanation-de-lehrvideo-67ebe396578d.mp4",
    "bytes": 2265206,
    "sha256": "67ebe396578d61f80d5df6883647113cfb53a896a05be3c7f663ed6dd8354163",
    "duration": 119.28,
    "cues": [
      {
        "start": 0.0,
        "end": 6.07075
      },
      {
        "start": 6.37075,
        "end": 16.647208
      },
      {
        "start": 16.947208,
        "end": 30.338542
      },
      {
        "start": 30.638542,
        "end": 34.294667
      },
      {
        "start": 34.594667,
        "end": 41.040417
      },
      {
        "start": 41.340417,
        "end": 44.439208
      },
      {
        "start": 44.739208,
        "end": 50.148333
      },
      {
        "start": 50.448333,
        "end": 54.582333
      },
      {
        "start": 54.882333,
        "end": 58.219958
      },
      {
        "start": 58.519958,
        "end": 75.666708
      },
      {
        "start": 75.966708,
        "end": 90.556417
      },
      {
        "start": 90.856417,
        "end": 100.8135
      },
      {
        "start": 101.1135,
        "end": 115.942917
      }
    ],
    "recallBoundary": 101.0635,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "69820cfe0c10aead5695715d87d04b679776779c392544627c93aaf7a9579ca6"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-self-explanation-en-lehrvideo-e15f4312d214.mp4",
    "bytes": 1964957,
    "sha256": "e15f4312d214ebdd9265c7d8f2d9c089e7ca20eb6af808551eef5cc86af20050",
    "duration": 103.56,
    "cues": [
      {
        "start": 0.0,
        "end": 5.75
      },
      {
        "start": 6.3,
        "end": 15.18
      },
      {
        "start": 15.53,
        "end": 26.65
      },
      {
        "start": 27.0,
        "end": 30.04
      },
      {
        "start": 30.39,
        "end": 35.91
      },
      {
        "start": 36.26,
        "end": 39.54
      },
      {
        "start": 39.89,
        "end": 45.09
      },
      {
        "start": 45.44,
        "end": 49.6
      },
      {
        "start": 49.95,
        "end": 53.23
      },
      {
        "start": 53.58,
        "end": 66.7
      },
      {
        "start": 67.05,
        "end": 79.77
      },
      {
        "start": 80.12,
        "end": 86.840042
      },
      {
        "start": 87.190042,
        "end": 100.230042
      }
    ],
    "recallBoundary": 87.140042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "c67b7748eddc23d7fcde21eb6fe17d7e485cdcadbfe0323543e8709b5d16ca8e"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-self-explanation-en-lehrvideo-9ecf52b0cf64.mp4",
    "bytes": 1990466,
    "sha256": "9ecf52b0cf64a1b2515b7ce471e4bdc2fcbcb0460e01b0f2c7586a2a82f9b658",
    "duration": 103.46,
    "cues": [
      {
        "start": 0.0,
        "end": 5.739683
      },
      {
        "start": 6.289705,
        "end": 15.159728
      },
      {
        "start": 15.509705,
        "end": 26.620454
      },
      {
        "start": 26.970431,
        "end": 30.000635
      },
      {
        "start": 30.350612,
        "end": 35.865351
      },
      {
        "start": 36.215329,
        "end": 39.489342
      },
      {
        "start": 39.83932,
        "end": 45.02898
      },
      {
        "start": 45.378957,
        "end": 49.535329
      },
      {
        "start": 49.885306,
        "end": 53.15932
      },
      {
        "start": 53.509297,
        "end": 66.628571
      },
      {
        "start": 66.978549,
        "end": 79.691474
      },
      {
        "start": 80.041451,
        "end": 86.752018
      },
      {
        "start": 87.101995,
        "end": 100.14
      }
    ],
    "recallBoundary": 87.051995,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "5b714dc8adf0b4568a0a5fd5d12ec3deb09ea0c929daf0adbd7bb2112bce3f94"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-self-explanation-en-lehrvideo-6c8f13af8801.mp4",
    "bytes": 1992129,
    "sha256": "6c8f13af880163efcab24cba6fb28812490ac12b2aa722b8a373072d36f50b6f",
    "duration": 104.36,
    "cues": [
      {
        "start": 0.0,
        "end": 6.23
      },
      {
        "start": 6.78,
        "end": 15.26
      },
      {
        "start": 15.61,
        "end": 27.13
      },
      {
        "start": 27.48,
        "end": 30.76
      },
      {
        "start": 31.11,
        "end": 36.71
      },
      {
        "start": 37.06,
        "end": 40.26
      },
      {
        "start": 40.61,
        "end": 45.41
      },
      {
        "start": 45.76,
        "end": 49.68
      },
      {
        "start": 50.03,
        "end": 53.31
      },
      {
        "start": 53.66,
        "end": 66.78
      },
      {
        "start": 67.13,
        "end": 79.93
      },
      {
        "start": 80.28,
        "end": 87.88
      },
      {
        "start": 88.23,
        "end": 101.03
      }
    ],
    "recallBoundary": 88.18,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "34678f63f5a8f23c0600574daef16de8a268a3fff5ec5f67c7f870d38717fbea"
  },
  {
    "course": "self-explanation",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-self-explanation-fr-lehrvideo-7905cd7ad0bd.mp4",
    "bytes": 2042579,
    "sha256": "7905cd7ad0bd18d3e8f1a429141dd992f7c0d92ab85495661e6c8bafc115d04f",
    "duration": 111.34,
    "cues": [
      {
        "start": 0.0,
        "end": 6.973833
      },
      {
        "start": 7.933833,
        "end": 16.498
      },
      {
        "start": 17.998,
        "end": 30.176708
      },
      {
        "start": 31.676709,
        "end": 33.894209
      },
      {
        "start": 35.394208,
        "end": 40.410416
      },
      {
        "start": 41.910417,
        "end": 45.468584
      },
      {
        "start": 46.968584,
        "end": 51.260792
      },
      {
        "start": 52.760791,
        "end": 56.118125
      },
      {
        "start": 57.618125,
        "end": 60.224833
      },
      {
        "start": 61.724834,
        "end": 74.810917
      },
      {
        "start": 75.370917,
        "end": 88.395917
      },
      {
        "start": 89.895917,
        "end": 96.104083
      },
      {
        "start": 97.604083,
        "end": 108.019625
      }
    ],
    "recallBoundary": 97.554083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "9f2b3edf5ee594a7dfec4fb2dcab1eb2342335b3a2a17b2cc3e820acaddc91d1"
  },
  {
    "course": "self-explanation",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-self-explanation-fr-lehrvideo-f5b215edc059.mp4",
    "bytes": 2141110,
    "sha256": "f5b215edc059369bf6dead95407fec97ec3c331fa4a0a36a4bfe827f2e07bfe1",
    "duration": 123.76,
    "cues": [
      {
        "start": 0.0,
        "end": 6.807708
      },
      {
        "start": 7.767708,
        "end": 17.170833
      },
      {
        "start": 18.670833,
        "end": 31.268167
      },
      {
        "start": 32.768167,
        "end": 35.950208
      },
      {
        "start": 37.450208,
        "end": 43.103042
      },
      {
        "start": 44.603042,
        "end": 48.661458
      },
      {
        "start": 50.161458,
        "end": 54.93725
      },
      {
        "start": 56.43725,
        "end": 61.053583
      },
      {
        "start": 62.553583,
        "end": 66.213583
      },
      {
        "start": 67.713583,
        "end": 82.182583
      },
      {
        "start": 82.742583,
        "end": 96.538083
      },
      {
        "start": 98.038083,
        "end": 106.084292
      },
      {
        "start": 107.584292,
        "end": 120.42125
      }
    ],
    "recallBoundary": 107.534292,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "bb4a8ccc8ed637f4a5927943b4bfa5b0eb70951588966d8334f0c9bfc2eaf8d8"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-spaced-practice-de-lehrvideo-b7000f41f630.mp4",
    "bytes": 2514497,
    "sha256": "b7000f41f63094655035374c120e2770810e777fa762b0e0ef62256beb6e020c",
    "duration": 121.2,
    "cues": [
      {
        "start": 0.0,
        "end": 4.91
      },
      {
        "start": 5.21,
        "end": 14.57
      },
      {
        "start": 14.87,
        "end": 29.51
      },
      {
        "start": 29.81,
        "end": 34.29
      },
      {
        "start": 34.59,
        "end": 37.87
      },
      {
        "start": 38.17,
        "end": 42.09
      },
      {
        "start": 42.39,
        "end": 51.67
      },
      {
        "start": 51.97,
        "end": 56.13
      },
      {
        "start": 56.43,
        "end": 65.31
      },
      {
        "start": 65.61,
        "end": 82.33
      },
      {
        "start": 82.63,
        "end": 93.99
      },
      {
        "start": 94.29,
        "end": 102.69
      },
      {
        "start": 102.99,
        "end": 117.87
      }
    ],
    "recallBoundary": 102.94,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "807c09b4d483428175d202a06090614900ab88be533b948235096c08b492fdb3"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-spaced-practice-de-lehrvideo-0f6fa7895665.mp4",
    "bytes": 2464053,
    "sha256": "0f6fa78956658f63d0f35fe019806f9d493f51865711ccb66151384119d07132",
    "duration": 121.4,
    "cues": [
      {
        "start": 0.0,
        "end": 4.56
      },
      {
        "start": 4.86,
        "end": 14.3
      },
      {
        "start": 14.6,
        "end": 29.48
      },
      {
        "start": 29.78,
        "end": 34.82
      },
      {
        "start": 35.12,
        "end": 38.72
      },
      {
        "start": 39.02,
        "end": 42.86
      },
      {
        "start": 43.16,
        "end": 52.28
      },
      {
        "start": 52.58,
        "end": 56.82
      },
      {
        "start": 57.12,
        "end": 66.24
      },
      {
        "start": 66.54,
        "end": 83.42
      },
      {
        "start": 83.72,
        "end": 94.68
      },
      {
        "start": 94.98,
        "end": 103.22
      },
      {
        "start": 103.52,
        "end": 118.08
      }
    ],
    "recallBoundary": 103.47,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f4d2391f0dd8753324628d9e857c81690f18004f26bd62a36f70b86097cd8d08"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-spaced-practice-de-lehrvideo-67253493be9b.mp4",
    "bytes": 2538474,
    "sha256": "67253493be9b04fdeb9a91671a9390d80b929fbbb9259538cf2c83a18705bfe7",
    "duration": 122.132,
    "cues": [
      {
        "start": 0.0,
        "end": 4.797167
      },
      {
        "start": 5.097167,
        "end": 14.415583
      },
      {
        "start": 14.715583,
        "end": 29.065583
      },
      {
        "start": 29.365583,
        "end": 33.897958
      },
      {
        "start": 34.197958,
        "end": 37.694833
      },
      {
        "start": 37.994833,
        "end": 41.889875
      },
      {
        "start": 42.189875,
        "end": 51.348625
      },
      {
        "start": 51.648625,
        "end": 55.703
      },
      {
        "start": 56.003,
        "end": 65.16175
      },
      {
        "start": 65.46175,
        "end": 82.768375
      },
      {
        "start": 83.068375,
        "end": 95.021875
      },
      {
        "start": 95.321875,
        "end": 103.36325
      },
      {
        "start": 103.66325,
        "end": 118.81225
      }
    ],
    "recallBoundary": 103.61325,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ababc8c83aa2d62399591b67854b2004f87c9ed59b60b99e8388b2622c4cd323"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-spaced-practice-en-lehrvideo-f01e82054657.mp4",
    "bytes": 2321310,
    "sha256": "f01e82054657786d3fb92c684c8469ee3ee343bebff0d87e71324b18d841dd32",
    "duration": 113.24,
    "cues": [
      {
        "start": 0.0,
        "end": 4.87
      },
      {
        "start": 5.42,
        "end": 13.98
      },
      {
        "start": 14.33,
        "end": 27.85
      },
      {
        "start": 28.2,
        "end": 33.16
      },
      {
        "start": 33.51,
        "end": 36.71
      },
      {
        "start": 37.06,
        "end": 39.86
      },
      {
        "start": 40.21,
        "end": 49.17
      },
      {
        "start": 49.52,
        "end": 54.0
      },
      {
        "start": 54.35,
        "end": 61.470042
      },
      {
        "start": 61.820042,
        "end": 76.940042
      },
      {
        "start": 77.290042,
        "end": 87.690042
      },
      {
        "start": 88.040042,
        "end": 96.840042
      },
      {
        "start": 97.190042,
        "end": 109.910042
      }
    ],
    "recallBoundary": 97.140042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "6b8c86e2125c00ff0f14c889d63f43e7715bcd08d681a8f71750cdd9b4930f79"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-spaced-practice-en-lehrvideo-a813e680849b.mp4",
    "bytes": 2351360,
    "sha256": "a813e680849b54be687a5a124a298759753cca255fb1954f4e39eefe2bcf7e73",
    "duration": 113.16,
    "cues": [
      {
        "start": 0.0,
        "end": 4.857324
      },
      {
        "start": 5.407347,
        "end": 13.9639
      },
      {
        "start": 14.313878,
        "end": 27.827891
      },
      {
        "start": 28.177868,
        "end": 33.135329
      },
      {
        "start": 33.485306,
        "end": 36.67805
      },
      {
        "start": 37.028027,
        "end": 39.826032
      },
      {
        "start": 40.176009,
        "end": 49.127302
      },
      {
        "start": 49.477279,
        "end": 53.94712
      },
      {
        "start": 54.297098,
        "end": 61.414014
      },
      {
        "start": 61.763991,
        "end": 76.880181
      },
      {
        "start": 77.230159,
        "end": 87.621088
      },
      {
        "start": 87.971066,
        "end": 96.759819
      },
      {
        "start": 97.109796,
        "end": 109.822721
      }
    ],
    "recallBoundary": 97.059796,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "5968a72de0f4b7b57dc98d6deabd4f77113a193dde57f8cd4e9758870099991d"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-spaced-practice-en-lehrvideo-5182fcb24a19.mp4",
    "bytes": 2276735,
    "sha256": "5182fcb24a192cb94735ada79bf989e01f5a5d7f1df9e35a2380a17396bb1439",
    "duration": 110.6,
    "cues": [
      {
        "start": 0.0,
        "end": 5.19
      },
      {
        "start": 5.74,
        "end": 13.74
      },
      {
        "start": 14.09,
        "end": 27.05
      },
      {
        "start": 27.4,
        "end": 31.8
      },
      {
        "start": 32.15,
        "end": 35.27
      },
      {
        "start": 35.62,
        "end": 38.5
      },
      {
        "start": 38.85,
        "end": 46.77
      },
      {
        "start": 47.12,
        "end": 51.28
      },
      {
        "start": 51.63,
        "end": 58.67
      },
      {
        "start": 59.02,
        "end": 75.34
      },
      {
        "start": 75.69,
        "end": 86.49
      },
      {
        "start": 86.84,
        "end": 94.28
      },
      {
        "start": 94.63,
        "end": 107.27
      }
    ],
    "recallBoundary": 94.58,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f2dd3b1d13aab193f00d312426a61d060ac2766387094eb446324f96f1b75fba"
  },
  {
    "course": "spaced-practice",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-spaced-practice-fr-lehrvideo-41ab8280f75f.mp4",
    "bytes": 2557670,
    "sha256": "41ab8280f75f826f5330382efba12279ef41c2a5ac3be45e43156fa8c4b1d68a",
    "duration": 127.168,
    "cues": [
      {
        "start": 0.0,
        "end": 6.493833
      },
      {
        "start": 7.993833,
        "end": 19.0635
      },
      {
        "start": 20.5635,
        "end": 35.392959
      },
      {
        "start": 36.892959,
        "end": 40.427751
      },
      {
        "start": 41.927751,
        "end": 43.736251
      },
      {
        "start": 45.23625,
        "end": 47.309167
      },
      {
        "start": 48.809167,
        "end": 56.340792
      },
      {
        "start": 57.840792,
        "end": 60.684834
      },
      {
        "start": 62.184833,
        "end": 69.309417
      },
      {
        "start": 70.809417,
        "end": 86.355375
      },
      {
        "start": 87.855375,
        "end": 100.006667
      },
      {
        "start": 101.506667,
        "end": 108.964084
      },
      {
        "start": 110.464084,
        "end": 123.847542
      }
    ],
    "recallBoundary": 110.414084,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "92876d6c7871f5712771d5d00edfae9803319a036506719bc1bb04cd67f5da70"
  },
  {
    "course": "spaced-practice",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-spaced-practice-fr-lehrvideo-a9ae218f7c30.mp4",
    "bytes": 2599739,
    "sha256": "a9ae218f7c30d681657b0e1392b478567861dd411b5b6f34afb98bfe880400fd",
    "duration": 138.08,
    "cues": [
      {
        "start": 0.0,
        "end": 6.170208
      },
      {
        "start": 7.670208,
        "end": 19.628542
      },
      {
        "start": 21.128542,
        "end": 36.282208
      },
      {
        "start": 37.782208,
        "end": 42.239125
      },
      {
        "start": 43.739125,
        "end": 46.921167
      },
      {
        "start": 48.421167,
        "end": 51.125375
      },
      {
        "start": 52.625375,
        "end": 60.911
      },
      {
        "start": 62.411,
        "end": 66.071
      },
      {
        "start": 67.571,
        "end": 75.776833
      },
      {
        "start": 77.276833,
        "end": 93.309417
      },
      {
        "start": 94.809417,
        "end": 108.04575
      },
      {
        "start": 109.54575,
        "end": 118.070833
      },
      {
        "start": 119.570833,
        "end": 134.757958
      }
    ],
    "recallBoundary": 119.520833,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e439c8f7f0c010b9974f230af29af4bab6cc637e6bc765a31d6a3957240f5a9a"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-meaning-de-lehrvideo-2e09e9513ca2.mp4",
    "bytes": 2291217,
    "sha256": "2e09e9513ca2cc87f2efe1d1d1c85b0f22d2d68847008a26d90b34dde2da6884",
    "duration": 106.96,
    "cues": [
      {
        "start": 0.0,
        "end": 5.71
      },
      {
        "start": 6.01,
        "end": 14.65
      },
      {
        "start": 14.95,
        "end": 27.75
      },
      {
        "start": 28.05,
        "end": 31.33
      },
      {
        "start": 31.63,
        "end": 36.35
      },
      {
        "start": 36.65,
        "end": 42.01
      },
      {
        "start": 42.31,
        "end": 45.91
      },
      {
        "start": 46.21,
        "end": 52.930042
      },
      {
        "start": 53.230042,
        "end": 59.790042
      },
      {
        "start": 60.090042,
        "end": 75.130042
      },
      {
        "start": 75.430042,
        "end": 86.310042
      },
      {
        "start": 86.610042,
        "end": 92.610083
      },
      {
        "start": 92.910083,
        "end": 103.630083
      }
    ],
    "recallBoundary": 92.860083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a3ecbd410fdcfd3022ab8ae82dd0354aa5716c7ddd4bb3ec73cfdc7f954d3074"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-meaning-de-lehrvideo-e9c362c41d1e.mp4",
    "bytes": 2260980,
    "sha256": "e9c362c41d1e34d201facb1bb8e28b600cc4cdb48082698d052066dee656892c",
    "duration": 108.88,
    "cues": [
      {
        "start": 0.0,
        "end": 5.44
      },
      {
        "start": 5.74,
        "end": 13.9
      },
      {
        "start": 14.2,
        "end": 26.473333
      },
      {
        "start": 26.773333,
        "end": 30.693333
      },
      {
        "start": 30.993333,
        "end": 35.793333
      },
      {
        "start": 36.093333,
        "end": 42.413333
      },
      {
        "start": 42.713333,
        "end": 47.033333
      },
      {
        "start": 47.333333,
        "end": 53.893333
      },
      {
        "start": 54.193333,
        "end": 59.553333
      },
      {
        "start": 59.853333,
        "end": 75.213375
      },
      {
        "start": 75.513375,
        "end": 86.873375
      },
      {
        "start": 87.173375,
        "end": 94.373375
      },
      {
        "start": 94.673375,
        "end": 105.553375
      }
    ],
    "recallBoundary": 94.623375,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "7f2a22cd235e86f1e1fb0644c0abffdae43993b902d3df751e092043051249f2"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-meaning-de-lehrvideo-e0865c1ed4dd.mp4",
    "bytes": 2336892,
    "sha256": "e0865c1ed4dd232b4da7d1fdd80d8f3d17273a162232e1ee92fe41865cdb7d12",
    "duration": 108.88,
    "cues": [
      {
        "start": 0.0,
        "end": 5.991125
      },
      {
        "start": 6.291125,
        "end": 15.689375
      },
      {
        "start": 15.989375,
        "end": 28.502
      },
      {
        "start": 28.802,
        "end": 32.139625
      },
      {
        "start": 32.439625,
        "end": 37.131375
      },
      {
        "start": 37.431375,
        "end": 43.318875
      },
      {
        "start": 43.618875,
        "end": 47.354625
      },
      {
        "start": 47.654625,
        "end": 54.818292
      },
      {
        "start": 55.118292,
        "end": 61.803292
      },
      {
        "start": 62.103292,
        "end": 77.172417
      },
      {
        "start": 77.472417,
        "end": 88.547417
      },
      {
        "start": 88.847417,
        "end": 95.133625
      },
      {
        "start": 95.433625,
        "end": 105.550417
      }
    ],
    "recallBoundary": 95.383625,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e6e1b56763c71e978c86ca94e7fc743801e10c28122be08796de8f04fae63840"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-meaning-en-lehrvideo-26830bed978d.mp4",
    "bytes": 2046614,
    "sha256": "26830bed978d7b90bc8b11d953daf68f74488b494cfb3d87cc08b973c9d5dc1b",
    "duration": 95.08,
    "cues": [
      {
        "start": 0.0,
        "end": 5.99
      },
      {
        "start": 6.54,
        "end": 15.34
      },
      {
        "start": 15.69,
        "end": 25.85
      },
      {
        "start": 26.2,
        "end": 29.48
      },
      {
        "start": 29.83,
        "end": 33.35
      },
      {
        "start": 33.7,
        "end": 38.74
      },
      {
        "start": 39.09,
        "end": 42.21
      },
      {
        "start": 42.56,
        "end": 47.52
      },
      {
        "start": 47.87,
        "end": 53.15
      },
      {
        "start": 53.5,
        "end": 67.1
      },
      {
        "start": 67.45,
        "end": 77.45
      },
      {
        "start": 77.8,
        "end": 82.600042
      },
      {
        "start": 82.950042,
        "end": 91.750042
      }
    ],
    "recallBoundary": 82.900042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "db984a67d3ba680b04cb6ffb5e62bd4e2cf484cf74cd400c0c88049e6bbf0263"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-meaning-en-lehrvideo-7cd80f6e8891.mp4",
    "bytes": 2061323,
    "sha256": "7cd80f6e8891084db90f363fd6bd5a970cd060d7e775ac4f3d4963ad57cdfa2a",
    "duration": 95.0,
    "cues": [
      {
        "start": 0.0,
        "end": 5.971882
      },
      {
        "start": 6.521905,
        "end": 15.310658
      },
      {
        "start": 15.660635,
        "end": 25.819365
      },
      {
        "start": 26.169342,
        "end": 29.443356
      },
      {
        "start": 29.793333,
        "end": 33.311156
      },
      {
        "start": 33.661134,
        "end": 38.699864
      },
      {
        "start": 39.049841,
        "end": 42.161315
      },
      {
        "start": 42.511293,
        "end": 47.468753
      },
      {
        "start": 47.81873,
        "end": 53.08966
      },
      {
        "start": 53.439637,
        "end": 67.034921
      },
      {
        "start": 67.384898,
        "end": 77.381088
      },
      {
        "start": 77.731066,
        "end": 82.525986
      },
      {
        "start": 82.875964,
        "end": 91.664717
      }
    ],
    "recallBoundary": 82.825964,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "9fa5efb411ef151f6a3a5d4eb8e6e8411b4cfb9b99739630326ea4d611a3c572"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-meaning-en-lehrvideo-4626b238061f.mp4",
    "bytes": 1994449,
    "sha256": "4626b238061f9875ef2e52f96a8f7c4b8784ef224bd59fe1e12e1f9dca7ac720",
    "duration": 92.36,
    "cues": [
      {
        "start": 0.0,
        "end": 6.15
      },
      {
        "start": 6.7,
        "end": 14.86
      },
      {
        "start": 15.21,
        "end": 25.69
      },
      {
        "start": 26.04,
        "end": 29.24
      },
      {
        "start": 29.59,
        "end": 33.11
      },
      {
        "start": 33.46,
        "end": 38.18
      },
      {
        "start": 38.53,
        "end": 41.41
      },
      {
        "start": 41.76,
        "end": 46.72
      },
      {
        "start": 47.07,
        "end": 51.55
      },
      {
        "start": 51.9,
        "end": 64.14
      },
      {
        "start": 64.49,
        "end": 74.89
      },
      {
        "start": 75.24,
        "end": 80.04
      },
      {
        "start": 80.39,
        "end": 89.03
      }
    ],
    "recallBoundary": 80.34,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "d8a664338d5eed5451ade0ea1d106d7380822985758acfed8d0bfdaee89817d4"
  },
  {
    "course": "text-meaning",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-meaning-fr-lehrvideo-5d263cb5b3f7.mp4",
    "bytes": 2370704,
    "sha256": "5d263cb5b3f75283149cd488169e0703a7e9137668ff887a345cbb513298f801",
    "duration": 116.0,
    "cues": [
      {
        "start": 0.0,
        "end": 7.373833
      },
      {
        "start": 8.873833,
        "end": 17.687125
      },
      {
        "start": 19.187125,
        "end": 31.62375
      },
      {
        "start": 33.12375,
        "end": 36.328167
      },
      {
        "start": 37.828167,
        "end": 41.168959
      },
      {
        "start": 42.668958,
        "end": 47.076292
      },
      {
        "start": 48.576292,
        "end": 50.609584
      },
      {
        "start": 52.109584,
        "end": 58.072459
      },
      {
        "start": 59.572459,
        "end": 64.132667
      },
      {
        "start": 65.632667,
        "end": 82.519084
      },
      {
        "start": 84.019084,
        "end": 98.097792
      },
      {
        "start": 99.597792,
        "end": 103.518625
      },
      {
        "start": 105.018625,
        "end": 112.669375
      }
    ],
    "recallBoundary": 104.968625,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f5f5215b6dc18e210f29f3a2e3cbb1bb8716433f903aa4b9924d0d6a4dceb0cc"
  },
  {
    "course": "text-meaning",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-meaning-fr-lehrvideo-6e1761acd58c.mp4",
    "bytes": 2451786,
    "sha256": "6e1761acd58ce0adff5e99065f19d0e1b4c20f14de19a84dcf2295401c638e5f",
    "duration": 124.898,
    "cues": [
      {
        "start": 0.0,
        "end": 7.206208
      },
      {
        "start": 8.706208,
        "end": 17.710208
      },
      {
        "start": 19.210208,
        "end": 31.807542
      },
      {
        "start": 33.307542,
        "end": 37.04725
      },
      {
        "start": 38.54725,
        "end": 42.742875
      },
      {
        "start": 44.242875,
        "end": 49.018667
      },
      {
        "start": 50.518667,
        "end": 53.3025
      },
      {
        "start": 54.8025,
        "end": 61.780208
      },
      {
        "start": 63.280208,
        "end": 68.374875
      },
      {
        "start": 69.874875,
        "end": 88.704417
      },
      {
        "start": 90.204417,
        "end": 104.878708
      },
      {
        "start": 106.378708,
        "end": 111.393667
      },
      {
        "start": 112.893667,
        "end": 121.578375
      }
    ],
    "recallBoundary": 112.843667,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "c9b1c22292b25e8b66afa2f6bad915dbbb8f864d3f2ecae05573224db2f1d290"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-verbatim-de-lehrvideo-abf0c19e0036.mp4",
    "bytes": 2180221,
    "sha256": "abf0c19e003617bc4f8d1425edd3896a8d1d60e55947d03aef7332d0b89bb113",
    "duration": 91.92,
    "cues": [
      {
        "start": 0.0,
        "end": 5.63
      },
      {
        "start": 5.93,
        "end": 15.29
      },
      {
        "start": 15.59,
        "end": 26.63
      },
      {
        "start": 26.93,
        "end": 29.89
      },
      {
        "start": 30.19,
        "end": 33.07
      },
      {
        "start": 33.37,
        "end": 37.13
      },
      {
        "start": 37.43,
        "end": 43.83
      },
      {
        "start": 44.13,
        "end": 50.21
      },
      {
        "start": 50.51,
        "end": 56.11
      },
      {
        "start": 56.41,
        "end": 62.89
      },
      {
        "start": 63.19,
        "end": 74.63
      },
      {
        "start": 74.93,
        "end": 78.29
      },
      {
        "start": 78.59,
        "end": 88.59
      }
    ],
    "recallBoundary": 78.54,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "b68b7c4076c6246a37c9fc2128fe1f92b7addf36f2760bb5ce30a399d4d0c170"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-verbatim-de-lehrvideo-d276c2781a6a.mp4",
    "bytes": 2189255,
    "sha256": "d276c2781a6a04e4ea773d8e114c277847ac66fdecb6e6e2f12ddedb37ba8f52",
    "duration": 93.96,
    "cues": [
      {
        "start": 0.0,
        "end": 5.120042
      },
      {
        "start": 5.420042,
        "end": 13.580042
      },
      {
        "start": 13.880042,
        "end": 25.400042
      },
      {
        "start": 25.700042,
        "end": 29.380042
      },
      {
        "start": 29.680042,
        "end": 33.120042
      },
      {
        "start": 33.420042,
        "end": 37.820042
      },
      {
        "start": 38.120042,
        "end": 44.200042
      },
      {
        "start": 44.500042,
        "end": 50.580042
      },
      {
        "start": 50.880042,
        "end": 57.760083
      },
      {
        "start": 58.060083,
        "end": 64.460083
      },
      {
        "start": 64.760083,
        "end": 76.040083
      },
      {
        "start": 76.340083,
        "end": 79.940083
      },
      {
        "start": 80.240083,
        "end": 90.640083
      }
    ],
    "recallBoundary": 80.190083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "97d196c0415504145989867d8dea27880d666aaa84ae43e0cab546f65d9ec64d"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-verbatim-de-lehrvideo-eb4220fe5f41.mp4",
    "bytes": 2236508,
    "sha256": "eb4220fe5f410ada2dbf77991637c5c36e585e9dce3b87452866f1d9bdbbaae9",
    "duration": 95.32,
    "cues": [
      {
        "start": 0.0,
        "end": 5.9115
      },
      {
        "start": 6.2115,
        "end": 15.689583
      },
      {
        "start": 15.989583,
        "end": 27.943083
      },
      {
        "start": 28.243083,
        "end": 31.580708
      },
      {
        "start": 31.880708,
        "end": 34.899917
      },
      {
        "start": 35.199917,
        "end": 39.572958
      },
      {
        "start": 39.872958,
        "end": 45.52125
      },
      {
        "start": 45.82125,
        "end": 51.70875
      },
      {
        "start": 52.00875,
        "end": 57.976
      },
      {
        "start": 58.276,
        "end": 64.72175
      },
      {
        "start": 65.02175,
        "end": 77.29475
      },
      {
        "start": 77.59475,
        "end": 81.410167
      },
      {
        "start": 81.710167,
        "end": 91.986625
      }
    ],
    "recallBoundary": 81.660167,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a9a885b8ddf92132ae77d9e5ec5de3ec6bb7e2604f37173914e35219058cc240"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-verbatim-en-lehrvideo-3132ec3951b8.mp4",
    "bytes": 1912125,
    "sha256": "3132ec3951b8041db106d251fc37e0c8ea5c97e154637250103c94ea56a4e06b",
    "duration": 83.56,
    "cues": [
      {
        "start": 0.0,
        "end": 5.910042
      },
      {
        "start": 6.460042,
        "end": 13.900042
      },
      {
        "start": 14.250042,
        "end": 24.810042
      },
      {
        "start": 25.160042,
        "end": 28.360042
      },
      {
        "start": 28.710042,
        "end": 31.830042
      },
      {
        "start": 32.180042,
        "end": 34.820042
      },
      {
        "start": 35.170042,
        "end": 41.090042
      },
      {
        "start": 41.440042,
        "end": 46.800042
      },
      {
        "start": 47.150042,
        "end": 53.070042
      },
      {
        "start": 53.420042,
        "end": 59.340042
      },
      {
        "start": 59.690042,
        "end": 68.410042
      },
      {
        "start": 68.760042,
        "end": 72.440083
      },
      {
        "start": 72.790083,
        "end": 80.230083
      }
    ],
    "recallBoundary": 72.740083,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e8e41e5fad7fa056b844e926093662dae46f47d483a1d5666b715ff66f29871f"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-verbatim-en-lehrvideo-9308ea80d77a.mp4",
    "bytes": 1931182,
    "sha256": "9308ea80d77a2cccbdd4ab5c577001eb8757c8314699d8d4883b44d62635c9a1",
    "duration": 83.44,
    "cues": [
      {
        "start": 0.0,
        "end": 5.890612
      },
      {
        "start": 6.440635,
        "end": 13.87102
      },
      {
        "start": 14.220998,
        "end": 24.774467
      },
      {
        "start": 25.124444,
        "end": 28.317188
      },
      {
        "start": 28.667166,
        "end": 31.778639
      },
      {
        "start": 32.128617,
        "end": 34.764082
      },
      {
        "start": 35.114059,
        "end": 41.023537
      },
      {
        "start": 41.373515,
        "end": 46.725714
      },
      {
        "start": 47.075692,
        "end": 52.98517
      },
      {
        "start": 53.335147,
        "end": 59.244626
      },
      {
        "start": 59.594603,
        "end": 68.313696
      },
      {
        "start": 68.663673,
        "end": 72.332426
      },
      {
        "start": 72.682404,
        "end": 80.112789
      }
    ],
    "recallBoundary": 72.632404,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "a3cceceef625a6a933e397512fabfa3b4a5c0aa4f9b9416d57034e56b4611369"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-verbatim-en-lehrvideo-34bff0644ab0.mp4",
    "bytes": 1882007,
    "sha256": "34bff0644ab0804949c9e6e1c113c8c811eca71308754521d42e683b1e84c9f8",
    "duration": 81.88,
    "cues": [
      {
        "start": 0.0,
        "end": 5.59
      },
      {
        "start": 6.14,
        "end": 12.94
      },
      {
        "start": 13.29,
        "end": 23.61
      },
      {
        "start": 23.96,
        "end": 27.4
      },
      {
        "start": 27.75,
        "end": 30.63
      },
      {
        "start": 30.98,
        "end": 33.86
      },
      {
        "start": 34.21,
        "end": 39.25
      },
      {
        "start": 39.6,
        "end": 45.04
      },
      {
        "start": 45.39,
        "end": 51.07
      },
      {
        "start": 51.42,
        "end": 57.1
      },
      {
        "start": 57.45,
        "end": 66.25
      },
      {
        "start": 66.6,
        "end": 70.52
      },
      {
        "start": 70.87,
        "end": 78.55
      }
    ],
    "recallBoundary": 70.82,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "7eedf27414f321f8ea2c3ae02d7b39fdc0eb10321aea5df623f572ef4cb8625a"
  },
  {
    "course": "text-verbatim",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-text-verbatim-fr-lehrvideo-17258dbf0397.mp4",
    "bytes": 2090034,
    "sha256": "17258dbf0397d125aad218fa23820bcd7a39c61f84c7de22b76a9375d57e032c",
    "duration": 94.684,
    "cues": [
      {
        "start": 0.0,
        "end": 6.893833
      },
      {
        "start": 8.393833,
        "end": 15.293166
      },
      {
        "start": 16.793166,
        "end": 25.455666
      },
      {
        "start": 26.955667,
        "end": 29.415125
      },
      {
        "start": 30.915125,
        "end": 35.87825
      },
      {
        "start": 37.37825,
        "end": 40.32725
      },
      {
        "start": 41.82725,
        "end": 45.87925
      },
      {
        "start": 47.37925,
        "end": 52.11725
      },
      {
        "start": 53.617249,
        "end": 58.015749
      },
      {
        "start": 59.515749,
        "end": 65.288666
      },
      {
        "start": 66.788666,
        "end": 76.647583
      },
      {
        "start": 78.147583,
        "end": 82.322833
      },
      {
        "start": 83.822833,
        "end": 91.363833
      }
    ],
    "recallBoundary": 83.772833,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "eb40d6c328f2360f75cee3f9275595e5e2225b6e5bc3c41cbb1600ea8dbd8241"
  },
  {
    "course": "text-verbatim",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-text-verbatim-fr-lehrvideo-e27126f70bb7.mp4",
    "bytes": 2200517,
    "sha256": "e27126f70bb70dd943a2873309131c1a806194763976b7e2346ab0e775d201bd",
    "duration": 105.24,
    "cues": [
      {
        "start": 0.0,
        "end": 6.807708
      },
      {
        "start": 8.307708,
        "end": 15.954917
      },
      {
        "start": 17.454917,
        "end": 27.416917
      },
      {
        "start": 28.916917,
        "end": 32.019292
      },
      {
        "start": 33.519292,
        "end": 39.251875
      },
      {
        "start": 40.751875,
        "end": 44.013583
      },
      {
        "start": 45.513583,
        "end": 50.289375
      },
      {
        "start": 51.789375,
        "end": 57.203
      },
      {
        "start": 58.703,
        "end": 64.116625
      },
      {
        "start": 65.616625,
        "end": 72.226583
      },
      {
        "start": 73.726583,
        "end": 83.84825
      },
      {
        "start": 85.34825,
        "end": 90.761875
      },
      {
        "start": 92.261875,
        "end": 101.904542
      }
    ],
    "recallBoundary": 92.211875,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a86d52649cf0d35d877de5ae94d0db481129af573c30b0b76ba26355e8bfaacd"
  },
  {
    "course": "active-recall",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-active-recall-fr-lehrvideo-3e7301da9c2c.mp4",
    "bytes": 2036887,
    "sha256": "3e7301da9c2c94f4ecd4a676c0d0d783f1898032f757ddb6df503aa7ee408957",
    "duration": 109.762,
    "cues": [
      {
        "start": 0.0,
        "end": 4.88
      },
      {
        "start": 6.38,
        "end": 18.38
      },
      {
        "start": 19.88,
        "end": 32.12
      },
      {
        "start": 33.62,
        "end": 36.9
      },
      {
        "start": 38.4,
        "end": 41.92
      },
      {
        "start": 43.42,
        "end": 45.82
      },
      {
        "start": 47.32,
        "end": 51.32
      },
      {
        "start": 52.82,
        "end": 55.38
      },
      {
        "start": 56.88,
        "end": 63.2
      },
      {
        "start": 64.7,
        "end": 76.14
      },
      {
        "start": 77.64,
        "end": 88.44
      },
      {
        "start": 89.94,
        "end": 95.14
      },
      {
        "start": 96.64,
        "end": 106.442458
      }
    ],
    "recallBoundary": 96.59,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "4f03a6e8ab57e01560e284d96a648b8a01fb7129568de1d1e10ded8b52fae0b0"
  },
  {
    "course": "interleaved-practice",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-interleaved-practice-fr-lehrvideo-1805854ebe90.mp4",
    "bytes": 2171337,
    "sha256": "1805854ebe90022f906925c8d0dd9dbb9e13a2cbc5963ab911d3185346df934c",
    "duration": 112.24,
    "cues": [
      {
        "start": 0.0,
        "end": 4.96
      },
      {
        "start": 6.46,
        "end": 13.74
      },
      {
        "start": 15.24,
        "end": 25.8
      },
      {
        "start": 27.3,
        "end": 29.7
      },
      {
        "start": 31.2,
        "end": 34.24
      },
      {
        "start": 35.74,
        "end": 39.42
      },
      {
        "start": 40.92,
        "end": 46.6
      },
      {
        "start": 48.1,
        "end": 51.46
      },
      {
        "start": 52.96,
        "end": 73.12
      },
      {
        "start": 73.92,
        "end": 86.8
      },
      {
        "start": 88.3,
        "end": 100.78
      },
      {
        "start": 102.28,
        "end": 108.92
      }
    ],
    "recallBoundary": 102.23,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "817e6e5de9ebef9acc6891af6e47c24e39addf4213cf91a7dc372b84a580ca23"
  },
  {
    "course": "keyword-method",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-keyword-method-fr-lehrvideo-4fe5558b43fa.mp4",
    "bytes": 1758872,
    "sha256": "4fe5558b43fa6e88ba52a2919770e689539a74d928e2338691ef513a64ea0f38",
    "duration": 91.72,
    "cues": [
      {
        "start": 0.0,
        "end": 5.68
      },
      {
        "start": 7.18,
        "end": 15.66
      },
      {
        "start": 17.16,
        "end": 26.84
      },
      {
        "start": 28.34,
        "end": 32.18
      },
      {
        "start": 33.68,
        "end": 35.92
      },
      {
        "start": 37.42,
        "end": 40.38
      },
      {
        "start": 41.88,
        "end": 45.8
      },
      {
        "start": 47.3,
        "end": 50.98
      },
      {
        "start": 52.48,
        "end": 58.32
      },
      {
        "start": 58.72,
        "end": 68.4
      },
      {
        "start": 69.9,
        "end": 75.42
      },
      {
        "start": 76.92,
        "end": 88.399333
      }
    ],
    "recallBoundary": 76.87,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "33a76ad1ceb8b8c7fc842dbd15c6742dd09c9e6995725cac450ec1d20b8daf7c"
  },
  {
    "course": "long-words",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-long-words-fr-lehrvideo-82ace9701f7f.mp4",
    "bytes": 2043694,
    "sha256": "82ace9701f7fa09edd257e03a83dfbd8fd8f1756676a6c44436b1aa615d47cc7",
    "duration": 103.2,
    "cues": [
      {
        "start": 0.0,
        "end": 5.28
      },
      {
        "start": 5.3,
        "end": 13.54
      },
      {
        "start": 15.04,
        "end": 25.68
      },
      {
        "start": 27.18,
        "end": 29.66
      },
      {
        "start": 31.16,
        "end": 33.96
      },
      {
        "start": 34.48,
        "end": 37.68
      },
      {
        "start": 39.18,
        "end": 46.54
      },
      {
        "start": 48.04,
        "end": 51.16
      },
      {
        "start": 52.66,
        "end": 58.74
      },
      {
        "start": 60.24,
        "end": 62.8
      },
      {
        "start": 64.3,
        "end": 81.9
      },
      {
        "start": 83.4,
        "end": 89.64
      },
      {
        "start": 91.14,
        "end": 99.86
      }
    ],
    "recallBoundary": 91.09,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "4b4f04d99f9b383907b831eeda0cf48b5c9ba94c9feac2db111f91ea2ce17df8"
  },
  {
    "course": "meaningful-groups",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-meaningful-groups-fr-lehrvideo-840018e5886d.mp4",
    "bytes": 2104391,
    "sha256": "840018e5886d341a053461e58b60e9fd44823df19b8a8828ef5b5dd1f99956d5",
    "duration": 109.56,
    "cues": [
      {
        "start": 0.0,
        "end": 5.52
      },
      {
        "start": 7.02,
        "end": 15.5
      },
      {
        "start": 17.0,
        "end": 27.441208
      },
      {
        "start": 28.941208,
        "end": 32.861208
      },
      {
        "start": 34.361208,
        "end": 37.401208
      },
      {
        "start": 38.901208,
        "end": 42.101208
      },
      {
        "start": 43.601208,
        "end": 46.561208
      },
      {
        "start": 48.061208,
        "end": 52.701208
      },
      {
        "start": 54.201208,
        "end": 58.761208
      },
      {
        "start": 60.261208,
        "end": 68.581208
      },
      {
        "start": 70.081208,
        "end": 85.554625
      },
      {
        "start": 87.054625,
        "end": 94.414625
      },
      {
        "start": 95.914625,
        "end": 106.234625
      }
    ],
    "recallBoundary": 95.864625,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "5c61d6a7af47f910e2c3cc51f10a9e8352559042ff66f85452bf3ab6b7a57b1d"
  },
  {
    "course": "method-of-loci",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-method-of-loci-fr-lehrvideo-187e5e9e0188.mp4",
    "bytes": 2058527,
    "sha256": "187e5e9e0188790d13539066563cce69714eb74eb6d146bcced3e16d19c6b34a",
    "duration": 96.96,
    "cues": [
      {
        "start": 0.0,
        "end": 5.12
      },
      {
        "start": 6.12,
        "end": 14.6
      },
      {
        "start": 16.1,
        "end": 25.62
      },
      {
        "start": 27.12,
        "end": 31.28
      },
      {
        "start": 32.78,
        "end": 36.78
      },
      {
        "start": 38.28,
        "end": 42.04
      },
      {
        "start": 43.54,
        "end": 46.18
      },
      {
        "start": 47.68,
        "end": 54.8
      },
      {
        "start": 56.3,
        "end": 64.14
      },
      {
        "start": 64.56,
        "end": 76.72
      },
      {
        "start": 78.22,
        "end": 82.3
      },
      {
        "start": 83.8,
        "end": 93.64
      }
    ],
    "recallBoundary": 83.75,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a0163963b9d1127a5e9e2d62216bd0df31e9d945e8141b1f6576d397e737422d"
  },
  {
    "course": "number-images",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-number-images-fr-lehrvideo-f851fd475e6a.mp4",
    "bytes": 1866412,
    "sha256": "f851fd475e6a60a83563bf7cafa8aa9bdae8a28647f8924cbd37973749c48b10",
    "duration": 104.494,
    "cues": [
      {
        "start": 0.0,
        "end": 5.52
      },
      {
        "start": 7.02,
        "end": 14.78
      },
      {
        "start": 16.28,
        "end": 29.117083
      },
      {
        "start": 30.617083,
        "end": 34.057083
      },
      {
        "start": 35.557083,
        "end": 37.877083
      },
      {
        "start": 39.377083,
        "end": 42.257083
      },
      {
        "start": 43.757083,
        "end": 48.717083
      },
      {
        "start": 50.217083,
        "end": 54.377083
      },
      {
        "start": 55.877083,
        "end": 69.113583
      },
      {
        "start": 69.773583,
        "end": 84.653583
      },
      {
        "start": 86.153583,
        "end": 91.193583
      },
      {
        "start": 92.693583,
        "end": 101.173583
      }
    ],
    "recallBoundary": 92.643583,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "44351f271d7a3783ef67aead901ef42f8a0bf557029ed395e9960a73244a6d4e"
  },
  {
    "course": "self-explanation",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-self-explanation-fr-lehrvideo-1df98a070e15.mp4",
    "bytes": 2088404,
    "sha256": "1df98a070e1564cb1f350cc03bf383663ed33ece49a293c04fc1131a2c135893",
    "duration": 116.8,
    "cues": [
      {
        "start": 0.0,
        "end": 5.68
      },
      {
        "start": 6.64,
        "end": 15.44
      },
      {
        "start": 16.94,
        "end": 29.98
      },
      {
        "start": 31.48,
        "end": 34.6
      },
      {
        "start": 36.1,
        "end": 42.1
      },
      {
        "start": 43.6,
        "end": 47.52
      },
      {
        "start": 49.02,
        "end": 53.82
      },
      {
        "start": 55.32,
        "end": 59.16
      },
      {
        "start": 60.66,
        "end": 64.02
      },
      {
        "start": 65.52,
        "end": 79.28
      },
      {
        "start": 79.84,
        "end": 92.32
      },
      {
        "start": 93.82,
        "end": 100.46
      },
      {
        "start": 101.96,
        "end": 113.48
      }
    ],
    "recallBoundary": 101.91,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f4ebf94f99c69d983c5ad123ca0a8a7b90ee99ca7efcd02615ea9f9b6800b3f8"
  },
  {
    "course": "spaced-practice",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-spaced-practice-fr-lehrvideo-3ca162fcaf61.mp4",
    "bytes": 2532525,
    "sha256": "3ca162fcaf616ffd28131a457d17880f11854d996c59b06a76e7404b8594f4df",
    "duration": 129.8,
    "cues": [
      {
        "start": 0.0,
        "end": 4.88
      },
      {
        "start": 6.38,
        "end": 18.06
      },
      {
        "start": 19.56,
        "end": 33.96
      },
      {
        "start": 35.46,
        "end": 39.62
      },
      {
        "start": 41.12,
        "end": 44.0
      },
      {
        "start": 45.5,
        "end": 47.82
      },
      {
        "start": 49.32,
        "end": 57.56
      },
      {
        "start": 59.06,
        "end": 62.9
      },
      {
        "start": 64.4,
        "end": 72.0
      },
      {
        "start": 73.5,
        "end": 88.46
      },
      {
        "start": 89.96,
        "end": 102.92
      },
      {
        "start": 104.42,
        "end": 112.1
      },
      {
        "start": 113.6,
        "end": 126.48
      }
    ],
    "recallBoundary": 113.55,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ec7bed4c26c5ecdacbf9e33d2feed2f4fea5f76a7d82ad44beb1172b01c9423f"
  },
  {
    "course": "text-meaning",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-meaning-fr-lehrvideo-4413a3908f85.mp4",
    "bytes": 2421800,
    "sha256": "4413a3908f854354a72480bc161b25cfd4301d7129c4c81b0b170cee9faacfa7",
    "duration": 122.088,
    "cues": [
      {
        "start": 0.0,
        "end": 5.36
      },
      {
        "start": 6.86,
        "end": 15.98
      },
      {
        "start": 17.48,
        "end": 29.72
      },
      {
        "start": 31.22,
        "end": 35.38
      },
      {
        "start": 36.88,
        "end": 40.88
      },
      {
        "start": 42.38,
        "end": 47.74
      },
      {
        "start": 49.24,
        "end": 51.88
      },
      {
        "start": 53.38,
        "end": 60.787958
      },
      {
        "start": 62.287958,
        "end": 67.167958
      },
      {
        "start": 68.667958,
        "end": 85.707958
      },
      {
        "start": 87.207958,
        "end": 103.047958
      },
      {
        "start": 104.547958,
        "end": 108.867958
      },
      {
        "start": 110.367958,
        "end": 118.767958
      }
    ],
    "recallBoundary": 110.317958,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "f3b57806a8a3ae108aa27c3a51eba43a8668f70eb093906157dd84188af4c0cf"
  },
  {
    "course": "text-verbatim",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-text-verbatim-fr-lehrvideo-7fa761f0bfd2.mp4",
    "bytes": 2061554,
    "sha256": "7fa761f0bfd2dbadc91bd1c9a9bcc3becccb339a7eb785e0dd2e5ce8117e109b",
    "duration": 97.8,
    "cues": [
      {
        "start": 0.0,
        "end": 5.28
      },
      {
        "start": 6.78,
        "end": 14.06
      },
      {
        "start": 15.56,
        "end": 24.44
      },
      {
        "start": 25.94,
        "end": 29.3
      },
      {
        "start": 30.8,
        "end": 35.92
      },
      {
        "start": 37.42,
        "end": 40.46
      },
      {
        "start": 41.96,
        "end": 46.84
      },
      {
        "start": 48.34,
        "end": 53.06
      },
      {
        "start": 54.56,
        "end": 59.6
      },
      {
        "start": 61.1,
        "end": 67.34
      },
      {
        "start": 68.84,
        "end": 78.44
      },
      {
        "start": 79.94,
        "end": 84.74
      },
      {
        "start": 86.24,
        "end": 94.48
      }
    ],
    "recallBoundary": 86.19,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "5843b211e31cc6e06cd6ac4ceb673a2a0e986a8f966a90ea2f47558abace28fa"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-major-digits-de-lehrvideo-00338bc1f88c.mp4",
    "bytes": 2174351,
    "sha256": "00338bc1f88cd1c8e4278adc38cd0639dd469a5f4426bb99ffb7696deb67337a",
    "duration": 100.85,
    "cues": [
      {
        "start": 0.0,
        "end": 4.99
      },
      {
        "start": 5.59,
        "end": 13.75
      },
      {
        "start": 14.2,
        "end": 24.6
      },
      {
        "start": 25.05,
        "end": 31.37
      },
      {
        "start": 31.82,
        "end": 41.98
      },
      {
        "start": 42.43,
        "end": 50.03
      },
      {
        "start": 50.48,
        "end": 59.76
      },
      {
        "start": 60.21,
        "end": 64.45
      },
      {
        "start": 64.9,
        "end": 67.46
      },
      {
        "start": 67.91,
        "end": 83.11
      },
      {
        "start": 83.56,
        "end": 88.76
      },
      {
        "start": 89.21,
        "end": 97.53
      }
    ],
    "recallBoundary": 89.16,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "34edf1d56bd6336941d9fd246a948580529fcfaeffe1746e4f2075e6920016bc"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-major-digits-en-lehrvideo-77af5bdba013.mp4",
    "bytes": 2149659,
    "sha256": "77af5bdba0137fd043aea01a566edf1240f942c0686b4f0e84cf11ebc312a465",
    "duration": 101.69,
    "cues": [
      {
        "start": 0.0,
        "end": 5.35
      },
      {
        "start": 5.95,
        "end": 13.87
      },
      {
        "start": 14.32,
        "end": 23.68
      },
      {
        "start": 24.13,
        "end": 30.93
      },
      {
        "start": 31.38,
        "end": 40.82
      },
      {
        "start": 41.27,
        "end": 49.67
      },
      {
        "start": 50.12,
        "end": 59.48
      },
      {
        "start": 59.93,
        "end": 64.730042
      },
      {
        "start": 65.180042,
        "end": 67.500042
      },
      {
        "start": 67.950042,
        "end": 82.510042
      },
      {
        "start": 82.960042,
        "end": 88.160042
      },
      {
        "start": 88.610042,
        "end": 98.370042
      }
    ],
    "recallBoundary": 88.560042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "1981a81d9d71e8d1e522f82c4589a6750e3af3d9c35ba6adcb50ae5760e88cfe"
  },
  {
    "course": "major-digits",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-major-digits-fr-lehrvideo-43f9c444fd87.mp4",
    "bytes": 2260717,
    "sha256": "43f9c444fd87db466ae9b05f491bde400ef3f7123b5193b84d8e1be2cc4f4773",
    "duration": 111.0,
    "cues": [
      {
        "start": 0.0,
        "end": 6.253833
      },
      {
        "start": 6.853833,
        "end": 14.933875
      },
      {
        "start": 15.383875,
        "end": 24.823875
      },
      {
        "start": 25.273875,
        "end": 32.873875
      },
      {
        "start": 33.323875,
        "end": 46.523875
      },
      {
        "start": 46.973875,
        "end": 55.853875
      },
      {
        "start": 56.303875,
        "end": 66.383875
      },
      {
        "start": 66.833875,
        "end": 71.873875
      },
      {
        "start": 72.323875,
        "end": 74.963875
      },
      {
        "start": 75.413875,
        "end": 90.853875
      },
      {
        "start": 91.303875,
        "end": 96.263875
      },
      {
        "start": 96.713875,
        "end": 107.673875
      }
    ],
    "recallBoundary": 96.663875,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "6df96c8d5d02c6ce1901cf5055a37c3da98c7de4b6295815a165a429d68eab32"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-major-digits-de-lehrvideo-cbefe2eef841.mp4",
    "bytes": 2172966,
    "sha256": "cbefe2eef8418cd1914727227a132009d8fd4432a3b701cdb92caaf4f84f59c9",
    "duration": 103.56,
    "cues": [
      {
        "start": 0.0,
        "end": 4.64
      },
      {
        "start": 5.24,
        "end": 13.48
      },
      {
        "start": 13.93,
        "end": 23.77
      },
      {
        "start": 24.22,
        "end": 31.100042
      },
      {
        "start": 31.550042,
        "end": 42.670042
      },
      {
        "start": 43.120042,
        "end": 50.960042
      },
      {
        "start": 51.410042,
        "end": 61.090042
      },
      {
        "start": 61.540042,
        "end": 65.780042
      },
      {
        "start": 66.230042,
        "end": 68.870042
      },
      {
        "start": 69.320042,
        "end": 84.040042
      },
      {
        "start": 84.490042,
        "end": 90.170042
      },
      {
        "start": 90.620042,
        "end": 100.220042
      }
    ],
    "recallBoundary": 90.570042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "edc8bcc63daada1b299c7e30ec3d055f470f68249b7ab4955623809274419409"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-major-digits-en-lehrvideo-1af4882c8a22.mp4",
    "bytes": 2157377,
    "sha256": "1af4882c8a22fc1f4c90f178017206c4707a1dc604564bbcbaceea7e9a76e9da",
    "duration": 101.618,
    "cues": [
      {
        "start": 0.0,
        "end": 5.333333
      },
      {
        "start": 5.933333,
        "end": 13.851338
      },
      {
        "start": 14.301361,
        "end": 23.659002
      },
      {
        "start": 24.10898,
        "end": 30.900816
      },
      {
        "start": 31.350794,
        "end": 40.789705
      },
      {
        "start": 41.239728,
        "end": 49.633741
      },
      {
        "start": 50.083719,
        "end": 59.441361
      },
      {
        "start": 59.891383,
        "end": 64.686304
      },
      {
        "start": 65.136327,
        "end": 67.446712
      },
      {
        "start": 67.896735,
        "end": 82.455646
      },
      {
        "start": 82.905669,
        "end": 88.095329
      },
      {
        "start": 88.545351,
        "end": 98.297732
      }
    ],
    "recallBoundary": 88.495351,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "7751f8022eb21bacd75524b86bfec2cb037277efe7a2ddce5442ea187ea249f2"
  },
  {
    "course": "major-digits",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-major-digits-fr-lehrvideo-ad3192575596.mp4",
    "bytes": 2054539,
    "sha256": "ad31925755961e8170ce2d41e0c9ca664f3f0382c4592728e0ec3d3f9f979828",
    "duration": 96.14,
    "cues": [
      {
        "start": 0.0,
        "end": 5.8
      },
      {
        "start": 6.4,
        "end": 14.16
      },
      {
        "start": 14.61,
        "end": 24.05
      },
      {
        "start": 24.5,
        "end": 29.94
      },
      {
        "start": 30.39,
        "end": 40.79
      },
      {
        "start": 41.24,
        "end": 49.32
      },
      {
        "start": 49.77,
        "end": 57.53
      },
      {
        "start": 57.98,
        "end": 62.54
      },
      {
        "start": 62.99,
        "end": 65.07
      },
      {
        "start": 65.52,
        "end": 78.48
      },
      {
        "start": 78.93,
        "end": 83.33
      },
      {
        "start": 83.78,
        "end": 92.82
      }
    ],
    "recallBoundary": 83.73,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "bc439223a8ead12f7f95f5a16ae7ff0f066f3adf83fdb40dcad10e57d1257366"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-major-digits-de-lehrvideo-2b153fc3d5f2.mp4",
    "bytes": 2234446,
    "sha256": "2b153fc3d5f2b1e923cf2477dd17c84288888f67589ffa94ed7bfa0cc08d46f5",
    "duration": 104.241,
    "cues": [
      {
        "start": 0.0,
        "end": 4.956292
      },
      {
        "start": 5.556292,
        "end": 14.475583
      },
      {
        "start": 14.925583,
        "end": 24.563333
      },
      {
        "start": 25.013333,
        "end": 31.778125
      },
      {
        "start": 32.228125,
        "end": 43.462833
      },
      {
        "start": 43.912833,
        "end": 51.954208
      },
      {
        "start": 52.404208,
        "end": 62.121792
      },
      {
        "start": 62.571792,
        "end": 66.785458
      },
      {
        "start": 67.235458,
        "end": 70.095458
      },
      {
        "start": 70.545458,
        "end": 84.895458
      },
      {
        "start": 85.345458,
        "end": 91.312708
      },
      {
        "start": 91.762708,
        "end": 100.921458
      }
    ],
    "recallBoundary": 91.712708,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "e4ecc4efd7c0716372456a9e4b2e60010b8129d9a86849be2bcfee5373cf7bef"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-major-digits-en-lehrvideo-86bb80b0f158.mp4",
    "bytes": 2038869,
    "sha256": "86bb80b0f158927cce219fc6e6bac494e235c5822f8a28a68455d897a5fd9934",
    "duration": 95.05,
    "cues": [
      {
        "start": 0.0,
        "end": 5.67
      },
      {
        "start": 6.27,
        "end": 13.47
      },
      {
        "start": 13.92,
        "end": 22.0
      },
      {
        "start": 22.45,
        "end": 28.37
      },
      {
        "start": 28.82,
        "end": 37.7
      },
      {
        "start": 38.15,
        "end": 46.07
      },
      {
        "start": 46.52,
        "end": 55.8
      },
      {
        "start": 56.25,
        "end": 61.13
      },
      {
        "start": 61.58,
        "end": 63.82
      },
      {
        "start": 64.27,
        "end": 77.23
      },
      {
        "start": 77.68,
        "end": 82.72
      },
      {
        "start": 83.17,
        "end": 91.73
      }
    ],
    "recallBoundary": 83.12,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a53745d2214f5f9b12e7b3d18c35671f0bea83150c62244c33da372b6772428e"
  },
  {
    "course": "major-digits",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-major-digits-fr-lehrvideo-3fd272cc226e.mp4",
    "bytes": 2067217,
    "sha256": "3fd272cc226e4ca3c680ff5e68781a6dfb234bd4a4874c2bd8d0ff7050d1b7ff",
    "duration": 99.043,
    "cues": [
      {
        "start": 0.0,
        "end": 5.931208
      },
      {
        "start": 6.531208,
        "end": 14.258208
      },
      {
        "start": 14.708208,
        "end": 23.712208
      },
      {
        "start": 24.162208,
        "end": 30.213833
      },
      {
        "start": 30.663833,
        "end": 41.18475
      },
      {
        "start": 41.63475,
        "end": 50.399292
      },
      {
        "start": 50.849292,
        "end": 58.8955
      },
      {
        "start": 59.3455,
        "end": 63.722708
      },
      {
        "start": 64.172708,
        "end": 66.478833
      },
      {
        "start": 66.928833,
        "end": 79.845667
      },
      {
        "start": 80.295667,
        "end": 84.912
      },
      {
        "start": 85.362,
        "end": 95.723208
      }
    ],
    "recallBoundary": 85.312,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "22e06443815e278cbf0e8f6170e02d424894dcbf4b18028506ac0af877c6c884"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-names-faces-de-lehrvideo-2b0bb7df1fb3.mp4",
    "bytes": 1980643,
    "sha256": "2b0bb7df1fb3f00bc990bb72a617f3495c97561279ef385471d3b7e58c8526a1",
    "duration": 82.37,
    "cues": [
      {
        "start": 0.0,
        "end": 5.87
      },
      {
        "start": 6.47,
        "end": 13.11
      },
      {
        "start": 13.56,
        "end": 26.2
      },
      {
        "start": 26.65,
        "end": 29.53
      },
      {
        "start": 29.98,
        "end": 34.3
      },
      {
        "start": 34.75,
        "end": 38.99
      },
      {
        "start": 39.44,
        "end": 43.68
      },
      {
        "start": 44.13,
        "end": 47.49
      },
      {
        "start": 47.94,
        "end": 50.82
      },
      {
        "start": 51.27,
        "end": 65.67
      },
      {
        "start": 66.12,
        "end": 71.32
      },
      {
        "start": 71.77,
        "end": 79.050042
      }
    ],
    "recallBoundary": 71.72,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "168bc83268d3c2727fbf80a054ef2e4bd471cb71c498bcbf4be21cee9000fd1c"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-names-faces-en-lehrvideo-5ac01353151d.mp4",
    "bytes": 1965405,
    "sha256": "5ac01353151df2e5f44bd8bac26e0069626e5ee0584b1c7ab08c3d309725abcd",
    "duration": 83.69,
    "cues": [
      {
        "start": 0.0,
        "end": 5.59
      },
      {
        "start": 6.19,
        "end": 13.63
      },
      {
        "start": 14.08,
        "end": 25.92
      },
      {
        "start": 26.37,
        "end": 29.09
      },
      {
        "start": 29.54,
        "end": 33.38
      },
      {
        "start": 33.83,
        "end": 39.19
      },
      {
        "start": 39.64,
        "end": 43.64
      },
      {
        "start": 44.09,
        "end": 48.01
      },
      {
        "start": 48.46,
        "end": 51.58
      },
      {
        "start": 52.03,
        "end": 66.19
      },
      {
        "start": 66.64,
        "end": 72.640042
      },
      {
        "start": 73.090042,
        "end": 80.370083
      }
    ],
    "recallBoundary": 73.040042,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "9aafaed604fdfdac0b123ce7c76245d4efab3bfc1c912747e5c71b8584cab581"
  },
  {
    "course": "names-faces",
    "coach": "atta",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-names-faces-fr-lehrvideo-b28e99c73cd3.mp4",
    "bytes": 1958186,
    "sha256": "b28e99c73cd391737e6fc9e3b9953b91549629d916c9c8c3f307f5084bad4d35",
    "duration": 86.76,
    "cues": [
      {
        "start": 0.0,
        "end": 7.053833
      },
      {
        "start": 7.653833,
        "end": 14.613833
      },
      {
        "start": 15.063833,
        "end": 28.663833
      },
      {
        "start": 29.113833,
        "end": 32.233833
      },
      {
        "start": 32.683833,
        "end": 36.923833
      },
      {
        "start": 37.373833,
        "end": 42.653833
      },
      {
        "start": 43.103833,
        "end": 47.583833
      },
      {
        "start": 48.033833,
        "end": 52.193833
      },
      {
        "start": 52.643833,
        "end": 55.363833
      },
      {
        "start": 55.813833,
        "end": 69.413833
      },
      {
        "start": 69.863833,
        "end": 75.383833
      },
      {
        "start": 75.833833,
        "end": 83.433833
      }
    ],
    "recallBoundary": 75.783833,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "3130ae2e01eb20f6193472b76b35bf2819420ffb026af0ffd4b180ed384fb464"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-names-faces-de-lehrvideo-4d43bffd37a0.mp4",
    "bytes": 1966157,
    "sha256": "4d43bffd37a071fb8d5dfab62c0338cc215c36450d6a8d01231fa6c5684dec03",
    "duration": 83.78,
    "cues": [
      {
        "start": 0.0,
        "end": 5.44
      },
      {
        "start": 6.04,
        "end": 13.0
      },
      {
        "start": 13.45,
        "end": 25.61
      },
      {
        "start": 26.06,
        "end": 28.78
      },
      {
        "start": 29.23,
        "end": 33.39
      },
      {
        "start": 33.84,
        "end": 38.16
      },
      {
        "start": 38.61,
        "end": 42.69
      },
      {
        "start": 43.14,
        "end": 47.3
      },
      {
        "start": 47.75,
        "end": 50.87
      },
      {
        "start": 51.32,
        "end": 66.44
      },
      {
        "start": 66.89,
        "end": 72.41
      },
      {
        "start": 72.86,
        "end": 80.46
      }
    ],
    "recallBoundary": 72.81,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "504dbc1ae3e3288a241d9bc0f7aa467eeb92957eab953454000ee3d8917457e6"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-names-faces-en-lehrvideo-cb72a480168d.mp4",
    "bytes": 2006136,
    "sha256": "cb72a480168dcad647b736176fb378c5b0b966f3a0264b1b4dd42f103cd12e94",
    "duration": 83.6,
    "cues": [
      {
        "start": 0.0,
        "end": 5.577143
      },
      {
        "start": 6.177143,
        "end": 13.607528
      },
      {
        "start": 14.057506,
        "end": 25.888073
      },
      {
        "start": 26.33805,
        "end": 29.054785
      },
      {
        "start": 29.504762,
        "end": 33.336054
      },
      {
        "start": 33.786032,
        "end": 39.138231
      },
      {
        "start": 39.588254,
        "end": 43.582086
      },
      {
        "start": 44.032109,
        "end": 47.944671
      },
      {
        "start": 48.394694,
        "end": 51.506168
      },
      {
        "start": 51.95619,
        "end": 66.108753
      },
      {
        "start": 66.558776,
        "end": 72.549524
      },
      {
        "start": 72.999546,
        "end": 80.279002
      }
    ],
    "recallBoundary": 72.949546,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      },
      {
        "name": "OpenVoice V2 · MIT",
        "url": "https://github.com/myshell-ai/OpenVoice",
        "license": "MIT"
      }
    ],
    "narrationSHA256": "6571c1de525b456c38ea2098964a619bd938d99339d54ce7b8eb59dd1a476854"
  },
  {
    "course": "names-faces",
    "coach": "lin",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-names-faces-fr-lehrvideo-021ca0936c56.mp4",
    "bytes": 1838544,
    "sha256": "021ca0936c5605f4b1b13b19846f79b9a3d50392f91c1fa8e0c26aa778d3138e",
    "duration": 75.9,
    "cues": [
      {
        "start": 0.0,
        "end": 6.36
      },
      {
        "start": 6.96,
        "end": 12.72
      },
      {
        "start": 13.17,
        "end": 23.89
      },
      {
        "start": 24.34,
        "end": 27.14
      },
      {
        "start": 27.59,
        "end": 31.19
      },
      {
        "start": 31.64,
        "end": 36.2
      },
      {
        "start": 36.65,
        "end": 40.41
      },
      {
        "start": 40.86,
        "end": 44.46
      },
      {
        "start": 44.91,
        "end": 47.39
      },
      {
        "start": 47.84,
        "end": 60.4
      },
      {
        "start": 60.85,
        "end": 65.49
      },
      {
        "start": 65.94,
        "end": 72.58
      }
    ],
    "recallBoundary": 65.89,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "a1d25b99e7ac8d6d236bb8efc1cc273c77af3ca52267a176b2c0d5dbd1d673d1"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "de",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-names-faces-de-lehrvideo-49148ffbe7f2.mp4",
    "bytes": 2016621,
    "sha256": "49148ffbe7f2b9386e25faae8732311c25b0978a47318effeddd7c737d3b3f76",
    "duration": 85.018,
    "cues": [
      {
        "start": 0.0,
        "end": 6.389375
      },
      {
        "start": 6.989375,
        "end": 13.913708
      },
      {
        "start": 14.363708,
        "end": 26.237333
      },
      {
        "start": 26.687333,
        "end": 29.547333
      },
      {
        "start": 29.997333,
        "end": 35.805083
      },
      {
        "start": 36.255083,
        "end": 40.707792
      },
      {
        "start": 41.157792,
        "end": 45.6105
      },
      {
        "start": 46.0605,
        "end": 49.79625
      },
      {
        "start": 50.24625,
        "end": 53.345042
      },
      {
        "start": 53.795042,
        "end": 68.304875
      },
      {
        "start": 68.754875,
        "end": 74.243708
      },
      {
        "start": 74.693708,
        "end": 81.697792
      }
    ],
    "recallBoundary": 74.643708,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "51dabfd8421f6c319ea28dd6dc620439c57fd26c56e103566a9ac005f20c392b"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "en",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-names-faces-en-lehrvideo-27351b4ed5f9.mp4",
    "bytes": 1900670,
    "sha256": "27351b4ed5f9556355345282f71315f53b9d3e256a6a605d8fbcc2b54bc7ba3f",
    "duration": 78.73,
    "cues": [
      {
        "start": 0.0,
        "end": 5.51
      },
      {
        "start": 6.11,
        "end": 12.83
      },
      {
        "start": 13.28,
        "end": 24.24
      },
      {
        "start": 24.69,
        "end": 27.33
      },
      {
        "start": 27.78,
        "end": 31.54
      },
      {
        "start": 31.99,
        "end": 36.07
      },
      {
        "start": 36.52,
        "end": 40.76
      },
      {
        "start": 41.21,
        "end": 45.29
      },
      {
        "start": 45.74,
        "end": 48.86
      },
      {
        "start": 49.31,
        "end": 63.07
      },
      {
        "start": 63.52,
        "end": 68.96
      },
      {
        "start": 69.41,
        "end": 75.41
      }
    ],
    "recallBoundary": 69.36,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "b25c25cff4a1940157f41a6027faef5fe3235206fe53186cc219a419baa620de"
  },
  {
    "course": "names-faces",
    "coach": "noah",
    "language": "fr",
    "presentation": "lehrvideo",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-names-faces-fr-lehrvideo-854c24b556d7.mp4",
    "bytes": 1898458,
    "sha256": "854c24b556d71c91eda387d181c96457d188df92fc8f2b072677ec7798eb065d",
    "duration": 82.532,
    "cues": [
      {
        "start": 0.0,
        "end": 6.728
      },
      {
        "start": 7.328,
        "end": 13.698667
      },
      {
        "start": 14.148667,
        "end": 26.90575
      },
      {
        "start": 27.35575,
        "end": 30.537792
      },
      {
        "start": 30.987792,
        "end": 35.046208
      },
      {
        "start": 35.496208,
        "end": 39.873417
      },
      {
        "start": 40.323417,
        "end": 44.302167
      },
      {
        "start": 44.752167,
        "end": 49.129375
      },
      {
        "start": 49.579375,
        "end": 52.363208
      },
      {
        "start": 52.813208,
        "end": 65.730042
      },
      {
        "start": 66.180042,
        "end": 71.593667
      },
      {
        "start": 72.043667,
        "end": 79.212125
      }
    ],
    "recallBoundary": 71.993667,
    "credits": [
      {
        "name": "ANITEW original illustrations",
        "url": "https://github.com/Impekal/anitew",
        "license": "Original ANITEW graphics"
      },
      {
        "name": "Coach greeting animation · SoulX-FlashHead Pro · Apache 2.0",
        "url": "https://huggingface.co/Soul-AILab/SoulX-FlashHead-1_3B",
        "license": "Apache-2.0"
      },
      {
        "name": "Qwen3-TTS · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "license": "Apache-2.0"
      },
      {
        "name": "Synthetic voice reference · Qwen VoiceDesign · Apache 2.0",
        "url": "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "license": "Apache-2.0"
      }
    ],
    "narrationSHA256": "ddd863bf40d085fb672f489530461ba7770d9c2ad1b82708c75d9be97ff3625f"
  }
]
export function courseVideo(course:CourseId,language:SpokenLanguage,coach:CoachId|null){
 return courseVideos.find(video=>video.course===course&&video.language===language&&(video.coach===coach||video.presentation==='illustrated'))
}
export const courseVideoCopy={
 de:{illustratedNote:'Mit Illustrationen und der Kursstimme. Du kannst jederzeit zum Lesekurs oder zur Tonspur wechseln.',failed:'Das Video ist gerade nicht abspielbar. Ton und Lesekurs bleiben verfügbar.',format:'Darstellung',audio:'Ton und Illustration',video:'Videokurs',note:'Mit deinem gewählten KI-Coach und Illustrationen. Du kannst jederzeit zum Lesekurs oder zur Tonspur wechseln.'},
 en:{illustratedNote:'Illustrations with the course narration. You can switch to reading or audio at any time.',failed:'The video is unavailable right now. Audio and reading remain available.',format:'Presentation',audio:'Audio and illustration',video:'Video course',note:'With your selected AI coach and illustrations. You can switch to reading or audio at any time.'},
 fr:{illustratedNote:'Des illustrations avec la voix du cours. Vous pouvez passer à la lecture ou à l’audio à tout moment.',failed:'La vidéo est indisponible. L’audio et le cours écrit restent accessibles.',format:'Présentation',audio:'Audio et illustration',video:'Cours vidéo',note:'Avec le coach IA choisi et des illustrations. Vous pouvez passer à la lecture ou à l’audio à tout moment.'},
}
