import {
  COLOR_TYPES,
  DIAMOND_GRADES,
  DIAMOND_SHAPES,
  ENVIRONMENT_PRESETS,
  FANCY_COLORS,
  FANCY_INTENSITIES,
  type DiamondConfig,
  type DiamondGrade,
} from '../types/diamond'

const SIZE_MIN = 1
const SIZE_MAX = 20

function includesValue<T extends string>(values: readonly T[], value: string): value is T {
  return (values as readonly string[]).includes(value)
}

function parseSize(value: string | null): number | undefined {
  if (!value) return undefined
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return undefined
  return Math.min(SIZE_MAX, Math.max(SIZE_MIN, parsed))
}

export function parseUrlConfig(search = window.location.search): Partial<DiamondConfig> {
  const params = new URLSearchParams(search)
  const next: Partial<DiamondConfig> = {}
  const shape = params.get('shape')
  const size = parseSize(params.get('size'))
  const colorType = params.get('colorType')
  const grade = params.get('grade')
  const color = params.get('color')
  const intensity = params.get('intensity')
  const environment = params.get('environment')
  const autoRotate = params.get('autoRotate')
  const showGrid = params.get('showGrid')

  if (shape && includesValue(DIAMOND_SHAPES, shape)) next.shape = shape
  if (size !== undefined) next.sizeMm = size
  if (colorType && includesValue(COLOR_TYPES, colorType)) next.colorType = colorType
  if (grade && includesValue(DIAMOND_GRADES, grade.toUpperCase() as DiamondGrade)) {
    next.grade = grade.toUpperCase() as DiamondGrade
  }
  if (color && includesValue(FANCY_COLORS, color)) next.fancyColor = color
  if (intensity && includesValue(FANCY_INTENSITIES, intensity)) next.intensity = intensity
  if (environment && includesValue(ENVIRONMENT_PRESETS, environment)) next.environment = environment
  if (autoRotate === '1' || autoRotate === 'true') next.autoRotate = true
  if (autoRotate === '0' || autoRotate === 'false') next.autoRotate = false
  if (showGrid === '1' || showGrid === 'true') next.showGrid = true
  if (showGrid === '0' || showGrid === 'false') next.showGrid = false
  return next
}

export function writeUrlConfig(config: DiamondConfig): void {
  const params = new URLSearchParams()
  params.set('shape', config.shape)
  params.set('size', String(config.sizeMm))
  params.set('colorType', config.colorType)
  params.set('grade', config.grade)
  params.set('environment', config.environment)
  if (config.colorType === 'fancy') {
    params.set('color', config.fancyColor)
    params.set('intensity', config.intensity)
  }
  if (config.autoRotate) params.set('autoRotate', '1')
  if (config.showGrid) params.set('showGrid', '1')
  const query = params.toString()
  const url = `${window.location.pathname}?${query}${window.location.hash}`
  window.history.replaceState(null, '', url)
}
