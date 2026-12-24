import type { CourseText } from "./courseTextType.ts"
// Kurstexte Spanisch. Lokal übersetzt (24.12.2026) aus der englischen und französischen Fassung; muttersprachliche Endprüfung offen.
export const courseTextEs: CourseText = {
 "courses": {
  "text-meaning": {
   "title": "Recuerda el sentido de textos largos",
   "purpose": "Aprende a recordar sin mirar las ideas de un texto y cómo se relacionan. Te sirve para textos informativos, presentaciones y la preparación de exámenes.",
   "limit": "Un resumen no conserva todos los detalles. Si hacen falta cifras o palabras exactas, practícalas por separado. Empieza con un fragmento corto y alárgalo cuando ya puedas explicarlo.",
   "steps": [
    "Lee un fragmento y aclara los términos desconocidos.",
    "Agrúpalo por ideas y ponle a cada grupo un título breve.",
    "Hazte una pregunta para cada parte: ¿qué ocurre, por qué y con qué resultado?",
    "Oculta el texto y responde con tus propias palabras.",
    "Compara con el original. Corrige las ideas que faltan y las relaciones equivocadas.",
    "Vuelve a recordarlo más tarde. Ajusta el intervalo según lo bien que lo recuerdes."
   ],
   "example": "Un pueblo planta árboles junto a una carretera con mucho tráfico. Sus copas dan sombra. El agua se evapora a través de las hojas y contribuye a refrescar el ambiente. Para mantenerse sanos en épocas secas, los árboles necesitan suficiente agua y espacio para sus raíces.",
   "explanation": "Tres grupos: acción (plantar árboles), efectos (sombra y evaporación) y requisitos (agua y espacio para las raíces). El esquema conserva la relación entre ellos.",
   "prompt": "Sin mirar, explica la acción, cómo funciona y qué necesita.",
   "criteria": [
    "Se plantan árboles junto a la carretera.",
    "La sombra y la evaporación contribuyen a refrescar.",
    "El agua y el espacio para las raíces aparecen como requisitos."
   ],
   "transfer": "Elige un texto informativo breve. Escribe tres preguntas guía, aparta el texto y respóndelas. Aumenta poco a poco la longitud.",
   "ownCriteria": [
    "Están las ideas principales.",
    "Las relaciones entre las ideas son correctas.",
    "He comprobado con el texto original las ideas que faltaban o eran erróneas."
   ]
  },
  "text-verbatim": {
   "title": "Aprende un texto palabra por palabra",
   "purpose": "Practica el texto exacto de un poema, una definición o un discurso breve. También cuentan las palabras pequeñas y su orden.",
   "limit": "Recordar un texto al pie de la letra no demuestra que lo entiendas. Aclara primero el sentido. Las imágenes mentales pueden ayudar con el orden de las ideas, pero no sustituyen la práctica del texto exacto.",
   "steps": [
    "Entiende el texto y elige un fragmento breve y con sentido.",
    "Léelo con atención y dilo una vez en voz alta y con claridad.",
    "Ocúltalo y dilo o escríbelo de memoria.",
    "Compara palabra por palabra. Corrige omisiones, cambios de orden y palabras añadidas.",
    "Practica el siguiente fragmento y después la transición entre ambos. A veces empieza por la mitad.",
    "Vuelve a recordarlo más tarde sin mirar. Amplía el fragmento cuando el actual te salga con seguridad."
   ],
   "example": "Por la mañana abro la ventana. El aire fresco entra en la habitación. Luego empiezo mi día.",
   "explanation": "Las tres frases forman tres unidades de práctica. Aprende la primera, luego la segunda y la transición entre ambas. En un intento posterior, empieza también por «El aire fresco…».",
   "prompt": "Escribe de memoria las tres frases con la mayor exactitud posible.",
   "criteria": [
    "Están todas las palabras y en el orden correcto.",
    "Paso de una frase a otra sin mirar.",
    "Puedo explicar qué significa el texto."
   ],
   "transfer": "Elige un fragmento breve cuyo texto exacto sea importante para ti. Compáralo tú mismo con el original; una paráfrasis no cumple este objetivo concreto."
  },
  "long-words": {
   "title": "Recuerda palabras largas",
   "purpose": "Divide una palabra larga en partes con significado, vuelve a unirlas y practica su significado, su pronunciación y su escritura.",
   "limit": "Las partes con significado no siempre coinciden con las sílabas habladas. Algunos términos técnicos no contienen ninguna parte conocida. Comprueba su significado y su pronunciación antes de practicar.",
   "steps": [
    "Aclara el significado de la palabra completa.",
    "Identifica las partes conocidas y explica qué aporta cada una.",
    "Fíjate en los cambios ortográficos y en los elementos de unión.",
    "Di las partes despacio y después la palabra completa con fluidez. Los límites de las sílabas pueden no coincidir con los del significado.",
    "Oculta el ejemplo, escribe la palabra completa y explícala.",
    "Comprueba la escritura y el significado. Practica las partes dudosas y vuelve a unir la palabra completa."
   ],
   "example": "unpredictability",
   "explanation": "un | predict | ability (imprevisibilidad): «un» = no, «predict» = prever, «ability» = capacidad, cualidad. Es la cualidad de ser difícil o imposible de prever. La e final de «predictable» no se mantiene en «unpredictability». Son unidades de significado útiles, no una guía de pronunciación.",
   "prompt": "Escribe de memoria la palabra completa. Después explica en voz alta su significado y dila con fluidez.",
   "criteria": [
    "La palabra completa está bien escrita.",
    "Puedo explicar su significado.",
    "He dicho la palabra completa en voz alta; si tengo dudas, consulto una fuente de pronunciación fiable."
   ],
   "transfer": "Elige una palabra larga que te importe. Busca sus partes con significado y practica después la palabra completa. Aplica las reglas de formación de palabras y de pronunciación de su idioma."
  },
  "active-recall": {
   "title": "Recuperación activa",
   "purpose": "Intenta recuperar la información sin mirar la fuente. Así ves qué puedes traer a la memoria y qué necesita más trabajo. Te sirve para datos, conceptos y relaciones.",
   "limit": "Reconocer una respuesta al leerla no significa que puedas recuperarla tú solo. Un intento fallido no es un veredicto definitivo: revisa y entiende la respuesta correcta y vuelve a intentarlo. Adivinar una y otra vez sin comprobar puede afianzar los errores.",
   "steps": [
    "Elige un fragmento pequeño de información que entiendas.",
    "Formula una pregunta clara que el material responda.",
    "Aparta la fuente y responde antes de comprobar.",
    "Compara con el original. Corrige lo que falta o está mal.",
    "Oculta la respuesta e intenta recuperarla otra vez.",
    "Ponte a prueba también más tarde. Repetir enseguida puede parecer fácil sin demostrar que lo retienes a largo plazo."
   ],
   "example": "Pregunta: ¿Por qué el agua que se evapora puede enfriar una superficie?\nRespuesta: La evaporación necesita energía. Esa energía se toma en forma de calor de la superficie y de su entorno.",
   "explanation": "Primero lee y entiende la respuesta. Después ocúltala y responde tú a la pregunta. Decir solo «el agua enfría» no explica la relación: lo importante es la energía necesaria y la transferencia de calor.",
   "prompt": "¿Por qué el agua que se evapora puede enfriar una superficie? Explícalo sin mirar.",
   "criteria": [
    "Mi respuesta dice que la evaporación necesita energía.",
    "Mi respuesta explica que el calor se toma de la superficie y de su entorno.",
    "He comparado mi explicación con la fuente y he corregido los errores."
   ],
   "ownCriteria": [
    "He formulado una pregunta clara sobre mi material.",
    "He intentado responder sin mirar.",
    "He comprobado con la fuente lo que faltaba o estaba mal y lo he corregido."
   ],
   "transfer": "Escribe una pregunta concreta sobre tu propio material. Responde sin mirar, compara después y vuelve a intentarlo más tarde. ANITEW también usa intentos de recuperación en sus sesiones de entrenamiento."
  },
  "spaced-practice": {
   "title": "Práctica espaciada",
   "purpose": "Reparte los intentos de recuperación en el tiempo. Así compruebas lo que retienes tras una pausa, en lugar de repetir una respuesta justo después de leerla.",
   "limit": "Ningún intervalo sirve para todas las personas y todos los temas. Influyen la dificultad, los conocimientos previos y el tiempo que quieras recordarlo. Este ejercicio breve explica el método; la retención duradera solo se puede comprobar con intentos posteriores.",
   "steps": [
    "Aprende una cantidad manejable de información y recupérala una vez sin mirar.",
    "Planifica otro intento de recuperación tras una pausa.",
    "Intenta responder antes de mostrar la solución.",
    "Tras un error, aclara el significado, corrígelo y vuelve a recuperarlo. Acorta el siguiente intervalo si te costó demasiado.",
    "Cuando la recuperación sea fiable, el siguiente intervalo puede alargarse.",
    "ANITEW ya programa repasos para los contenidos de entrenamiento guardados. Sigue los repasos pendientes en lugar de llevar un calendario paralelo."
   ],
   "example": "Mira aprende un concepto nuevo y lo explica sin mirar. Tras una pausa lo intenta de nuevo y descubre una laguna. Compara con la explicación correcta, cubre la laguna y programa el siguiente intento antes. Solo cuando lo recupera con fiabilidad alarga el intervalo.",
   "explanation": "Lo que cuenta es la pausa y el intento de recuperación. Leer diez veces seguidas no sustituye un intento de recuperación posterior. El error le indica a Mira qué debe repasar y le ayuda a ajustar el intervalo.",
   "prompt": "Describe cómo procede Mira: ¿qué hace antes de comprobar? ¿Cómo reacciona ante la laguna? ¿Cuándo puede alargar el intervalo?",
   "criteria": [
    "Describo la recuperación antes de comprobar la respuesta.",
    "Describo la comparación, la corrección y un intervalo más corto tras una recuperación difícil.",
    "Alargo los intervalos tras una recuperación fiable y no afirmo que exista un calendario universal."
   ],
   "transfer": "Usa los repasos pendientes de tus contenidos de entrenamiento guardados. Para material de fuera de la app, planifica una autoevaluación posterior y ajusta el intervalo a lo que realmente recuerdes. Completar este curso de lectura no crea tarjetas de repaso nuevas."
  },
  "meaningful-groups": {
   "title": "Forma grupos con sentido",
   "purpose": "Organiza datos sueltos en grupos con sentido. Una estructura útil te ayuda a ver el material con claridad y a buscarlo de forma sistemática al recordar.",
   "limit": "Agrupar por sí solo no garantiza recordarlo todo. Los grupos tienen que tener sentido para ti; un título no explica términos técnicos desconocidos. Si importa el orden original, practícalo por separado.",
   "steps": [
    "Aclara tu objetivo: el contenido, su orden o ambos.",
    "Busca rasgos comunes o relaciones.",
    "Crea unos pocos grupos manejables con títulos informativos.",
    "Explica por qué cada elemento pertenece a su grupo.",
    "Oculta la fuente. Recuerda primero los grupos y después su contenido.",
    "Compara con el original, completa lo que falta y vuelve a intentarlo más tarde."
   ],
   "example": "Manzana · martillo · camisa · pera · sierra · chaqueta · plátano · alicates · pantalones",
   "explanation": "Una estructura posible: fruta (manzana, pera, plátano), herramientas (martillo, sierra, alicates) y ropa (camisa, chaqueta, pantalones). Los títulos sirven de pistas de búsqueda. El ejercicio consiste en recordar los nueve elementos; su orden original no es el objetivo.",
   "prompt": "Recuerda sin mirar los tres grupos y todos los elementos que puedas de los nueve. El orden dentro de cada grupo lo eliges tú.",
   "criteria": [
    "He nombrado los grupos fruta, herramientas y ropa.",
    "He comprobado los nueve elementos con la fuente y he corregido los que faltaban o sobraban.",
    "Puedo explicar por qué cada elemento encaja en su grupo."
   ],
   "ownCriteria": [
    "Mis grupos tienen títulos con sentido.",
    "He recordado el contenido sin mirar y lo he comprobado con la fuente.",
    "He comprobado que al agrupar se conservan el orden o las relaciones que importan."
   ],
   "transfer": "Organiza un texto propio por ideas o una lista por categorías con sentido. No inventes grupos solo para llegar a un número concreto. Comprueba el contenido completo, no solo los títulos."
  },
  "self-explanation": {
   "title": "Explica tú mismo las relaciones",
   "purpose": "Explica con tus propias palabras por qué un paso tiene sentido o cómo se relacionan dos afirmaciones. Así descubres lagunas de comprensión que se pasan por alto fácilmente al leer.",
   "limit": "Una explicación fluida también puede ser incorrecta. Contrástala con una fuente fiable y reconoce lo que no sabes con seguridad. Este método apoya la práctica; no sustituye el conocimiento de la materia ni la comprobación de tu explicación.",
   "steps": [
    "Elige una relación manejable que quieras entender.",
    "Pregúntate por qué se sigue ese paso, qué se mantiene igual y qué cambiaría en otras condiciones.",
    "Formula una explicación sin copiar la fuente.",
    "Compárala con el razonamiento original. Separa los hechos comprobados de las suposiciones.",
    "Corrige las lagunas y aplica tu explicación a un ejemplo parecido.",
    "Más tarde, vuelve a explicar la relación sin mirar."
   ],
   "example": "Tres cuartos equivalen a seis octavos: 3/4 = 6/8. Si partes por la mitad cada una de las cuatro partes iguales, obtienes ocho partes iguales. Los tres cuartos elegidos pasan a ser seis octavos. La cantidad elegida sigue siendo la misma.",
   "explanation": "«Multiplica el numerador y el denominador por dos» describe una regla. Partir por la mitad las partes iguales explica por qué el valor no cambia. Para transferir la idea, piensa por qué 2/3 y 4/6 expresan la misma proporción.",
   "prompt": "Explica sin mirar por qué 3/4 y 6/8 son iguales. Después aplica tu razonamiento a 2/3 y 4/6.",
   "criteria": [
    "Explico que cada parte igual se vuelve a partir por la mitad.",
    "Explico por qué la cantidad elegida sigue siendo la misma.",
    "He aplicado el razonamiento a 2/3 y 4/6 y lo he comprobado con el mismo principio."
   ],
   "ownCriteria": [
    "He respondido a una pregunta de tipo por qué o cómo sobre mi material.",
    "He comprobado mi explicación con la fuente en lugar de tomar suposiciones por hechos.",
    "He aplicado mi explicación a un ejemplo parecido o he encontrado un límite de su validez."
   ],
   "transfer": "Elige un paso de tu material de estudio y explica por qué es válido. Busca un ejemplo parecido y comprueba con él tu explicación. Si no puedes verificar el razonamiento con seguridad, anota la pregunta abierta en lugar de fingir certeza."
  },
  "story-method": {
   "title": "Conecta elementos con historias",
   "purpose": "Conecta elementos mediante una acción imaginada. Los enlaces te ayudan a recordar una lista corta en el orden previsto.",
   "limit": "Una historia fácil de recordar no conserva automáticamente el texto exacto. Comprueba si tus imágenes te llevan de vuelta a los elementos previstos.",
   "steps": [
    "Elige unos pocos elementos concretos.",
    "Conéctalos mediante acciones en el orden necesario.",
    "Imagina las acciones de modo que cada imagen lleve a la siguiente.",
    "Oculta la lista y recorre mentalmente la historia.",
    "Nombra los elementos, comprueba el orden y mejora los enlaces poco claros."
   ],
   "example": "Llave → limón → bicicleta",
   "explanation": "Una llave gigante exprime un limón. Su zumo hace girar las ruedas de una bicicleta. Las dos transiciones son acciones; tres imágenes sueltas no darían esos enlaces.",
   "prompt": "Recuerda los tres elementos en orden y describe las acciones que los conectan.",
   "criteria": [
    "He nombrado llave, limón y bicicleta en ese orden.",
    "He explicado la acción de la llave al limón y del limón a la bicicleta.",
    "He comprobado mi recuerdo con la fuente."
   ],
   "transfer": "Prueba con una lista corta propia. Si falta un elemento, mejora el enlace que lleva a él. La lección de historias del entrenamiento sigue disponible.",
   "ownCriteria": [
    "He recordado mis elementos en el orden necesario.",
    "Mi historia conecta elementos consecutivos con acciones claras.",
    "He comprobado con la lista original los elementos que faltaban."
   ]
  },
  "method-of-loci": {
   "title": "Usa lugares como pistas para la memoria",
   "purpose": "En el método de los lugares colocas contenidos imaginados en puntos fijos de un recorrido conocido. Al recorrerlo mentalmente, esos puntos te dan pistas para recuperarlos.",
   "limit": "Aprende primero un recorrido estable. Las imágenes parecidas en el mismo lugar pueden confundirse. Los lugares ayudan con la estructura y el orden, pero no garantizan el texto exacto.",
   "steps": [
    "Elige un recorrido conocido con lugares claramente distintos.",
    "Fija su orden y repasa el recorrido sin material de estudio.",
    "Conecta un elemento con cada lugar mediante una escena imaginada y vívida.",
    "Recorre el camino sin mirar y nombra los elementos.",
    "Compara lo que recuerdas y mejora los lugares confusos o las imágenes débiles."
   ],
   "example": "Recorrido de ejemplo: puerta de entrada → zapatero → mesa de la cocina. Elementos: pan → jabón → vela.",
   "explanation": "Una barra de pan gigante bloquea la puerta de entrada. El zapatero rebosa espuma de jabón. Una vela brilla en la mesa de la cocina. Es solo un recorrido de ejemplo; para tu propio aprendizaje, usa un recorrido que conozcas de verdad.",
   "prompt": "Visita mentalmente los tres lugares. Escribe el elemento asociado a cada uno.",
   "criteria": [
    "He asignado el pan a la puerta de entrada, el jabón al zapatero y la vela a la mesa de la cocina.",
    "He recordado los lugares en su orden fijo.",
    "He comparado las asociaciones con la fuente."
   ],
   "transfer": "Usa el palacio de la memoria de la app para crear un recorrido conocido o usa uno que ya tengas. Empieza con pocos lugares y comprueba que los distingues con claridad."
  },
  "keyword-method": {
   "title": "Conecta vocabulario con palabras clave",
   "purpose": "Una palabra conocida que suene parecido puede servir de puente hacia el significado de una palabra extranjera. Une la palabra clave y el significado en una imagen y comprueba después la palabra real.",
   "limit": "Un sonido parecido no es la pronunciación correcta. Algunas palabras no ofrecen ninguna palabra clave útil. Comprueba por separado la pronunciación, la escritura y el uso en una frase.",
   "steps": [
    "Comprueba el significado de la palabra nueva y su pronunciación correcta.",
    "Busca una palabra conocida que suene parecido.",
    "Imagina una conexión clara entre esa palabra clave y el significado.",
    "Recupera el significado a partir de la palabra y la palabra a partir de su significado.",
    "Comprueba la pronunciación original, la escritura y una frase de ejemplo."
   ],
   "example": "Francés: pain = pan. Ejemplo: Je mange du pain. = Como pan.",
   "explanation": "La palabra inglesa «pan» significa sartén (no pan) y puede servir de pista sonora aproximada: imagina un pan que salta de una sartén. El francés pain tiene una vocal nasal y no se pronuncia como el inglés pan ni como el inglés pain. La pista es un puente para la memoria, no un modelo de pronunciación.",
   "prompt": "¿Qué palabra francesa significa pan? Escribe de memoria la palabra, su significado y la frase de ejemplo.",
   "criteria": [
    "He asociado correctamente pain con pan.",
    "He comparado «Je mange du pain.» con la fuente.",
    "Distingo la pista sonora de la pronunciación francesa real y, si tengo dudas, consulto una fuente de pronunciación fiable."
   ],
   "transfer": "Prueba con una palabra que de verdad necesites. Practica también la dirección inversa: ¿puedes recuperar la forma extranjera a partir de su significado? Si la palabra clave te confunde, cambia el puente o usa la recuperación directa."
  },
  "number-images": {
   "title": "Convierte números en imágenes",
   "purpose": "El sistema Major asigna sonidos consonánticos a los dígitos. Con ellos formas una palabra e imaginas una imagen que puedes volver a convertir en el número.",
   "limit": "Aprende primero las correspondencias. Una imagen que no se puede descifrar con seguridad no ayuda a recordar el número exacto. Esta introducción usa dos dígitos; las lecciones Major existentes enseñan más correspondencias.",
   "steps": [
    "Aprende primero unos pocos pares fijos de dígito y sonido.",
    "Lee los sonidos en el orden de los dígitos.",
    "Añade vocales para formar una palabra concreta.",
    "Comprueba si la palabra contiene otros sonidos consonánticos que codificarían dígitos de más.",
    "Recupera la palabra a partir de la imagen y vuelve a convertir sus sonidos en el número."
   ],
   "example": "1 → t/d; 2 → n. El número 12 puede convertirse en la imagen de una lata, en inglés «tin»: t + n.",
   "explanation": "Aquí la vocal no cuenta. En la dirección inversa, la t da 1 y la n da 2: vuelves a tener 12. Lo que importa es la secuencia de sonidos, no solo las letras escritas.",
   "prompt": "¿Qué número codifica la imagen de la lata («tin»)? Explica el camino de vuelta a través de los dos sonidos consonánticos.",
   "criteria": [
    "He dado el número 12.",
    "He asignado la t al 1 y la n al 2.",
    "He explicado por qué la vocal no añade ningún dígito."
   ],
   "transfer": "Practica más correspondencias fijas en las lecciones Major existentes antes de pasar a números más largos. Comprueba que cada imagen que crees se descifre exactamente en el número previsto."
  },
  "major-digits": {
   "title": "Los diez sonidos de los dígitos",
   "purpose": "Aprendes los diez pares fijos de dígito y sonido del sistema Major. Solo así puedes convertir cualquier número en una palabra, y al revés.",
   "limit": "Diez pares a la vez son muchos. Apréndelos en grupos pequeños y repítelos hasta que te salgan sin pensar. Cuentan los sonidos, no las letras.",
   "steps": [
    "Uno es t o d, dos es n, tres es m: tantos trazos verticales como indica el dígito.",
    "Cuatro es r, porque «four» (cuatro en inglés) termina en r. Cinco es l: el cincuenta romano es una L. Nueve es p o b: un nueve reflejado parece una p.",
    "Siete es k o g dura: dos sietes forman una K. Ocho es f o v: una f manuscrita tiene dos bucles, como un ocho.",
    "Cero es s o z, porque «zero» empieza por z. Seis es sh, ch o j suave: una j reflejada parece un seis.",
    "Ponte a prueba en orden mezclado: del dígito al sonido y del sonido al dígito."
   ],
   "example": "Rose (rosa), comb (peine), fan (abanico).",
   "explanation": "Rose contiene r y z: cuatro y cero, cuarenta. Comb contiene k y m: setenta y tres; la b es muda y no cuenta. Fan contiene f y n: ochenta y dos. Solo cuentan los sonidos consonánticos que se pronuncian en inglés.",
   "prompt": "Convierte rose, comb y fan otra vez en números y nombra el sonido de cada dígito.",
   "criteria": [
    "He dado 40, 73 y 82.",
    "He nombrado el sonido de cada dígito.",
    "He explicado por qué la b muda de comb no añade ningún dígito."
   ],
   "transfer": "Repite los diez pares en orden mezclado durante los próximos días. Después forma palabras para tus propios números, por ejemplo el número de tu casa, y comprueba siempre el camino de vuelta."
  },
  "names-faces": {
   "title": "Relaciona nombres y caras",
   "purpose": "Relacionas un nombre con un rasgo llamativo de la cara. Cuando vuelves a ver a la persona, la cara te lleva de vuelta al nombre.",
   "limit": "El método necesita un momento de atención cuando te presentan a alguien. Los rasgos que cambian, como el peinado, las gafas o la ropa, son ganchos poco fiables. Comprueba que tu imagen te lleva de verdad al nombre.",
   "steps": [
    "Repite el nombre una vez cuando te presenten a la persona.",
    "Busca el rasgo de la cara que te llama la atención primero y que no cambia.",
    "Convierte el nombre en una imagen: una rosa florece, una piedra pesa.",
    "Cuelga la imagen de ese rasgo: grande, clara y en movimiento.",
    "Más tarde, recuerda el nombre a partir de la cara y compruébalo."
   ],
   "example": "La señora Rosehill, con una frente llamativamente alta.",
   "explanation": "Sobre la frente alta crece una colina (en inglés «hill») cubierta de rosas («rose»). Cuando vuelvas a verla, tu mirada irá primero a la frente, y allí están las rosas sobre la colina: Rose-hill. La imagen cuelga de un rasgo que no cambia y lleva al nombre sílaba a sílaba.",
   "prompt": "¿Cómo se llama la mujer de la frente alta? Describe la imagen y cómo te lleva al nombre.",
   "criteria": [
    "He dicho Rosehill.",
    "He descrito el rasgo y la imagen: rosas sobre una colina, en la frente.",
    "He explicado cómo la imagen lleva al nombre sílaba a sílaba."
   ],
   "transfer": "Pruébalo con la próxima persona que conozcas. Con «Practicar en el entrenamiento» puedes practicar caras y nombres de forma específica."
  },
  "interleaved-practice": {
   "title": "Elige entre métodos parecidos",
   "purpose": "Mezcla tipos de tareas relacionados y elige tú mismo el método adecuado. Así practicas tanto la elección del método como su aplicación.",
   "limit": "Aprende primero los métodos nuevos con ejemplos claros. Cambiar de tema al azar o hacer varias cosas a la vez es otra cosa. El beneficio depende del material y de tus conocimientos previos.",
   "steps": [
    "Entiende primero cada método por separado.",
    "Después mezcla unos pocos tipos de tareas relacionados.",
    "Antes de responder, identifica el tipo y justifica tu elección.",
    "Resuelve la tarea y comprueba por separado tu elección y el resultado.",
    "Trabaja los errores de forma específica y vuelve después a la práctica mezclada."
   ],
   "example": "Rectángulo: área = largo × ancho. Triángulo: área = base × altura correspondiente ÷ 2. Un rectángulo de 4 cm de largo y 3 cm de ancho tiene un área de 12 cm². Un triángulo de base 4 cm y altura correspondiente 3 cm tiene un área de 6 cm².",
   "explanation": "Los mismos números no implican el mismo cálculo. La figura determina la regla: en el triángulo hay que dividir entre dos. En las tareas mezcladas tienes que reconocer el tipo antes de aplicar una regla.",
   "prompt": "Tarea A: un triángulo de base 6 cm y altura correspondiente 4 cm. Tarea B: un rectángulo de 6 cm de largo y 4 cm de ancho. Indica la regla y el área de cada uno.",
   "criteria": [
    "A: He elegido la regla del triángulo y he obtenido 12 cm².",
    "B: He elegido la regla del rectángulo y he obtenido 24 cm².",
    "He justificado los distintos cálculos por el tipo de tarea, no por su posición en el ejercicio."
   ],
   "transfer": "Elige dos o tres tipos de tareas relacionados que ya hayas estudiado. Mézclalos y explica qué método corresponde antes de resolver cada uno."
  }
 },
 "advancedReview": [
  "He recordado sin mirar la información pedida.",
  "He comparado cada parte de mi respuesta con el nuevo ejemplo y he corregido los errores.",
  "He explicado con mis propias palabras cómo he usado el método."
 ],
 "advanced": {
  "text-meaning": [
   "Una biblioteca amplía su horario de apertura los miércoles. Una encuesta mostró que muchas personas que trabajan solo pueden ir por la tarde. Por eso, durante una prueba de tres meses, el personal traslada horas de trabajo de una mañana tranquila a la tarde. No hay personal adicional. La biblioteca cuenta las visitas y recoge opiniones. Después decidirá si el horario ampliado responde a la demanda y encaja con las horas de trabajo disponibles.",
   "Divídelo en motivo, medida, limitación y evaluación. La ampliación se aplica solo los miércoles y, de momento, es una prueba.",
   "Explica el motivo, el cambio, la limitación y los criterios de decisión. ¿Qué faltaría si solo dijeras «La biblioteca abre más tiempo»?"
  ],
  "text-verbatim": [
   "Antes de salir, miro el mapa. Luego meto agua y una chaqueta. En el cruce, tomo el camino de la izquierda. Después del puente, hago una breve pausa.",
   "Aprende dos fragmentos cortos. Une «una chaqueta» con «En el cruce». Practica también empezar por la tercera frase. Después compara cada palabra, no solo el sentido.",
   "Escribe todo el fragmento al pie de la letra. Comprueba por separado las palabras, el orden y la puntuación."
  ],
  "long-words": [
   "electroencefalograma",
   "Usa electro- (electricidad), encéfalo (el cerebro) y -grama (registro, gráfico) para unir la escritura con la idea de un registro de la actividad eléctrica del cerebro. Cuidado: «encéfalo» lleva tilde, pero dentro de la palabra larga la pierde: electroencefalograma. Las partes con significado no tienen por qué coincidir con las sílabas habladas. Comprueba la palabra completa después de unir las partes.",
   "Escribe la palabra completa y explica su significado. Compara tu escritura con el original, sobre todo la parte «encefalo» sin tilde."
  ],
  "active-recall": [
   "¿Por qué se empaña un vaso frío en un aire cálido y húmedo? El aire se enfría junto a la superficie fría, donde el vapor de agua puede condensarse en gotitas líquidas. El agua procede del aire de alrededor, no del interior del vaso.",
   "Hazte dos preguntas: ¿cómo se forman las gotas? ¿De dónde viene el agua? Responde a ambas sin mirar y corrige de forma concreta cualquier explicación errónea.",
   "Explica sin mirar cómo se forman las gotas y de dónde procede el agua. Añade una pregunta que te ayude a comprobar una laguna en tu comprensión."
  ],
  "spaced-practice": [
   "Hoy solo puedes explicar un término con una pista. Un segundo término lo recuerdas sin ayuda. Una semana después, confundes un detalle importante del segundo término.",
   "Compara dos decisiones: aclarar un recuerdo inseguro y repasarlo antes; comprobar más tarde un recuerdo seguro. Un éxito anterior no te exime de corregir un error posterior. Los recordatorios de la app siguen en el sistema de repaso existente.",
   "Describe el siguiente paso de estudio para ambos términos. Explica por qué no sería útil mantener un intervalo largo fijo a pesar de un error."
  ],
  "meaningful-groups": [
   "pan, calcetines, queso, cepillo de dientes, pantalones, jabón, manzana, chaqueta, toalla",
   "Agrupa en alimentos, ropa y artículos de higiene. Después recuerda los elementos de cada grupo. Comprueba también la secuencia original: las categorías no la conservan automáticamente.",
   "Recuerda los nueve elementos con sus grupos. Explica qué enlaces adicionales conservarían la secuencia original."
  ],
  "self-explanation": [
   "Dos cuencos iguales contienen la misma cantidad de agua. Uno está en un lugar cálido y ventilado; el otro, en un lugar más fresco y sin corriente de aire. En igualdad de condiciones, el agua se evapora más deprisa en el primer caso.",
   "Explica el papel del calor y de la retirada del aire húmedo. Incluye «en igualdad de condiciones» en lugar de convertir este ejemplo en una afirmación sobre dos recipientes cualesquiera.",
   "Explica la diferencia con tus propias palabras y nombra otra variable que podría afectar a una comparación justa."
  ],
  "story-method": [
   "libro → taza → nube → escalera → estrella",
   "Un libro se cierra de golpe y catapulta una taza. De ella sube una nube que lleva una escalera. La escalera toca una estrella. Cada acción une dos elementos vecinos.",
   "Recuerda los cinco elementos en orden. Describe los enlaces y mejora uno si falta algún elemento."
  ],
  "method-of-loci": [
   "Puerta de entrada: una manzana toca el timbre. Pasillo: un sombrero rueda por el suelo. Cocina: un reloj flota en el fregadero. Sofá: una vela salta sobre un cojín. Escritorio: un globo levanta la lámpara.",
   "Recorre una ruta fija por cinco lugares distintos. Coloca un elemento en cada lugar. Comprueba si puedes nombrar el lugar y el elemento sin mirar la lista.",
   "Recorre mentalmente la ruta y recuerda los cinco elementos. Después intenta empezar en la cocina y explica cómo encuentras ese lugar."
  ],
  "keyword-method": [
   "Inglés: beach = playa; rain = lluvia. Imagina un bicho tomando el sol en la playa para beach, y una reina empapada bajo la lluvia para rain.",
   "Las palabras españolas son pistas sonoras aproximadas. Comprueba por separado la pronunciación inglesa real y la escritura. Cada imagen debe llevar al significado correcto.",
   "Recuerda la palabra inglesa y el significado de ambos pares. Explica las imágenes y por qué las pistas españolas no sustituyen la pronunciación inglesa."
  ],
  "number-images": [
   "12 → duna; 21 → nata; 33 → momia. En esta versión simplificada del sistema Major, t/d = 1, n = 2 y m = 3. Las vocales no llevan dígito.",
   "Convierte primero los sonidos consonánticos en dígitos: duna d-n, nata n-t, momia m-m. Las imágenes solo ayudan cuando puedes recuperar las correspondencias.",
   "Escribe el número de cada palabra y recupera las palabras a partir de los números. Explica la diferencia entre una imagen de apoyo y la correspondencia en la que se basa."
  ],
  "major-digits": [
   "51, 96, 14",
   "Forma una palabra para cada número, por ejemplo lata para l y t, pecho para p y ch, toro para t y r. En español, el sonido del 6 es la ch; la j española suena como una k áspera y no sirve aquí. Comprueba el camino de vuelta: ninguna palabra puede contener un sonido que cuente de más.",
   "Da una palabra para 51, 96 y 14 y vuelve a convertirla en el número."
  ],
  "names-faces": [
   "Señor Castillo, cejas pobladas. Señora Romero, hoyuelos.",
   "Entre las cejas pobladas se alza un pequeño castillo con sus torres: Castillo. De los hoyuelos brotan dos ramitas de romero: Romero. Cada imagen cuelga del rasgo que notas primero.",
   "Di el nombre de las dos caras. Para cada una, describe el rasgo y la imagen."
  ],
  "interleaved-practice": [
   "Tarea A: explicar los argumentos principales de un artículo. Tarea B: citar exactamente una frase corta. Tarea C: recordar el orden de cinco recados.",
   "A requiere comprender y recuperar las ideas principales; B requiere además comparar palabra por palabra; C puede apoyarse en una historia o en una ruta fija. Justifica tu elección según el objetivo de aprendizaje.",
   "Elige un método para A, B y C. Explica por qué una sola historia con imágenes no cumple automáticamente los tres objetivos."
  ]
 },
 "courseUi": {
  "Saved progress is unavailable.": "El progreso guardado no está disponible.",
  "Practise in training": "Practicar en el entrenamiento",
  "How long should the round be? It contains only this method and counts like any training.": "¿Cuánto debe durar la ronda? Solo contiene este método y cuenta como cualquier entrenamiento.",
  "Build your own palace": "Crea tu propio palacio",
  "Read, recall and compare. These exercises work offline. The existing training lessons remain available.": "Lee, recuerda y compara. Estos ejercicios funcionan sin conexión. Las lecciones de entrenamiento existentes siguen disponibles.",
  "Completion records practice, not measured memory performance.": "Completar registra la práctica, no un rendimiento de memoria medido.",
  "Exercise practised": "Ejercicio practicado",
  "Open course": "Abrir curso",
  "Progress could not be saved. Your answer is still here; please retry.": "No se ha podido guardar el progreso. Tu respuesta sigue aquí; inténtalo de nuevo.",
  "Back to courses": "Volver a los cursos",
  "What is it for?": "¿Para qué sirve?",
  "Limits and prerequisites": "Límites y requisitos",
  "How to practise": "Cómo practicar",
  "Worked example": "Ejemplo resuelto",
  "Practise with your own material": "Practica con tu propio material",
  "Your text or word (for this attempt only)": "Tu texto o palabra (solo para este intento)",
  "Your material and answer are neither saved nor sent. They are discarded when you leave this course.": "Tu material y tu respuesta no se guardan ni se envían. Se descartan cuando sales de este curso.",
  "Use my material instead of the example": "Usar mi material en lugar del ejemplo",
  "Hide source and practise": "Ocultar el original y practicar",
  "Recall your material without looking, following the course goal.": "Recuerda tu material sin mirar, según el objetivo del curso.",
  "Your answer": "Tu respuesta",
  "Compare with the source": "Comparar con el original",
  "Study again": "Volver a estudiar",
  "Original": "Original",
  "Compare for yourself. Check each item after reviewing it and correcting mistakes. This is not an automatic score.": "Compara tú mismo. Marca cada punto después de revisarlo y corregir los errores. No es una puntuación automática.",
  "Recall again without looking": "Recordar otra vez sin mirar",
  "Complete exercise": "Completar ejercicio",
  "Exercise practised and saved.": "Ejercicio practicado y guardado.",
  "Try recalling it again later. If it is difficult, shorten the passage or clarify uncertain parts.": "Intenta recordarlo de nuevo más tarde. Si te cuesta, acorta el fragmento o aclara las partes dudosas.",
  "Practise again": "Practicar de nuevo"
 },
 "stages": {
  "learn": "Aprender",
  "recall": "Recordar",
  "compare": "Comparar",
  "done": "Seguir practicando"
 },
 "stageUi": {
  "label": "Nivel del curso",
  "names": [
   "1 · Ejemplo guiado",
   "2 · Nuevo ejemplo",
   "3 · Tu propio material"
  ],
  "locked": "Completa primero el nivel anterior.",
  "hint": "Los niveles registran la práctica completada, no un dominio medido. Cada curso da 10 AP una sola vez.",
  "own": "Elige tu propio material para el objetivo de este curso. Escribe una pregunta de recuerdo adecuada e incluye el original completo.",
  "criteria": [
   "He recordado el material sin mirar.",
   "He comparado lo que recordé con mi propio original y he corregido las lagunas.",
   "Puedo explicar cómo he aplicado el método a mi material."
  ],
  "saved": "Nivel del curso guardado."
 },
 "mediaUi": {
  "title": "Escucha el método de las historias",
  "listen": "Escuchar y ver",
  "read": "Solo leer",
  "audio": "Idioma hablado",
  "auto": "Automático",
  "speed": "Velocidad de reproducción",
  "transcript": "Transcripción completa",
  "note": "Narración sintética con ilustraciones; el coach se muestra como retrato fijo. La práctica de recuerdo empieza antes de la respuesta.",
  "draft": "Los subtítulos son traducciones provisionales.",
  "failed": "El audio no está disponible ahora mismo. Puedes seguir leyendo el curso.",
  "saveFailed": "No se han podido guardar las preferencias multimedia.",
  "captions": "Subtítulos",
  "intro": "Introducción",
  "example": "Ejemplo",
  "exercise": "Practica sin el original",
  "credits": "Voces y fuentes"
 },
 "chapters": [
  "Textos y palabras",
  "Fundamentos",
  "Técnicas de memoria",
  "Aplicación"
 ],
 "coaches": {
  "title": "Tus coaches de los cursos",
  "mode": "Asignación de coach",
  "standard": "El predeterminado de cada curso",
  "global": "Un coach para todos los cursos",
  "custom": "Elegir para cada curso",
  "all": "Coach para todos los cursos",
  "inherit": "Predeterminado del curso",
  "note": "Coaches de IA. Cada coach tiene su propia voz y sus propios vídeos de curso. Tu asignación se aplica en todos los idiomas de los cursos.",
  "saved": "Selección de coach guardada.",
  "failed": "Esta selección vale para esta visita, pero no se ha podido guardar. Intenta guardarla de nuevo.",
  "loadFailed": "Tu selección guardada no está disponible. Puedes elegir un coach para esta visita.",
  "retry": "Guardar de nuevo",
  "portrait": "Coach de IA"
 },
 "videoCopy": {
  "illustratedNote": "Ilustraciones con la narración del curso. Puedes cambiar a lectura o audio en cualquier momento.",
  "failed": "El vídeo no está disponible ahora mismo. El audio y la lectura siguen disponibles.",
  "format": "Formato",
  "audio": "Audio e ilustración",
  "video": "Curso en vídeo",
  "note": "Con el coach de IA que elegiste e ilustraciones. Puedes cambiar a lectura o audio en cualquier momento."
 },
 "nav": {
  "previous": "Lección anterior",
  "next": "Lección siguiente",
  "previousShort": "Anterior",
  "nextShort": "Siguiente",
  "autoplay": "Reproducción automática",
  "autoplayHint": "Reproduce la siguiente lección justo después de esta, sin el ejercicio entre medias.",
  "full": "Pantalla completa",
  "leave": "Salir de pantalla completa",
  "portrait": "Vertical",
  "landscape": "Horizontal",
  "tap": "Seguir reproduciendo"
 },
 "here": {
  "here": "Te quedaste aquí",
  "resume": "Continuar ahí",
  "elsewhere": "Te quedaste en «{title}», {stage}.",
  "back": "Volver a «{title}»",
  "next": "Siguiente: «{title}» · {stage}",
  "nextCourse": "Siguiente curso: «{title}»"
 },
 "downloadVideo": {
  "remove": "Quitar vídeo sin conexión",
  "ready": "Este vídeo está disponible sin conexión.",
  "network": "Este vídeo todavía necesita conexión. El curso de lectura funciona sin conexión."
 },
 "download": {
  "download": "Descargar / reanudar para usar sin conexión",
  "cancel": "Pausar descarga",
  "remove": "Quitar audio sin conexión",
  "ready": "Esta pista de audio está disponible sin conexión.",
  "network": "Esta pista de audio todavía necesita conexión. El curso de lectura funciona sin conexión.",
  "failed": "La descarga no ha podido terminar. Comprueba tu conexión y el espacio libre; las partes descargadas se pueden reanudar.",
  "paused": "Descarga en pausa. Puedes reanudarla más tarde."
 },
 "illustration": {
  "labels": {
   "title": "El método en un esquema",
   "meaning": [
    "Acción",
    "Efecto",
    "Requisito"
   ],
   "verbatim": [
    "Frase 1",
    "Frase 2",
    "Frase 3"
   ],
   "recall": [
    "Estudiar el original",
    "Ocultarlo",
    "Recordar",
    "Comparar"
   ],
   "spaced": [
    "Recordar",
    "Pausa",
    "Recordar de nuevo",
    "Ajustar el intervalo"
   ],
   "groups": [
    "Fruta",
    "Herramientas",
    "Ropa"
   ],
   "explain": [
    "Afirmación",
    "Motivo",
    "Comprobar con un ejemplo"
   ],
   "loci": [
    "Puerta · pan",
    "Zapatero · jabón",
    "Mesa · vela"
   ],
   "keyword": [
    "pain",
    "pan",
    "pan"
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
    "Identificar el objetivo",
    "Elegir un método",
    "Comprobar la solución"
   ]
  },
  "practicePictures": {
   "recall": "Estudia el original, ocúltalo, responde de memoria y compara.",
   "later": "Después de comparar: aclara los errores y vuelve a recordarlo más tarde sin el original.",
   "hard": "Una laguna o un recuerdo difícil",
   "fix": "Compara y corrige; elige un intervalo siguiente más corto.",
   "reliable": "Recuerdo fiable",
   "extend": "El siguiente intervalo puede ser más largo.",
   "spacing": "Primero responde, luego comprueba. No hay un intervalo universal; este curso no crea tarjetas de repaso nuevas."
  },
  "textPictures": {
   "ideas": [
    "Plantar árboles junto a la carretera",
    "La sombra y la evaporación ayudan a refrescar",
    "Suficiente agua y espacio para las raíces"
   ],
   "meaning": "Explica las relaciones con tus propias palabras. Los títulos solos no bastan.",
   "verbatim": "Practica las frases y sus transiciones. Más tarde, empieza también por la frase 2; compara cada palabra con el original.",
   "links": "Practicar las transiciones"
  },
  "keywordBridge": {
   "roles": [
    "Palabra extranjera",
    "Pista sonora",
    "Significado"
   ],
   "scene": "Un pan salta de una sartén (en inglés, «pan»).",
   "note": "«Pan» (en inglés, sartén) es solo una pista para la memoria. El francés «pain» tiene una vocal nasal; comprueba en el original su pronunciación, su escritura y la frase de ejemplo."
  },
  "reconstruction": {
   "word": "Une las partes de la palabra",
   "reverse": "De la imagen al número",
   "note": "Cuenta los sonidos consonánticos; las vocales y las letras dobles no añaden dígitos."
  },
  "groupedItems": [
   [
    "Manzana",
    "Pera",
    "Plátano"
   ],
   [
    "Martillo",
    "Sierra",
    "Alicates"
   ],
   [
    "Camisa",
    "Chaqueta",
    "Pantalones"
   ]
  ]
 },
 "verbatim": {
  "title": "Comparar el texto exacto",
  "note": "Se comparan las palabras, las mayúsculas y la puntuación; los espacios se ignoran. No se evalúa el sentido ni la capacidad de memoria.",
  "missing": "Falta en tu respuesta",
  "extra": "Sobra en tu respuesta",
  "same": "El texto coincide.",
  "long": "Con un texto tan largo, compara con el original fragmento a fragmento."
 },
 "intro": {
  "title": "Introducción",
  "text": "Tu coach se presenta y te muestra cómo están organizados los cursos: cuatro capítulos, catorce cursos y siempre los mismos pasos.",
  "open": "Ver la introducción",
  "close": "Cerrar la introducción",
  "transcript": "Transcripción completa",
  "credits": "Voces y fuentes",
  "missing": "La introducción todavía no está disponible para este coach y este idioma."
 },
 "inline": {
  "videoDuration": "Duración del vídeo",
  "audio": "Audio",
  "practiceTime": "más el tiempo de práctica",
  "courseVoice": "Voz del curso",
  "missingRecording": "Error: falta la grabación con {coach} para este curso en este idioma ({language}). No se reproduce ninguna voz sustituta. Elige otro idioma hablado o lee el curso.",
  "exercisesPractised": "{done} de {total} ejercicios practicados",
  "interleavedNote": "Misma base y misma altura, distinta figura: el triángulo ocupa la mitad del rectángulo discontinuo. Elige la regla según la figura.",
  "stepTitle": "Paso a paso"
 },
 "introSubtitles": [
  "Te doy la bienvenida a ANITEW. Soy tu coach de aprendizaje, generado con IA.",
  "Te guiaré a lo largo de tus lecciones.",
  "ANITEW es entrenamiento de memoria. La idea que hay detrás: la memoria es técnica, no talento.",
  "Con unos minutos al día practicas métodos que te ayudan a recordar mejor palabras, números, textos y relaciones.",
  "Y ANITEW mide lo que de verdad sigue ahí al día siguiente.",
  "Los cursos están organizados en cuatro capítulos, catorce cursos en total.",
  "El primer capítulo trata de textos y palabras: recordar el sentido de textos largos, aprender un texto palabra por palabra y recordar palabras largas.",
  "El segundo capítulo sienta las bases: recuperación activa, práctica espaciada, formar grupos con sentido y explicar tú mismo las relaciones.",
  "En el tercer capítulo aprendes técnicas de memoria: con historias, con lugares, con palabras clave y con imágenes numéricas, además de los diez sonidos de los dígitos y cómo relacionar nombres y caras.",
  "El cuarto capítulo lo une todo: aprendes a elegir entre métodos parecidos.",
  "Todos los cursos siguen el mismo esquema. Primero te explico el método con un ejemplo, en unos dos minutos. Después recuerdas tú el ejemplo, sin mirar. Luego lo comparas con el original y sigues practicando.",
  "Cada curso tiene tres niveles: un ejemplo guiado, un nuevo ejemplo y, por último, tu propio material.",
  "Puedes ver cada curso en vídeo, solo escucharlo o leerlo. Tú eliges el idioma, los subtítulos y la velocidad, y puedes descargar los cursos en tu dispositivo para cuando estés fuera. También eliges a tu coach: Atta, Lin o Noah.",
  "Lo mejor es empezar por el primer curso.",
  "Tengo ganas de aprender contigo."
 ]
}
