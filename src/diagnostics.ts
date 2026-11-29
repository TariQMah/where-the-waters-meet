import { text } from './language'
import type { Map } from 'maplibre-gl'

export function trackDiagnostics(map: Map) {
  const canvas = map.getCanvas()
  const panel = document.querySelector<HTMLDetailsElement>('#diagnostics')!
  const fps = document.querySelector('#fps')!

  function updateContext() {
    const gl2 = canvas.getContext('webgl2')
    const gl = gl2 ?? canvas.getContext('webgl')
    document.querySelector('#webgl')!.textContent = gl2 ? text('inUse') : text('fallback')
    const extension = gl?.getExtension('WEBGL_debug_renderer_info')
    document.querySelector('#gpu')!.textContent = gl && extension
      ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL) : text('unidentified')
    document.querySelector('#resolution')!.textContent = gl
      ? `${gl.drawingBufferWidth} × ${gl.drawingBufferHeight} px` : text('unknown')
  }
  updateContext()
  map.on('resize', updateContext)
  map.on('webglcontextrestored', updateContext)

  let start = 0
  let intervals = 0
  map.on('movestart', () => { start = 0; intervals = 0 })
  panel.addEventListener('toggle', () => { start = 0; intervals = 0 })
  map.on('render', () => {
    if (!panel.open || !map.isMoving()) return
    const now = performance.now()
    if (!start) { start = now; return }
    intervals++
    const duration = now - start
    if (duration >= 500) {
      fps.textContent = `≈ ${Math.round(intervals * 1000 / duration)} (${text('sample')})`
      start = now
      intervals = 0
    }
  })
}
