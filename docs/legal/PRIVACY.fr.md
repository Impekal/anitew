# Politique de confidentialité

**Version du : 2026-12-10**

<!-- verbindlich: de -->
> **La version allemande fait foi.** Cette traduction est fournie à titre de commodité. En cas de divergence, le texte allemand sur [/datenschutz.html](/datenschutz.html) prévaut.

> D'abord l'essentiel : **ANITEW enregistre d'abord tout sur ton appareil.** Il n'y a **aucun compte
> ANITEW**, aucune publicité, aucun service d'analyse externe et aucun traceur.
> L'entraînement, les souvenirs, les mesures et le profil restent sur ton
> appareil. Seules les fonctions que tu actives ou déclenches expressément —
> synchronisation Google Drive, fonctions d'IA, partage anonyme de tes progrès, analyse de photo et
> notifications système — utilisent les services réseau nécessaires.

Ce document décrit ce que fait réellement la version actuelle d'ANITEW.

---

## 1. Responsable du traitement

Responsable au sens du règlement général sur la protection des données (RGPD) :

**ANITEW by [Impekal](https://impekal.com)**  
Propriétaire : **Dr. Mèhèza Kalibani**  
Holstenwall 24  
20335 Hambourg  
Allemagne

Courriel : [anitew@impekal.com](mailto:anitew@impekal.com)  
Téléphone : +49 151 12784951

D'autres informations sur le fournisseur figurent dans les [mentions légales](/impressum.fr.html).

## 2. Ce qui est enregistré sur ton appareil

La mémoire du navigateur (surtout IndexedDB ; à côté, localStorage/sessionStorage pour les préférences de l'appareil comme le thème, les marqueurs de premier démarrage et les avis passagers) contient entre autres :

| Quoi | Pour quoi |
|---|---|
| Séances d'entraînement et réponses | Plan de répétition et évaluations |
| Dates de répétition | Retrouvailles dues |
| Mesures | Comparaison au sein de ta propre série de mesures |
| Tes propres souvenirs, cartes et palais de mémoire | Entraînement personnel |
| Réglages comme la langue, le son et l'heure de rappel | Prochain démarrage |
| Saisies facultatives d'habitudes (sommeil, mouvement, temps d'écran, exercice de respiration) | « Ta comparaison » sous « Habitudes pour la mémoire » |

Ces contenus ne sont **pas** copiés vers un serveur ANITEW pour le Web Push.

ANITEW peut en outre calculer sur l'appareil des informations de diagnostic
purement techniques et des mesures bêta agrégées. Elles ne contiennent aucun
texte de souvenir, aucun contenu de réponse, aucune clé d'API ni jeton OAuth et
ne sont **pas transmises automatiquement**. Il faut qu'une personne exporte
expressément un tel rapport avant de pouvoir le transmettre volontairement.

Il en va de même pour le **rapport d'étude** (Sauvegarde → Rapport d'étude, pour les
participants à une étude d'efficacité) : uniquement des valeurs agrégées sur la participation, la durée
d'entraînement et le rappel, éventuellement avec un code pilote de l'équipe de l'étude ; aucun mot, nom,
réponse, date, photo, clé ni identifiant. Il n'est enregistré comme fichier que sur un geste exprès et
n'est jamais envoyé.

Une **photo servant de modèle pour ton propre palais de mémoire** est réduite et enregistrée uniquement
sur cet appareil. Elle ne fait partie ni du fichier de sauvegarde ni de la synchronisation Google Drive.

## 3. Ce qu'ANITEW ne fait pas

- Aucune publicité, aucun identifiant publicitaire, aucun profilage publicitaire.
- Aucun service d'analyse externe, aucune statistique d'usage automatique, aucun traceur. C'est toi
  qui décides de partager ou non tes progrès anonymement (section 10).
- Aucun envoi de tes contenus d'entraînement ou de mémoire pour le push.
- Aucun accès aux contacts ni à la localisation.
- Aucun enregistrement permanent du micro ou de la caméra en arrière-plan.
- Aucun classement public ni profil social.

## 4. Micro, dictée et photos

### Dictée

Si tu démarres expressément la dictée, ANITEW peut utiliser le micro pour **une
courte dictée**. La reconnaissance vocale n'est lancée que si le navigateur
confirme une reconnaissance locale et prend en charge `processLocally`. ANITEW
ne se rabat délibérément **pas** sur un service vocal distant du navigateur. Si
le traitement local n'est pas disponible, la dictée reste coupée. Le texte
reconnu est traité comme un texte saisi par toi.

### Choix de photo et caméra

« Choisir une photo » ouvre le sélecteur d'images/caméra fourni par l'appareil.
La photo originale choisie reste d'abord une copie de travail locale et passagère
dans la mémoire du navigateur ; elle n'est pas enregistrée automatiquement dans
IndexedDB, la sauvegarde ou Google Drive.

Ce n'est que si tu touches en plus **« Analyser la photo »** qu'ANITEW crée dans
le navigateur une copie JPEG réduite sans métadonnées de fichier/EXIF et l'envoie
directement au fournisseur d'IA que tu as choisi et configuré avec ta propre clé
d'API. La photo originale n'est pas envoyée au fournisseur. La réponse de l'IA
n'est qu'une proposition ; rien n'est enregistré avant ta confirmation expresse.

## 5. Ce qui se passe techniquement au chargement

L'application est distribuée via Cloudflare Workers/Static Assets. Comme avec
tout serveur web, des données de connexion techniques telles que l'adresse IP,
l'horodatage, le navigateur et la requête de fichier apparaissent chez le
fournisseur d'infrastructure. ANITEW n'en tire aucun profil d'usage.

**En clair :** une fois chargé, **l'entraînement lui-même fonctionne hors
ligne**. L'accès réseau n'est requis que pour les fonctions en ligne
expressément choisies. La synchronisation Drive, les fonctions d'IA et les
notifications système sont coupées tant que tu n'y touches pas. Seule une
activation ou une action expresse démarre le chemin en ligne correspondant.

## 6. Sauvegarde et restauration

« Enregistrer la sauvegarde » crée un fichier JSON contenant ton état ANITEW.
Tu décides où il se trouve. Quiconque possède ce fichier peut en lire le contenu.

**Ne figurent pas dans la sauvegarde** les valeurs liées à l'appareil : clés
d'API d'IA enregistrées, affichage du compte Google de l'appareil et état
technique de la synchronisation Drive. Elles ne quittent l'appareil ni dans le
fichier ni lors de la synchronisation Drive ; même à la lecture d'un fichier
ancien qui contiendrait encore de telles valeurs, elles sont écartées.

Lors de la synchronisation Google Drive facultative, ANITEW dépose le même
fichier de sauvegarde dans un dossier `Anitew` propre de ton Google Drive.
ANITEW ne touche pas aux autres fichiers.

## 7. Notifications système / Web Push

Si tu touches expressément « Autoriser les notifications » et que ton appareil
prend en charge le Web Push, le navigateur crée une **adresse push technique**
pour cet appareil. Pour la distribution, ANITEW n'enregistre côté serveur que :

- cette adresse push technique,
- l'identifiant du rappel (`daily`, `benchmark` ou, si tu en actives un sous
  « Habitudes pour la mémoire », `habit-evening`, `habit-winddown`, `habit-move`, `habit-breathe`, `habit-screen`, `habit-social`),
