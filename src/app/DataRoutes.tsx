import { useEffect, useState } from 'react'

import type { SettingsStore } from '../core/ports.ts'
import { SHARE_ON } from '../core/share/contribution.ts'
import './data-routes.css'

/**
 * „Welche Daten gehen wohin?“ (Ausbau 8.12.2026, Punkt 6) – die Datenwege aus `docs/PRIVACY.md`
 * auf einen Blick, unter „Sicherung“. Zu jedem Dienst steht, was dorthin geht, wann, und ob der Weg
 * **auf diesem Gerät gerade an** ist. Der Zustand wird nur gelesen: Drive-Schalter, Zahl der eigenen
 * KI-Schlüssel (nie die Schlüssel selbst) und ob der Browser ein Push-Abonnement hat.
 */
export type RouteId = 'device' | 'server' | 'share' | 'push' | 'drive' | 'ai' | 'payment' | 'files'
export type RouteState = 'always' | 'on' | 'off' | 'onTap'
export interface LiveRoutes { drive: boolean; push: boolean; share: boolean; aiProviders: readonly string[] }

type Route = { title: string; what: string; when: string }
type Words = {
  heading: string
  note: string
  states: Record<RouteState, string>
  routes: Record<RouteId, Route>
  providers: string
  more: string
}

