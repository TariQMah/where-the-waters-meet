import type { Map } from 'maplibre-gl'

export function acompanharDiagnostico(mapa: Map) {
  const canvas = mapa.getCanvas()
  const painel = document.querySelector<HTMLDetailsElement>('#diagnostico')!
  const fps = document.querySelector('#fps')!

  function atualizarContexto() {
    const gl2 = canvas.getContext('webgl2')
    const gl = gl2 ?? canvas.getContext('webgl')
    document.querySelector('#webgl')!.textContent = gl2 ? 'Em uso' : 'WebGL1 em uso'
    const extensao = gl?.getExtension('WEBGL_debug_renderer_info')
    document.querySelector('#gpu')!.textContent = gl && extensao
      ? gl.getParameter(extensao.UNMASKED_RENDERER_WEBGL) : 'Identificação indisponível'
    document.querySelector('#resolucao')!.textContent = gl
      ? `${gl.drawingBufferWidth} × ${gl.drawingBufferHeight} px` : 'Indisponível'
  }
  atualizarContexto()
  mapa.on('resize', atualizarContexto)
  mapa.on('webglcontextrestored', atualizarContexto)

  let inicio = 0
  let intervalos = 0
  mapa.on('movestart', () => { inicio = 0; intervalos = 0 })
  painel.addEventListener('toggle', () => { inicio = 0; intervalos = 0 })
  mapa.on('render', () => {
    if (!painel.open || !mapa.isMoving()) return
    const agora = performance.now()
    if (!inicio) { inicio = agora; return }
    intervalos++
    const duracao = agora - inicio
    if (duracao >= 500) {
      fps.textContent = `≈ ${Math.round(intervalos * 1000 / duracao)} (última amostra)`
      inicio = agora
      intervalos = 0
    }
  })
}
