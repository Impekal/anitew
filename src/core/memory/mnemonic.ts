/**
 * Merkhilfe zum Namen, ohne KI (Ausbau Schritt 1, 4.12.2026).
 *
 * Die klassische Technik für Namen: Aus dem Namen wird ein Bild, das ähnlich klingt („Werner“ →
 * „Wärmflasche“), und das Bild wird mit einem auffälligen Merkmal der Person verbunden („die Wärmflasche
 * auf der roten Brille“). Hier wird nur **vorgeschlagen** – übernehmen, ändern oder überspringen
 * entscheidet der Mensch. Lokal und deterministisch: gleiche Eingabe, gleicher Vorschlag.
 *
 * Gesucht wird in einer Liste bildhafter Alltagswörter das Wort, das mit dem Namen am längsten
 * gleich anfängt (nach einer groben Lautangleichung: ä→e, ph→f, th→t …). Unter drei gleichen Lauten
 * ist es kein Klangbild mehr – dann schlägt die Merkhilfe ein Bild zum Anfangsbuchstaben vor.
 */

export interface Mnemonic {
  /** Das Klangbild (z. B. „Wärmflasche“) – oder ein Wort mit demselben Anfangslaut. */
  readonly image: string
  /** Wie gut es klingt: Zahl der gleichen Anfangslaute. */
  readonly match: number
  /** Der ganze Merksatz zum Übernehmen oder Ändern. */
  readonly sentence: string
}