- l'échéance,
- pour les rappels récurrents (quotidiens ; `habit-social` hebdomadaire),
  l'heure, le fuseau horaire IANA et, pour le rappel hebdomadaire, le jour de la semaine,
- le texte générique de notification — également sous forme d'une courte note de
  distribution qui attend chez le serveur après le déclenchement jusqu'à ce que
  ton appareil la récupère, mais au maximum 24 heures **à compter de
  l'échéance** (60 minutes pour le rappel de mesure, 3 heures pour les rappels d'habitudes) ; ensuite elle est
  supprimée au lieu d'être distribuée en retard. Le délai court à partir de
  l'échéance et ne repart pas avec une nouvelle tentative de distribution. Ce
  délai s'applique que d'autres rappels soient encore prévus ou non, et que le
  service push soit joignable ou non. S'il ne reste ni échéance ni note,
  l'entrée côté serveur est entièrement supprimée.

**Ne sont pas enregistrés à cette fin :** réponses d'entraînement, contenus de
mémoire, profil, nom, adresse électronique, mesures ou fichiers de sauvegarde.

L'enregistrement a lieu dans un Durable Object Cloudflare dérivé uniquement de
l'adresse push. Il n'existe pour cela aucun compte utilisateur ANITEW ni
identifiant utilisateur multiplateforme. Le chemin de distribution proprement dit
passe par le service push déterminé par le navigateur/système d'exploitation
(sur les appareils Apple, l'infrastructure Apple correspondante).

« Aucun rappel » supprime le rappel quotidien. « Repartir de zéro » tente de
supprimer l'entrée push côté serveur et révoque en outre l'abonnement push
local ; l'adresse push précédente devient ainsi invalide, même si le serveur
n'est pas joignable à ce moment-là. L'autorisation de notification peut en outre
être retirée à tout moment dans les réglages du système ou du navigateur.

Sur iPhone et iPad, le Web Push ne fonctionne que pour une application web
ajoutée à l'écran d'accueil, sur les versions d'iOS/iPadOS prises en charge. Là
où le Web Push n'est pas disponible sur un appareil, ANITEW ne promet aucune
notification système application fermée et se rabat sur la mention « seulement
tant que l'app est ouverte ».

## 8. Suppression et portabilité

- **Portabilité :** « Enregistrer la sauvegarde » exporte ton état local.
- **Redémarrage complet :** « Repartir de zéro » supprime les données ANITEW
  locales, coupe la synchronisation Google en local et révoque l'abonnement
  push. En option, le fichier de sauvegarde propre à ANITEW dans ton Google
  Drive peut être supprimé également. Si le worker OAuth n'est pas joignable au
  moment du redémarrage, la déconnexion technique du navigateur est rattrapée au
  prochain démarrage joignable ; entre-temps, aucune synchronisation Drive ne
  peut démarrer, car son interrupteur local est déjà supprimé.
- **Couper uniquement le rappel :** « Aucun rappel » met fin au rappel quotidien
  sans supprimer tes données d'entraînement.

## 9. Synchronisation Google Drive

Google Drive est coupé tant que tu ne l'actives pas toi-même. La connexion se
fait via Google OAuth. Outre l'accès à Drive, ANITEW demande l'information de
base Google (`openid email profile`) — uniquement pour que l'interface puisse
montrer sous quelle identité tu es connecté. Le worker Cloudflare échange le code
d'autorisation Google contre des jetons et conserve la session — y compris le
jeton de rafraîchissement Google — chiffrée dans un cookie `HttpOnly` de ton
navigateur. La durée est fixée à 180 jours au maximum à compter de la connexion ;
elle n'est **pas** prolongée par l'usage.

L'écran de consentement de Google présente l'accès à Drive dans une case
distincte, non cochée par défaut. Google indique au worker, dans sa réponse,
si tu l'as cochée ; le worker en retient **un oui ou un non** dans la même
session chiffrée et transmet ce oui/non à l'interface — jamais la liste
d'autorisations de Google elle-même. C'est ainsi seulement qu'ANITEW peut te
dire dès la connexion que la case est restée vide, au lieu de te le laisser
découvrir au premier enregistrement par un message d'erreur de Google. Sans
cette coche, tout reste sur ton appareil ; rien n'est perdu.

Lorsque tu touches « Déconnecter le compte Google », la synchronisation Drive
est coupée **immédiatement et durablement** sur l'appareil et l'identité de
compte affichée localement est retirée. Si le worker est joignable, il supprime
en même temps le cookie de session HttpOnly et tente de révoquer le jeton Google.
Si le worker est temporairement injoignable — par exemple parce que l'appareil
est hors ligne —, le navigateur ne peut pas techniquement supprimer lui-même le
cookie HttpOnly. ANITEW ne fait alors que noter localement cette déconnexion
technique en attente et la retente au prochain démarrage ou au retour en ligne.
La synchronisation Drive reste coupée entre-temps ; le cookie resté en place ne
l'active pas à lui seul. Indépendamment de cela, la session scellée prend fin au
plus tard à l'expiration de son délai fixe de 180 jours.

**Règle transitoire pour les connexions plus anciennes :** les sessions créées
avant l'introduction de ce délai fixe ne portent en elles aucun horodatage de
connexion ; il ne peut pas être déterminé après coup et n'est pas non plus
estimé. De telles sessions expirent donc au plus tard **30 jours** après la
première utilisation avec la nouvelle version — plus court que toute durée
restante qu'elles auraient eue auparavant. Une nouvelle connexion est ensuite
nécessaire ; pour elle s'applique alors le délai fixe de 180 jours à compter de
la connexion. Il n'existe aucune base de données utilisateurs ANITEW dans
laquelle des jetons seraient conservés. L'appareil utilise ensuite l'accès pour
le dossier ANITEW dans ton propre Drive. Le nom et l'adresse électronique
affichés dans l'interface pour le contrôle du compte sont conservés localement
dans la mémoire d'appareil d'ANITEW et retirés à la déconnexion.

Les conditions de confidentialité de Google s'appliquent en outre.

## 10. Fonctions d'IA avec ta propre clé d'API

Le coach ne transmet une question qu’après l’enregistrement de tes propres clés et une demande explicite. Google Gemini, OpenRouter, Groq, NVIDIA, ChatGPT (OpenAI) et Claude (Anthropic) sont pris en charge ; les clés Mistral enregistrées auparavant continuent de fonctionner. Plusieurs clés peuvent être enregistrées et ordonnées. En cas d’erreur, de quota épuisé, de réponse vide ou de délai dépassé, l’entrée suivante est essayée. La question et son contexte chiffré peuvent donc être transmis à plusieurs fournisseurs configurés. Chaque clé ne part que chez son propre fournisseur. L’interface indique l’entrée en cours.

Lors de l’enregistrement, ANITEW vérifie une clé une fois auprès de son fournisseur (liste des modèles, pour OpenRouter les informations de la clé, pour NVIDIA une requête d’un seul mot). Les noms des modèles disponibles — jamais une clé — sont mémorisés sur l’appareil jusqu’à 12 heures, pour que tu puisses choisir un modèle ou laisser « automatique » prendre le meilleur. Si un modèle est retiré, saturé ou épuisé, ANITEW essaie d’abord un autre modèle de la **même** clé chez le même fournisseur, puis seulement l’entrée suivante. **NVIDIA** n’accepte pas les requêtes directement depuis le navigateur : uniquement si tu autorises expressément la transmission, la clé, la question et le contexte chiffré passent par le Cloudflare Worker d’ANITEW vers NVIDIA, et la réponse revient. Le worker n’en enregistre ni n’en journalise rien ; il récupère la liste publique des modèles NVIDIA sans clé.

Les textes de souvenirs ne sont transmis que pour une demande explicite de suggestions IA ; le même ordre de secours s’applique. Les clés restent dans le stockage local, sont exclues des sauvegardes et du partage Google Drive, et sont ignorées lors de l’importation d’anciennes sauvegardes. Les conditions de confidentialité du fournisseur ainsi que les coûts et limites de ton compte s’appliquent également.

L’analyse photo prend en charge Gemini, Anthropic et OpenAI. Une copie préparée n’est envoyée qu’après « Analyser la photo », à la première entrée configurée. Les images ne sont jamais envoyées automatiquement à un fournisseur de secours. Si la première entrée ne prend pas en charge les photos, l’analyse s’arrête avec une explication.

Les portraits d’entraînement sont inclus localement et mis en cache pour une utilisation hors ligne. L’entraînement ne demande aucune image à Pexels ni à un autre service. Les noms et détails des scènes sont fictifs ; les sources figurent sous « Portraits et crédits photo ».

**Soutenir ANITEW.** La page charge la campagne publique (objectif, avancement, liens de paiement) depuis le serveur d’ANITEW ; elle ne contient aucune donnée d’utilisateur. Le paiement se fait uniquement chez PayPal ou Stripe selon leurs conditions ; ANITEW n’apprend rien sur toi. Le nombre de rappels polis et le badge de soutien restent uniquement sur cet appareil. **Confirmation par Stripe :** quand Stripe te renvoie vers ANITEW après un paiement, l’adresse contient l’identifiant de ce paiement (session de paiement). ANITEW le retire aussitôt de l’adresse et l’envoie au serveur d’ANITEW, qui demande seulement à Stripe s’il est payé et date de moins de 14 jours (lecture seule, sans nom ni montant). Seuls une empreinte (SHA-256) de l’identifiant et le nombre d’utilisations sont conservés (trois au plus, pour tes propres appareils) — rien sur toi. « Gérer ou résilier un abonnement » mène au portail client de Stripe ou à ton compte PayPal.

**Administration (équipe ANITEW uniquement).** Si tu es connecté avec Google, la page « Soutenir ANITEW » vérifie si ton compte fait partie de l’équipe. Seule la valeur de contrôle SHA-256 de ton adresse Google est envoyée au serveur d’ANITEW, pas l’adresse elle-même ; rien n’est enregistré. Pour les membres de l’équipe (CEO/admin), le serveur enregistre le nom, l’adresse Google, le rôle et, par appareil, uniquement l’empreinte d’une session ; lors de la connexion, il demande à Google à qui appartient l’accès. Les entrées sont supprimées dès qu’une personne est retirée de l’administration.

**Partager ses progrès anonymement (facultatif, désactivé par défaut).** Si tu l’actives sous « Sauvegarde », l’app envoie au serveur d’ANITEW, deux fois au maximum – après environ quatre et après environ douze semaines d’entraînement –, exactement quatre nombres : le moment (4 ou 12 semaines), combien de mots sur 20 tu as retenus le lendemain au début et combien maintenant, et dans lequel de trois groupes se situent tes jours d’entraînement par semaine. L’app te montre ces mêmes nombres au préalable. Ne sont pas inclus : nom, compte, identifiant d’appareil ou d’utilisateur, date, mots et réponses. Le serveur ajoute les nombres à des totaux et n’enregistre pas la contribution individuelle. Ton adresse IP est techniquement nécessaire à la transmission et sert brièvement à repousser les requêtes en masse ; elle n’est pas enregistrée avec les nombres. Les CEO de l’équipe ANITEW ne voient que des moyennes, à partir de 20 contributions, puis seulement par paliers d’au moins 10 nouvelles. Ils peuvent supprimer tous les totaux. Sur ton appareil, ANITEW retient si tu as accepté (uniquement sur cet appareil), si la question t’a été posée et laquelle des deux contributions est envoyée (aussi dans ta sauvegarde, pour qu’un deuxième appareil ne l’envoie pas une nouvelle fois). Le seul but est de voir si et comment la rétention évolue en moyenne.

## 11. Bases juridiques et durées de conservation

Dans la mesure où ANITEW ne traite les données que sur ton appareil, c'est toi
qui décides de leur existence par l'usage, l'export et la suppression. Pour les
fonctions en ligne activées volontairement, le traitement sert à fournir la
fonction expressément choisie dans chaque cas. Délais concrets : le cookie de
session Google chiffré expire au plus tard 180 jours après la connexion et n'est
pas prolongé par l'usage. À la déconnexion, la synchronisation Drive locale prend
fin immédiatement ; le worker supprime le cookie lors d'une déconnexion
confirmée. S'il ne peut pas être joint à ce moment-là, c'est précisément cette
déconnexion technique qui est retentée au prochain démarrage en ligne. Les
sessions antérieures à la règle des 180 jours expirent, selon la règle
transitoire de la section 9, au plus tard 30 jours après la première utilisation
avec la nouvelle version. Les entrées push côté serveur existent jusqu'à ce que
l'échéance soit distribuée et récupérée, que tu mettes fin au rappel ou que
l'abonnement push prenne fin — les notes de distribution non récupérées au
maximum 24 heures (rappel de mesure : 60 minutes, rappels d'habitudes : 3 heures). Les journaux techniques
d'infrastructure et les données chez des fournisseurs externes relèvent en outre
de leurs règles de conservation légales et contractuelles.

« Partager ses progrès anonymement » repose sur ton consentement (art. 6, par. 1, point a
du RGPD, § 25 al. 1 de la loi allemande TDDDG), dans la mesure où des données
personnelles comme l'adresse IP sont traitées lors de l'envoi. Tu peux le retirer à tout
moment pour l'avenir en désactivant l'interrupteur. Les totaux ne se rapportent à aucune
personne et sont conservés jusqu'à ce qu'ANITEW les supprime ; les points de restauration
techniques de la base chez Cloudflare expirent ensuite dans les 30 jours.

## 12. Tes droits

Dans la mesure où des données à caractère personnel sont traitées par le
responsable, tu disposes, dans les limites prévues par la loi, notamment des
droits d'accès, de rectification, d'effacement, de limitation du traitement, de
portabilité et d'opposition. Il existe en outre le droit d'introduire une
réclamation auprès d'une autorité de contrôle compétente en matière de
protection des données. L'adresse électronique indiquée ci-dessus suffit pour
toute demande.

Une contribution partagée anonymement ne peut ensuite être ni désignée, ni modifiée, ni
supprimée individuellement : personne, pas même ANITEW, ne peut savoir quelle part des
totaux vient de toi.

## 13. Enfants

ANITEW n'a pas de fonction de discussion entre utilisateurs, pas de classement
public et pas de publicité. Les fonctions en ligne facultatives décrites
ci-dessus suivent les mêmes règles techniques indépendamment de l'âge.

## 14. Modifications

Si le traitement change, la présente politique est adaptée avec une nouvelle
date. Une fonction qui transmet des données supplémentaires ne doit pas
apparaître en silence sous un ancien texte de confidentialité.