const WORDS: Record<string, Words> = {
  de: {
    heading: 'Welche Daten gehen wohin?',
    note: 'Training, Antworten, eigene Inhalte und Fotos bleiben auf diesem Gerät. Alles andere startet erst, wenn du es einschaltest oder antippst.',
    states: { always: 'immer', on: 'an diesem Gerät an', off: 'aus', onTap: 'nur auf Fingertipp' },
    routes: {
      device: { title: 'Nur auf diesem Gerät', what: 'Trainingseinheiten, Antworten, Wiederholungsplan, Messungen, eigene Karten, Namen, Vorträge, Palast, Fotos (Palast, Bildabdeckung), KI-Schlüssel.', when: 'Verlässt das Gerät nur über die Wege darunter.' },
      server: { title: 'ANITEW-Server (Cloudflare)', what: 'Laden der App, der Filme und Kursbilder. Technisch fallen dabei IP-Adresse und Zeitpunkt an; ANITEW bildet daraus kein Profil.', when: 'Beim Öffnen und beim Nachladen. Danach läuft das Training offline.' },
      share: { title: 'Anonym geteilter Fortschritt', what: 'Höchstens zweimal vier Zahlen: Zeitpunkt, am Anfang und jetzt behaltene Wörter, Training pro Woche. Keine Kennung, kein Name, kein Datum; der Server behält nur Summen.', when: 'Erst wenn du „Fortschritt anonym teilen“ einschaltest.' },
      push: { title: 'Erinnerungen (Web Push)', what: 'Technische Push-Adresse, Kennung und Uhrzeit der Erinnerung, Zeitzone. Keine Antworten, Namen oder Inhalte.', when: 'Erst nach „Benachrichtigungen erlauben“.' },
      drive: { title: 'Google Drive', what: 'Deine Sicherungsdatei im Ordner „Anitew“ – ohne KI-Schlüssel und ohne eigene Fotos. Google-Anmeldung über ANITEWs Server, Zugang verschlüsselt im Cookie.', when: 'Erst nach dem Einschalten des Abgleichs.' },
      ai: { title: 'KI-Anbieter mit deinem Schlüssel', what: 'Deine Frage und Zahlen zum Training; bei Vorschlägen auch der Erinnerungstext; bei „Foto auswerten“ eine verkleinerte Bildkopie. Der Schlüssel geht nur an seinen Anbieter.', when: 'Erst mit eigenem Schlüssel und nur, wenn du fragst.' },
      payment: { title: 'PayPal oder Stripe', what: 'Nur was du dort selbst eingibst. ANITEW erfährt nichts über dich.', when: 'Nur wenn du unter „Unterstützen“ bezahlst.' },
      files: { title: 'Dateien, die du speicherst', what: 'Sicherung, Support-Bericht, Studienbericht (nur zusammengezählte Werte). Nichts davon wird gesendet.', when: 'Nur auf Fingertipp; du gibst sie selbst weiter.' },
    },
    providers: 'eingerichtet',
    more: 'Alles im Detail: Datenschutz',
  },
  en: {
    heading: 'Which data goes where?',
    note: 'Training, answers, your own content and photos stay on this device. Everything else starts only when you switch it on or tap it.',
    states: { always: 'always', on: 'on for this device', off: 'off', onTap: 'only when you tap' },
    routes: {
      device: { title: 'Only on this device', what: 'Sessions, answers, review schedule, measurements, your cards, names, talks, palace, photos (palace, image occlusion), AI keys.', when: 'Leaves the device only through the routes below.' },
      server: { title: 'ANITEW server (Cloudflare)', what: 'Loading the app, films and course images. IP address and time arise technically; ANITEW builds no profile from them.', when: 'When opening and loading more. Training then works offline.' },
      share: { title: 'Anonymously shared progress', what: 'Four numbers at most twice: point in time, words retained at the start and now, training per week. No identifier, no name, no date; the server keeps totals only.', when: 'Only after you switch on “Share progress anonymously”.' },
      push: { title: 'Reminders (web push)', what: 'Technical push address, reminder ID and time, time zone. No answers, names or content.', when: 'Only after “Allow notifications”.' },
      drive: { title: 'Google Drive', what: 'Your backup file in the “Anitew” folder – without AI keys and without your own photos. Google sign-in through ANITEW’s server, access encrypted in a cookie.', when: 'Only after you switch sync on.' },
      ai: { title: 'AI providers with your key', what: 'Your question and training numbers; for suggestions also the memory text; for “Analyse photo” a reduced copy. A key only goes to its own provider.', when: 'Only with your own key and only when you ask.' },
      payment: { title: 'PayPal or Stripe', what: 'Only what you enter there yourself. ANITEW learns nothing about you.', when: 'Only when you pay under “Support”.' },
      files: { title: 'Files you save', what: 'Backup, support report, study report (aggregated values only). None of them is sent.', when: 'Only when you tap; you hand them on yourself.' },
    },
    providers: 'set up',
    more: 'Full details: privacy policy',
  },
  fr: {
    heading: 'Quelles données vont où ?',
    note: 'Entraînement, réponses, contenus personnels et photos restent sur cet appareil. Tout le reste ne démarre que si tu l’actives ou le touches.',
    states: { always: 'toujours', on: 'activé sur cet appareil', off: 'désactivé', onTap: 'seulement sur demande' },
    routes: {
      device: { title: 'Uniquement sur cet appareil', what: 'Séances, réponses, planning de révision, mesures, cartes, noms, exposés, palais, photos (palais, masquage d’image), clés IA.', when: 'Ne quitte l’appareil que par les voies ci-dessous.' },
      server: { title: 'Serveur ANITEW (Cloudflare)', what: 'Chargement de l’app, des films et des images de cours. Adresse IP et heure apparaissent techniquement ; ANITEW n’en fait aucun profil.', when: 'À l’ouverture et au chargement. Ensuite l’entraînement marche hors ligne.' },
      share: { title: 'Progrès partagés anonymement', what: 'Quatre nombres, deux fois au maximum : moment, mots retenus au début et maintenant, entraînement par semaine. Aucun identifiant, nom ni date ; le serveur ne garde que des totaux.', when: 'Seulement après avoir activé « Partager ses progrès anonymement ».' },
      push: { title: 'Rappels (web push)', what: 'Adresse push technique, identifiant et heure du rappel, fuseau horaire. Aucune réponse, aucun nom, aucun contenu.', when: 'Seulement après « Autoriser les notifications ».' },
      drive: { title: 'Google Drive', what: 'Ton fichier de sauvegarde dans le dossier « Anitew » – sans clés IA ni photos personnelles. Connexion Google via le serveur ANITEW, accès chiffré dans un cookie.', when: 'Seulement après activation de la synchronisation.' },
      ai: { title: 'Fournisseurs IA avec ta clé', what: 'Ta question et des chiffres d’entraînement ; pour les suggestions aussi le texte du souvenir ; pour « Analyser la photo » une copie réduite. Une clé ne va qu’à son fournisseur.', when: 'Seulement avec ta propre clé et quand tu demandes.' },
      payment: { title: 'PayPal ou Stripe', what: 'Seulement ce que tu y saisis toi-même. ANITEW n’apprend rien sur toi.', when: 'Seulement si tu paies sous « Soutenir ».' },
      files: { title: 'Fichiers que tu enregistres', what: 'Sauvegarde, rapport d’assistance, rapport d’étude (valeurs agrégées). Rien n’est envoyé.', when: 'Seulement sur demande ; tu les transmets toi-même.' },
    },
    providers: 'configuré',
    more: 'Tous les détails : confidentialité',
  },
  es: {
    heading: '¿Qué datos van adónde?',
    note: 'Entrenamiento, respuestas, contenido propio y fotos se quedan en este dispositivo. Lo demás solo empieza si lo activas o lo tocas.',
    states: { always: 'siempre', on: 'activo en este dispositivo', off: 'desactivado', onTap: 'solo al tocar' },
    routes: {
      device: { title: 'Solo en este dispositivo', what: 'Sesiones, respuestas, plan de repaso, mediciones, tarjetas, nombres, charlas, palacio, fotos (palacio, ocultación de imagen), claves de IA.', when: 'Solo sale del dispositivo por las vías de abajo.' },
      server: { title: 'Servidor de ANITEW (Cloudflare)', what: 'Carga de la app, los vídeos y las imágenes de cursos. Técnicamente se generan IP y hora; ANITEW no crea ningún perfil.', when: 'Al abrir y al cargar más. Luego el entrenamiento funciona sin conexión.' },
      share: { title: 'Progreso compartido de forma anónima', what: 'Cuatro números como máximo dos veces: momento, palabras retenidas al principio y ahora, entrenamiento por semana. Sin identificador, nombre ni fecha; el servidor solo conserva totales.', when: 'Solo tras activar «Compartir el progreso de forma anónima».' },
      push: { title: 'Recordatorios (web push)', what: 'Dirección push técnica, identificador y hora del recordatorio, zona horaria. Sin respuestas, nombres ni contenidos.', when: 'Solo tras «Permitir notificaciones».' },
      drive: { title: 'Google Drive', what: 'Tu copia de seguridad en la carpeta «Anitew», sin claves de IA ni fotos propias. Inicio de sesión de Google vía el servidor de ANITEW, acceso cifrado en una cookie.', when: 'Solo tras activar la sincronización.' },
      ai: { title: 'Proveedores de IA con tu clave', what: 'Tu pregunta y cifras del entrenamiento; en sugerencias también el texto del recuerdo; en «Analizar foto» una copia reducida. Una clave solo va a su proveedor.', when: 'Solo con clave propia y cuando preguntas.' },
      payment: { title: 'PayPal o Stripe', what: 'Solo lo que introduces allí. ANITEW no sabe nada de ti.', when: 'Solo si pagas en «Apoyar».' },
      files: { title: 'Archivos que guardas', what: 'Copia de seguridad, informe de soporte, informe de estudio (valores agregados). No se envía nada.', when: 'Solo al tocar; los entregas tú.' },
    },
    providers: 'configurado',
    more: 'Todos los detalles: privacidad',
  },
  it: {
    heading: 'Quali dati vanno dove?',
    note: 'Allenamento, risposte, contenuti propri e foto restano su questo dispositivo. Tutto il resto parte solo se lo attivi o lo tocchi.',
    states: { always: 'sempre', on: 'attivo su questo dispositivo', off: 'spento', onTap: 'solo al tocco' },
    routes: {
      device: { title: 'Solo su questo dispositivo', what: 'Sessioni, risposte, piano di ripasso, misurazioni, schede, nomi, discorsi, palazzo, foto (palazzo, copertura immagine), chiavi IA.', when: 'Lascia il dispositivo solo tramite le vie sotto.' },
      server: { title: 'Server ANITEW (Cloudflare)', what: 'Caricamento di app, video e immagini dei corsi. Tecnicamente risultano IP e orario; ANITEW non crea profili.', when: 'All’apertura e al caricamento. Poi l’allenamento funziona offline.' },
      share: { title: 'Progressi condivisi in forma anonima', what: 'Quattro numeri al massimo due volte: momento, parole ricordate all’inizio e ora, allenamento a settimana. Nessun identificativo, nome o data; il server conserva solo totali.', when: 'Solo dopo aver attivato «Condividere i progressi in forma anonima».' },
      push: { title: 'Promemoria (web push)', what: 'Indirizzo push tecnico, identificativo e ora del promemoria, fuso orario. Nessuna risposta, nome o contenuto.', when: 'Solo dopo «Consenti notifiche».' },
      drive: { title: 'Google Drive', what: 'Il tuo file di backup nella cartella «Anitew», senza chiavi IA né foto proprie. Accesso Google tramite il server ANITEW, cifrato in un cookie.', when: 'Solo dopo aver attivato la sincronizzazione.' },
      ai: { title: 'Fornitori IA con la tua chiave', what: 'La tua domanda e numeri dell’allenamento; per i suggerimenti anche il testo del ricordo; per «Analizza foto» una copia ridotta. Una chiave va solo al suo fornitore.', when: 'Solo con chiave propria e quando chiedi.' },
      payment: { title: 'PayPal o Stripe', what: 'Solo ciò che inserisci lì. ANITEW non sa nulla di te.', when: 'Solo se paghi in «Sostieni».' },
      files: { title: 'File che salvi', what: 'Backup, rapporto di supporto, rapporto di studio (valori aggregati). Nulla viene inviato.', when: 'Solo al tocco; li consegni tu.' },
    },
    providers: 'configurato',
    more: 'Tutti i dettagli: privacy',
  },
  pt: {
    heading: 'Que dados vão para onde?',
    note: 'Treino, respostas, conteúdos próprios e fotos ficam neste dispositivo. O resto só começa se o ativares ou tocares.',
    states: { always: 'sempre', on: 'ativo neste dispositivo', off: 'desligado', onTap: 'só ao tocar' },
    routes: {
      device: { title: 'Só neste dispositivo', what: 'Sessões, respostas, plano de revisão, medições, cartões, nomes, palestras, palácio, fotos (palácio, ocultação de imagem), chaves de IA.', when: 'Só sai do dispositivo pelos caminhos abaixo.' },
      server: { title: 'Servidor ANITEW (Cloudflare)', what: 'Carregar a app, os vídeos e as imagens dos cursos. Tecnicamente surgem IP e hora; a ANITEW não cria perfis.', when: 'Ao abrir e ao carregar mais. Depois o treino funciona offline.' },
      share: { title: 'Progresso partilhado de forma anónima', what: 'Quatro números no máximo duas vezes: momento, palavras retidas no início e agora, treino por semana. Sem identificador, nome ou data; o servidor guarda apenas totais.', when: 'Só depois de ligares «Partilhar o progresso de forma anónima».' },
      push: { title: 'Lembretes (web push)', what: 'Endereço push técnico, identificador e hora do lembrete, fuso horário. Sem respostas, nomes ou conteúdos.', when: 'Só depois de «Permitir notificações».' },
      drive: { title: 'Google Drive', what: 'O teu ficheiro de cópia na pasta «Anitew», sem chaves de IA nem fotos próprias. Início de sessão Google pelo servidor ANITEW, acesso cifrado num cookie.', when: 'Só depois de ligares a sincronização.' },
      ai: { title: 'Fornecedores de IA com a tua chave', what: 'A tua pergunta e números do treino; nas sugestões também o texto da memória; em «Analisar foto» uma cópia reduzida. Uma chave só vai para o seu fornecedor.', when: 'Só com chave própria e quando perguntas.' },
      payment: { title: 'PayPal ou Stripe', what: 'Só o que lá introduzes. A ANITEW não fica a saber nada de ti.', when: 'Só se pagares em «Apoiar».' },
      files: { title: 'Ficheiros que guardas', what: 'Cópia de segurança, relatório de suporte, relatório de estudo (valores agregados). Nada é enviado.', when: 'Só ao tocar; és tu que os entregas.' },
    },
    providers: 'configurado',
    more: 'Todos os pormenores: privacidade',
  },
}

