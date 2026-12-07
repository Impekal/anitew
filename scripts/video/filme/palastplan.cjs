/**
 * **Palace with floor plan or photo** (Ausbau 7.12.2026; Muster zuerst, Hauptsession 7.12.).
 * Ansicht wählen (Vorgabe „Nur Orte“), Orte auf dem Grundriss antippen → nummerierter Weg, Foto als
 * Vorlage (eine gezeichnete Skizze, kein Foto einer echten Wohnung; bleibt auf dem Gerät), im Training
 * leuchtet der gefragte Ort. Der Palast selbst wird vor der Kamera angelegt — das zeigt der Palast-Film.
 * Feste Startsekunde 2: im frischen Stand zieht das Palast-Training dann den eigenen Palast.
 */
const path = require('path')
const SKIZZE = path.join(__dirname, '..', '..', '..', '..', 'anleitungsvideos', 'beispiele', 'wohnung-skizze.jpg')
const ORTE = ['Front door', 'Coat rack', 'Kitchen', 'Sofa', 'Balcony']
// Wo die Orte auf dem Grundriss-Raster liegen (Anteile der Fläche) …
const RASTER = [[0.15, 0.82], [0.28, 0.58], [0.5, 0.3], [0.7, 0.55], [0.88, 0.25]]
// … und auf der Skizze (Tür, Garderobe, Küchentisch, Sofa, Balkon).
const SKIZZE_ORTE = [[0.275, 0.86], [0.117, 0.82], [0.283, 0.30], [0.64, 0.40], [0.954, 0.32]]
let gang = new Map()

const tippeAuf = async (h, x, y) => {
  const box = await h.p.locator('.palace-map').boundingBox()
  const px = box.x + box.width * x, py = box.y + box.height * y
  if (h.MAUS) { await h.p.mouse.move(px, py, { steps: 18 }); await h.p.mouse.click(px, py) } else await h.p.touchscreen.tap(px, py)
  await h.warte(450)
}

