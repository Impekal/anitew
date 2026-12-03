/**
 * Die Ansagen eines Drehbuchs als JSON: { en: { p1: '…', p1_laptop: '…' }, de: { … } }.
 * Laptop-Fassung (wie AKIYES `en_laptop`): wo ein Satz „tap/tippen“ sagt, entsteht automatisch eine
 * Fassung mit „click/klicken“ — außer das Drehbuch schreibt sie selbst (`en_laptop`, `de_laptop`).
 */
const film = require(require('path').join(__dirname, 'filme', `${process.argv[2]}.cjs`))
const KLICK = {
  en: [[/\bTap\b/g, 'Click'], [/\btap\b/g, 'click'], [/\btaps\b/g, 'clicks'], [/\ba tap\b/g, 'a click'], [/\bone tap\b/gi, (m) => (m[0] === 'O' ? 'One click' : 'one click')]],
  fr: [[/\bTouche-la\b/g, 'Clique dessus'], [/\btouche-le\b/g, 'clique dessus'], [/\bTouches-en un\b/g, 'Clique sur l’un d’eux'], [/\bTouche\b/g, 'Clique sur'], [/\btouche\b/g, 'clique sur'], [/\btouches\b/g, 'cliques sur'], [/\bd’un geste\b/g, 'd’un clic'], [/\bun geste suffit\b/g, 'un clic suffit']],
  de: [[/\bTippe\b/g, 'Klicke'], [/\btippe\b/g, 'klicke'], [/\btippst\b/g, 'klickst'], [/\bTippen\b/g, 'Klicken'], [/\btippen\b/g, 'klicken'], [/\bein Tipp\b/g, 'ein Klick'], [/\bTipp\b/g, 'Klick']],
}
const aus = {}
for (const a of film.abschnitte) for (const [k, v] of Object.entries(a)) {
  const m = /^([a-z]{2})(_laptop)?$/.exec(k)
  if (!m) continue
  const l = m[1]
  aus[l] = aus[l] || {}
  aus[l][m[2] ? `${a.key}_laptop` : a.key] = v
  if (!m[2] && !a[`${l}_laptop`] && KLICK[l]) {
    let neu = v
    for (const [re, ers] of KLICK[l]) neu = neu.replace(re, ers)
    if (neu !== v) aus[l][`${a.key}_laptop`] = neu
  }
}
process.stdout.write(JSON.stringify(aus))
