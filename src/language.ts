export const translations = {
  name: {"en": "Where the Waters Meet", "pt-BR": "Onde as Águas se Encontram"},
  language: {"en": "Language", "pt-BR": "Idioma"},
  about: {"en": "About the project", "pt-BR": "Sobre o projeto"},
  exploration: {"en": "Geographic exploration", "pt-BR": "Exploração geográfica"},
  initial: {"en": "Initial view", "pt-BR": "Visão inicial"},
  reset: {"en": "Return to initial view", "pt-BR": "Voltar à visão inicial"},
  interactive: {"en": "Interactive map", "pt-BR": "Mapa interativo"},
  retry: {"en": "Try again", "pt-BR": "Tentar novamente"},
  center: {"en": "Map center", "pt-BR": "Centro do mapa"},
  unknown: {"en": "Unavailable", "pt-BR": "Indisponível"},
  diagnostics: {"en": "Graphics diagnostics", "pt-BR": "Diagnóstico gráfico"},
  loading: {"en": "Loading status", "pt-BR": "Carregamento"},
  starting: {"en": "Starting the map", "pt-BR": "Iniciando o mapa"},
  checking: {"en": "Checking", "pt-BR": "Em verificação"},
  renderer: {"en": "Renderer", "pt-BR": "Renderizador"},
  area: {"en": "Rendering area", "pt-BR": "Área renderizada"},
  fps: {"en": "Frames per second", "pt-BR": "Quadros por segundo"},
  move: {"en": "Move the map to measure", "pt-BR": "Mova o mapa para medir"},
  description: {"en": "Explore Amazonian waters on an interactive map starting in Santarém, Pará.", "pt-BR": "Explore as águas amazônicas em um mapa interativo que começa em Santarém, Pará."},
  licenseIntro: {"en": "Copyright © 2026 Kayo Willian. Original code licensed under", "pt-BR": "Copyright © 2026 Kayo Willian. Código autoral sob a"},
  license: {"en": "GNU GPL version 3 only", "pt-BR": "GNU GPL versão 3 exclusivamente"},
  credits: {"en": "Cartography ©", "pt-BR": "Cartografia ©"},
  contributors: {"en": "OpenStreetMap contributors", "pt-BR": "colaboradores do OpenStreetMap"},
  rendered: {"en": "Rendered with", "pt-BR": "Visualização com"},
  notices: {"en": "MapLibre GL JS (license and notices)", "pt-BR": "MapLibre GL JS (licença e avisos)"},
  warning: {"en": "Experimental educational project. Consult the relevant authorities for river navigation, alerts and safety guidance.", "pt-BR": "Projeto experimental e educacional. Para navegação fluvial, alertas e decisões de segurança, consulte as autoridades competentes."},
  close: {"en": "Close", "pt-BR": "Fechar"},
  mapTitle: {"en": "Interactive map of Santarém", "pt-BR": "Mapa interativo de Santarém"},
  zoomIn: {"en": "Zoom in", "pt-BR": "Aproximar"},
  zoomOut: {"en": "Zoom out", "pt-BR": "Afastar"},
  north: {"en": "Drag to rotate or click to align the map with north", "pt-BR": "Arraste para girar ou clique para alinhar o mapa ao norte"},
  attribution: {"en": "Show map credits", "pt-BR": "Exibir créditos cartográficos"},
  noContext: {"en": "Graphics context unavailable", "pt-BR": "Contexto gráfico indisponível"},
  failed: {"en": "Graphics error", "pt-BR": "Falha gráfica"},
  webglError: {"en": "Could not start the map. In Firefox, open about:support and check WebGL support under Graphics.", "pt-BR": "Não foi possível iniciar o mapa. No Firefox, abra about:support e consulte a seção Gráficos para verificar o suporte a WebGL."},
  loadingMap: {"en": "Loading the map", "pt-BR": "Carregando o mapa"},
  loaded: {"en": "Loaded", "pt-BR": "Carregado"},
  loadError: {"en": "Loading error", "pt-BR": "Falha de carregamento"},
  networkError: {"en": "Part of the map could not load. Check your connection and try again.", "pt-BR": "Não foi possível carregar parte do mapa. Verifique sua conexão e tente novamente."},
  lost: {"en": "Graphics context lost", "pt-BR": "Contexto gráfico perdido"},
  interrupted: {"en": "The browser stopped rendering the map. Try again.", "pt-BR": "O navegador interrompeu a renderização do mapa. Tente novamente."},
  inUse: {"en": "In use", "pt-BR": "Em uso"},
  fallback: {"en": "Using WebGL1", "pt-BR": "WebGL1 em uso"},
  unidentified: {"en": "Identification unavailable", "pt-BR": "Identificação indisponível"},
  sample: {"en": "latest sample", "pt-BR": "última amostra"},
} as const

export type Language = 'en' | 'pt-BR'
type Key = keyof typeof translations
const storageKey = 'where-the-waters-meet.language'

function currentLanguage(): Language {
  let selected = new URLSearchParams(location.search).get('lang')
  try { selected ??= localStorage.getItem(storageKey) } catch { /* Storage may be blocked. */ }
  return selected === 'pt-BR' ? selected : 'en'
}

export const language = currentLanguage()
export const text = (key: Key) => translations[key][language]

export function applyLanguage() {
  document.documentElement.lang = language
  for (const node of document.querySelectorAll<HTMLElement>('[data-text]')) {
    node.textContent = text(node.dataset.text as Key)
  }
  for (const node of document.querySelectorAll<HTMLElement>('[data-label]')) {
    node.setAttribute('aria-label', text(node.dataset.label as Key))
  }
  const select = document.querySelector<HTMLSelectElement>('#language')!
  select.value = language
  select.addEventListener('change', () => {
    const url = new URL(location.href)
    url.searchParams.delete('lang')
    try { localStorage.setItem(storageKey, select.value) }
    catch { url.searchParams.set('lang', select.value) }
    location.replace(url.href)
  })
}
