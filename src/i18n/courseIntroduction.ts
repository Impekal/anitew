import type { CoachId } from '../core/courses/coaches.ts'
import type { CourseLanguage } from './courseUi.ts'
import type { CourseVideoCredit } from './courseVideos.ts'
// Generiert von work/coach-pilot/pflege-einfuehrung-ein.py – nicht von Hand ändern.
export interface CourseIntroductionVideo { coach:CoachId; language:CourseLanguage; mime:'video/mp4'; src:string; bytes:number; sha256:string; duration:number
 cues:ReadonlyArray<{start:number;end:number;text:string}>; credits:readonly CourseVideoCredit[] }
export const courseIntroductions:CourseIntroductionVideo[]=[
  {
    "coach": "atta",
    "language": "de",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-introduction-de-a9c9c65bd118.mp4",
    "bytes": 3076969,
    "sha256": "a9c9c65bd1189c178dd1ab14bc62c3fd39b5bc65da45b418e1ca1ad6a1859f45",
    "duration": 111.72,
    "cues": [
      {
        "start": 0.0,
        "end": 4.96,
        "text": "Willkommen bei ANITEW. Ich bin dein KI-generierter Lerncoach."
      },
      {
        "start": 5.56,
        "end": 8.04,
        "text": "Ich begleite dich durch deine Lektionen."
      },
      {
        "start": 8.49,
        "end": 14.65,
        "text": "ANITEW ist ein Gedächtnistraining. Der Gedanke dahinter: Gedächtnis ist Technik, kein Talent."
      },
      {
        "start": 15.1,
        "end": 22.060042,
        "text": "Mit wenigen Minuten am Tag übst du Methoden, mit denen du dir Wörter, Zahlen, Texte und Zusammenhänge besser merkst."
      },
      {
        "start": 22.510042,
        "end": 26.750042,
        "text": "Und ANITEW misst, was am nächsten Tag tatsächlich noch da ist."
      },
      {
        "start": 27.200042,
        "end": 31.440042,
        "text": "Die Lernkurse sind in vier Kapitel gegliedert, zusammen vierzehn Kurse."
      },
      {
        "start": 31.890042,
        "end": 40.130042,
        "text": "Im ersten Kapitel geht es um Texte und Wörter: lange Texte inhaltlich behalten, Texte wortgetreu lernen und lange Wörter sicher behalten."
      },
      {
        "start": 40.580042,
        "end": 48.820042,
        "text": "Das zweite Kapitel legt die Grundlagen: aktives Abrufen, verteiltes Wiederholen, sinnvolle Einheiten bilden und Zusammenhänge selbst erklären."
      },
      {
        "start": 49.270042,
        "end": 60.390042,
        "text": "Im dritten Kapitel lernst du Merktechniken: mit Geschichten, mit Orten, mit Schlüsselwörtern und mit Zahlenbildern, dazu alle zehn Ziffer-Laute und wie du Namen mit Gesichtern verbindest."
      },
      {
        "start": 60.840042,
        "end": 67.080042,
        "text": "Das vierte Kapitel bringt alles zusammen: Du lernst, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "start": 67.530042,
        "end": 80.650042,
        "text": "Jeder Kurs läuft gleich ab. Zuerst erkläre ich dir die Methode an einem Beispiel, in etwa zwei Minuten. Dann rufst du das Beispiel selbst ab, ohne Vorlage. Danach vergleichst du mit dem Original und übst weiter."
      },
      {
        "start": 81.100042,
        "end": 88.380083,
        "text": "Jeder Kurs hat drei Stufen: ein geführtes Beispiel, ein neues Beispiel und zum Schluss dein eigenes Material."
      },
      {
        "start": 88.830083,
        "end": 102.750083,
        "text": "Du kannst jeden Kurs als Video ansehen, nur anhören oder lesen. Sprache, Untertitel und Tempo wählst du selbst, und für unterwegs lädst du Kurse auf dein Gerät. Auch deinen Coach suchst du dir aus: Atta, Lin oder Noah."
      },
      {
        "start": 103.200083,
        "end": 105.439958,
        "text": "Fang am besten mit dem ersten Kurs an."
      },
      {
        "start": 106.059958,
        "end": 108.400083,
        "text": "Ich freue mich darauf, mit dir zu lernen."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "atta",
    "language": "en",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-introduction-en-edd2221f2db4.mp4",
    "bytes": 3028486,
    "sha256": "edd2221f2db4fbb11c921b9c16c73c02271cddc42cc2350671deb47db715fbc5",
    "duration": 113.84,
    "cues": [
      {
        "start": 0.0,
        "end": 4.64,
        "text": "Welcome to ANITEW. I am your AI-generated learning coach."
      },
      {
        "start": 5.24,
        "end": 7.32,
        "text": "I will guide you through your lessons."
      },
      {
        "start": 7.77,
        "end": 13.53,
        "text": "ANITEW is memory training. The idea behind it: memory is technique, not talent."
      },
      {
        "start": 13.98,
        "end": 21.100042,
        "text": "With a few minutes a day, you practise methods that help you remember words, numbers, texts and connections better."
      },
      {
        "start": 21.550042,
        "end": 25.390042,
        "text": "And ANITEW measures what is actually still there the next day."
      },
      {
        "start": 25.840042,
        "end": 30.720042,
        "text": "The courses are organised into four chapters, fourteen courses in all."
      },
      {
        "start": 31.170042,
        "end": 40.050042,
        "text": "The first chapter is about texts and words: remembering the meaning of long texts, learning a text word for word, and remembering long words."
      },
      {
        "start": 40.500042,
        "end": 48.900042,
        "text": "The second chapter lays the foundations: active recall, spaced practice, building meaningful groups and explaining relationships yourself."
      },
      {
        "start": 49.350042,
        "end": 60.550042,
        "text": "In the third chapter, you learn memory techniques: with stories, with places, with keywords and with number images, plus all ten digit sounds and how to connect names and faces."
      },
      {
        "start": 61.000042,
        "end": 66.680042,
        "text": "The fourth chapter brings everything together: you learn to choose between related approaches."
      },
      {
        "start": 67.130042,
        "end": 81.450042,
        "text": "Every course follows the same pattern. First, I explain the method with an example, in about two minutes. Then you recall the example yourself, without looking. After that, you compare it with the original and keep practising."
      },
      {
        "start": 81.900042,
        "end": 89.660042,
        "text": "Every course has three levels: a guided example, a new example and, finally, your own material."
      },
      {
        "start": 90.110042,
        "end": 104.750042,
        "text": "You can watch each course as a video, just listen to it, or read it. You choose the language, subtitles and speed yourself, and you can download courses to your device for when you are on the go. You also choose your coach: Atta, Lin or Noah."
      },
      {
        "start": 105.200042,
        "end": 107.760042,
        "text": "It is best to start with the first course."
      },
      {
        "start": 108.360042,
        "end": 110.520042,
        "text": "I look forward to learning with you."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "atta",
    "language": "fr",
    "mime": "video/mp4",
    "src": "/course-media/video/atta-introduction-fr-521a6f026f44.mp4",
    "bytes": 3210537,
    "sha256": "521a6f026f44653ca6822ebedacea82b30d27c1d46379f4be6ca97f69cb7b797",
    "duration": 123.12,
    "cues": [
      {
        "start": 0.0,
        "end": 5.04,
        "text": "Bienvenue sur ANITEW. Je suis ton coach d’apprentissage généré par IA."
      },
      {
        "start": 5.64,
        "end": 8.52,
        "text": "Je t’accompagne tout au long de tes leçons."
      },
      {
        "start": 8.97,
        "end": 16.57,
        "text": "ANITEW est un entraînement de la mémoire. L’idée de départ : la mémoire est une technique, pas un talent."
      },
      {
        "start": 17.02,
        "end": 25.82,
        "text": "En quelques minutes par jour, tu pratiques des méthodes qui t’aident à mieux retenir des mots, des nombres, des textes et des liens."
      },
      {
        "start": 26.27,
        "end": 29.87,
        "text": "Et ANITEW mesure ce qui reste vraiment le lendemain."
      },
      {
        "start": 30.32,
        "end": 34.8,
        "text": "Les cours sont répartis en quatre chapitres, quatorze cours en tout."
      },
      {
        "start": 35.25,
        "end": 43.73,
        "text": "Le premier chapitre porte sur les textes et les mots : retenir le sens d’un texte long, apprendre un texte mot pour mot et retenir les mots longs."
      },
      {
        "start": 44.18,
        "end": 52.82,
        "text": "Le deuxième chapitre pose les bases : le rappel actif, les révisions espacées, les groupes cohérents et expliquer soi-même les relations."
      },
      {
        "start": 53.27,
        "end": 66.47,
        "text": "Dans le troisième chapitre, tu apprends des techniques de mémorisation : avec des histoires, avec des lieux, avec des mots-clés et avec des images de nombres, ainsi que les dix sons des chiffres et comment relier les noms aux visages."
      },
      {
        "start": 66.92,
        "end": 72.36,
        "text": "Le quatrième chapitre rassemble tout : tu apprends à choisir entre des démarches proches."
      },
      {
        "start": 72.81,
        "end": 88.33,
        "text": "Chaque cours se déroule de la même façon. D’abord, je t’explique la méthode sur un exemple, en deux minutes environ. Ensuite, tu rappelles l’exemple toi-même, sans modèle. Puis tu compares avec l’original et tu continues à t’entraîner."
      },
      {
        "start": 88.78,
        "end": 97.02,
        "text": "Chaque cours comporte trois niveaux : un exemple guidé, un nouvel exemple et, pour finir, ton propre matériel."
      },
      {
        "start": 97.47,
        "end": 113.31,
        "text": "Tu peux regarder chaque cours en vidéo, simplement l’écouter ou le lire. Tu choisis toi-même la langue, les sous-titres et la vitesse, et tu peux télécharger les cours sur ton appareil pour les emporter. Tu choisis aussi ton coach : Atta, Lin ou Noah."
      },
      {
        "start": 113.76,
        "end": 116.88,
        "text": "Le mieux est de commencer par le premier cours."
      },
      {
        "start": 117.48,
        "end": 119.8,
        "text": "Je me réjouis d’apprendre avec toi."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "lin",
    "language": "de",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-introduction-de-27a0a3d74fa8.mp4",
    "bytes": 3257716,
    "sha256": "27a0a3d74fa8a49a1aff460fe5fa0ef5859859032400ac51de4e6f657d95daac",
    "duration": 119.12,
    "cues": [
      {
        "start": 0.0,
        "end": 4.64,
        "text": "Willkommen bei ANITEW. Ich bin dein KI-generierter Lerncoach."
      },
      {
        "start": 5.24,
        "end": 7.64,
        "text": "Ich begleite dich durch deine Lektionen."
      },
      {
        "start": 8.09,
        "end": 14.73,
        "text": "ANITEW ist ein Gedächtnistraining. Der Gedanke dahinter: Gedächtnis ist Technik, kein Talent."
      },
      {
        "start": 15.18,
        "end": 22.78,
        "text": "Mit wenigen Minuten am Tag übst du Methoden, mit denen du dir Wörter, Zahlen, Texte und Zusammenhänge besser merkst."
      },
      {
        "start": 23.23,
        "end": 27.31,
        "text": "Und ANITEW misst, was am nächsten Tag tatsächlich noch da ist."
      },
      {
        "start": 27.76,
        "end": 32.56,
        "text": "Die Lernkurse sind in vier Kapitel gegliedert, zusammen vierzehn Kurse."
      },
      {
        "start": 33.01,
        "end": 42.29,
        "text": "Im ersten Kapitel geht es um Texte und Wörter: lange Texte inhaltlich behalten, Texte wortgetreu lernen und lange Wörter sicher behalten."
      },
      {
        "start": 42.74,
        "end": 51.46,
        "text": "Das zweite Kapitel legt die Grundlagen: aktives Abrufen, verteiltes Wiederholen, sinnvolle Einheiten bilden und Zusammenhänge selbst erklären."
      },
      {
        "start": 51.91,
        "end": 62.39,
        "text": "Im dritten Kapitel lernst du Merktechniken: mit Geschichten, mit Orten, mit Schlüsselwörtern und mit Zahlenbildern, dazu alle zehn Ziffer-Laute und wie du Namen mit Gesichtern verbindest."
      },
      {
        "start": 62.84,
        "end": 69.24,
        "text": "Das vierte Kapitel bringt alles zusammen: Du lernst, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "start": 69.69,
        "end": 84.17,
        "text": "Jeder Kurs läuft gleich ab. Zuerst erkläre ich dir die Methode an einem Beispiel, in etwa zwei Minuten. Dann rufst du das Beispiel selbst ab, ohne Vorlage. Danach vergleichst du mit dem Original und übst weiter."
      },
      {
        "start": 84.62,
        "end": 92.3,
        "text": "Jeder Kurs hat drei Stufen: ein geführtes Beispiel, ein neues Beispiel und zum Schluss dein eigenes Material."
      },
      {
        "start": 92.75,
        "end": 108.99,
        "text": "Du kannst jeden Kurs als Video ansehen, nur anhören oder lesen. Sprache, Untertitel und Tempo wählst du selbst, und für unterwegs lädst du Kurse auf dein Gerät. Auch deinen Coach suchst du dir aus: Atta, Lin oder Noah."
      },
      {
        "start": 109.44,
        "end": 112.08,
        "text": "Fang am besten mit dem ersten Kurs an."
      },
      {
        "start": 112.68,
        "end": 115.8,
        "text": "Ich freue mich darauf, mit dir zu lernen."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "lin",
    "language": "en",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-introduction-en-a139196f44ce.mp4",
    "bytes": 3129696,
    "sha256": "a139196f44ce680be7cd9802985170996d935ff6129b78a35611afd8858ff4d4",
    "duration": 113.76,
    "cues": [
      {
        "start": 0.0,
        "end": 4.632381,
        "text": "Welcome to ANITEW. I am your AI-generated learning coach."
      },
      {
        "start": 5.232381,
        "end": 7.310567,
        "text": "I will guide you through your lessons."
      },
      {
        "start": 7.760544,
        "end": 13.519093,
        "text": "ANITEW is memory training. The idea behind it: memory is technique, not talent."
      },
      {
        "start": 13.969116,
        "end": 21.086032,
        "text": "With a few minutes a day, you practise methods that help you remember words, numbers, texts and connections better."
      },
      {
        "start": 21.536054,
        "end": 25.367347,
        "text": "And ANITEW measures what is actually still there the next day."
      },
      {
        "start": 25.817324,
        "end": 30.693515,
        "text": "The courses are organised into four chapters, fourteen courses in all."
      },
      {
        "start": 31.143492,
        "end": 40.013515,
        "text": "The first chapter is about texts and words: remembering the meaning of long texts, learning a text word for word, and remembering long words."
      },
      {
        "start": 40.463492,
        "end": 48.857506,
        "text": "The second chapter lays the foundations: active recall, spaced practice, building meaningful groups and explaining relationships yourself."
      },
      {
        "start": 49.307483,
        "end": 60.499501,
        "text": "In the third chapter, you learn memory techniques: with stories, with places, with keywords and with number images, plus all ten digit sounds and how to connect names and faces."
      },
      {
        "start": 60.949524,
        "end": 66.626803,
        "text": "The fourth chapter brings everything together: you learn to choose between related approaches."
      },
      {
        "start": 67.07678,
        "end": 81.391882,
        "text": "Every course follows the same pattern. First, I explain the method with an example, in about two minutes. Then you recall the example yourself, without looking. After that, you compare it with the original and keep practising."
      },
      {
        "start": 81.841859,
        "end": 89.597324,
        "text": "Every course has three levels: a guided example, a new example and, finally, your own material."
      },
      {
        "start": 90.047347,
        "end": 104.675918,
        "text": "You can watch each course as a video, just listen to it, or read it. You choose the language, subtitles and speed yourself, and you can download courses to your device for when you are on the go. You also choose your coach: Atta, Lin or Noah."
      },
      {
        "start": 105.125941,
        "end": 107.680136,
        "text": "It is best to start with the first course."
      },
      {
        "start": 108.280136,
        "end": 110.439592,
        "text": "I look forward to learning with you."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "lin",
    "language": "fr",
    "mime": "video/mp4",
    "src": "/course-media/video/lin-introduction-fr-2ef8d393c2e7.mp4",
    "bytes": 3102142,
    "sha256": "2ef8d393c2e706a23ed3b924882fe017b4d14ad2d4b0388ac74608682b529a42",
    "duration": 107.12,
    "cues": [
      {
        "start": 0.0,
        "end": 4.24,
        "text": "Bienvenue sur ANITEW. Je suis ton coach d’apprentissage généré par IA."
      },
      {
        "start": 4.84,
        "end": 7.48,
        "text": "Je t’accompagne tout au long de tes leçons."
      },
      {
        "start": 7.93,
        "end": 13.77,
        "text": "ANITEW est un entraînement de la mémoire. L’idée de départ : la mémoire est une technique, pas un talent."
      },
      {
        "start": 14.22,
        "end": 20.86,
        "text": "En quelques minutes par jour, tu pratiques des méthodes qui t’aident à mieux retenir des mots, des nombres, des textes et des liens."
      },
      {
        "start": 21.31,
        "end": 24.35,
        "text": "Et ANITEW mesure ce qui reste vraiment le lendemain."
      },
      {
        "start": 24.8,
        "end": 28.48,
        "text": "Les cours sont répartis en quatre chapitres, quatorze cours en tout."
      },
      {
        "start": 28.93,
        "end": 36.77,
        "text": "Le premier chapitre porte sur les textes et les mots : retenir le sens d’un texte long, apprendre un texte mot pour mot et retenir les mots longs."
      },
      {
        "start": 37.22,
        "end": 44.58,
        "text": "Le deuxième chapitre pose les bases : le rappel actif, les révisions espacées, les groupes cohérents et expliquer soi-même les relations."
      },
      {
        "start": 45.03,
        "end": 57.35,
        "text": "Dans le troisième chapitre, tu apprends des techniques de mémorisation : avec des histoires, avec des lieux, avec des mots-clés et avec des images de nombres, ainsi que les dix sons des chiffres et comment relier les noms aux visages."
      },
      {
        "start": 57.8,
        "end": 62.28,
        "text": "Le quatrième chapitre rassemble tout : tu apprends à choisir entre des démarches proches."
      },
      {
        "start": 62.73,
        "end": 76.73,
        "text": "Chaque cours se déroule de la même façon. D’abord, je t’explique la méthode sur un exemple, en deux minutes environ. Ensuite, tu rappelles l’exemple toi-même, sans modèle. Puis tu compares avec l’original et tu continues à t’entraîner."
      },
      {
        "start": 77.18,
        "end": 84.06,
        "text": "Chaque cours comporte trois niveaux : un exemple guidé, un nouvel exemple et, pour finir, ton propre matériel."
      },
      {
        "start": 84.51,
        "end": 97.87,
        "text": "Tu peux regarder chaque cours en vidéo, simplement l’écouter ou le lire. Tu choisis toi-même la langue, les sous-titres et la vitesse, et tu peux télécharger les cours sur ton appareil pour les emporter. Tu choisis aussi ton coach : Atta, Lin ou Noah."
      },
      {
        "start": 98.32,
        "end": 100.88,
        "text": "Le mieux est de commencer par le premier cours."
      },
      {
        "start": 101.48,
        "end": 103.8,
        "text": "Je me réjouis d’apprendre avec toi."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "noah",
    "language": "de",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-introduction-de-6d57f072693d.mp4",
    "bytes": 3145192,
    "sha256": "6d57f072693d0d85cb576e611ddc3cea2dd41284b9720afe900fc4a06cf42a4c",
    "duration": 114.697,
    "cues": [
      {
        "start": 0.0,
        "end": 4.373042,
        "text": "Willkommen bei ANITEW. Ich bin dein KI-generierter Lerncoach."
      },
      {
        "start": 4.973042,
        "end": 8.071833,
        "text": "Ich begleite dich durch deine Lektionen."
      },
      {
        "start": 8.521833,
        "end": 15.127083,
        "text": "ANITEW ist ein Gedächtnistraining. Der Gedanke dahinter: Gedächtnis ist Technik, kein Talent."
      },
      {
        "start": 15.577083,
        "end": 22.980083,
        "text": "Mit wenigen Minuten am Tag übst du Methoden, mit denen du dir Wörter, Zahlen, Texte und Zusammenhänge besser merkst."
      },
      {
        "start": 23.430083,
        "end": 27.2455,
        "text": "Und ANITEW misst, was am nächsten Tag tatsächlich noch da ist."
      },
      {
        "start": 27.6955,
        "end": 32.626333,
        "text": "Die Lernkurse sind in vier Kapitel gegliedert, zusammen vierzehn Kurse."
      },
      {
        "start": 33.076333,
        "end": 43.033417,
        "text": "Im ersten Kapitel geht es um Texte und Wörter: lange Texte inhaltlich behalten, Texte wortgetreu lernen und lange Wörter sicher behalten."
      },
      {
        "start": 43.483417,
        "end": 51.923792,
        "text": "Das zweite Kapitel legt die Grundlagen: aktives Abrufen, verteiltes Wiederholen, sinnvolle Einheiten bilden und Zusammenhänge selbst erklären."
      },
      {
        "start": 52.373792,
        "end": 64.087708,
        "text": "Im dritten Kapitel lernst du Merktechniken: mit Geschichten, mit Orten, mit Schlüsselwörtern und mit Zahlenbildern, dazu alle zehn Ziffer-Laute und wie du Namen mit Gesichtern verbindest."
      },
      {
        "start": 64.537708,
        "end": 70.186,
        "text": "Das vierte Kapitel bringt alles zusammen: Du lernst, passende Vorgehensweisen zu unterscheiden."
      },
      {
        "start": 70.636,
        "end": 82.5895,
        "text": "Jeder Kurs läuft gleich ab. Zuerst erkläre ich dir die Methode an einem Beispiel, in etwa zwei Minuten. Dann rufst du das Beispiel selbst ab, ohne Vorlage. Danach vergleichst du mit dem Original und übst weiter."
      },
      {
        "start": 83.0395,
        "end": 89.963833,
        "text": "Jeder Kurs hat drei Stufen: ein geführtes Beispiel, ein neues Beispiel und zum Schluss dein eigenes Material."
      },
      {
        "start": 90.413833,
        "end": 105.403042,
        "text": "Du kannst jeden Kurs als Video ansehen, nur anhören oder lesen. Sprache, Untertitel und Tempo wählst du selbst, und für unterwegs lädst du Kurse auf dein Gerät. Auch deinen Coach suchst du dir aus: Atta, Lin oder Noah."
      },
      {
        "start": 105.853042,
        "end": 108.235667,
        "text": "Fang am besten mit dem ersten Kurs an."
      },
      {
        "start": 108.835667,
        "end": 111.377417,
        "text": "Ich freue mich darauf, mit dir zu lernen."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "noah",
    "language": "en",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-introduction-en-3937dbd91e7d.mp4",
    "bytes": 2991199,
    "sha256": "3937dbd91e7dcc8d8687c1a02182ae28c1578e2a975046b95e689eabd3171467",
    "duration": 109.2,
    "cues": [
      {
        "start": 0.0,
        "end": 4.08,
        "text": "Welcome to ANITEW. I am your AI-generated learning coach."
      },
      {
        "start": 4.68,
        "end": 6.68,
        "text": "I will guide you through your lessons."
      },
      {
        "start": 7.13,
        "end": 13.05,
        "text": "ANITEW is memory training. The idea behind it: memory is technique, not talent."
      },
      {
        "start": 13.5,
        "end": 20.3,
        "text": "With a few minutes a day, you practise methods that help you remember words, numbers, texts and connections better."
      },
      {
        "start": 20.75,
        "end": 24.35,
        "text": "And ANITEW measures what is actually still there the next day."
      },
      {
        "start": 24.8,
        "end": 29.28,
        "text": "The courses are organised into four chapters, fourteen courses in all."
      },
      {
        "start": 29.73,
        "end": 38.45,
        "text": "The first chapter is about texts and words: remembering the meaning of long texts, learning a text word for word, and remembering long words."
      },
      {
        "start": 38.9,
        "end": 47.14,
        "text": "The second chapter lays the foundations: active recall, spaced practice, building meaningful groups and explaining relationships yourself."
      },
      {
        "start": 47.59,
        "end": 58.15,
        "text": "In the third chapter, you learn memory techniques: with stories, with places, with keywords and with number images, plus all ten digit sounds and how to connect names and faces."
      },
      {
        "start": 58.6,
        "end": 63.96,
        "text": "The fourth chapter brings everything together: you learn to choose between related approaches."
      },
      {
        "start": 64.41,
        "end": 77.45,
        "text": "Every course follows the same pattern. First, I explain the method with an example, in about two minutes. Then you recall the example yourself, without looking. After that, you compare it with the original and keep practising."
      },
      {
        "start": 77.9,
        "end": 84.86,
        "text": "Every course has three levels: a guided example, a new example and, finally, your own material."
      },
      {
        "start": 85.31,
        "end": 99.95,
        "text": "You can watch each course as a video, just listen to it, or read it. You choose the language, subtitles and speed yourself, and you can download courses to your device for when you are on the go. You also choose your coach: Atta, Lin or Noah."
      },
      {
        "start": 100.4,
        "end": 102.88,
        "text": "It is best to start with the first course."
      },
      {
        "start": 103.48,
        "end": 105.88,
        "text": "I look forward to learning with you."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  },
  {
    "coach": "noah",
    "language": "fr",
    "mime": "video/mp4",
    "src": "/course-media/video/noah-introduction-fr-736f6a666657.mp4",
    "bytes": 3073252,
    "sha256": "736f6a6666575da7849f1faf305c1c55c1221dafead2fe149258ec4cce5661b4",
    "duration": 115.565,
    "cues": [
      {
        "start": 0.0,
        "end": 4.775792,
        "text": "Bienvenue sur ANITEW. Je suis ton coach d’apprentissage généré par IA."
      },
      {
        "start": 5.375792,
        "end": 8.000375,
        "text": "Je t’accompagne tout au long de tes leçons."
      },
      {
        "start": 8.450375,
        "end": 14.900792,
        "text": "ANITEW est un entraînement de la mémoire. L’idée de départ : la mémoire est une technique, pas un talent."
      },
      {
        "start": 15.350792,
        "end": 22.998,
        "text": "En quelques minutes par jour, tu pratiques des méthodes qui t’aident à mieux retenir des mots, des nombres, des textes et des liens."
      },
      {
        "start": 23.448,
        "end": 26.789333,
        "text": "Et ANITEW mesure ce qui reste vraiment le lendemain."
      },
      {
        "start": 27.239333,
        "end": 31.377458,
        "text": "Les cours sont répartis en quatre chapitres, quatorze cours en tout."
      },
      {
        "start": 31.827458,
        "end": 40.272708,
        "text": "Le premier chapitre porte sur les textes et les mots : retenir le sens d’un texte long, apprendre un texte mot pour mot et retenir les mots longs."
      },
      {
        "start": 40.722708,
        "end": 48.689125,
        "text": "Le deuxième chapitre pose les bases : le rappel actif, les révisions espacées, les groupes cohérents et expliquer soi-même les relations."
      },
      {
        "start": 49.139125,
        "end": 62.135833,
        "text": "Dans le troisième chapitre, tu apprends des techniques de mémorisation : avec des histoires, avec des lieux, avec des mots-clés et avec des images de nombres, ainsi que les dix sons des chiffres et comment relier les noms aux visages."
      },
      {
        "start": 62.585833,
        "end": 67.999458,
        "text": "Le quatrième chapitre rassemble tout : tu apprends à choisir entre des démarches proches."
      },
      {
        "start": 68.449458,
        "end": 82.244958,
        "text": "Chaque cours se déroule de la même façon. D’abord, je t’explique la méthode sur un exemple, en deux minutes environ. Ensuite, tu rappelles l’exemple toi-même, sans modèle. Puis tu compares avec l’original et tu continues à t’entraîner."
      },
      {
        "start": 82.694958,
        "end": 90.421958,
        "text": "Chaque cours comporte trois niveaux : un exemple guidé, un nouvel exemple et, pour finir, ton propre matériel."
      },
      {
        "start": 90.871958,
        "end": 106.025625,
        "text": "Tu peux regarder chaque cours en vidéo, simplement l’écouter ou le lire. Tu choisis toi-même la langue, les sous-titres et la vitesse, et tu peux télécharger les cours sur ton appareil pour les emporter. Tu choisis aussi ton coach : Atta, Lin ou Noah."
      },
      {
        "start": 106.475625,
        "end": 109.259458,
        "text": "Le mieux est de commencer par le premier cours."
      },
      {
        "start": 109.859458,
        "end": 112.245208,
        "text": "Je me réjouis d’apprendre avec toi."
      }
    ],
    "credits": [
      {
        "name": "Coach animation · SoulX-FlashHead Pro · Apache 2.0",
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
    ]
  }
]
export function courseIntroduction(language:CourseLanguage,coach:CoachId):CourseIntroductionVideo|undefined{
 return courseIntroductions.find(v=>v.language===language&&v.coach===coach)
}