const PROVIDER_NAMES: Record<string, string> = {
  gemini: 'Gemini', openrouter: 'OpenRouter', groq: 'Groq', nvidia: 'NVIDIA', openai: 'ChatGPT', anthropic: 'Claude', mistral: 'Mistral',
}
/** Die Datenschutzseite liegt in allen sechs Sprachen unter `public/`. */
const PRIVACY_PAGES: Record<string, string> = {
  de: '/datenschutz.html', en: '/datenschutz.en.html', fr: '/datenschutz.fr.html',
  es: '/datenschutz.es.html', it: '/datenschutz.it.html', pt: '/datenschutz.pt.html',
}
const ORDER: readonly RouteId[] = ['device', 'server', 'share', 'push', 'drive', 'ai', 'payment', 'files']

/** Reiner Kern: welcher Zustand zu welchem Weg gehört. */
export function routeState(id: RouteId, live: LiveRoutes): RouteState {
  switch (id) {
    case 'device':
    case 'server':
      return 'always'
    case 'share':
      return live.share ? 'on' : 'off'
    case 'push':
      return live.push ? 'on' : 'off'
    case 'drive':
      return live.drive ? 'on' : 'off'
    case 'ai':
      return live.aiProviders.length > 0 ? 'on' : 'off'
    default:
      return 'onTap'
  }
}

