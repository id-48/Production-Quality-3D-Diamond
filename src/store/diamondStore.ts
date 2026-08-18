import { create } from 'zustand'
import type { DiamondConfig } from '../types/diamond'
import { parseUrlConfig, writeUrlConfig } from '../utils/urlState'

export const SIZE_MIN_MM = 1
export const SIZE_MAX_MM = 20
export const SIZE_STEP_MM = 0.1

export const DEFAULT_CONFIG: DiamondConfig = {
  shape: 'triangle',
  sizeMm: 6.5,
  colorType: 'colorless',
  grade: 'D',
  fancyColor: 'yellow',
  intensity: 'fancy',
  environment: 'white-studio-01',
  autoRotate: false,
  showGrid: false,
}

interface DiamondStore extends DiamondConfig {
  setShape: (shape: DiamondConfig['shape']) => void
  setSizeMm: (sizeMm: number) => void
  setColorType: (colorType: DiamondConfig['colorType']) => void
  setGrade: (grade: DiamondConfig['grade']) => void
  setFancyColor: (fancyColor: DiamondConfig['fancyColor']) => void
  setIntensity: (intensity: DiamondConfig['intensity']) => void
  setEnvironment: (environment: DiamondConfig['environment']) => void
  setAutoRotate: (autoRotate: boolean) => void
  setShowGrid: (showGrid: boolean) => void
}

function clampSize(value: number): number {
  const snapped = Math.round(value / SIZE_STEP_MM) * SIZE_STEP_MM
  return Math.min(SIZE_MAX_MM, Math.max(SIZE_MIN_MM, Number(snapped.toFixed(1))))
}

function persist(partial: Partial<DiamondConfig>): DiamondConfig {
  const merged = { ...useDiamondStore.getState(), ...partial }
  writeUrlConfig(merged)
  return merged
}

export const useDiamondStore = create<DiamondStore>((set) => ({
  ...DEFAULT_CONFIG,
  ...parseUrlConfig(),
  setShape: (shape) => set(() => persist({ shape })),
  setSizeMm: (sizeMm) => set(() => persist({ sizeMm: clampSize(sizeMm) })),
  setColorType: (colorType) => set(() => persist({ colorType })),
  setGrade: (grade) => set(() => persist({ grade })),
  setFancyColor: (fancyColor) => set(() => persist({ fancyColor })),
  setIntensity: (intensity) => set(() => persist({ intensity })),
  setEnvironment: (environment) => set(() => persist({ environment })),
  setAutoRotate: (autoRotate) => set(() => persist({ autoRotate })),
  setShowGrid: (showGrid) => set(() => persist({ showGrid })),
}))
