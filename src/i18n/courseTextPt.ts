import type { CourseText } from "./courseTextType.ts"
// Kurstexte Portugiesisch (europäisch). Lokal übersetzt (24.12.2026) aus der englischen und französischen Fassung; muttersprachliche Endprüfung offen.
export const courseTextPt: CourseText = {
 "courses": {
  "text-meaning": {
   "title": "Recordar o sentido de textos longos",
   "purpose": "Aprende a recordar as ideias e as relações de um texto sem olhar. Usa isto em leituras informativas, apresentações e na preparação de exames.",
   "limit": "Um resumo não guarda todos os pormenores. Se precisares, pratica à parte números ou formulações exatas. Começa com um trecho curto e aumenta-o quando já o conseguires explicar.",
   "steps": [
    "Lê um trecho e esclarece os termos desconhecidos.",
    "Agrupa-o por ideias e dá a cada grupo um título curto.",
    "Faz uma pergunta para cada parte: o que acontece, porquê e com que resultado?",
    "Esconde a fonte e responde por palavras tuas.",
    "Compara com o original. Corrige ideias em falta e ligações erradas.",
    "Recorda-o de novo mais tarde. Ajusta o intervalo à fiabilidade com que te lembras."
   ],
   "example": "Uma cidade planta árvores junto a uma estrada movimentada. As copas dão sombra. A água evapora-se pelas folhas e contribui para o arrefecimento. Para se manterem saudáveis em tempo seco, as árvores precisam de água suficiente e de espaço para as raízes.",
   "explanation": "Três grupos: ação (plantar árvores), efeitos (sombra e evaporação) e requisitos (água e espaço para as raízes). O esquema preserva a relação entre eles.",
   "prompt": "Sem olhar, explica a ação, como funciona e o que exige.",
   "criteria": [
    "Plantam-se árvores junto à estrada.",
    "A sombra e a evaporação contribuem para o arrefecimento.",
    "A água e o espaço para as raízes são identificados como requisitos."
   ],
   "transfer": "Escolhe um texto informativo curto do teu interesse. Escreve três perguntas orientadoras, põe o texto de lado e responde-lhes. Aumenta o comprimento aos poucos.",
   "ownCriteria": [
    "As ideias principais estão incluídas.",
    "As relações entre as ideias estão corretas.",
    "As ideias em falta ou erradas foram verificadas na fonte."
   ]
  },
  "text-verbatim": {
   "title": "Aprender um texto palavra por palavra",
   "purpose": "Pratica a formulação exata de um poema, de uma definição ou de um discurso curto. As palavras pequenas e a sua ordem também contam.",
   "limit": "Recordar com exatidão não prova que compreendeste. Esclarece primeiro o sentido. As imagens mentais podem apoiar a ordem das ideias, mas não substituem a prática das palavras reais.",
   "steps": [
    "Compreende o texto e escolhe um trecho curto e com sentido.",
    "Lê-o com atenção e di-lo uma vez em voz clara.",
    "Esconde-o e di-lo ou escreve-o de memória.",
    "Compara palavra por palavra. Corrige omissões, trocas de ordem e palavras a mais.",
    "Pratica o trecho seguinte e depois a transição entre ambos. De vez em quando, começa a meio.",
    "Recorda-o de novo mais tarde, sem olhar. Aumenta o trecho quando a parte atual já sair com segurança."
   ],
   "example": "De manhã, abro a janela. O ar fresco entra no quarto. Depois, começo o meu dia.",
   "explanation": "As três frases formam três unidades de prática. Aprende a primeira, depois a segunda e a transição entre elas. Numa tentativa posterior, começa também em «O ar fresco…».",
   "prompt": "Escreve as três frases de memória, com a maior exatidão possível.",
   "criteria": [
    "Todas as palavras estão presentes e pela ordem certa.",
    "Consigo passar de uma frase para a outra sem olhar.",
    "Consigo explicar o que o texto significa."
   ],
   "transfer": "Escolhe um trecho curto cuja formulação te importe. Compara-o tu mesmo com a fonte; uma paráfrase não cumpre este objetivo concreto."
  },
  "long-words": {
   "title": "Recordar palavras longas",
   "purpose": "Divide uma palavra longa em partes com sentido, volta a juntá-las e pratica o significado, a pronúncia e a escrita.",
   "limit": "As partes com sentido nem sempre coincidem com as sílabas faladas. Alguns termos técnicos são totalmente desconhecidos. Verifica o significado e a pronúncia antes de praticar.",
   "steps": [
    "Esclarece o significado da palavra inteira.",
    "Identifica partes conhecidas e explica o que cada uma acrescenta.",
    "Repara nas mudanças de escrita e nos elementos de ligação.",
    "Diz as partes devagar e depois a palavra inteira com fluidez. As fronteiras das sílabas podem não coincidir com as do sentido.",
    "Esconde o exemplo, escreve a palavra inteira e explica-a.",
    "Verifica a escrita e o significado. Pratica as partes incertas e depois volta a juntar a palavra inteira."
   ],
   "example": "unpredictability",
   "explanation": "un | predict | ability – em português, imprevisibilidade: un = não, predict = prever, ability = capacidade ou qualidade. Ou seja, a qualidade do que é difícil ou impossível de prever. O e final de «predictable» desaparece em «unpredictability». São unidades de sentido úteis, não um guia de pronúncia.",
   "prompt": "Escreve a palavra completa de memória. Depois explica o significado em voz alta e di-la com fluidez.",
   "criteria": [
    "A palavra inteira está escrita corretamente.",
    "Consigo explicar o significado.",
    "Disse a palavra inteira em voz alta; em caso de dúvida, consulto uma fonte de pronúncia fiável."
   ],
   "transfer": "Escolhe uma palavra longa que seja importante na tua vida. Encontra partes com sentido e depois pratica a palavra inteira. Segue as regras de formação de palavras e de pronúncia da respetiva língua."
  },
  "active-recall": {
   "title": "Recordação ativa",
   "purpose": "Tenta recuperar a informação sem olhar para a fonte. Assim vês o que consegues trazer à memória e o que ainda precisa de trabalho. Usa-a para factos, conceitos e relações.",
   "limit": "Reconhecer uma resposta ao lê-la não significa que a consigas recuperar sozinho. Uma tentativa falhada não é um veredicto final: verifica e compreende a resposta correta e tenta outra vez. Adivinhar repetidamente sem feedback pode reforçar erros.",
   "steps": [
    "Escolhe uma pequena porção de informação que compreendas.",
    "Faz uma pergunta clara a que o material responda.",
    "Põe a fonte de lado e responde antes de verificar.",
    "Compara com o original. Corrige as partes em falta ou erradas.",
    "Esconde a resposta e tenta recuperá-la de novo.",
    "Testa-te também mais tarde. Repetir logo a seguir pode parecer fácil sem mostrar uma retenção duradoura."
   ],
   "example": "Pergunta: Porque é que a evaporação da água pode arrefecer uma superfície?\nResposta: A evaporação precisa de energia. Essa energia é retirada da superfície e do que a rodeia, sob a forma de calor.",
   "explanation": "Lê e compreende primeiro a resposta. Depois esconde-a e responde tu à pergunta. Dizer só «a água arrefece» não explica a relação: importam a energia necessária e a transferência de calor.",
   "prompt": "Porque é que a evaporação da água pode arrefecer uma superfície? Explica sem olhar.",
   "criteria": [
    "A minha resposta diz que a evaporação precisa de energia.",
    "A minha resposta explica que o calor é retirado da superfície e do que a rodeia.",
    "Comparei a minha explicação com a fonte e corrigi os erros."
   ],
   "ownCriteria": [
    "Fiz uma pergunta clara sobre o meu material.",
    "Tentei responder sem olhar.",
    "Verifiquei na fonte as partes em falta ou erradas e corrigi-as."
   ],
   "transfer": "Escreve uma pergunta concreta sobre o teu próprio material. Responde sem olhar, compara depois e tenta de novo mais tarde. A ANITEW também usa tentativas de recuperação nas suas sessões de treino."
  },
  "spaced-practice": {
   "title": "Prática espaçada",
   "purpose": "Distribui as tentativas de recuperação ao longo do tempo. Assim testas a retenção após um intervalo, em vez de apenas repetires uma resposta logo depois de a leres.",
   "limit": "Nenhum intervalo serve para todas as pessoas e todos os temas. Contam a dificuldade, o conhecimento prévio e o tempo durante o qual queres recordar. Este exercício curto explica o método; a retenção duradoura só se verifica com tentativas posteriores.",
   "steps": [
    "Aprende uma porção de informação manejável e recupera-a uma vez sem olhar.",
    "Planeia outra tentativa de recuperação depois de um intervalo.",
    "Tenta responder antes de revelares a solução.",
    "Depois de um erro, esclarece o sentido, corrige-o e recupera de novo. Encurta o intervalo seguinte se a recuperação foi demasiado difícil.",
    "Quando a recuperação se torna fiável, o intervalo seguinte pode aumentar.",
    "A ANITEW já agenda revisões para os conteúdos de treino guardados. Segue as revisões pendentes em vez de manteres um calendário paralelo."
   ],
   "example": "A Mira aprende um conceito novo e explica-o sem olhar. Depois de uma pausa, tenta de novo e encontra uma lacuna. Compara com a explicação correta, corrige a lacuna e antecipa a tentativa seguinte. Só aumenta o intervalo quando já recorda de forma fiável.",
   "explanation": "Contam o intervalo e a tentativa de recuperação. Ler dez vezes seguidas não substitui uma tentativa de recuperação posterior. O erro mostra à Mira o que deve rever e ajuda-a a ajustar o intervalo.",
   "prompt": "Descreve o método da Mira: o que faz ela antes de verificar? Como reage à lacuna? Quando pode aumentar o intervalo?",
   "criteria": [
    "Descrevo a recuperação antes de verificar a resposta.",
    "Descrevo a comparação, a correção e um intervalo seguinte mais curto após uma recuperação difícil.",
    "Aumento os intervalos após uma recuperação fiável e não afirmo que exista um calendário universal."
   ],
   "transfer": "Usa as revisões pendentes para os teus conteúdos de treino guardados. Para material fora da app, planeia um autoteste posterior e ajusta o intervalo ao que realmente recordas. Concluir este curso de leitura não cria novos cartões de revisão."
  },
  "meaningful-groups": {
   "title": "Criar grupos com sentido",
   "purpose": "Organiza informações soltas em grupos com sentido. Uma estrutura útil ajuda-te a ver o material com clareza e a procurá-lo de forma sistemática quando recordas.",
   "limit": "Agrupar, por si só, não garante uma recordação completa. Os grupos têm de fazer sentido para ti; um título não explica termos técnicos desconhecidos. Se a ordem original importar, pratica-a à parte.",
   "steps": [
    "Define o teu objetivo: o conteúdo, a ordem ou ambos.",
    "Procura características ou relações comuns.",
    "Cria poucos grupos manejáveis, com títulos informativos.",
    "Explica porque é que cada elemento pertence ao seu grupo.",
    "Esconde a fonte. Recorda primeiro os grupos e depois o seu conteúdo.",
    "Compara com o original, corrige os elementos em falta e tenta de novo mais tarde."
   ],
   "example": "Maçã · martelo · camisa · pera · serra · casaco · banana · alicate · calças",
   "explanation": "Uma estrutura possível: fruta (maçã, pera, banana), ferramentas (martelo, serra, alicate), roupa (camisa, casaco, calças). Os títulos servem de pistas de procura. Este exercício pede-te que recordes os nove elementos; a ordem original não é o objetivo de aprendizagem.",
   "prompt": "Recorda os três grupos e o maior número possível dos nove elementos, sem olhar. A ordem dentro de cada grupo fica ao teu critério.",
   "criteria": [
    "Nomeei os grupos fruta, ferramentas e roupa.",
    "Verifiquei os nove elementos na fonte e corrigi os que faltavam ou sobravam.",
    "Consigo explicar porque é que os elementos pertencem aos seus grupos."
   ],
   "ownCriteria": [
    "Os meus grupos têm títulos com sentido.",
    "Recordei o conteúdo sem olhar e verifiquei-o na fonte.",
    "Verifiquei se o agrupamento preservou a ordem ou as relações que importam."
   ],
   "transfer": "Organiza um texto teu por ideias, ou uma lista por categorias com sentido. Não inventes grupos só para chegar a um número certo. Verifica o conteúdo completo e também os títulos."
  },
  "self-explanation": {
   "title": "Explicar relações por ti próprio",
   "purpose": "Explica por palavras tuas porque é que um passo faz sentido ou como se relacionam duas afirmações. Isso pode revelar lacunas de compreensão que passam facilmente despercebidas durante a leitura.",
   "limit": "Uma explicação fluente pode, ainda assim, estar errada. Verifica-a numa fonte fiável e admite a incerteza. Este método apoia a prática; não substitui o conhecimento da matéria nem a verificação da tua explicação.",
   "steps": [
    "Escolhe uma relação manejável que queiras compreender.",
    "Pergunta porque é que o passo se segue, o que se mantém e o que mudaria noutras condições.",
    "Formula uma explicação sem copiar a fonte.",
    "Compara-a com o raciocínio original. Separa factos estabelecidos de suposições.",
    "Corrige as lacunas e aplica a tua explicação a um exemplo semelhante.",
    "Explica de novo a relação mais tarde, sem olhar."
   ],
   "example": "Três quartos equivalem a seis oitavos: 3/4 = 6/8. Ao dividir ao meio cada uma das quatro partes iguais, obtêm-se oito partes iguais. Os três quartos escolhidos passam a ser seis oitavos. A quantidade escolhida mantém-se.",
   "explanation": "«Multiplicar o numerador e o denominador por dois» descreve uma regra. Dividir ao meio as partes iguais explica porque é que o valor não muda. Para transferir a ideia, pensa porque é que 2/3 e 4/6 descrevem a mesma proporção.",
   "prompt": "Explica sem olhar porque é que 3/4 e 6/8 são iguais. Depois aplica o teu raciocínio a 2/3 e 4/6.",
   "criteria": [
    "Explico que cada parte igual é dividida outra vez ao meio.",
    "Explico porque é que a quantidade escolhida se mantém.",
    "Apliquei o raciocínio a 2/3 e 4/6 e verifiquei-o com o mesmo princípio."
   ],
   "ownCriteria": [
    "Respondi a uma pergunta «porquê» ou «como» sobre o meu material.",
    "Verifiquei a minha explicação na fonte em vez de tratar suposições como factos.",
    "Apliquei a minha explicação a um exemplo semelhante ou identifiquei um limite ao seu uso."
   ],
   "transfer": "Escolhe um passo do teu material de estudo e explica porque é válido. Encontra um exemplo semelhante e testa nele a tua explicação. Se não conseguires confirmar o raciocínio com segurança, regista a pergunta em aberto em vez de fingires certeza."
  },
  "story-method": {
   "title": "Ligar elementos através de histórias",
   "purpose": "Liga elementos através de uma ação imaginada. As ligações ajudam-te a recordar uma lista curta pela ordem pretendida.",
   "limit": "Uma história memorável não preserva automaticamente a formulação exata de um texto. Verifica se as tuas imagens levam de volta aos elementos pretendidos.",
   "steps": [
    "Escolhe alguns elementos concretos.",
    "Liga-os através de ações, pela ordem necessária.",
    "Imagina as ações de modo que cada imagem leve à seguinte.",
    "Esconde a lista e segue a história mentalmente.",
    "Nomeia os elementos, verifica a ordem e melhora as ligações pouco claras."
   ],
   "example": "Chave → limão → bicicleta",
   "explanation": "Uma chave gigante espreme um limão. O sumo faz girar as rodas de uma bicicleta. As duas transições são ações; três imagens separadas não criariam estas ligações.",
   "prompt": "Recorda os três elementos pela ordem e descreve as ações que os ligam.",
   "criteria": [
    "Nomeei chave, limão e bicicleta, por esta ordem.",
    "Expliquei a ação da chave para o limão e do limão para a bicicleta.",
    "Verifiquei na fonte o que recordei."
   ],
   "transfer": "Experimenta com uma lista curta tua. Se faltar um elemento, melhora a ligação que leva até ele. A lição de histórias que já existe no treino continua disponível.",
   "ownCriteria": [
    "Recordei os meus elementos pela ordem necessária.",
    "A minha história liga elementos sucessivos através de ações claras.",
    "Verifiquei os elementos em falta na lista original."
   ]
  },
  "method-of-loci": {
   "title": "Usar lugares como pistas de memória",
   "purpose": "No método dos lugares, colocas conteúdos imaginados em locais fixos ao longo de um percurso conhecido. Percorrer o caminho mentalmente dá-te pistas para os recuperar.",
   "limit": "Aprende primeiro um percurso estável. Imagens parecidas no mesmo local podem confundir-se. Os locais apoiam a estrutura e a ordem, não automaticamente a formulação exata.",
   "steps": [
    "Escolhe um percurso conhecido com locais bem distintos.",
    "Fixa a ordem dos locais e repete o percurso sem material de aprendizagem.",
    "Liga um elemento a cada local através de um acontecimento imaginado e vívido.",
    "Percorre o caminho sem olhar e nomeia os elementos.",
    "Compara o que recordaste e melhora os locais confusos ou as imagens fracas."
   ],
   "example": "Percurso de exemplo: porta de entrada → sapateira → mesa da cozinha. Elementos: pão → sabão → vela.",
   "explanation": "Um pão gigante bloqueia a porta de entrada. A sapateira transborda de espuma de sabão. Uma vela brilha na mesa da cozinha. Isto é apenas um percurso de exemplo; para aprenderes o teu material, usa um percurso que conheças mesmo bem.",
   "prompt": "Visita mentalmente os três locais. Escreve o elemento associado a cada um.",
   "criteria": [
    "Associei o pão à porta de entrada, o sabão à sapateira e a vela à mesa da cozinha.",
    "Recordei os locais pela sua ordem fixa.",
    "Comparei as associações com a fonte."
   ],
   "transfer": "Usa o palácio da memória da app para criares um percurso conhecido ou escolhe um já disponível. Começa com poucos locais e verifica se os consegues distinguir claramente."
  },
  "keyword-method": {
   "title": "Ligar vocabulário através de palavras-chave",
   "purpose": "Uma palavra conhecida com som parecido pode servir de ponte para o significado de uma palavra estrangeira. Liga a palavra-chave e o significado numa imagem e depois verifica a palavra real.",
   "limit": "Um som parecido não é a pronúncia correta. Algumas palavras não oferecem uma palavra-chave útil. Verifica à parte a pronúncia, a escrita e o uso numa frase.",
   "steps": [
    "Verifica o significado e a pronúncia correta da palavra nova.",
    "Encontra uma palavra conhecida com som parecido.",
    "Imagina uma ligação clara entre essa palavra-chave e o significado.",
    "Recupera o significado a partir da palavra e depois a palavra a partir do significado.",
    "Verifica a pronúncia original, a escrita e uma frase de exemplo."
   ],
   "example": "Francês: pain = pão. Exemplo: Je mange du pain. = Eu como pão.",
   "explanation": "A palavra inglesa «pan» (frigideira) pode servir de pista sonora aproximada: imagina pão a saltar de uma frigideira. O francês pain tem uma vogal nasal e não se pronuncia como o inglês pan ou pain. A pista é uma ponte para a memória, não um modelo de pronúncia.",
   "prompt": "Que palavra francesa significa pão? Escreve de memória a palavra, o significado e a frase de exemplo.",
   "criteria": [
    "Associei corretamente pain a pão.",
    "Comparei «Je mange du pain.» com a fonte.",
    "Distingo a pista sonora da pronúncia francesa real e, em caso de dúvida, consulto uma fonte de pronúncia fiável."
   ],
   "transfer": "Experimenta com uma palavra de que precises mesmo. Testa também a direção inversa: consegues recuperar a forma estrangeira a partir do significado? Se a palavra-chave te confundir, muda a ponte ou usa a recuperação direta."
  },
  "number-images": {
   "title": "Transformar números em imagens",
   "purpose": "O sistema Major atribui sons consonânticos aos algarismos. Usa-os para formar uma palavra e imagina uma imagem que possa ser descodificada de volta no número.",
   "limit": "Aprende primeiro as correspondências. Uma imagem que não se descodifica com segurança não ajuda a recordar números exatos. Esta introdução usa dois algarismos; as lições Major que já existem ensinam mais correspondências.",
   "steps": [
    "Aprende primeiro alguns pares fixos de algarismo e som.",
    "Lê os sons pela ordem dos algarismos.",
    "Acrescenta vogais para formar uma palavra concreta.",
    "Verifica se a palavra contém sons consonânticos a mais que codificariam algarismos extra.",
    "Recupera a palavra a partir da imagem e descodifica os seus sons de volta no número."
   ],
   "example": "1 → t/d; 2 → n. O número 12 pode tornar-se a imagem de um tin (em inglês, lata): t + n.",
   "explanation": "A vogal não conta aqui. No sentido inverso, t dá 1 e n dá 2, e recuperas o 12. Conta a sequência de sons, não apenas as letras escritas.",
   "prompt": "Que número codifica a imagem de um tin (lata)? Explica o caminho de volta através dos dois sons consonânticos.",
   "criteria": [
    "Indiquei o número 12.",
    "Fiz corresponder t a 1 e n a 2.",
    "Expliquei porque é que a vogal não acrescenta nenhum algarismo."
   ],
   "transfer": "Pratica mais correspondências fixas nas lições Major que já existem antes de passares a números mais longos. Verifica se cada imagem que crias se descodifica exatamente no número pretendido."
  },
  "major-digits": {
   "title": "Os dez sons dos algarismos",
   "purpose": "Aprendes os dez pares fixos de algarismo e som do sistema Major. Só assim qualquer número se pode transformar numa palavra, e vice-versa.",
   "limit": "Dez pares de uma vez é muito. Aprende-os em pequenos grupos e repete-os até saírem sem pensar. Contam os sons, não as letras.",
   "steps": [
    "Um é t ou d, dois é n, três é m: tantos traços verticais quanto o algarismo.",
    "Quatro é r, porque four (quatro, em inglês) termina em r. Cinco é l: o cinquenta romano é um L. Nove é p ou b: um nove espelhado é um p.",
    "Sete é k ou g duro: dois setes formam um K. Oito é f ou v: um f manuscrito tem duas laçadas, como o oito.",
    "Zero é s ou z, porque zero começa por z. Seis é sh, ch ou j: um j espelhado parece um seis.",
    "Testa-te por ordem misturada: do algarismo ao som e do som ao algarismo."
   ],
   "example": "Rose (rosa), comb (pente), fan (leque).",
   "explanation": "Rose tem r e z: quatro e zero, quarenta. Comb tem k e m: setenta e três; o b é mudo e não conta. Fan tem f e n: oitenta e dois. Só contam os sons consonânticos pronunciados em inglês.",
   "prompt": "Converte rose, comb e fan de volta em números e diz o som de cada algarismo.",
   "criteria": [
    "Indiquei 40, 73 e 82.",
    "Disse o som de cada algarismo.",
    "Expliquei porque é que o b mudo de comb não acrescenta nenhum algarismo."
   ],
   "transfer": "Repete os dez pares por ordem misturada nos próximos dias. Depois forma palavras para números teus, como o número da tua porta, e verifica sempre o caminho de volta."
  },
  "names-faces": {
   "title": "Ligar nomes a rostos",
   "purpose": "Ligas um nome a um traço marcante de um rosto. Quando voltas a encontrar a pessoa, o rosto leva-te de volta ao nome.",
   "limit": "O método exige um momento de atenção quando te apresentam alguém. Traços que mudam, como o penteado, os óculos ou a roupa, são ganchos pouco fiáveis. Verifica se a tua imagem leva mesmo de volta ao nome.",
   "steps": [
    "Repete o nome uma vez quando te apresentam a pessoa.",
    "Procura o traço do rosto que te salta primeiro à vista e que se mantém.",
    "Transforma o nome numa imagem: uma rosa floresce, uma pedra pesa.",
    "Pendura a imagem nesse traço: grande, nítida e em movimento.",
    "Mais tarde, recupera o nome a partir do rosto e confirma-o."
   ],
   "example": "Senhora Rosehill, uma testa invulgarmente alta.",
   "explanation": "Na testa alta cresce uma colina (em inglês, hill) coberta de rosas (rose). Quando a voltas a encontrar, o teu olhar vai primeiro à testa, e lá estão as rosas na colina: Rose-hill. A imagem está presa a um traço que se mantém e leva ao nome sílaba a sílaba.",
   "prompt": "Como se chama a mulher da testa alta? Descreve a imagem e como ela leva ao nome.",
   "criteria": [
    "Disse Rosehill.",
    "Descrevi o traço e a imagem: rosas numa colina, na testa.",
    "Expliquei como a imagem leva ao nome sílaba a sílaba."
   ],
   "transfer": "Experimenta com a próxima pessoa que conheceres. Com «Praticar no treino» podes praticar rostos e nomes de forma direcionada."
  },
  "interleaved-practice": {
   "title": "Escolher entre abordagens relacionadas",
   "purpose": "Mistura tipos de tarefa relacionados e escolhe tu a abordagem adequada. Assim praticas tanto a escolha de um método como a sua aplicação.",
   "limit": "Aprende primeiro as abordagens novas com exemplos claros. Mudar de tema ao acaso ou fazer várias coisas ao mesmo tempo é diferente. Os benefícios dependem do material e do teu conhecimento prévio.",
   "steps": [
    "Compreende primeiro cada abordagem separadamente.",
    "Depois mistura alguns tipos de tarefa relacionados.",
    "Antes de responderes, identifica o tipo e explica a tua escolha.",
    "Resolve a tarefa e verifica separadamente a tua escolha e o resultado.",
    "Trabalha os erros de forma específica e depois volta à prática mista."
   ],
   "example": "Retângulo: área = comprimento × largura. Triângulo: área = base × altura correspondente ÷ 2. Um retângulo com 4 cm de comprimento e 3 cm de largura tem uma área de 12 cm². Um triângulo com 4 cm de base e 3 cm de altura correspondente tem uma área de 6 cm².",
   "explanation": "Números iguais não implicam cálculos iguais. A forma determina a regra: o triângulo precisa do fator um meio. As tarefas mistas exigem que reconheças o tipo antes de aplicares uma regra.",
   "prompt": "Tarefa A: um triângulo com 6 cm de base e 4 cm de altura correspondente. Tarefa B: um retângulo com 6 cm de comprimento e 4 cm de largura. Indica a regra e a área de cada um.",
   "criteria": [
    "A: escolhi a regra do triângulo e obtive 12 cm².",
    "B: escolhi a regra do retângulo e obtive 24 cm².",
    "Justifiquei os cálculos diferentes com os tipos de tarefa, não com a sua posição no exercício."
   ],
   "transfer": "Escolhe dois ou três tipos de tarefa relacionados que já tenhas estudado. Mistura-os e explica qual é a abordagem adequada antes de resolveres cada um."
  }
 },
 "advancedReview": [
  "Recordei a informação pedida sem olhar.",
  "Comparei cada parte da minha resposta com o novo exemplo e corrigi os erros.",
  "Expliquei por palavras minhas como usei o método."
 ],
 "advanced": {
  "text-meaning": [
   "Uma biblioteca alarga o horário de abertura às quartas-feiras. Um inquérito mostrou que muitas pessoas que trabalham só a podem visitar ao fim do dia. Por isso, durante um período experimental de três meses, a equipa passa horas de trabalho de uma manhã calma para o fim do dia. Não há pessoal adicional. A biblioteca conta as visitas e recolhe opiniões. Depois decidirá se o horário alargado responde à procura e se é compatível com as horas de trabalho disponíveis.",
   "Divide o texto em motivo, medida, restrição e avaliação. O alargamento aplica-se só às quartas-feiras e é, para já, experimental.",
   "Explica o motivo, a mudança, a restrição e os critérios de decisão. O que faltaria se dissesses apenas «A biblioteca abre durante mais tempo»?"
  ],
  "text-verbatim": [
   "Antes de sair, consulto o mapa. A seguir, levo água e um casaco. No cruzamento, sigo pelo caminho da esquerda. Depois da ponte, faço uma pequena pausa.",
   "Aprende dois trechos curtos. Liga «um casaco» a «No cruzamento». Pratica também começar na terceira frase. Depois compara cada palavra, não só o sentido.",
   "Escreve o trecho inteiro palavra por palavra. Verifica separadamente as palavras, a ordem e a pontuação."
  ],
  "long-words": [
   "inconstitucionalidade",
   "Liga in- à ideia de negação, constitucional à constituição e -idade à ideia de qualidade: a qualidade do que vai contra a constituição. Repara na escrita: de «constituição» passa-se a «constitucional», com c e sem ç nem til. As partes com sentido não são necessariamente as sílabas faladas. Verifica a palavra inteira depois de juntares as partes.",
   "Escreve a palavra inteira e explica o seu significado. Compara a tua escrita com a fonte, sobretudo o «-cional» antes de -idade."
  ],
  "active-recall": [
   "Porque é que um copo frio fica embaciado no ar quente e húmido? O ar arrefece junto à superfície fria, onde o vapor de água se pode condensar em gotículas. A água vem do ar à volta, não do interior do copo.",
   "Faz duas perguntas: Como se formam as gotas? De onde vem a água? Responde a ambas sem olhar e corrige de forma específica uma explicação errada.",
   "Explica sem olhar como se formam as gotículas e de onde vêm. Acrescenta uma pergunta que te ajude a verificar uma lacuna na tua compreensão."
  ],
  "spaced-practice": [
   "Hoje só consegues explicar um termo com uma pista. Recordas um segundo termo sem ajuda. Uma semana depois, confundes um pormenor importante do segundo termo.",
   "Compara duas decisões: esclarecer a recordação incerta e revê-la mais cedo; voltar a verificar mais tarde a recordação segura. Um sucesso anterior não dispensa a correção de um erro posterior. Os lembretes da app continuam no sistema de revisões existente.",
   "Descreve a próxima ação de aprendizagem para os dois termos. Explica porque é que manter um intervalo fixo mais longo, apesar de um erro, não ajudaria."
  ],
  "meaningful-groups": [
   "pão, meias, queijo, escova de dentes, calças, sabonete, maçã, casaco, toalha",
   "Agrupa em alimentos, roupa e artigos de higiene. Depois recorda os elementos de cada grupo. Verifica também a sequência original: as categorias não a preservam automaticamente.",
   "Recorda os nove elementos com os respetivos grupos. Explica que ligações adicionais preservariam a sequência original."
  ],
  "self-explanation": [
   "Duas taças iguais contêm a mesma quantidade de água. Uma está num lugar quente e arejado; a outra, num lugar mais fresco e com o ar parado. Em igualdade de circunstâncias, a água evapora-se mais depressa no primeiro caso.",
   "Explica o papel do calor e da remoção do ar húmido. Inclui «em igualdade de circunstâncias», em vez de transformares este exemplo numa afirmação sobre quaisquer dois recipientes diferentes.",
   "Explica a diferença por palavras tuas e indica outra variável que possa afetar uma comparação justa."
  ],
  "story-method": [
   "livro → chávena → nuvem → escada → estrela",
   "Um livro fecha-se de repente e catapulta uma chávena. Dela sobe uma nuvem que transporta uma escada. A escada toca numa estrela. Cada ação liga dois elementos vizinhos.",
   "Recorda os cinco elementos pela ordem. Descreve as ligações e melhora uma delas se faltar algum elemento."
  ],
  "method-of-loci": [
   "Porta de entrada: uma maçã toca a campainha. Corredor: um chapéu rola pelo chão. Cozinha: um relógio flutua no lava-loiça. Sofá: uma vela salta numa almofada. Secretária: um balão levanta o candeeiro.",
   "Percorre um caminho fixo por cinco lugares distintos. Coloca um elemento em cada lugar. Verifica se consegues dizer o lugar e o elemento sem olhar para a lista.",
   "Percorre o caminho mentalmente e recorda os cinco elementos. Depois tenta começar na cozinha e explica como encontras esse local."
  ],
  "keyword-method": [
   "Inglês: bell = sino; beach = praia. Imagina um sino muito belo para bell e um bicho estendido na praia para beach.",
   "As palavras portuguesas belo e bicho são pistas sonoras aproximadas. Verifica à parte a pronúncia inglesa real e a escrita. Cada imagem tem de levar ao significado correto.",
   "Recorda a palavra inglesa e o significado dos dois pares. Explica as imagens e porque é que as pistas portuguesas não substituem a pronúncia inglesa."
  ],
  "number-images": [
   "12 → tina; 21 → nata; 33 → múmia. Neste sistema Major simplificado, t/d = 1, n = 2 e m = 3. As vogais não representam nenhum algarismo.",
   "No caminho de volta, converte primeiro os sons consonânticos em algarismos: tina t-n = 12, nata n-t = 21, múmia m-m = 33. As imagens só ajudam quando já consegues recuperar as correspondências.",
   "Escreve o número de cada palavra e recupera as palavras a partir dos números. Explica a diferença entre uma imagem de apoio e a correspondência que a sustenta."
  ],
  "major-digits": [
   "51, 96, 14",
   "Forma uma palavra para cada número, por exemplo lata para l e t, peixe para p e x (que aqui soa como ch) e touro para t e r. Verifica o caminho de volta: nenhuma palavra pode conter um som a mais que conte.",
   "Indica uma palavra para 51, 96 e 14 e converte-a de volta no número."
  ],
  "names-faces": [
   "Senhor Coelho, sobrancelhas fartas. Senhora Pereira, covinhas.",
   "Nas sobrancelhas fartas saltitam coelhinhos: Coelho. Nas covinhas crescem duas pequenas pereiras carregadas de peras: Pereira. Cada imagem fica presa ao traço que notas primeiro.",
   "Diz o nome das duas pessoas. Para cada uma, descreve o traço e a imagem."
  ],
  "interleaved-practice": [
   "Tarefa A: explicar os argumentos principais de um artigo. Tarefa B: citar exatamente uma frase curta. Tarefa C: recordar a ordem de cinco recados.",
   "A exige compreensão e recuperação das ideias principais; B exige também comparação palavra por palavra; C pode beneficiar de uma história ou de um percurso fixo. Justifica a tua escolha com o objetivo de aprendizagem.",
   "Escolhe uma abordagem para A, B e C. Explica porque é que uma única história em imagens não cumpre automaticamente os três objetivos."
  ]
 },
 "courseUi": {
  "Saved progress is unavailable.": "O progresso guardado não está disponível.",
  "Practise in training": "Praticar no treino",
  "How long should the round be? It contains only this method and counts like any training.": "Quanto tempo deve durar a ronda? Contém apenas este método e conta como qualquer treino.",
  "Build your own palace": "Criar o teu próprio palácio",
  "Read, recall and compare. These exercises work offline. The existing training lessons remain available.": "Lê, recorda e compara. Estes exercícios funcionam offline. As lições de treino existentes continuam disponíveis.",
  "Completion records practice, not measured memory performance.": "A conclusão regista a prática, não um desempenho de memória medido.",
  "Exercise practised": "Exercício praticado",
  "Open course": "Abrir curso",
  "Progress could not be saved. Your answer is still here; please retry.": "Não foi possível guardar o progresso. A tua resposta continua aqui; tenta outra vez.",
  "Back to courses": "Voltar aos cursos",
  "What is it for?": "Para que serve?",
  "Limits and prerequisites": "Limites e pré-requisitos",
  "How to practise": "Como praticar",
  "Worked example": "Exemplo resolvido",
  "Practise with your own material": "Praticar com o teu próprio material",
  "Your text or word (for this attempt only)": "O teu texto ou palavra (só para esta tentativa)",
  "Your material and answer are neither saved nor sent. They are discarded when you leave this course.": "O teu material e a tua resposta não são guardados nem enviados. São descartados quando saíres deste curso.",
  "Use my material instead of the example": "Usar o meu material em vez do exemplo",
  "Hide source and practise": "Esconder a fonte e praticar",
  "Recall your material without looking, following the course goal.": "Recorda o teu material sem olhar, segundo o objetivo do curso.",
  "Your answer": "A tua resposta",
  "Compare with the source": "Comparar com a fonte",
  "Study again": "Estudar de novo",
  "Original": "Original",
  "Compare for yourself. Check each item after reviewing it and correcting mistakes. This is not an automatic score.": "Compara tu mesmo. Marca cada ponto depois de o reveres e de corrigires os erros. Isto não é uma pontuação automática.",
  "Recall again without looking": "Recordar de novo sem olhar",
  "Complete exercise": "Concluir exercício",
  "Exercise practised and saved.": "Exercício praticado e guardado.",
  "Try recalling it again later. If it is difficult, shorten the passage or clarify uncertain parts.": "Tenta recordá-lo de novo mais tarde. Se for difícil, encurta o trecho ou esclarece as partes incertas.",
  "Practise again": "Praticar de novo"
 },
 "stages": {
  "learn": "Aprender",
  "recall": "Recordar",
  "compare": "Comparar",
  "done": "Continuar a praticar"
 },
 "stageUi": {
  "label": "Etapa do curso",
  "names": [
   "1 · Exemplo guiado",
   "2 · Novo exemplo",
   "3 · O teu próprio material"
  ],
  "locked": "Conclui primeiro a etapa anterior.",
  "hint": "As etapas registam a prática concluída, não um domínio medido. Cada curso dá 10 AP uma única vez.",
  "own": "Escolhe o teu próprio material para o objetivo de aprendizagem deste curso. Escreve uma pergunta de recordação adequada e inclui a fonte completa.",
  "criteria": [
   "Recordei o material sem olhar.",
   "Comparei o que recordei com a minha própria fonte e corrigi as lacunas.",
   "Consigo explicar como apliquei o método ao meu material."
  ],
  "saved": "Etapa do curso guardada."
 },
 "mediaUi": {
  "title": "Ouvir o método das histórias",
  "listen": "Ouvir e ver",
  "read": "Só ler",
  "audio": "Língua falada",
  "auto": "Automático",
  "speed": "Velocidade de reprodução",
  "transcript": "Transcrição completa do áudio",
  "note": "Narração sintética com ilustrações; o coach permanece um retrato fixo. A prática de recordação começa antes da resposta.",
  "draft": "As legendas são traduções provisórias.",
  "failed": "O áudio não está disponível neste momento. Podes continuar a ler o curso.",
  "saveFailed": "Não foi possível guardar as preferências de multimédia.",
  "captions": "Legendas",
  "intro": "Introdução",
  "example": "Exemplo",
  "exercise": "Praticar sem a fonte",
  "credits": "Vozes e fontes"
 },
 "chapters": [
  "Textos e palavras",
  "Fundamentos",
  "Técnicas de memória",
  "Aplicar"
 ],
 "coaches": {
  "title": "Os teus coaches dos cursos",
  "mode": "Atribuição de coach",
  "standard": "Predefinido em cada curso",
  "global": "Um coach para todos os cursos",
  "custom": "Escolher em cada curso",
  "all": "Coach para todos os cursos",
  "inherit": "Predefinição do curso",
  "note": "Coaches de IA. Cada coach tem a sua própria voz e os seus próprios vídeos dos cursos. A tua escolha aplica-se em todas as línguas dos cursos.",
  "saved": "Escolha de coach guardada.",
  "failed": "Esta escolha aplica-se a esta visita, mas não foi possível guardá-la. Tenta guardar de novo.",
  "loadFailed": "A tua escolha guardada não está disponível. Podes escolher um coach para esta visita.",
  "retry": "Guardar de novo",
  "portrait": "Coach de IA"
 },
 "videoCopy": {
  "illustratedNote": "Ilustrações com a narração do curso. Podes mudar para leitura ou áudio a qualquer momento.",
  "failed": "O vídeo não está disponível neste momento. O áudio e a leitura continuam disponíveis.",
  "format": "Apresentação",
  "audio": "Áudio e ilustração",
  "video": "Curso em vídeo",
  "note": "Com o coach de IA que escolheste e ilustrações. Podes mudar para leitura ou áudio a qualquer momento."
 },
 "nav": {
  "previous": "Lição anterior",
  "next": "Lição seguinte",
  "previousShort": "Anterior",
  "nextShort": "Seguinte",
  "autoplay": "Reprodução automática",
  "autoplayHint": "Reproduz a lição seguinte logo depois desta – sem o exercício pelo meio.",
  "full": "Ecrã inteiro",
  "leave": "Sair do ecrã inteiro",
  "portrait": "Vertical",
  "landscape": "Horizontal",
  "tap": "Continuar a reproduzir"
 },
 "here": {
  "here": "Estavas aqui",
  "resume": "Continuar aí",
  "elsewhere": "Estiveste por último em «{title}», {stage}.",
  "back": "Voltar a «{title}»",
  "next": "A seguir: «{title}» · {stage}",
  "nextCourse": "Próximo curso: «{title}»"
 },
 "downloadVideo": {
  "remove": "Remover vídeo offline",
  "ready": "Este vídeo está disponível offline.",
  "network": "Este vídeo ainda precisa de ligação. O curso de leitura funciona offline."
 },
 "download": {
  "download": "Descarregar / retomar para uso offline",
  "cancel": "Pausar a transferência",
  "remove": "Remover áudio offline",
  "ready": "Esta faixa de áudio está disponível offline.",
  "network": "Esta faixa de áudio ainda precisa de ligação. O curso de leitura funciona offline.",
  "failed": "Não foi possível concluir a transferência. Verifica a ligação e o espaço livre; as partes já descarregadas podem ser retomadas.",
  "paused": "Transferência em pausa. Podes retomá-la mais tarde."
 },
 "illustration": {
  "labels": {
   "title": "O método num esquema",
   "meaning": [
    "Ação",
    "Efeito",
    "Condição"
   ],
   "verbatim": [
    "Frase 1",
    "Frase 2",
    "Frase 3"
   ],
   "recall": [
    "Estudar a fonte",
    "Escondê-la",
    "Recordar",
    "Comparar"
   ],
   "spaced": [
    "Recordar",
    "Pausa",
    "Recordar de novo",
    "Ajustar o intervalo"
   ],
   "groups": [
    "Fruta",
    "Ferramentas",
    "Roupa"
   ],
   "explain": [
    "Afirmação",
    "Razão",
    "Testar com um exemplo"
   ],
   "loci": [
    "Porta · pão",
    "Sapateira · sabão",
    "Mesa · vela"
   ],
   "keyword": [
    "pain",
    "pan",
    "pão"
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
    "Identificar o objetivo",
    "Escolher um método",
    "Verificar a solução"
   ]
  },
  "practicePictures": {
   "recall": "Estuda a fonte, esconde-a, responde de memória e depois compara.",
   "later": "Depois de comparares: esclarece os erros e recupera de novo mais tarde, sem a fonte.",
   "hard": "Uma lacuna ou uma recuperação difícil",
   "fix": "Compara e corrige; escolhe um intervalo seguinte mais curto.",
   "reliable": "Recuperação fiável",
   "extend": "O intervalo seguinte pode ser mais longo.",
   "spacing": "Primeiro responde, depois verifica. Não há um intervalo universal; este curso não cria novos cartões de revisão."
  },
  "textPictures": {
   "ideas": [
    "Plantar árvores junto à estrada",
    "Sombra e evaporação contribuem para o arrefecimento",
    "Água suficiente e espaço para as raízes"
   ],
   "meaning": "Explica as relações por palavras tuas. Os títulos sozinhos não chegam.",
   "verbatim": "Pratica as frases e as transições. Mais tarde, começa também na frase 2; compara cada palavra com o original.",
   "links": "Praticar as transições"
  },
  "keywordBridge": {
   "roles": [
    "Palavra estrangeira",
    "Pista sonora",
    "Significado"
   ],
   "scene": "Pão a saltar de uma frigideira (em inglês, pan).",
   "note": "«Pan» (inglês: frigideira) é só uma pista de memória. O francês «pain» tem uma vogal nasal; verifica no original a pronúncia, a escrita e a frase de exemplo."
  },
  "reconstruction": {
   "word": "Juntar as partes da palavra",
   "reverse": "Da imagem de volta ao número",
   "note": "Conta os sons consonânticos; as vogais e as letras dobradas não acrescentam algarismos."
  },
  "groupedItems": [
   [
    "Maçã",
    "Pera",
    "Banana"
   ],
   [
    "Martelo",
    "Serra",
    "Alicate"
   ],
   [
    "Camisa",
    "Casaco",
    "Calças"
   ]
  ]
 },
 "verbatim": {
  "title": "Comparar a formulação exata",
  "note": "Comparam-se as palavras, as maiúsculas e a pontuação; os espaços são ignorados. Isto não avalia o sentido nem a capacidade de memória.",
  "missing": "Falta na tua resposta",
  "extra": "A mais na tua resposta",
  "same": "A formulação coincide.",
  "long": "Neste texto longo, compara com a fonte um trecho de cada vez."
 },
 "intro": {
  "title": "Introdução",
  "text": "O teu coach apresenta-se e mostra como os cursos estão organizados: quatro capítulos, catorze cursos, sempre os mesmos passos.",
  "open": "Ver a introdução",
  "close": "Fechar a introdução",
  "transcript": "Transcrição completa",
  "credits": "Vozes e fontes",
  "missing": "A introdução ainda não está disponível para este coach e esta língua."
 },
 "inline": {
  "videoDuration": "Duração do vídeo",
  "audio": "Áudio",
  "practiceTime": "mais tempo de prática",
  "courseVoice": "Voz do curso",
  "missingRecording": "Erro: falta a gravação com {coach} para este curso nesta língua ({language}). Não é reproduzida nenhuma voz de substituição. Escolhe outra língua falada ou lê o curso.",
  "exercisesPractised": "{done} de {total} exercícios praticados",
  "interleavedNote": "Mesma base e mesma altura, forma diferente: o triângulo ocupa metade do retângulo tracejado. Escolhe a regra a partir da forma.",
  "stepTitle": "Passo a passo"
 },
 "introSubtitles": [
  "Bem-vindo à ANITEW. Sou o teu coach de aprendizagem, gerado por IA.",
  "Vou acompanhar-te nas tuas lições.",
  "A ANITEW é treino de memória. A ideia por trás: a memória é técnica, não talento.",
  "Com poucos minutos por dia, praticas métodos que te ajudam a recordar melhor palavras, números, textos e relações.",
  "E a ANITEW mede o que ainda lá está, de facto, no dia seguinte.",
  "Os cursos estão organizados em quatro capítulos, catorze cursos ao todo.",
  "O primeiro capítulo é sobre textos e palavras: recordar o sentido de textos longos, aprender um texto palavra por palavra e recordar palavras longas.",
  "O segundo capítulo lança os fundamentos: recordação ativa, prática espaçada, criar grupos com sentido e explicar relações por ti próprio.",
  "No terceiro capítulo, aprendes técnicas de memória: com histórias, com lugares, com palavras-chave e com imagens de números, além dos dez sons dos algarismos e de como ligar nomes a rostos.",
  "O quarto capítulo junta tudo: aprendes a escolher entre abordagens relacionadas.",
  "Todos os cursos seguem o mesmo esquema. Primeiro, explico o método com um exemplo, em cerca de dois minutos. Depois, recordas tu o exemplo, sem olhar. A seguir, comparas com o original e continuas a praticar.",
  "Cada curso tem três níveis: um exemplo guiado, um novo exemplo e, por fim, o teu próprio material.",
  "Podes ver cada curso em vídeo, apenas ouvi-lo ou lê-lo. Escolhes tu a língua, as legendas e a velocidade, e podes descarregar os cursos para o teu aparelho para quando estiveres fora de casa. Também escolhes o teu coach: Atta, Lin ou Noah.",
  "O melhor é começares pelo primeiro curso.",
  "Fico contente por aprender contigo."
 ]
}
