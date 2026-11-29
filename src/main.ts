import { text, language, applyLanguage } from './language'
import mapLibreLicense from "maplibre-gl/LICENSE.txt?url"
import { trackDiagnostics } from "./diagnostics"
import { Map, NavigationControl, ScaleControl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './style.css'
import { coordinates, mapStyle, initialView } from './cartography'
import { loadCamera, storeCamera } from './camera'

applyLanguage()
document.querySelector<HTMLAnchorElement>("#map-license")!.href = mapLibreLicense
const about = document.querySelector<HTMLDialogElement>('#about')!
document.querySelector('#open')!.addEventListener('click', () => about.showModal())
const reset = document.querySelector<HTMLButtonElement>('#reset')!
const status = document.querySelector('#status')!
const notice = document.querySelector<HTMLElement>('#notice')!
document.querySelector('#retry')!.addEventListener('click', () => location.reload())

function reportError(summary: string, message: string) {
  status.textContent = summary
  notice.querySelector('span')!.textContent = message
  notice.hidden = false
}

function initialize() {
  let map: Map
  try {
    map = new Map({
      container: 'map', style: mapStyle(language), ...loadCamera(sessionStorage),
      pixelRatio: 1, maxZoom: 19, maxPitch: 0,
      attributionControl: { compact: false },
      locale: {
        'Map.Title': text('mapTitle'),
        'NavigationControl.ZoomIn': text('zoomIn'),
        'NavigationControl.ZoomOut': text('zoomOut'),
        'NavigationControl.ResetBearing': text('north'),
        'AttributionControl.ToggleAttribution': text('attribution'),
      },
    })
  } catch {
    document.querySelector('#webgl')!.textContent = text('noContext')
    reportError(text('failed'), text('webglError'))
    return
  }

  map.addControl(new NavigationControl(), 'top-right')
  map.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left')
  reset.disabled = false
  reset.addEventListener('click', () => map.jumpTo(initialView))
  function updateCenter() {
    const { lat, lng } = map.getCenter()
    document.querySelector('#center')!.textContent = coordinates(lat, lng, language)
  }
  updateCenter()
  trackDiagnostics(map)
  map.on('move', updateCenter)
  map.on('move', () => storeCamera(sessionStorage, { center: map.getCenter().toArray(), zoom: map.getZoom(), bearing: map.getBearing(), pitch: map.getPitch() }))
  map.on('dataloading', () => {
    if (notice.hidden) status.textContent = text('loadingMap')
  })
  map.on('idle', () => {
    if (notice.hidden) status.textContent = text('loaded')
  })
  map.on('error', () => reportError(text('loadError'), text('networkError')))
  map.on('webglcontextlost', () => reportError(text('lost'), text('interrupted')))
}
initialize()
