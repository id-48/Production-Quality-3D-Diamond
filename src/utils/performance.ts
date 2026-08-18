import type { QualityLevel, QualitySettings } from '../types/diamond'

export const RENDER_CONFIG: Record<QualityLevel, QualitySettings> = {
  high: {
    bounces: 4,
    cubeMapResolution: 256,
    pixelRatio: 2,
    aberrationStrength: 0.012,
    fastChroma: false,
    antialias: true,
  },
  medium: {
    bounces: 3,
    cubeMapResolution: 128,
    pixelRatio: 1.5,
    aberrationStrength: 0.01,
    fastChroma: true,
    antialias: true,
  },
  low: {
    bounces: 2,
    cubeMapResolution: 64,
    pixelRatio: 1,
    aberrationStrength: 0.006,
    fastChroma: true,
    antialias: false,
  },
}

export function detectQuality(): QualityLevel {
  const ua = navigator.userAgent
  const mobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua)
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  if (mobile && (memory ?? 4) <= 4) return 'low'
  if (mobile || cores <= 4 || (memory ?? 8) <= 4) return 'medium'
  return 'high'
}

export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}
