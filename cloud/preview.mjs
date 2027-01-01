// The top 630 rows of score.png are the game art and labels. The last 80
// hold the game's own figures in 60px cells, so the Worker needs no fonts.
import { Buffer } from 'node:buffer'
import { crc32, deflateSync, inflateSync } from 'node:zlib'
import sheet from './score.png'

const width = 1200, height = 630, stride = width + 1
const alphabet = '0123456789.:ABCDSM'

function chunk(name, data) {
  const bytes = Buffer.alloc(data.length + 12)
  bytes.writeUInt32BE(data.length)
  bytes.write(name, 4)
  data.copy(bytes, 8)
  bytes.writeUInt32BE(crc32(bytes.subarray(4, -4)), bytes.length - 4)
  return bytes
}

// The sheet is an indexed PNG with filter 0, one byte per pixel plus
// a leading zero on each row. Decode it once per Worker instance.
const png = Buffer.from(sheet)
const parts = []
let palette
for (let start = 8; start < png.length;) {
  const end = start + 12 + png.readUInt32BE(start)
  const type = png.toString('ascii', start + 4, start + 8)
  if (type === 'PLTE') palette = png.subarray(start, end)
  if (type === 'IDAT') parts.push(png.subarray(start + 8, end - 4))
  start = end
}
const pixels = inflateSync(Buffer.concat(parts))
const header = Buffer.from(png.subarray(16, 29))
header.writeUInt32BE(height, 4)
const prefix = Buffer.concat([png.subarray(0, 8), chunk('IHDR', header), palette])

export function preview(values) {
  const card = Buffer.from(pixels.subarray(0, stride * height))
  values.forEach((value, column) => {
    const glyphs = Array.from(value, c => ({
      middle: alphabet.indexOf(c) * 60 + 30,
      width: '.:'.includes(c) ? 16 : c === 'M' ? 28 : 38
    }))
    const span = glyphs.reduce((w, g) => w + g.width, 0)
    const scale = Math.min(1, 184 / span)
    let x = 100 + column * 200 - Math.round(span * scale / 2)
    for (const glyph of glyphs) {
      const w = Math.round(glyph.width * scale)
      for (let y = 0; y < 80; y++) {
        const src = (height + y) * stride + 1 + glyph.middle - glyph.width / 2
        const dst = (461 + y) * stride + 1 + x
        for (let i = 0; i < w; i++) card[dst + i] = pixels[src + Math.floor(i / scale)]
      }
      x += w
    }
  })
  const body = chunk('IDAT', deflateSync(card, { level: 1 }))
  return Buffer.concat([prefix, body, png.subarray(-12)])
}
