// Run against Wrangler locally, or set GAME_URL to check a deployment.
import assert from 'node:assert/strict'
import test from 'node:test'
import { inflateSync } from 'node:zlib'

const home = 'https://gorilla.slimelang.org'
const get = path => fetch(new URL(path, process.env.GAME_URL || 'http://127.0.0.1:8792'))

test('the game advertises its cover before any scripts run', async () => {
  const html = await (await get('/')).text()
  assert.ok(html.slice(0, 2048).includes(`property="og:image" content="${home}/gorilla.jpg"`))
  const image = await get('/gorilla.jpg')
  assert.equal(image.headers.get('content-type'), 'image/jpeg')
})

test('a share link describes the fight in both the page and its preview', async () => {
  const path = '/r/C-82-161-211-38-234'
  const html = await (await get(path)).text()
  assert.ok(html.includes(`property="og:image" content="${home}${path}.png"`))
  assert.match(html, /82\/100 knocked out in 2:41 · Grade C/)
  assert.match(html, /Best combo 211 · Biggest hit 38 · Longest throw 23\.4 m/)
  assert.match(html, /<a href="\/">Take the challenge<\/a>/)

  const response = await get(path + '.png')
  assert.equal(response.headers.get('content-type'), 'image/png')
  const image = Buffer.from(await response.arrayBuffer())
  assert.equal(image.readUInt32BE(16), 1200)
  assert.equal(image.readUInt32BE(20), 630)
  const data = image.indexOf('IDAT')
  const pixels = inflateSync(image.subarray(data + 4, data + 4 + image.readUInt32BE(data - 4)))
  assert.equal(pixels.length, 1201 * 630)
  // Every column has ink in the figures above its label.
  for (let i = 0; i < 6; i++) {
    const start = 1201 * 490 + 1 + 200 * i
    assert.ok(new Set(pixels.subarray(start, start + 200)).size > 1)
  }
})

test('invalid links never become HTML or a result image', async () => {
  for (const path of ['/r/C-101-161-211-38-234', '/r/unknown.png', '/r/A-80-10-0-0-4-extra']) {
    assert.equal((await get(path)).status, 404)
  }
})
