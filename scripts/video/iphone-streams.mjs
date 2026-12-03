/**
 * iPhone-Streams für die Anleitungsvideos (Nutzer 4.12.2026: am iPhone „noch schwarz“ – auch nach dem
 * Neukodieren). Übernommen aus AKIYES `scripts/video/iphone-streams.mjs`: Das iPhone bekommt den Film als
 * natives HLS (`<film>-<gerät>-ios/film.m3u8` mit `teil-NNN.ts`), Bild und englischer Ton unverändert
 * kopiert. Die MP4 bleibt für alle anderen und als Rückfall.
 *   node scripts/video/iphone-streams.mjs [public/videos]
 */
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

export function iphoneStreams(dir) {
  let count = 0
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const there = join(dir, entry.name)
    for (const file of readdirSync(there)) {
      if (!/-(handy|tablet|laptop)\.mp4$/.test(file)) continue
      const target = join(there, `${file.slice(0, -4)}-ios`)
      if (existsSync(target)) rmSync(target, { recursive: true })
      mkdirSync(target, { recursive: true })
      const run = spawnSync('ffmpeg', [
        '-nostdin', '-y', '-hide_banner', '-loglevel', 'error', '-i', join(there, file),
        '-map', '0:v:0', '-map', '0:a:0', '-c', 'copy',
        '-f', 'hls', '-hls_time', '5', '-hls_playlist_type', 'vod', '-hls_flags', 'independent_segments',
        '-hls_segment_filename', join(target, 'teil-%03d.ts'), join(target, 'film.m3u8'),
      ], { stdio: 'inherit' })
      if (run.status !== 0) throw run.error ?? new Error(`Kein iPhone-Stream für ${file}`)
      count++
    }
  }
  console.log(`${count} iPhone-Streams erzeugt`)
}

if (import.meta.url === `file://${process.argv[1]}`) iphoneStreams(process.argv[2] ?? 'public/videos')
