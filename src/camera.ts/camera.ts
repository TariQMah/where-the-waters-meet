import type { CameraOptions } from 'maplibre-gl'

import { initialView } from './cartography'

export const cameraStorageKey = 'where-the-waters-meet.camera'

export interface SavedCamera {
  center: [number, number]
  zoom: number
  bearing: number
  pitch: number
}

export function loadCamera(storage?: Pick<Storage, 'getItem'>): CameraOptions {
  try {
    const raw = storage?.getItem(cameraStorageKey)
    if (!raw) return initialView
    const parsed = JSON.parse(raw) as Partial<SavedCamera>
    if (!Array.isArray(parsed.center) || parsed.center.length !== 2) return initialView
    if (!parsed.center.every((value) => Number.isFinite(value))) return initialView
    if (!Number.isFinite(parsed.zoom) || !Number.isFinite(parsed.bearing) || !Number.isFinite(parsed.pitch)) return initialView
    return {
      center: [parsed.center[0], parsed.center[1]],
      zoom: parsed.zoom,
      bearing: parsed.bearing,
      pitch: parsed.pitch,
    }
  } catch {
    // Storage may be blocked (see language.ts); fall back to the initial view.
    return initialView
  }
}

export function storeCamera(
  storage: Pick<Storage, 'setItem'> | undefined,
  camera: CameraOptions,
): void {
  try {
    const center = camera.center
    const zoom = camera.zoom
    const bearing = camera.bearing
    const pitch = camera.pitch
    if (!Array.isArray(center) || center.length !== 2) return
    if (!center.every((value) => Number.isFinite(value))) return
    if (typeof zoom !== 'number' || typeof bearing !== 'number' || typeof pitch !== 'number') return
    const saved: SavedCamera = {
      center: [center[0], center[1]],
      zoom,
      bearing,
      pitch,
    }
    storage?.setItem(cameraStorageKey, JSON.stringify(saved))
  } catch {
    // Storage may be blocked; the map still works, it just won't remember its position.
  }
}
