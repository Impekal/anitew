/**
 * **Der Gedächtnispalast** — Mustervideo der ANITEW-Anleitungen (Nutzer 2.12.2026:
 * „Anleitungsvideos … wie bei AKIYES“, Freigabe „Ja, beides“: Atta, Palast, Handy, Deutsch).
 *
 * Beispieldaten: ein frischer Browser, ein Palast „Meine Wohnung“ mit fünf erfundenen Orten.
 * Die Dinge im Gang zieht die App selbst; das Drehbuch liest sie ab und antwortet richtig.
 * Gesprochen wird der Name der App nicht — er steht im Abspann, mit Logo und Tonsignatur.
 */
const ORTE = ['Front door', 'Coat rack', 'Kitchen', 'Sofa', 'Balcony']

/** Was im Gang gezeigt wurde: Station → Ding (für das Abgehen). */
let gang = new Map()

async function antworte(h, wie_viele) {
  const { p, warte, tippe } = h
  for (let i = 0; i < wie_viele; i++) {
    const feld = p.locator('.prompted-input')
    if (!(await feld.count())) return
    const ort = ((await p.locator('.placemark-station').textContent()) || '').trim().toLowerCase()
    await warte(350)
    await tippe(feld)
    await feld.pressSequentially(gang.get(ort) || '', { delay: 55 })
    await warte(350)
    await tippe(p.getByRole('button', { name: 'Done' }))
    await warte(800)
  }
}

