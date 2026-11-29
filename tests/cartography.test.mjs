import assert from 'node:assert/strict'
import test from 'node:test'
import { coordinates, mapStyle, initialView } from '../src/cartography.ts'

test('the initial coordinates follow each language convention', () => {
  const [longitude, latitude] = initialView.center
  assert.equal(coordinates(latitude, longitude), '2.4380° S · 54.7080° W')
  assert.equal(coordinates(latitude, longitude, 'pt-BR'), '2,4380° S · 54,7080° O')
})

test('longitude wraps in either direction', () => {
  for (const longitude of [-690, -330, 30, 390]) {
    assert.equal(coordinates(10, longitude), '10.0000° N · 30.0000° E')
  }
})

test('the raster layer credits OpenStreetMap', () => {
  const style = mapStyle('en')
  const src = style.sources[style.layers[0].source]
  assert.deepEqual(src.tiles, ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'])
  assert.match(src.attribution, /https:\/\/www\.openstreetmap\.org\/copyright/)
})
