# Política de privacidade

**Versão de: 2026-12-10**

<!-- verbindlich: de -->
> **A versão alemã é a vinculativa.** Esta tradução é fornecida por conveniência. Em caso de divergência, prevalece o texto alemão em [/datenschutz.html](/datenschutz.html).

> Primeiro o essencial: **a ANITEW guarda primeiro tudo no teu aparelho.** Não há **qualquer
> conta ANITEW**, nem publicidade, nem serviços de análise externos, nem
> rastreadores. Treino, memórias, medições e perfil ficam no teu aparelho. Só as
> funções que ligas ou desencadeias expressamente — sincronização com o Google
> Drive, funções de IA, partilha anónima do teu progresso, análise de fotos e notificações do sistema — usam os
> serviços de rede necessários.

Este documento descreve o que a versão atual da ANITEW faz realmente.

---

## 1. Responsável pela proteção de dados

Responsável na aceção do Regulamento Geral sobre a Proteção de Dados (RGPD):

**ANITEW by [Impekal](https://impekal.com)**  
Titular: **Dr. Mèhèza Kalibani**  
Holstenwall 24  
20335 Hamburgo  
Alemanha

Correio eletrónico: [anitew@impekal.com](mailto:anitew@impekal.com)  
Telefone: +49 151 12784951

Mais indicações sobre o prestador constam da [informação legal](/impressum.pt.html).

## 2. O que é guardado no teu aparelho

No armazenamento do navegador (sobretudo IndexedDB; a par dele localStorage/sessionStorage para preferências do aparelho como tema, marcas de primeiro arranque e avisos passageiros) encontram-se, entre outras coisas:

| O quê | Para quê |
|---|---|
| Sessões de treino e respostas | Plano de repetição e avaliações |
| Datas de repetição | Reencontros em dívida |
| Medições | Comparação dentro da tua própria série de medições |
| As tuas memórias, cartões e palácio da memória | Treino pessoal |
| Definições como idioma, som e hora do lembrete | Próximo arranque |
| Registos opcionais de hábitos (sono, movimento, tempo de ecrã, exercício de respiração) | «A tua comparação» em «Hábitos para a memória» |

Estes conteúdos **não** são copiados para um servidor da ANITEW para o Web Push.

A ANITEW pode ainda calcular no aparelho informação de diagnóstico puramente
técnica e medições beta agregadas. Não contêm textos de memórias, conteúdos de
respostas, chaves de API nem tokens OAuth e **não são transmitidas
automaticamente**. É preciso que uma pessoa exporte expressamente esse relatório
antes de o poder entregar voluntariamente.

O mesmo vale para o **relatório de estudo** (Cópia de segurança → Relatório de estudo, para
participantes num estudo de eficácia): só valores agregados sobre participação, tempo de treino e
recordação, opcionalmente com um código piloto da equipa do estudo; sem palavras, nomes, respostas,
datas, fotos, chaves ou acessos. Só é guardado como ficheiro com um toque expresso e nunca é enviado.

Uma **foto usada como modelo para o teu próprio palácio da memória** é reduzida e guardada apenas neste
aparelho. Não faz parte do ficheiro de cópia de segurança nem da sincronização com o Google Drive.

## 3. O que a ANITEW não faz

- Sem publicidade, sem identificador publicitário, sem perfis publicitários.
- Sem serviços de análise externos, sem estatísticas de utilização automáticas, sem rastreadores. És tu
  que decides se partilhas o teu progresso de forma anónima (secção 10).
- Sem envio dos teus conteúdos de treino ou de memória para o push.
- Sem acesso aos contactos nem à localização.
- Sem gravação permanente do microfone ou da câmara em segundo plano.
- Sem classificação pública nem perfis sociais.

## 4. Microfone, ditado e fotos

### Ditado

Se iniciares expressamente o ditado, a ANITEW pode usar o microfone para **um
ditado curto**. O reconhecimento de voz só é iniciado se o navegador confirmar um
reconhecimento local e suportar `processLocally`. A ANITEW deliberadamente **não**
recorre a um serviço de voz remoto do navegador. Se o processamento local não
estiver disponível, o ditado fica desligado. O texto reconhecido é tratado como
texto escrito por ti.

### Escolha de foto e câmara

«Escolher foto» abre o seletor de imagens/câmara disponibilizado pelo aparelho. A
foto original escolhida fica primeiro como cópia de trabalho local e passageira na
memória do navegador e não é guardada automaticamente em IndexedDB, na cópia de
segurança ou no Google Drive.

Só quando tocas adicionalmente em **«Analisar foto»** é que a ANITEW cria no
navegador uma cópia JPEG reduzida sem metadados de ficheiro/EXIF e a envia
diretamente ao fornecedor de IA que escolheste e configuraste com a tua própria
chave de API. A foto original não é enviada ao fornecedor. A resposta da IA é só
uma proposta; nada é guardado antes da tua confirmação expressa.

## 5. O que acontece tecnicamente ao carregar

A aplicação é distribuída através de Cloudflare Workers/Static Assets. Como com
qualquer servidor web, surgem no fornecedor de infraestrutura dados técnicos de
ligação como endereço IP, momento, navegador e pedido de ficheiro. A ANITEW não
constrói com isso qualquer perfil de utilização.

**Em claro:** depois de carregada, **o treino em si funciona sem ligação**. O
acesso à rede só é necessário para as funções online expressamente escolhidas. A
sincronização com o Drive, as funções de IA e as notificações do sistema estão
desligadas até lhes tocares. Só uma ativação ou ação expressa inicia o respetivo
caminho online.

## 6. Cópia de segurança e reposição

«Guardar cópia de segurança» cria um ficheiro JSON com o teu estado ANITEW. És tu
que decides onde fica. Quem tiver esse ficheiro pode ler o seu conteúdo.

**Não estão incluídos na cópia** os valores ligados ao aparelho: chaves de API de
IA guardadas, a indicação da conta Google do aparelho e o estado técnico da
sincronização com o Drive. Não saem do aparelho nem no ficheiro nem durante a
sincronização com o Drive; mesmo ao ler um ficheiro mais antigo que ainda contenha
tais valores, estes são descartados.

Na sincronização opcional com o Google Drive, a ANITEW deposita esse mesmo
ficheiro de cópia numa pasta `Anitew` própria do teu Google Drive. A ANITEW não
mexe noutros ficheiros.

## 7. Notificações do sistema / Web Push

Se tocares expressamente em «Permitir notificações» e o teu aparelho suportar Web
Push, o navegador cria um **endereço push técnico** para este aparelho. Para a
entrega, a ANITEW guarda no servidor apenas:

- este endereço push técnico,
- o identificador do lembrete (`daily`, `benchmark` ou, se ativares um em
  «Hábitos para a memória», `habit-evening`, `habit-winddown`, `habit-move`, `habit-breathe`, `habit-screen`, `habit-social`),
- o momento de vencimento,
- nos lembretes recorrentes (diários; `habit-social` semanal), a hora, o fuso
  horário IANA e, no semanal, o dia da semana,
- o texto genérico da notificação — também como uma nota curta de entrega que,
  após o disparo, fica disponível no servidor até o teu aparelho a ir buscar, mas
  no máximo 24 horas **a contar do vencimento** (60 minutos no lembrete de medição, 3 horas nos lembretes de hábitos); depois é apagada em vez de entregue com atraso. O prazo conta a
  partir do vencimento e não recomeça com uma nova tentativa de entrega. Este
  prazo aplica-se independentemente de estarem previstos outros lembretes ou de
  o serviço push estar de momento inacessível. Se não restar nem uma marcação
  nem uma nota, a entrada do lado do servidor é apagada por completo.

**Para isso não são guardados:** respostas de treino, conteúdos de memória,
perfil, nome, endereço de correio eletrónico, medições ou ficheiros de cópia.

O armazenamento ocorre num Durable Object da Cloudflare derivado unicamente do
endereço push. Para isso não existe qualquer conta de utilizador ANITEW nem
identificador de utilizador multiplataforma. O caminho de entrega propriamente
dito passa pelo serviço push determinado pelo navegador/sistema operativo (nos
aparelhos Apple, a infraestrutura Apple correspondente).

«Sem lembrete» apaga o lembrete diário. «Recomeçar» tenta apagar a entrada push do
lado do servidor e revoga além disso a subscrição push local; com isso o endereço
push anterior fica inválido, mesmo que o servidor esteja de momento inacessível. A
autorização de notificação pode ainda ser retirada a qualquer momento nas
definições do sistema ou do navegador.

No iPhone e no iPad, o Web Push só funciona para uma aplicação web adicionada ao
ecrã inicial, em versões suportadas de iOS/iPadOS. Onde o Web Push não estiver
disponível num aparelho, a ANITEW não promete qualquer notificação do sistema com
a aplicação fechada e recorre ao aviso «só enquanto estiver aberta».

## 8. Apagar e portabilidade

- **Portabilidade:** «Guardar cópia de segurança» exporta o teu estado local.
- **Reinício completo:** «Recomeçar» apaga os dados ANITEW locais, desliga
  localmente a sincronização com a Google e revoga a subscrição push.
  Opcionalmente pode ser apagado também o ficheiro de cópia próprio da ANITEW no
  teu Google Drive. Se o worker OAuth estiver inacessível no momento do reinício,
  o encerramento técnico da sessão do navegador é recuperado no arranque
  acessível seguinte; entretanto não pode iniciar-se qualquer sincronização com o
  Drive, porque o seu interruptor local já foi apagado.
- **Só desligar o lembrete:** «Sem lembrete» termina o lembrete diário sem apagar
  os teus dados de treino.

## 9. Sincronização com o Google Drive

O Google Drive está desligado até o ligares tu. O início de sessão faz-se através
do Google OAuth. A par do acesso ao Drive, a ANITEW pede a informação básica da
Google (`openid email profile`) — apenas para que a interface possa mostrar com
que identidade estás ligado. O worker da Cloudflare troca o código de autorização
da Google por tokens e mantém a sessão — incluindo o token de atualização da
Google — cifrada num cookie `HttpOnly` do teu navegador. A duração está fixada
num máximo de 180 dias a contar do início de sessão; o prazo **não** é prolongado
pelo uso.

O ecrã de consentimento da Google apresenta o acesso ao Drive numa caixa
separada, que não vem marcada. Se a marcaste, a Google di-lo ao worker na sua
resposta; o worker guarda disso **um sim ou um não** na mesma sessão cifrada e
transmite esse sim/não à interface — nunca a lista de autorizações da Google.
Só assim a ANITEW te pode dizer logo no início de sessão que a caixa ficou
vazia, em vez de te deixar descobrir isso na primeira tentativa de gravação
através de uma mensagem de erro da Google. Sem essa marca tudo fica no teu
aparelho; nada se perde.

Ao tocares em «Desligar conta Google», a sincronização com o Drive é desligada
**de imediato e de forma permanente** no aparelho e a identidade de conta
mostrada localmente é removida. Se o worker estiver acessível, apaga ao mesmo
tempo o cookie de sessão HttpOnly e tenta revogar o token da Google. Se o worker
estiver temporariamente inacessível — por exemplo por o aparelho estar sem
ligação —, o navegador não pode apagar tecnicamente por si o cookie HttpOnly. A
ANITEW apenas anota então localmente este encerramento técnico pendente e volta a
tentá-lo no arranque seguinte ou ao voltar a ficar online. Entretanto a
sincronização com o Drive mantém-se desligada; o cookie que ficou não a ativa por
si só. Independentemente disso, a sessão selada termina o mais tardar com o seu
prazo fixo de 180 dias.

**Regra transitória para inícios de sessão mais antigos:** as sessões criadas
antes da introdução deste prazo fixo não trazem em si qualquer momento de início
de sessão; não é possível determiná-lo em retrospetiva e também não é estimado.
Tais sessões expiram por isso o mais tardar **30 dias** após a primeira
utilização com a nova versão — menos do que qualquer tempo restante que teriam
tido antes. Depois é necessário um novo início de sessão; para ele vale então o
prazo fixo de 180 dias a contar do início de sessão. Não existe qualquer base de
dados de utilizadores da ANITEW onde tokens fossem guardados. O aparelho usa em
seguida o acesso para a pasta ANITEW no teu próprio Drive. O nome e o correio
eletrónico mostrados na interface para controlo da conta são mantidos localmente
no armazenamento do aparelho da ANITEW e removidos ao desligar.

Para a Google valem além disso as condições de privacidade da Google.

## 10. Funções de IA com a tua própria chave de API

O coach só transmite uma pergunta depois de guardares as tuas próprias chaves e fazeres um pedido explícito. São suportados Google Gemini, OpenRouter, Groq, NVIDIA, ChatGPT (OpenAI) e Claude (Anthropic); as chaves Mistral guardadas antes continuam a funcionar. Podes guardar várias chaves e ordenar a prioridade. Em caso de erro, quota esgotada, resposta vazia ou tempo de espera excedido, é tentada a entrada seguinte. A pergunta e o contexto numérico podem assim chegar a vários fornecedores configurados. Cada chave é enviada apenas ao seu fornecedor. A interface indica a entrada em uso.

Ao guardar uma chave, a ANITEW verifica-a uma vez junto do seu fornecedor (lista de modelos; no OpenRouter, a informação da chave; na NVIDIA, um pedido de uma só palavra). Os nomes dos modelos disponíveis — nunca uma chave — ficam guardados no dispositivo até 12 horas, para que possas escolher um modelo ou deixar que «automático» escolha o melhor. Se um modelo for retirado, estiver sobrecarregado ou sem quota, a ANITEW tenta primeiro outro modelo da **mesma** chave no mesmo fornecedor e só depois a entrada seguinte. A **NVIDIA** não aceita pedidos diretamente do navegador: só se autorizares expressamente o reencaminhamento é que a chave, a pergunta e o contexto numérico passam pelo Cloudflare Worker da ANITEW para a NVIDIA e a resposta regressa. O worker não guarda nem regista nada disso; obtém a lista pública de modelos da NVIDIA sem chave.

Os textos de memórias só são transmitidos num pedido explícito de sugestões de IA; aplica-se a mesma ordem de reserva. As chaves permanecem no armazenamento local e são excluídas das cópias de segurança e da sincronização Google Drive. Chaves de cópias antigas são ignoradas na importação. Aplicam-se também a política de privacidade do fornecedor e os custos e limites da tua conta.

A análise de fotografias suporta Gemini, Anthropic e OpenAI. Só depois de « Analisar fotografia » é enviada uma cópia preparada à primeira entrada configurada. As imagens nunca passam automaticamente a um fornecedor de reserva. Se a primeira entrada não suportar fotografias, a análise para com uma explicação.

Os retratos de treino estão incluídos localmente e guardados para utilização offline. O treino não pede imagens à Pexels nem a outros serviços. Os nomes e detalhes das cenas são fictícios; as fontes encontram-se em « Retratos e créditos das fotografias ».

**Apoiar a ANITEW.** A página carrega a campanha pública (objetivo, progresso, links de pagamento) do servidor da ANITEW; não contém dados de utilizadores. O pagamento é feito apenas no PayPal ou no Stripe, segundo as condições deles; a ANITEW não fica a saber nada sobre ti. Quantas vezes a ANITEW perguntou com educação e se tens o emblema de apoiante fica apenas neste dispositivo. **Confirmação através da Stripe:** quando a Stripe te devolve à ANITEW após um pagamento, o endereço contém o identificador desse pagamento (sessão de pagamento). A ANITEW retira-o logo do endereço e envia-o ao servidor da ANITEW, que só pergunta à Stripe se está pago e não tem mais de 14 dias (só leitura, sem nomes nem montantes). Guarda-se apenas uma impressão digital (SHA-256) do identificador e quantas vezes foi usado (no máximo três, para os teus próprios dispositivos) — nada sobre ti. «Gerir ou cancelar uma assinatura» leva ao portal de cliente da Stripe ou à tua conta PayPal.

**Administração (apenas para a equipa da ANITEW).** Se tiveres sessão iniciada com a Google, a página «Apoiar a ANITEW» verifica se a tua conta pertence à equipa. Apenas o valor de verificação SHA-256 do teu endereço Google é enviado para o servidor da ANITEW, não o endereço; nada é guardado. Para membros da equipa (CEO/admin), o servidor guarda nome, endereço Google, função e, por dispositivo, apenas a impressão digital de uma sessão; ao iniciar sessão pergunta à Google a quem pertence o acesso. As entradas são apagadas assim que alguém é removido da administração.

**Partilhar o progresso de forma anónima (voluntário, desligado de origem).** Se o ligares em «Cópia de segurança», a app envia ao servidor da ANITEW, no máximo duas vezes – ao fim de cerca de quatro e de cerca de doze semanas de treino –, exatamente quatro números: o momento (4 ou 12 semanas), quantas de 20 palavras retiveste no dia seguinte no início e quantas agora, e em qual de três grupos ficam os teus dias de treino por semana. A app mostra-te antes esses mesmos números. Não são incluídos nome, conta, identificador do aparelho ou do utilizador, data, palavras nem respostas. O servidor soma os números a totais e não guarda o contributo individual. O teu endereço IP é tecnicamente necessário para a transmissão e é usado brevemente para travar pedidos em massa; não é guardado com os números. Os CEO da equipa da ANITEW veem apenas médias, a partir de 20 contributos e depois só em passos de pelo menos 10 novos. Podem apagar todos os totais. No teu aparelho, a ANITEW regista se deste consentimento (só neste aparelho), se te foi perguntado e qual dos dois contributos foi enviado (também na tua cópia, para que um segundo aparelho não o envie outra vez). O único fim é ver se e como a retenção muda em média.

## 11. Fundamentos jurídicos e prazos de conservação

Na medida em que a ANITEW trata dados apenas no teu aparelho, és tu que decides
sobre a sua existência através do uso, da exportação e do apagamento. Nas funções
online ativadas voluntariamente, o tratamento serve para prestar a função
expressamente escolhida em cada caso. Prazos concretos: o cookie de sessão da
Google cifrado expira o mais tardar 180 dias após o início de sessão e não é
prolongado pelo uso. Ao encerrar sessão, a sincronização local com o Drive termina
de imediato; o worker apaga o cookie no encerramento confirmado. Se o worker não
puder ser alcançado nesse momento, é exatamente esse encerramento técnico que
volta a ser tentado no arranque online seguinte. As sessões anteriores à regra dos
180 dias expiram, segundo a regra transitória da secção 9, o mais tardar 30 dias
após a primeira utilização com a nova versão. As entradas push do lado do servidor
existem até a marcação ser entregue e recolhida, até terminares o lembrete ou até
terminar a subscrição push — as notas de entrega não recolhidas, no máximo 24
horas (lembrete de medição: 60 minutos, lembretes de hábitos: 3 horas). Os registos técnicos de infraestrutura e
os dados junto de fornecedores externos estão além disso sujeitos às regras de
conservação legais e contratuais destes.

«Partilhar o progresso de forma anónima» assenta no teu consentimento (art. 6.º, n.º 1,
al. a) do RGPD, § 25, n.º 1 da lei alemã TDDDG), na medida em que no envio sejam tratados
dados pessoais como o endereço IP. Podes retirá-lo a qualquer momento para o futuro
desligando o interruptor. Os totais não se referem a nenhuma pessoa e permanecem até a
ANITEW os apagar; os pontos de recuperação técnicos da base de dados na Cloudflare
expiram depois no prazo de 30 dias.

## 12. Os teus direitos

Na medida em que sejam tratados dados pessoais pelo responsável, tens, na medida
prevista na lei, em especial direitos de acesso, retificação, apagamento,
limitação do tratamento, portabilidade e oposição. Existe além disso o direito de
apresentar reclamação junto de uma autoridade de controlo competente em matéria
de proteção de dados. Para pedidos basta o endereço de correio eletrónico
indicado acima.

Um contributo partilhado de forma anónima não pode depois ser identificado, alterado nem
apagado individualmente: ninguém, nem a ANITEW, consegue saber que parte dos totais é tua.

## 13. Crianças

A ANITEW não tem função de conversa entre utilizadores, nem classificação
pública, nem publicidade. As funções online voluntárias descritas acima seguem as
mesmas regras técnicas independentemente da idade.

## 14. Alterações

Se o tratamento mudar, esta declaração é adaptada com uma data nova. Uma função
que transmita dados adicionais não pode surgir em silêncio sob um texto de
privacidade antigo.
