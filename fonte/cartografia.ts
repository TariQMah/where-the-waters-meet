import type { CameraOptions, StyleSpecification } from 'maplibre-gl'

export const visaoInicial: CameraOptions = {
  center: [-54.708, -2.438], zoom: 10, bearing: 0, pitch: 0,
}

export const estilo: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">colaboradores do OpenStreetMap</a>',
    },
  },
  layers: [{ id: 'cartografia', type: 'raster', source: 'osm', paint: { 'raster-fade-duration': 0 } }],
}

export function coordenadas(latitude: number, longitude: number): string {
  const grau = (valor: number) => Math.abs(valor).toFixed(4).replace('.', ',')
  const normalizada = ((longitude + 180) % 360 + 360) % 360 - 180
  return `${grau(latitude)}° ${latitude < 0 ? 'S' : 'N'} · ${grau(normalizada)}° ${normalizada < 0 ? 'O' : 'L'}`
}