/** Nur die Anbieter-Namen der gespeicherten Schlüssel – die Schlüssel selbst werden nicht angefasst. */
export function providersOf(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const names = new Set<string>()
  for (const entry of value) {
    const provider = (entry as { provider?: unknown } | null)?.provider
    if (typeof provider === 'string' && PROVIDER_NAMES[provider] !== undefined) names.add(PROVIDER_NAMES[provider])
  }
  return [...names]
}

async function hasPushSubscription(): Promise<boolean> {
  try {
    if (!('serviceWorker' in navigator)) return false
    const registration = await navigator.serviceWorker.getRegistration()
    return (await registration?.pushManager?.getSubscription()) != null
  } catch {
    return false
  }
}

export function DataRoutes({ settings }: { settings: SettingsStore }) {
  const lang = (document.documentElement.lang || 'de').slice(0, 2)
  const w = WORDS[lang] ?? WORDS.en!
  const [live, setLive] = useState<LiveRoutes>({ drive: false, share: false, push: false, aiProviders: [] })
  useEffect(() => {
    let alive = true
    void Promise.all([
      settings.read<unknown>('sync.on').catch(() => undefined),
      settings.read<unknown>('coach.keys').catch(() => undefined),
      hasPushSubscription(),
      settings.read<unknown>(SHARE_ON).catch(() => undefined),
    ]).then(([drive, keys, push, share]) => {
      if (alive) setLive({ share: share === true, drive: drive === true, push, aiProviders: providersOf(keys) })
    })
    return () => {
      alive = false
    }
  }, [settings])
  const privacyPage = PRIVACY_PAGES[lang] ?? PRIVACY_PAGES.en!
  return (
    <div className="wipe data-routes">
      <h2>{w.heading}</h2>
      <p className="hint">{w.note}</p>
      <ul className="data-routes-list">
        {ORDER.map((id) => {
          const state = routeState(id, live)
          const route = w.routes[id]
          return (
            <li key={id} data-route={id} data-state={state}>
              <div className="data-routes-head">
                <strong>{route.title}</strong>
                <span className="data-routes-state">
                  {w.states[state]}
                  {id === 'ai' && live.aiProviders.length > 0 ? ` · ${live.aiProviders.join(', ')} ${w.providers}` : ''}
                </span>
              </div>
              <p className="hint">{route.what}</p>
              <p className="hint data-routes-when">{route.when}</p>
            </li>
          )
        })}
      </ul>
      <p className="hint">
        <a href={privacyPage} target="_blank" rel="noopener">
          {w.more}
        </a>
      </p>
    </div>
  )
}