module.exports = {
  id: 'palastplan',
  titel: 'Palace: floor plan or photo',
  vorAufnahme: async (p) => {
    await p.locator('.hamburger').first().click(); await p.waitForTimeout(700)
    await p.locator('button', { hasText: /memory palace/i }).first().click(); await p.waitForTimeout(900)
    const f = p.locator('.own-palace input')
    const werte = ['My flat', ...ORTE]
    for (let i = 0; i < werte.length; i++) await f.nth(i).fill(werte[i])
    await p.getByRole('button', { name: 'Lay out the palace' }).click(); await p.waitForTimeout(900)
    await p.evaluate(() => window.scrollTo(0, 0))
  },
  abschnitte: [
    {
      key: 'h1',
      en: 'Your palace can also have a picture: a floor plan or a photo. Under: View, Places only stays the default.',
      de: 'Dein Palast kann auch ein Bild haben: einen Grundriss oder ein Foto. Unter: Ansicht, bleibt Nur Orte die Vorgabe.',
      fr: 'Ton palais peut aussi avoir une image : un plan ou une photo. Sous : Affichage, Lieux seulement reste le choix par défaut.',
      bild: { oben: 'Palace', titel: 'Floor plan or photo', zeile: 'View → Places only, Floor plan, Photo' },
      tun: async (h) => {
        await h.warte(1800)
        const wahl = h.p.locator('.own-palace-view select')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1200)
        await h.hervorheben(wahl, 1700)
      },
    },
    {
      key: 'h2',
      en: 'Choose Floor plan. Then tap the spots one after another, in the order of your route. A numbered route appears.',
      de: 'Wähle Grundriss. Dann tippe die Stellen nacheinander an, in der Reihenfolge deines Weges. Ein nummerierter Weg entsteht.',
      fr: 'Choisis Plan. Puis touche les endroits l’un après l’autre, dans l’ordre de ton parcours. Un parcours numéroté apparaît.',
      bild: { oben: 'Floor plan', titel: 'Tap, in order', zeile: 'A numbered route appears.' },
      tun: async (h) => {
        await h.p.locator('.own-palace-view select').selectOption('plan')
        await h.warte(900)
        await h.p.locator('.palace-map').evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1100)
        for (const [x, y] of RASTER) await tippeAuf(h, x, y)
      },
    },
    {
      key: 'h3',
      en: 'Or choose Photo, for example a sketch of your flat. The photo stays on your device.',
      de: 'Oder wähle Foto, zum Beispiel eine Skizze deiner Wohnung. Das Foto bleibt auf deinem Gerät.',
      fr: 'Ou choisis Photo, par exemple un croquis de ton logement. La photo reste sur ton appareil.',
      bild: { oben: 'Photo', titel: 'Your own template', zeile: 'It stays on your device.' },
      tun: async (h) => {
        const wahl = h.p.locator('.own-palace-view select')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(700)
        await wahl.selectOption('photo')
        await h.warte(900)
        const knopf = h.p.locator('.palace-map-file')
        const [datei] = await Promise.all([h.p.waitForEvent('filechooser'), h.tippe(knopf)])
        await h.warte(700)
        await datei.setFiles(SKIZZE)
        await h.warte(1200)
        await h.p.locator('.palace-map').evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      },
    },
    {
      key: 'h4',
      en: 'To move a place, pick it below the picture and tap its spot again. Then tap: Keep the changes.',
      de: 'Um einen Ort zu versetzen, wähle ihn unter dem Bild und tippe seine Stelle neu an. Dann tippe auf: Änderungen merken.',
      fr: 'Pour déplacer un lieu, choisis-le sous l’image et touche à nouveau son endroit. Puis touche : Garder les modifications.',
      bild: { oben: 'Move', titel: 'Pick, then tap', zeile: 'Then: Keep the changes.' },
      tun: async (h) => {
        const knoepfe = h.p.locator('.palace-map-pick button')
        for (let i = 0; i < ORTE.length; i++) {
          await knoepfe.nth(i).evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
          await h.tippe(knoepfe.nth(i))
          await h.warte(300)
          await h.p.locator('.palace-map').evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
          await h.warte(250)
          await tippeAuf(h, ...SKIZZE_ORTE[i])
        }
        const merken = h.p.getByRole('button', { name: 'Keep the changes' })
        await merken.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(700)
        await h.tippe(merken)
      },
    },
    {
      key: 'h5',
      en: 'In training, your palace now comes with its picture. Practise, then by method, Palace.',
      de: 'Im Training kommt dein Palast jetzt mit seinem Bild. Üben, dann nach Methode, Palast.',
      fr: 'À l’entraînement, ton palais arrive maintenant avec son image. S’entraîner, puis par méthode, Palais.',
      bild: { oben: 'Training', titel: 'The palace, with its picture', zeile: 'Practise → By method → Palace' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(900)
        const zu = p.getByRole('button', { name: /Close menu/i }).first()
        if (await zu.isVisible().catch(() => false)) { await tippe(zu); await warte(900) }
        await tippe(p.locator('.home-tab', { hasText: 'Practise' }).first())
        await warte(1100)
        const palast = p.locator('button', { hasText: /^Palace$/ }).first()
        await palast.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await p.clock.setFixedTime(new Date(Date.UTC(2026, 0, 15, 9, 0, 2)))
        await tippe(palast)
        await warte(1300)
        await tippe(p.locator('.settle'))
        await warte(1200)
        const weiter = p.getByRole('button', { name: 'Continue to training' })
        if (await weiter.count()) { await weiter.scrollIntoViewIfNeeded(); await tippe(weiter) }
      },
    },
    {
      key: 'h6',
      en: 'The route is drawn on your picture. Walk it in your head, and see each thing lying at its spot.',
      de: 'Der Weg liegt auf deinem Bild. Geh ihn im Kopf ab und sieh jedes Ding an seiner Stelle liegen.',
      fr: 'Le parcours est dessiné sur ton image. Parcours-le dans ta tête, et vois chaque chose posée à sa place.',
      bild: { oben: 'The walk', titel: 'On your own picture', zeile: 'See each thing at its spot.' },
      tun: async ({ p, warte }) => {
        await p.locator('.walk').waitFor()
        const orte = await p.locator('.walk-station').allTextContents()
        const dinge = await p.locator('.scene-facts dd').allTextContents()
        gang = new Map(orte.map((o, i) => [o.trim().toLowerCase(), (dinge[i] || '').trim()]))
        await warte(3500)
      },
    },
    {
      key: 'h7',
      en: 'When the app asks, the place in question glows on your picture. Write down what was lying there.',
      de: 'Wenn die App fragt, leuchtet der gefragte Ort auf deinem Bild. Schreib hin, was dort lag.',
      fr: 'Quand l’application demande, le lieu en question s’allume sur ton image. Écris ce qui s’y trouvait.',
      bild: { oben: 'Recall', titel: 'The place glows', zeile: 'What was lying here?' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        for (let i = 0; i < 40 && !(await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(4000); await warte(120) }
        await warte(1500)
        for (let i = 0; i < 3; i++) {
          const feld = p.locator('.prompted-input'); if (!(await feld.count())) break
          const ort = ((await p.locator('.placemark-station').textContent()) || '').trim().toLowerCase()
          await warte(600)
          await tippe(feld)
          await feld.pressSequentially(gang.get(ort) || '', { delay: 70 })
          await warte(400)
          await tippe(p.getByRole('button', { name: 'Done' }))
          await warte(1100)
        }
      },
    },
  ],
}