const WORDS: Record<string, readonly string[]> = {
  de: [
    'Anker', 'Ananas', 'Apfel', 'Ampel', 'Adler', 'Akku', 'Albatros', 'Alpaka', 'Amboss', 'Angel', 'Antenne', 'Arena',
    'Ball', 'Banane', 'Bart', 'Bär', 'Berg', 'Besen', 'Biene', 'Birne', 'Blitz', 'Boot', 'Brezel', 'Brille', 'Brunnen', 'Burg', 'Butter',
    'Clown', 'Christbaum', 'Chili', 'Dach', 'Dackel', 'Daniel', 'Delfin', 'Diamant', 'Drache', 'Domino', 'Dose', 'Dusche',
    'Eimer', 'Eis', 'Elch', 'Elefant', 'Engel', 'Ente', 'Erdbeere', 'Esel', 'Eule',
    'Fahne', 'Fass', 'Feder', 'Fenster', 'Feuer', 'Fisch', 'Flamingo', 'Flasche', 'Floh', 'Frosch', 'Fuchs',
    'Gabel', 'Gans', 'Garten', 'Geige', 'Geld', 'Gitarre', 'Glocke', 'Gold', 'Gorilla', 'Gurke',
    'Hafen', 'Hahn', 'Hammer', 'Hase', 'Hecht', 'Helm', 'Herd', 'Herz', 'Hund', 'Hut',
    'Igel', 'Iglu', 'Insel', 'Jacke', 'Jaguar', 'Joghurt', 'Jongleur',
    'Kaktus', 'Kamel', 'Kanne', 'Karotte', 'Katze', 'Kerze', 'Kirsche', 'Klavier', 'Koffer', 'Krone', 'Kuchen',
    'Lampe', 'Laterne', 'Leiter', 'Löwe', 'Löffel', 'Luftballon', 'Lupe',
    'Marmelade', 'Maus', 'Melone', 'Messer', 'Mond', 'Möwe', 'Mühle', 'Murmel',
    'Nadel', 'Nashorn', 'Nest', 'Nudel', 'Nuss',
    'Ofen', 'Ohr', 'Orange', 'Orgel', 'Otter',
    'Palme', 'Panda', 'Papagei', 'Pferd', 'Pinsel', 'Pirat', 'Pizza', 'Pudel', 'Puppe',
    'Rabe', 'Rakete', 'Regenschirm', 'Ring', 'Ritter', 'Rose', 'Rübe',
    'Sahne', 'Säge', 'Schaf', 'Schere', 'Schiff', 'Schnecke', 'Schwan', 'Seife', 'Sonne', 'Spiegel', 'Stern',
    'Tasse', 'Teller', 'Tiger', 'Tomate', 'Topf', 'Traktor', 'Trommel', 'Tulpe',
    'Uhr', 'Uhu', 'Vase', 'Vogel', 'Vulkan',
    'Waage', 'Wal', 'Wärmflasche', 'Wecker', 'Wolke', 'Wurm', 'Wurst',
    'Zebra', 'Zelt', 'Ziege', 'Zitrone', 'Zug',
  ],
  en: [
    'anchor', 'apple', 'arrow', 'axe', 'bag', 'ball', 'banana', 'barrel', 'basket', 'bear', 'bell', 'bench', 'berry', 'bird', 'boat', 'bone', 'brick', 'bridge', 'broom', 'bucket',
    'cake', 'camel', 'candle', 'carrot', 'castle', 'cat', 'chair', 'cherry', 'clock', 'cloud', 'clown', 'coin', 'crab', 'crown', 'cup',
    'daisy', 'dart', 'deer', 'diamond', 'dog', 'dolphin', 'donkey', 'door', 'dragon', 'drum', 'duck',
    'eagle', 'egg', 'elephant', 'engine', 'fan', 'feather', 'fence', 'fire', 'fish', 'flag', 'flute', 'fork', 'fox', 'frog',
    'garden', 'ghost', 'giraffe', 'glass', 'glove', 'goat', 'gold', 'grape', 'guitar',
    'hammer', 'harp', 'hat', 'heart', 'helmet', 'honey', 'horse', 'igloo', 'island', 'jacket', 'jam', 'jelly', 'jet',
    'kettle', 'key', 'king', 'kite', 'ladder', 'lamp', 'lemon', 'lion', 'lock', 'magnet', 'map', 'mirror', 'monkey', 'moon', 'mouse',
    'nail', 'nest', 'net', 'nut', 'oar', 'orange', 'owl', 'pan', 'parrot', 'pear', 'pen', 'piano', 'pig', 'pirate', 'pizza', 'plane',
    'queen', 'rabbit', 'rainbow', 'ring', 'robot', 'rocket', 'rose', 'sail', 'saw', 'shark', 'sheep', 'shell', 'ship', 'shoe', 'snail', 'sock', 'spoon', 'star', 'sun',
    'table', 'tent', 'tiger', 'tomato', 'train', 'tree', 'trumpet', 'umbrella', 'van', 'violin', 'wagon', 'wall', 'whale', 'wheel', 'window', 'wolf', 'yacht', 'zebra',
  ],
  fr: [
    'abeille', 'ananas', 'ancre', 'âne', 'arbre', 'avion', 'ballon', 'banane', 'bateau', 'bougie', 'bouteille', 'brosse', 'cactus', 'canard', 'carotte', 'cerise', 'chameau', 'chapeau', 'chat', 'château', 'cheval', 'chien', 'citron',
    'clé', 'cloche', 'clown', 'coq', 'couronne', 'crabe', 'dauphin', 'dé', 'diamant', 'dragon', 'éléphant', 'escargot', 'étoile', 'fenêtre', 'feu', 'fleur', 'flûte', 'fourchette', 'fraise', 'fromage',
    'gâteau', 'girafe', 'glace', 'guitare', 'hibou', 'horloge', 'igloo', 'île', 'jardin', 'journal', 'kangourou', 'lampe', 'lapin', 'lion', 'loup', 'lune', 'marteau', 'melon', 'miroir', 'montagne', 'moulin', 'mouton',
    'nid', 'nuage', 'oiseau', 'orange', 'ours', 'palmier', 'parapluie', 'perroquet', 'piano', 'pirate', 'pizza', 'poisson', 'pomme', 'renard', 'robot', 'rose', 'sapin', 'serpent', 'soleil', 'souris',
    'tambour', 'tasse', 'tigre', 'tomate', 'train', 'trompette', 'tulipe', 'vache', 'vase', 'violon', 'volcan', 'zèbre',
  ],
  es: [
    'abeja', 'árbol', 'ancla', 'balón', 'barco', 'bota', 'botella', 'burro', 'caballo', 'cactus', 'camello', 'campana', 'cangrejo', 'castillo', 'cereza', 'corona', 'delfín', 'diamante', 'dragón', 'elefante', 'estrella',
    'flor', 'fresa', 'gato', 'globo', 'guitarra', 'helado', 'isla', 'jardín', 'lámpara', 'león', 'limón', 'llave', 'luna', 'manzana', 'martillo', 'melón', 'mono', 'naranja', 'nube', 'oso', 'oveja',
    'paraguas', 'pato', 'perro', 'piano', 'pirata', 'pizza', 'plátano', 'rana', 'ratón', 'reloj', 'robot', 'rosa', 'sol', 'taza', 'tambor', 'tigre', 'tomate', 'tren', 'trompeta', 'vaca', 'vela', 'volcán', 'zapato',
  ],
  it: [
    'albero', 'ancora', 'ape', 'arancia', 'asino', 'banana', 'barca', 'bottiglia', 'cactus', 'cammello', 'campana', 'candela', 'cane', 'cappello', 'castello', 'cavallo', 'chitarra', 'ciliegia', 'corona', 'delfino', 'diamante', 'drago',
    'elefante', 'fiore', 'fragola', 'gatto', 'gelato', 'giraffa', 'granchio', 'isola', 'lampada', 'leone', 'limone', 'luna', 'martello', 'mela', 'melone', 'mulino', 'nuvola', 'orologio', 'orso', 'ombrello',
    'palla', 'pappagallo', 'pecora', 'pesce', 'pianoforte', 'pirata', 'pizza', 'rana', 'robot', 'rosa', 'sole', 'stella', 'tamburo', 'tazza', 'tigre', 'pomodoro', 'treno', 'tromba', 'vaso', 'violino', 'vulcano',
  ],
  pt: [
    'abelha', 'âncora', 'árvore', 'balão', 'banana', 'barco', 'bola', 'burro', 'cacto', 'camelo', 'castelo', 'cavalo', 'cereja', 'chapéu', 'coroa', 'diamante', 'dragão', 'elefante', 'estrela', 'flor', 'gato', 'gelado', 'girafa', 'guitarra',
    'ilha', 'jardim', 'lâmpada', 'leão', 'limão', 'lua', 'maçã', 'martelo', 'melão', 'moinho', 'nuvem', 'ovelha', 'pato', 'peixe', 'piano', 'pirata', 'pizza', 'rato', 'relógio', 'robô', 'rosa', 'sol', 'tambor', 'tigre', 'tomate', 'trompete', 'vaca', 'vela', 'vulcão',
  ],
}

