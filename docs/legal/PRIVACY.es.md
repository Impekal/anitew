# Política de privacidad

**Versión de: 2026-12-10**

<!-- verbindlich: de -->
> **La versión alemana es la vinculante.** Esta traducción se ofrece por comodidad. En caso de discrepancia, prevalece el texto alemán en [/datenschutz.html](/datenschutz.html).

> Primero lo esencial: **ANITEW guarda primero todo en tu dispositivo.** No hay **ninguna
> cuenta de ANITEW**, ni publicidad, ni servicios de análisis externos, ni
> rastreadores. El entrenamiento, los recuerdos, las mediciones y el perfil se
> quedan en tu dispositivo. Solo las funciones que activas o desencadenas
> expresamente —sincronización con Google Drive, funciones de IA, compartir tu progreso de forma anónima, análisis de
> fotos y notificaciones del sistema— usan los servicios de red necesarios.

Este documento describe lo que la versión actual de ANITEW hace realmente.

---

## 1. Responsable de la protección de datos

Responsable en el sentido del Reglamento General de Protección de Datos (RGPD):

**ANITEW by [Impekal](https://impekal.com)**  
Titular: **Dr. Mèhèza Kalibani**  
Holstenwall 24  
20335 Hamburgo  
Alemania

Correo electrónico: [anitew@impekal.com](mailto:anitew@impekal.com)  
Teléfono: +49 151 12784951

Más datos del prestador figuran en el [aviso legal](/impressum.es.html).

## 2. Qué se guarda en tu dispositivo

En el almacenamiento del navegador (sobre todo IndexedDB; junto a él localStorage/sessionStorage para preferencias del dispositivo como el tema, marcas de primer inicio y avisos pasajeros) se encuentran, entre otras cosas:

| Qué | Para qué |
|---|---|
| Sesiones de entrenamiento y respuestas | Plan de repetición y evaluaciones |
| Fechas de repetición | Reencuentros pendientes |
| Mediciones | Comparación dentro de tu propia serie de mediciones |
| Tus propios recuerdos, tarjetas y palacio de la memoria | Entrenamiento personal |
| Ajustes como idioma, sonido y hora de recordatorio | Próximo inicio |
| Registros opcionales de hábitos (sueño, movimiento, tiempo de pantalla, ejercicio de respiración) | «Tu comparación» en «Hábitos para la memoria» |

Estos contenidos **no** se copian a un servidor de ANITEW para el Web Push.

ANITEW puede además calcular en el dispositivo información de diagnóstico
puramente técnica y mediciones beta agregadas. No contienen textos de recuerdos,
contenidos de respuestas, claves de API ni tokens de OAuth y **no se transmiten
automáticamente**. Una persona debe exportar expresamente ese informe antes de
poder entregarlo voluntariamente.

Lo mismo vale para el **informe de estudio** (Copia de seguridad → Informe de estudio, para
participantes de un estudio de eficacia): solo valores agregados de participación, tiempo de
entrenamiento y recuerdo, si se quiere con un código piloto del equipo del estudio; sin palabras,
nombres, respuestas, fechas, fotos, claves ni accesos. Solo se guarda como archivo cuando lo tocas
expresamente y nunca se envía.

Una **foto usada como plantilla de un palacio de la memoria propio** se reduce y se guarda solo en este
dispositivo. No forma parte del archivo de copia de seguridad ni de la sincronización con Google Drive.

## 3. Lo que ANITEW no hace

- Sin publicidad, sin identificador publicitario, sin perfilado publicitario.
- Sin servicios de análisis externos, sin estadísticas de uso automáticas, sin rastreadores. Tú decides
  si compartes tu progreso de forma anónima (sección 10).
- Sin subida de tus contenidos de entrenamiento o de memoria para el push.
- Sin acceso a los contactos ni a la ubicación.
- Sin grabación permanente del micrófono o la cámara en segundo plano.
- Sin clasificación pública ni perfiles sociales.

## 4. Micrófono, dictado y fotos

### Dictado

Si inicias expresamente la función de dictado, ANITEW puede usar el micrófono
para **un dictado breve**. El reconocimiento de voz solo se inicia si el
navegador confirma un reconocimiento local y admite `processLocally`. ANITEW
deliberadamente **no** recurre a un servicio de voz remoto del navegador. Si el
procesamiento local no está disponible, el dictado permanece apagado. El texto
reconocido se trata como texto escrito por ti.

### Selección de foto y cámara

«Elegir foto» abre el selector de imágenes/cámara que proporciona el
dispositivo. La foto original elegida permanece primero como copia de trabajo
local y pasajera en la memoria del navegador y no se guarda automáticamente en
IndexedDB, en la copia de seguridad ni en Google Drive.

Solo cuando además tocas **«Analizar foto»**, ANITEW crea en el navegador una
copia JPEG reducida sin metadatos de archivo/EXIF y la envía directamente al
proveedor de IA que hayas elegido y configurado con tu propia clave de API. La
foto original no se envía al proveedor. La respuesta de la IA es solo una
propuesta; no se guarda nada hasta tu confirmación expresa.

## 5. Qué ocurre técnicamente al cargar

La aplicación se distribuye mediante Cloudflare Workers/Static Assets. Como con
cualquier servidor web, en el proveedor de infraestructura se generan datos
técnicos de conexión como la dirección IP, el momento, el navegador y la
petición de archivo. ANITEW no construye con ello ningún perfil de uso.

**En claro:** una vez cargada, **el entrenamiento en sí funciona sin conexión**.
Solo se necesita acceso a la red para las funciones en línea elegidas
expresamente. La sincronización con Drive, las funciones de IA y las
notificaciones del sistema están apagadas hasta que las toques. Solo una
activación o acción expresa inicia el camino en línea correspondiente.

## 6. Copia de seguridad y restauración

«Guardar copia de seguridad» crea un archivo JSON con tu estado de ANITEW. Tú
decides dónde queda. Quien posea ese archivo puede leer su contenido.

**No se incluyen en la copia** los valores ligados al dispositivo: claves de API
de IA guardadas, la indicación de la cuenta de Google del dispositivo y el estado
técnico de la sincronización con Drive. No salen del dispositivo ni en el archivo
ni durante la sincronización con Drive; incluso al leer un archivo antiguo que
todavía contenga tales valores, se descartan.

En la sincronización opcional con Google Drive, ANITEW deposita ese mismo archivo
de copia en una carpeta propia `Anitew` de tu Google Drive. ANITEW no toca otros
archivos.

## 7. Notificaciones del sistema / Web Push

Si tocas expresamente «Permitir notificaciones» y tu dispositivo admite Web
Push, el navegador crea una **dirección push técnica** para ese dispositivo.
Para la entrega, ANITEW guarda en el servidor únicamente:

- esa dirección push técnica,
- el identificador del recordatorio (`daily`, `benchmark` o, si activas uno en
  «Hábitos para la memoria», `habit-evening`, `habit-winddown`, `habit-move`, `habit-breathe`, `habit-screen`, `habit-social`),
- el momento de vencimiento,
- en los recordatorios recurrentes (diarios; `habit-social` semanal), la hora, la
  zona horaria IANA y, en el semanal, el día de la semana,
- el texto genérico de notificación —también como una nota breve de entrega que
  queda disponible en el servidor tras el disparo hasta que tu dispositivo la
  recoge, pero como máximo 24 horas **desde el momento de vencimiento** (60 minutos en el recordatorio de medición, 3 horas en los recordatorios de hábitos); después se borra en lugar de
  entregarse con retraso. El plazo cuenta desde el vencimiento y no vuelve a
  empezar con un nuevo intento de entrega. Este plazo se aplica con
  independencia de que haya más recordatorios previstos o de que el servicio
  push esté inaccesible en ese momento. Si no queda ni una cita ni una nota, se
  borra por completo la entrada del lado del servidor.

**Para ello no se guardan:** respuestas de entrenamiento, contenidos de memoria,
perfil, nombre, dirección de correo, mediciones ni archivos de copia.

El almacenamiento se realiza en un Durable Object de Cloudflare derivado
únicamente de la dirección push. Para ello no existe ninguna cuenta de usuario de
ANITEW ni un identificador de usuario multiplataforma. El camino de entrega
propiamente dicho pasa por el servicio push que determina el navegador o el
sistema operativo (en dispositivos Apple, la infraestructura correspondiente de
Apple).

«Sin recordatorio» borra el recordatorio diario. «Empezar de cero» intenta borrar
la entrada push del lado del servidor y además revoca la suscripción push local;
con ello la dirección push anterior queda inválida, aunque el servidor no sea
accesible en ese momento. El permiso de notificación puede retirarse además en
cualquier momento en los ajustes del sistema o del navegador.

En iPhone y iPad, el Web Push solo funciona para una aplicación web añadida a la
pantalla de inicio en versiones compatibles de iOS/iPadOS. Donde el Web Push no
esté disponible en un dispositivo, ANITEW no promete ninguna notificación del
sistema con la app cerrada y recurre al aviso «solo mientras esté abierta».

## 8. Borrado y portabilidad

- **Portabilidad:** «Guardar copia de seguridad» exporta tu estado local.
- **Reinicio completo:** «Empezar de cero» borra los datos locales de ANITEW,
  apaga localmente la sincronización con Google y revoca la suscripción push.
  Opcionalmente puede borrarse también el archivo de copia propio de ANITEW en
  tu Google Drive. Si el worker de OAuth no es accesible en el momento del
  reinicio, el cierre de sesión técnico del navegador se recupera en el siguiente
  inicio accesible; entretanto no puede iniciarse ninguna sincronización con
  Drive, porque su interruptor local ya está borrado.
- **Solo apagar el recordatorio:** «Sin recordatorio» finaliza el recordatorio
  diario sin borrar tus datos de entrenamiento.

## 9. Sincronización con Google Drive

Google Drive está apagado hasta que lo enciendas tú. El inicio de sesión se
realiza mediante Google OAuth. Junto al acceso a Drive, ANITEW solicita la
información básica de Google (`openid email profile`) —únicamente para que la
interfaz pueda mostrar con qué cuenta estás conectado—. El worker de Cloudflare
intercambia el código de autorización de Google por tokens y mantiene la sesión
—incluido el token de actualización de Google— cifrada en una cookie `HttpOnly`
de tu navegador. La duración está fijada en un máximo de 180 días desde el inicio
de sesión; el plazo **no** se prolonga con el uso.

La pantalla de consentimiento de Google presenta el acceso a Drive en una
casilla aparte que no viene marcada. Google le indica al worker, en su
respuesta, si la marcaste; el worker guarda de ello **un sí o un no** en la
misma sesión cifrada y transmite ese sí/no a la interfaz, nunca la lista de
permisos de Google en sí. Solo así puede ANITEW decirte ya en el inicio de
sesión que la casilla quedó vacía, en vez de dejar que lo descubras en el
primer intento de guardado mediante un mensaje de error de Google. Sin esa
marca todo permanece en tu dispositivo; no se pierde nada.

Al tocar «Desconectar la cuenta de Google», la sincronización con Drive se apaga
**de inmediato y de forma permanente** en el dispositivo y se retira la identidad
de cuenta mostrada localmente. Si el worker es accesible, borra al mismo tiempo
la cookie de sesión HttpOnly e intenta revocar el token de Google. Si el worker
no es accesible temporalmente —por ejemplo, porque el dispositivo está sin
conexión—, el navegador no puede borrar técnicamente por sí mismo la cookie
HttpOnly. ANITEW entonces solo anota localmente ese cierre de sesión técnico
pendiente y lo vuelve a intentar en el siguiente inicio o al recuperar la
conexión. Entretanto, la sincronización con Drive permanece apagada; la cookie
que quedó no la activa por sí sola. Con independencia de ello, la sesión sellada
termina a más tardar con su plazo fijo de 180 días.

**Regla transitoria para inicios de sesión antiguos:** las sesiones creadas
antes de la introducción de este plazo fijo no llevan en sí ningún momento de
inicio de sesión; no puede determinarse a posteriori y tampoco se estima. Por eso
tales sesiones caducan a más tardar **30 días** después del primer uso con la
nueva versión —menos que cualquier tiempo restante que hubieran tenido antes—.
Después es necesario un nuevo inicio de sesión; para este rige entonces el plazo
fijo de 180 días desde el inicio de sesión. No existe ninguna base de datos de
usuarios de ANITEW en la que se guarden tokens. El dispositivo utiliza después el
acceso para la carpeta ANITEW en tu propio Drive. El nombre y el correo que se
muestran en la interfaz para el control de la cuenta se mantienen localmente en
el almacenamiento del dispositivo de ANITEW y se retiran al desconectar.

Para Google se aplican además sus propias condiciones de privacidad.

## 10. Funciones de IA con tu propia clave de API

El coach solo transmite una pregunta después de guardar tus propias claves y hacer una solicitud expresa. Se admiten Google Gemini, OpenRouter, Groq, NVIDIA, ChatGPT (OpenAI) y Claude (Anthropic); las claves de Mistral guardadas antes siguen funcionando. Puedes guardar varias claves y ordenar su prioridad. Si hay un error, un límite de cuota, una respuesta vacía o un tiempo de espera agotado, se prueba la siguiente entrada. Por ello, la pregunta y su contexto numérico pueden llegar a varios proveedores configurados. Cada clave se envía solo a su propio proveedor. La interfaz indica la entrada utilizada.

Al guardar una clave, ANITEW la comprueba una vez con su proveedor (lista de modelos; en OpenRouter, la información de la clave; en NVIDIA, una solicitud de una sola palabra). Los nombres de los modelos disponibles —nunca una clave— se recuerdan en el dispositivo hasta 12 horas para que puedas elegir un modelo o dejar que «automático» tome el mejor. Si un modelo se retira, está saturado o sin cuota, ANITEW prueba primero otro modelo de la **misma** clave en el mismo proveedor y solo después la siguiente entrada. **NVIDIA** no acepta solicitudes directamente desde el navegador: solo si permites expresamente el reenvío, la clave, la pregunta y el contexto numérico pasan por el Cloudflare Worker de ANITEW a NVIDIA y la respuesta vuelve. El worker no guarda ni registra nada de ello; obtiene la lista pública de modelos de NVIDIA sin clave.

Los textos de recuerdos solo se transmiten al solicitar expresamente sugerencias de IA; se aplica el mismo orden de reserva. Las claves permanecen en el almacenamiento local y se excluyen de las copias y de Google Drive. Las claves de copias antiguas se ignoran al importarlas. También se aplican la política de privacidad del proveedor y los costes y límites de tu cuenta.

El análisis de fotos admite Gemini, Anthropic y OpenAI. Solo tras « Analizar foto » se envía una copia preparada a la primera entrada configurada. Las imágenes no pasan automáticamente a un proveedor de reserva. Si la primera entrada no admite fotos, el análisis se detiene con una explicación.

Los retratos de entrenamiento están incluidos localmente y se guardan para su uso sin conexión. El entrenamiento no solicita imágenes a Pexels ni a otros servicios. Los nombres y los detalles de las escenas son ficticios; las fuentes están en « Retratos y créditos de las fotos ».

**Apoyar ANITEW.** La página carga la campaña pública (objetivo, avance, enlaces de pago) desde el servidor de ANITEW; no contiene datos de usuarios. El pago se realiza solo en PayPal o Stripe según sus condiciones; ANITEW no sabe nada de ti. Cuántas veces ANITEW preguntó amablemente y si llevas la insignia de colaborador se queda solo en este dispositivo. **Confirmación mediante Stripe:** cuando Stripe te devuelve a ANITEW tras un pago, la dirección contiene el identificador de ese pago (sesión de pago). ANITEW lo quita de inmediato de la dirección y lo envía al servidor de ANITEW, que solo pregunta a Stripe si está pagado y no tiene más de 14 días (solo lectura, sin nombres ni importes). Solo se guarda una huella (SHA-256) del identificador y cuántas veces se canjeó (como máximo tres, para tus propios dispositivos), nada sobre ti. «Gestionar o cancelar una suscripción» lleva al portal de clientes de Stripe o a tu cuenta de PayPal.

**Administración (solo para el equipo de ANITEW).** Si has iniciado sesión con Google, la página «Apoyar ANITEW» comprueba si tu cuenta pertenece al equipo. Solo se envía al servidor de ANITEW el valor de comprobación SHA-256 de tu dirección de Google, no la dirección; no se guarda nada. Para los miembros del equipo (CEO/admin), el servidor guarda nombre, dirección de Google, rol y, por dispositivo, solo la huella de una sesión; al iniciar sesión pregunta a Google a quién pertenece el acceso. Las entradas se borran en cuanto alguien es retirado de la administración.

**Compartir el progreso de forma anónima (voluntario, desactivado de fábrica).** Si lo activas en «Copia de seguridad», la app envía al servidor de ANITEW como máximo dos veces –tras unas cuatro y tras unas doce semanas de entrenamiento– exactamente cuatro números: el momento (4 o 12 semanas), cuántas de 20 palabras retuviste al día siguiente al principio y cuántas ahora, y en cuál de tres grupos están tus días de entrenamiento por semana. La app te muestra antes esos mismos números. No se incluyen nombre, cuenta, identificador de dispositivo o de usuario, fecha, palabras ni respuestas. El servidor suma los números a unos totales y no guarda la aportación individual. Tu dirección IP es técnicamente necesaria para la transmisión y se usa brevemente para frenar peticiones masivas; no se guarda junto a los números. Los CEO del equipo de ANITEW solo ven promedios, a partir de 20 aportaciones y después solo en pasos de al menos 10 nuevas. Pueden borrar todos los totales. En tu dispositivo, ANITEW recuerda si diste tu consentimiento (solo en este dispositivo), si se te preguntó y cuál de las dos aportaciones está enviada (también en tu copia, para que un segundo dispositivo no la envíe otra vez). El único fin es ver si la retención cambia de media y cómo.

## 11. Bases jurídicas y plazos de conservación

En la medida en que ANITEW trate datos únicamente en tu dispositivo, eres tú
quien decide sobre su existencia mediante el uso, la exportación y el borrado. En
las funciones en línea activadas voluntariamente, el tratamiento sirve para
prestar la función expresamente elegida en cada caso. Plazos concretos: la cookie
de sesión de Google cifrada caduca a más tardar 180 días después del inicio de
sesión y no se prolonga con el uso. Al cerrar sesión, la sincronización local con
Drive finaliza de inmediato; el worker borra la cookie en el cierre de sesión
confirmado. Si el worker no puede alcanzarse en ese momento, se reintenta
exactamente ese cierre de sesión técnico en el siguiente inicio con conexión. Las
sesiones anteriores a la regla de los 180 días caducan, según la regla
transitoria de la sección 9, a más tardar 30 días después del primer uso con la
nueva versión. Las entradas push del lado del servidor existen hasta que la cita
se haya entregado y recogido, hasta que finalices el recordatorio o hasta que
termine la suscripción push —las notas de entrega no recogidas, como máximo 24
horas (recordatorio de medición: 60 minutos; recordatorios de hábitos: 3 horas)—. Los registros técnicos de
infraestructura y los datos en proveedores externos están sujetos además a sus
reglas de conservación legales y contractuales.

«Compartir el progreso de forma anónima» se basa en tu consentimiento (art. 6.1.a del
RGPD, § 25.1 de la ley alemana TDDDG), en la medida en que al enviar se traten datos
personales como la dirección IP. Puedes retirarlo en cualquier momento para el futuro
desactivando el interruptor. Los totales no se refieren a ninguna persona y permanecen
hasta que ANITEW los borre; los puntos de recuperación técnicos de la base de datos en
Cloudflare caducan después en un plazo de 30 días.

## 12. Tus derechos

En la medida en que el responsable trate datos personales, tienes, en el alcance
previsto por la ley, en particular derechos de acceso, rectificación, supresión,
limitación del tratamiento, portabilidad y oposición. Existe además el derecho a
presentar una reclamación ante una autoridad de control de protección de datos
competente. Para cualquier consulta basta la dirección de correo indicada arriba.

Una aportación compartida de forma anónima no se puede identificar, modificar ni borrar
individualmente después: nadie, tampoco ANITEW, puede saber qué parte de los totales es tuya.

## 13. Menores

ANITEW no tiene función de chat entre usuarios, ni clasificación pública, ni
publicidad. Las funciones en línea voluntarias descritas arriba siguen las mismas
reglas técnicas con independencia de la edad.

## 14. Cambios

Si cambia el tratamiento, esta declaración se adapta con una fecha nueva. Una
función que transmita datos adicionales no puede aparecer en silencio bajo un
texto de privacidad antiguo.