module.exports = {
  id: 'palast',
  titel: 'The memory palace',
  abschnitte: [
    {
      key: 'p1',
      en: 'The memory palace hangs new things on places you already know. Open the menu, top right, and tap: The memory palace.',
      de: 'Der Gedächtnispalast hängt neue Dinge an Orte, die du schon kennst. Öffne oben rechts das Menü und tippe auf: Der Gedächtnispalast.',
      fr: 'Le palais de mémoire accroche de nouvelles choses à des lieux que tu connais déjà. Ouvre le menu en haut à droite et touche : Le palais de mémoire.',
      bild: { oben: 'Memory palace', titel: 'Places you already know', zeile: 'Menu → The memory palace' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        await tippe(p.locator('button, a', { hasText: /memory palace/i }).first())
      },
    },
    {
      key: 'p2',
      en: 'Give your palace a name. Best is a place you can walk through blindfolded, for example your flat.',
      de: 'Gib deinem Palast einen Namen. Am besten ein Ort, den du blind durchgehen kannst, zum Beispiel deine Wohnung.',
      fr: 'Donne un nom à ton palais. Le mieux, c’est un lieu que tu peux parcourir les yeux fermés, par exemple ton logement.',
      bild: { oben: 'Your palace', titel: 'A name', zeile: 'For example: My flat' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        const feld = p.locator('.own-palace input').first()
        await tippe(feld)
        await feld.pressSequentially('My flat', { delay: 95 })
      },
    },
    {
      key: 'p3',
      en: 'Then five places, always in the same direction: front door, coat rack, kitchen, sofa, balcony.',
      de: 'Dann fünf Orte, immer in derselben Richtung: Wohnungstür, Garderobe, Küche, Sofa, Balkon.',
      fr: 'Ensuite cinq lieux, toujours dans le même sens : la porte d’entrée, le portemanteau, la cuisine, le canapé, le balcon.',
      bild: { oben: 'Five places', titel: 'Always the same direction', zeile: 'Door, coat rack, kitchen, sofa, balcony' },
      tun: async ({ p, warte, tippe }) => {
        const felder = p.locator('.own-palace input')
        for (let i = 0; i < ORTE.length; i++) {
          const feld = felder.nth(i + 1)
          await feld.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
          await warte(250)
          await tippe(feld)
          await feld.pressSequentially(ORTE[i], { delay: 70 })
          await warte(200)
        }
      },
    },
    {
      key: 'p3b',
      en: 'You can append as many places as you like. With: places per walk, you decide how many of them a practice walk goes through.',
      de: 'Du kannst beliebig viele Orte anhängen. Bei: Orte pro Gang, legst du fest, wie viele davon ein Übungsgang abgeht.',
      fr: 'Tu peux ajouter autant de lieux que tu veux. Avec : lieux par parcours, tu choisis combien d’entre eux un parcours d’entraînement traverse.',
      bild: { oben: 'More places', titel: 'Places per walk', zeile: 'How many a walk goes through.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        const mehr = p.getByRole('button', { name: /Append another place/ })
        await mehr.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(700)
        await tippe(mehr)
        await warte(500)
        const felder = p.locator('.own-palace input')
        const letztes = felder.nth((await felder.count()) - 1)
        await letztes.pressSequentially('Bedroom', { delay: 70 })
        await letztes.blur()
        await warte(700)
        const wahl = p.getByLabel('Places per walk')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await h.hervorheben(wahl, 1800)
      },
    },
    {
      key: 'p4',
      en: 'Tap: Lay out the palace. From now on, your palace appears in training.',
      de: 'Tippe auf: Palast anlegen. Ab jetzt kommt dein Palast im Training vor.',
      fr: 'Touche : Créer le palais. Désormais, ton palais apparaît à l’entraînement.',
      bild: { oben: 'Done', titel: 'Lay out the palace', zeile: 'From now on in training.' },
      tun: async (h) => {
        const knopf = h.p.getByRole('button', { name: 'Lay out the palace' })
        await knopf.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(700)
        await h.hervorheben(knopf, 1400)
        await h.tippe(knopf)
      },
    },
    {
      key: 'p4b',
      en: 'Under: View, you can also give your palace a floor plan or a photo. Its own film shows how.',
      de: 'Unter: Ansicht, kannst du deinem Palast auch einen Grundriss oder ein Foto geben. Wie das geht, zeigt ein eigener Film.',
      fr: 'Sous : Affichage, tu peux aussi donner à ton palais un plan ou une photo. Un film à part montre comment.',
      bild: { oben: 'View', titel: 'Floor plan or photo', zeile: 'Its own film shows how.' },
      tun: async (h) => {
        const wahl = h.p.locator('.own-palace-view select')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1000)
        await h.hervorheben(wahl, 2000)
      },
    },
    {
      key: 'p5',
      en: 'To practise: close the menu, tap Practise at the bottom, and under: By method, tap Palace.',
      de: 'Zum Üben: Schließe das Menü, tippe unten auf Üben, und bei: Nach Methode, auf Palast.',
      fr: 'Pour t’entraîner : ferme le menu, touche S’entraîner en bas, puis, sous : Par méthode, touche Palais.',
      bild: { oben: 'Practise', titel: 'A round of palace', zeile: 'Practise → By method → Palace' },
      tun: async ({ p, warte, tippe, langsamRollen }) => {
        await warte(900)
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(1100)
        // Am Handy führt „Back“ zurück ins Menü, am Laptop gleich zur Seite — nur schließen, wenn es offen ist.
        const zu = p.getByRole('button', { name: /Close menu/i }).first()
        if (await zu.isVisible().catch(() => false)) { await tippe(zu); await warte(1300) }
        await tippe(p.locator('.home-tab', { hasText: 'Practise' }).first())
        await warte(1300)
        const palast = p.locator('button', { hasText: /^Palace$/ }).first()
        await palast.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1300)
        await tippe(palast)
        await warte(1600)
        await tippe(p.locator('.settle'))
      },
    },
    {
      key: 'p6',
      en: 'The first time, the app explains the technique. You have to build the image, not read it. Then: Continue to training.',
      de: 'Beim ersten Mal erklärt dir die App die Technik. Das Bild musst du bauen, nicht lesen. Dann: Weiter ins Training.',
      fr: 'La première fois, l’application t’explique la technique. L’image, tu dois la construire, pas la lire. Puis : Continuer vers l’entraînement.',
      bild: { oben: 'The technique', titel: 'Build, don’t read', zeile: 'Huge, in the way, absurd.' },
      tun: async ({ p, warte, tippe }) => {
        const weiter = p.getByRole('button', { name: 'Continue to training' })
        await weiter.waitFor()
        await warte(3200)
        await weiter.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(2600)
        await tippe(weiter)
      },
    },
    {
      key: 'p7',
      en: 'Now there is one thing at each stop. Walk the route in your head and see each thing lying there: huge, in the way, impossible to miss.',
      de: 'Jetzt liegt an jeder Station ein Ding. Geh den Weg im Kopf ab und sieh jedes Ding dort liegen: zu groß, im Weg, unübersehbar.',
      fr: 'Maintenant, il y a une chose à chaque étape. Parcours le trajet dans ta tête et vois chaque chose posée là : énorme, encombrante, impossible à manquer.',
      bild: { oben: 'The walk', titel: 'One thing per place', zeile: 'See it lying there.' },
      tun: async ({ p, warte }) => {
        await p.locator('.walk').waitFor()
        const orte = await p.locator('.walk-station').allTextContents()
        const dinge = await p.locator('.scene-facts dd').allTextContents()
        gang = new Map(orte.map((o, i) => [o.trim().toLowerCase(), dinge[i].trim()]))
        await warte(4000)
      },
    },
    {
      key: 'p8',
      en: 'The app gives you time to take it in. In this film, we skip ahead. Then it asks, stop by stop: What was lying here?',
      de: 'Zum Einprägen lässt dir die App Zeit. Im Film springen wir vor. Dann fragt sie Station für Station: Was lag hier?',
      fr: 'L’application te laisse le temps de mémoriser. Dans ce film, nous avançons. Ensuite, elle demande, étape par étape : qu’y avait-il ici ?',
      bild: { oben: 'Walk it again', titel: 'What was lying here?', zeile: 'Stop by stop.' },
      tun: async ({ p, warte }) => {
        await warte(3500)
        // Die Einprägezeit (rund eine Minute) im Film überspringen — die Uhr der App springt sichtbar.
        for (let i = 0; i < 30 && !(await p.locator('.prompted-input').count()); i++) {
          await p.clock.fastForward(4000)
          await warte(120)
        }
        await p.locator('.prompted-input').waitFor()
      },
    },
    {
      key: 'p9',
      en: 'Write down the thing and tap: Done. That is how you walk the whole route once more.',
      de: 'Schreib das Ding hin und tippe auf: Fertig. So gehst du den ganzen Weg noch einmal ab.',
      fr: 'Écris la chose et touche : Terminé. C’est ainsi que tu parcours encore une fois tout le trajet.',
      bild: { oben: 'Recall', titel: 'Write it, tap Done', zeile: 'The whole route, once more.' },
      tun: async (h) => { await antworte(h, 5) },
    },
    {
      key: 'p10',
      en: 'A round has several walks, each with new things. What comes back after days, the app counts as a reunion.',
      de: 'Eine Runde hat mehrere Gänge, jeder mit neuen Dingen. Was nach Tagen wiederkommt, zählt die App als Wiedersehen.',
      fr: 'Une séance compte plusieurs parcours, chacun avec de nouvelles choses. Ce qui revient après des jours, l’application le compte comme des retrouvailles.',
      bild: { oben: 'Keep going', titel: 'Walk by walk', zeile: 'What comes back is counted.' },
      tun: async ({ warte }) => { await warte(2500) },
    },
  ],
}
