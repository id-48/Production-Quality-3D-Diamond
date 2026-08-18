export const DIAMOND_SHAPES = [
  'triangle',
  'round',
  'princess',
  'square-cushion',
  'asscher',
  'trillion',
  'modified-trillion',
  'oval',
  'emerald',
  'heart',
  'marquise',
  'pear',
  'radiant',
  'baguette',
  'long-cushion',
  'square-radiant',
  'half-moon',
  'step-cut-shield',
  'octagon',
  'tapered-baguette',
] as const

export type DiamondShape = (typeof DIAMOND_SHAPES)[number]

export const COLOR_TYPES = ['colorless', 'fancy'] as const

export type ColorType = (typeof COLOR_TYPES)[number]

export const DIAMOND_GRADES = ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'] as const

export type DiamondGrade = (typeof DIAMOND_GRADES)[number]

export const FANCY_COLORS = [
  'pink',
  'yellow',
  'blue',
  'green',
  'champagne',
  'red',
  'olive',
  'black',
] as const

export type FancyColor = (typeof FANCY_COLORS)[number]

export const FANCY_INTENSITIES = [
  'fancy-deep',
  'fancy-dark',
  'fancy-vivid',
  'fancy-intense',
  'fancy',
  'fancy-light',
  'light',
  'very-light',
  'faint',
] as const

export type FancyIntensity = (typeof FANCY_INTENSITIES)[number]

export const ENVIRONMENT_PRESETS = [
  'ferndale-studio-01',
  'white-studio-01',
  'white-studio-02',
  'white-studio-05',
  'white-studio-06',
  'white-home-studio',
] as const

export type EnvironmentPreset = (typeof ENVIRONMENT_PRESETS)[number]

export type QualityLevel = 'low' | 'medium' | 'high'

export interface DiamondConfig {
  shape: DiamondShape
  sizeMm: number
  colorType: ColorType
  grade: DiamondGrade
  fancyColor: FancyColor
  intensity: FancyIntensity
  environment: EnvironmentPreset
  autoRotate: boolean
  showGrid: boolean
}

export interface QualitySettings {
  bounces: number
  cubeMapResolution: number
  pixelRatio: number
  aberrationStrength: number
  fastChroma: boolean
  antialias: boolean
}

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}
