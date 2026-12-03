/** Die Ansagen eines Drehbuchs als JSON: { de: { p1: '…', … } } (für `vertonen_atta.py`). */
const film = require(require('path').join(__dirname, 'filme', `${process.argv[2]}.cjs`))
const aus = {}
for (const a of film.abschnitte) for (const [k, v] of Object.entries(a)) if (/^[a-z]{2}(_laptop)?$/.test(k)) {
  const [l, zusatz] = k.split('_')
  aus[l] = aus[l] || {}
  aus[l][zusatz ? `${a.key}_${zusatz}` : a.key] = v
}
process.stdout.write(JSON.stringify(aus))
