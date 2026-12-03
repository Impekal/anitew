import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { expect, it } from 'vitest'

/*
 * iPhone-Befund des Nutzers 3.12.2026: „Ton läuft aber kein Video“. Die ausgelieferten Filme waren
 * im Vollbereich kodiert (yuvj420p, `colr` full_range=1) und trugen drei Tonspuren – AKIYES, wo es
 * läuft, liefert Standardbereich und eine Spur. Dieser Test liest die MP4-Kästen selbst (ohne ffmpeg)
 * und hält das Format fest, das iPhone und iPad abspielen.
 */
type Box = { type: string; start: number; end: number }
function boxes(buf: Buffer, start: number, end: number): Box[] {
  const out: Box[] = []
  for (let at = start; at + 8 <= end;) {
    let size = buf.readUInt32BE(at)
    const type = buf.toString('latin1', at + 4, at + 8)
    let header = 8
    if (size === 1) { size = Number(buf.readBigUInt64BE(at + 8)); header = 16 }
    if (size === 0) size = end - at
    out.push({ type, start: at + header, end: at + size })
    at += size
  }
  return out
}
const child = (buf: Buffer, box: Box, type: string) => boxes(buf, box.start, box.end).find((b) => b.type === type)
const find = (buf: Buffer, from: Box, path: string[]) => path.reduce<Box | undefined>((box, type) => box && child(buf, box, type), from)

function inspect(file: string) {
  const buf = readFileSync(file)
  const top = boxes(buf, 0, buf.length)
  const moov = top.find((b) => b.type === 'moov')!
  const traks = boxes(buf, moov.start, moov.end).filter((b) => b.type === 'trak')
  const handler = (trak: Box) => {
    const hdlr = find(buf, trak, ['mdia', 'hdlr'])!
    return buf.toString('latin1', hdlr.start + 8, hdlr.start + 12)
  }
  const videoTrak = traks.find((t) => handler(t) === 'vide')!
  const stsd = find(buf, videoTrak, ['mdia', 'minf', 'stbl', 'stsd'])!
  // stsd: 4 Byte Version/Flags, 4 Byte Anzahl, dann der Eintrag (avc1) mit 78 Byte festem Kopf.
  const avc1 = boxes(buf, stsd.start + 8, stsd.end)[0]!
  const inner = boxes(buf, avc1.start + 78, avc1.end)
  const avcC = inner.find((b) => b.type === 'avcC')!
  const colr = inner.find((b) => b.type === 'colr')
  const fullRange = colr !== undefined && buf.toString('latin1', colr.start, colr.start + 4) === 'nclx' ? (buf[colr.start + 10]! >> 7) & 1 : 0
  return {
    moovFirst: top.findIndex((b) => b.type === 'moov') < top.findIndex((b) => b.type === 'mdat'),
    codec: avc1.type,
    profile: buf[avcC.start + 1],
    level: buf[avcC.start + 3],
    fullRange,
    audioTracks: traks.filter((t) => handler(t) === 'soun').length,
  }
}

const ROOT = 'public/videos'
const films = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(join(ROOT, d.name)).filter((f) => f.endsWith('.mp4')).map((f) => join(ROOT, d.name, f)))

it('liefert Filme aus', () => expect(films.length).toBeGreaterThan(0))

it.each(films)('%s spielt auf iPhone und iPad: H.264 High ≤ 4.1, Standardbereich, eine Tonspur, moov vorn', (file) => {
  const info = inspect(file)
  expect(info.codec).toBe('avc1')
  expect(info.profile).toBe(100) // High
  expect(info.level).toBeLessThanOrEqual(41)
  expect(info.fullRange).toBe(0)
  expect(info.audioTracks).toBe(1)
  expect(info.moovFirst).toBe(true)
})

it.each(films)('%s hat seinen iPhone-Stream (HLS wie AKIYES) mit vollständiger Liste', (file) => {
  const dir = file.replace(/\.mp4$/, '-ios')
  const playlist = readFileSync(join(dir, 'film.m3u8'), 'utf8')
  expect(playlist).toContain('#EXT-X-ENDLIST')
  const parts = playlist.split('\n').filter((line) => line.endsWith('.ts'))
  expect(parts.length).toBeGreaterThan(0)
  for (const part of parts) expect(readdirSync(dir)).toContain(part)
})
