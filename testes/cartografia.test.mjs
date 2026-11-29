import assert from 'node:assert/strict'
import test from 'node:test'
import { coordenadas, estilo, visaoInicial } from '../fonte/cartografia.ts'

test('a visão de Santarém exibe latitude sul antes da longitude oeste', () => {
  const [longitude, latitude] = visaoInicial.center
  assert.equal(coordenadas(latitude, longitude), '2,4380° S · 54,7080° O')
})

test('voltas em ambos os sentidos preservam a longitude do centro', () => {
  for (const longitude of [-690, -330, 30, 390]) {
    assert.equal(coordenadas(10, longitude), '10,0000° N · 30,0000° L')
  }
})

test('a camada do mapa usa os blocos padrão e inclui o link de atribuição do OpenStreetMap', () => {
  const fonte = estilo.sources[estilo.layers[0].source]
  assert.deepEqual(fonte.tiles, ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'])
  assert.match(fonte.attribution, /https:\/\/www\.openstreetmap\.org\/copyright/)
})
