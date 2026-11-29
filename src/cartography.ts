import type { CameraOptions, StyleSpecification } from 'maplibre-gl'

export const initialView: CameraOptions = {
  center: [-54.708, -2.438], zoom: 10, bearing: 0, pitch: 0,
}

export function mapStyle(language: string): StyleSpecification {
  return {
    version: 8,
    sources: {
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        maxzoom: 19,
        attribution: `© <a href="https://www.openstreetmap.org/copyright">${language === 'pt-BR' ? 'colaboradores do OpenStreetMap' : 'OpenStreetMap contributors'}</a>`,
      },
    },
    layers: [{ id: 'cartography', type: 'raster', source: 'osm', paint: { 'raster-fade-duration': 0 } }],
  }
}

export function coordinates(latitude: number, longitude: number, language = 'en'): string {
  const degrees = (value: number) => Math.abs(value).toFixed(4).replace('.', language === 'pt-BR' ? ',' : '.')
  const normalized = ((longitude + 180) % 360 + 360) % 360 - 180
  const [west, east] = language === 'pt-BR' ? ['O', 'L'] : ['W', 'E']
  return `${degrees(latitude)}° ${latitude < 0 ? 'S' : 'N'} · ${degrees(normalized)}° ${normalized < 0 ? west : east}`
}
