import licencaMapLibre from "maplibre-gl/LICENSE.txt?url"
import { acompanharDiagnostico } from "./diagnostico"
import { Map, NavigationControl, ScaleControl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './estilo.css'
import { coordenadas, estilo, visaoInicial } from './cartografia'

document.querySelector<HTMLAnchorElement>("#licenca-cartografia")!.href = licencaMapLibre
const sobre = document.querySelector<HTMLDialogElement>('#sobre')!
document.querySelector('#abrir')!.addEventListener('click', () => sobre.showModal())
const voltar = document.querySelector<HTMLButtonElement>('#voltar')!
const estado = document.querySelector('#estado')!
const aviso = document.querySelector<HTMLElement>('#aviso')!
document.querySelector('#tentar')!.addEventListener('click', () => location.reload())

function informarFalha(resumo: string, mensagem: string) {
  estado.textContent = resumo
  aviso.querySelector('span')!.textContent = mensagem
  aviso.hidden = false
}

function iniciar() {
  let mapa: Map
  try {
    mapa = new Map({
      container: 'mapa', style: estilo, ...visaoInicial,
      pixelRatio: 1, maxZoom: 19, maxPitch: 0,
      attributionControl: { compact: false },
      locale: {
        'Map.Title': 'Mapa interativo de Santarém',
        'NavigationControl.ZoomIn': 'Aproximar',
        'NavigationControl.ZoomOut': 'Afastar',
        'NavigationControl.ResetBearing': 'Arraste para girar ou clique para alinhar o mapa ao norte',
        'AttributionControl.ToggleAttribution': 'Exibir créditos cartográficos',
      },
    })
  } catch {
    document.querySelector('#webgl')!.textContent = 'Contexto gráfico indisponível'
    informarFalha('Falha gráfica', 'Não foi possível iniciar o mapa. No Firefox, abra about:support e consulte a seção Gráficos para verificar o suporte a WebGL.')
    return
  }

  mapa.addControl(new NavigationControl(), 'top-right')
  mapa.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left')
  voltar.disabled = false
  voltar.addEventListener('click', () => mapa.jumpTo(visaoInicial))
  function atualizarCentro() {
    const { lat, lng } = mapa.getCenter()
    document.querySelector('#centro')!.textContent = coordenadas(lat, lng)
  }
  atualizarCentro()
  acompanharDiagnostico(mapa)
  mapa.on('move', atualizarCentro)
  mapa.on('dataloading', () => {
    if (aviso.hidden) estado.textContent = 'Carregando o mapa'
  })
  mapa.on('idle', () => {
    if (aviso.hidden) estado.textContent = 'Carregado'
  })
  mapa.on('error', () => informarFalha('Falha de carregamento', 'Não foi possível carregar parte do mapa. Verifique sua conexão e tente novamente.'))
  mapa.on('webglcontextlost', () => informarFalha('Contexto gráfico perdido', 'O navegador interrompeu a renderização do mapa. Tente novamente.'))
}
iniciar()