// Ohne Fallbeugung: „Bild: Wärmflasche + rote Brille“ stimmt in jeder Sprache, „bei rote Brille“ nicht.
const TEMPLATES: Record<string, { sound: string; letter: string; picture: string }> = {
  de: { sound: '„{name}“ klingt wie {image}.', letter: '„{name}“ beginnt wie {image}.', picture: 'Dein Bild: {image} + {feature} – groß und unübersehbar.' },
  en: { sound: '“{name}” sounds like {image}.', letter: '“{name}” starts like {image}.', picture: 'Your picture: {image} + {feature} – huge and impossible to miss.' },
  fr: { sound: '« {name} » ressemble à {image}.', letter: '« {name} » commence comme {image}.', picture: 'Ton image : {image} + {feature} – énorme et impossible à manquer.' },
  es: { sound: '«{name}» suena a {image}.', letter: '«{name}» empieza como {image}.', picture: 'Tu imagen: {image} + {feature}, enorme e imposible de pasar por alto.' },
  it: { sound: '«{name}» suona come {image}.', letter: '«{name}» inizia come {image}.', picture: 'La tua immagine: {image} + {feature}, enorme e impossibile da non notare.' },
  pt: { sound: '«{name}» soa como {image}.', letter: '«{name}» começa como {image}.', picture: 'A tua imagem: {image} + {feature}, enorme e impossível de ignorar.' },
}

/** Grobe Lautangleichung: Was gleich klingt, soll gleich aussehen. */
export function soundKey(word: string): string {
  return word
    .toLocaleLowerCase()
    // „ä“ klingt wie „e“ (Wärme ~ Werner), „äu“ wie „eu“; erst danach fallen die übrigen Akzente.
    .replace(/ä/gu, 'e')
    .normalize('NFD')
    .replace(/[̀-ͯ]/gu, '')
    .replace(/ph/gu, 'f')
    .replace(/th/gu, 't')
    .replace(/ck/gu, 'k')
    .replace(/c(?=[aou])/gu, 'k')
    .replace(/qu/gu, 'kw')
    .replace(/v/gu, 'w')
    .replace(/y/gu, 'i')
    .replace(/z/gu, 's')
    .replace(/(.)\1+/gu, '$1')
    .replace(/[^a-z]/gu, '')
}

function common(a: string, b: string): number {
  let n = 0
  while (n < a.length && n < b.length && a[n] === b[n]) n++
  return n
}

function words(language: string): readonly string[] {
  return WORDS[language.slice(0, 2)] ?? WORDS.en!
}

/** Das beste Klangbild zum Namen – nie der Name selbst. */
export function soundImage(name: string, language: string): { image: string; match: number } | undefined {
  const key = soundKey(name.split(/\s+/u)[0] ?? name)
  if (key === '') return undefined
  let best: { image: string; match: number } | undefined
  for (const word of words(language)) {
    const other = soundKey(word)
    if (other === key) continue
    const match = common(key, other)
    if (match === 0) continue
    // Länger gleich gewinnt; bei Gleichstand das kürzere Wort (es klingt näher), dann alphabetisch.
    if (best === undefined || match > best.match || (match === best.match && (word.length < best.image.length || (word.length === best.image.length && word < best.image)))) {
      best = { image: word, match }
    }
  }
  return best
}

/** Der Vorschlag: Klangbild plus Merkmal als ein Satz. */
export function suggestMnemonic(name: string, feature: string, language: string): Mnemonic | undefined {
  const found = soundImage(name, language)
  if (found === undefined) return undefined
  const copy = TEMPLATES[language.slice(0, 2)] ?? TEMPLATES.en!
  const fill = (text: string) => text.replaceAll('{name}', name.trim()).replaceAll('{image}', found.image).replaceAll('{feature}', feature.trim())
  const first = fill(found.match >= 3 ? copy.sound : copy.letter)
  const sentence = feature.trim() === '' ? first : `${first} ${fill(copy.picture)}`
  return { image: found.image, match: found.match, sentence }
}
