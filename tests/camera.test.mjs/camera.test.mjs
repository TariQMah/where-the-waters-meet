import test from 'node:test'
import assert from 'node:assert/strict'

import { cameraStorageKey, initialView, loadCamera, storeCamera } from '../src/camera.ts'

function memoryStorage() {
  const values = new Map()
  return {
    getItem: (key) => (values.has(key) ? values.get(key) : null),
    setItem: (key, value) => {
      values.set(key, value)
    },
  }
}

test('loadCamera returns the initial view when nothing is stored', () => {
  assert.deepEqual(loadCamera(memoryStorage()), initialView)
  assert.deepEqual(loadCamera(), initialView)
  assert.deepEqual(loadCamera(undefined), initialView)
})

test('storeCamera saves the camera and loadCamera restores it', () => {
  const storage = memoryStorage()
  storeCamera(storage, { center: [-55.1, -2.5], zoom: 12, bearing: 45, pitch: 10 })
  assert.deepEqual(loadCamera(storage), { center: [-55.1, -2.5], zoom: 12, bearing: 45, pitch: 10 })
})

test('loadCamera ignores invalid stored cameras', () => {
  const storage = memoryStorage()
  storage.setItem(cameraStorageKey, '{"center": "nowhere", "zoom": "far"}')
  assert.deepEqual(loadCamera(storage), initialView)
  storage.setItem(cameraStorageKey, 'not json')
  assert.deepEqual(loadCamera(storage), initialView)
})

test('storeCamera and loadCamera tolerate unavailable storage', () => {
  const failing = {
    getItem: () => {
      throw new Error('blocked')
    },
    setItem: () => {
      throw new Error('blocked')
    },
  }
  assert.deepEqual(loadCamera(failing), initialView)
  assert.doesNotThrow(() => storeCamera(failing, initialView))
  assert.doesNotThrow(() => storeCamera(undefined, initialView))
})
