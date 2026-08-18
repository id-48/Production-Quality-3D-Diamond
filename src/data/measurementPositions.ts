import type { DiamondShape } from '../types/diamond'

export type MeasurementSlot = 'top' | 'bottom' | 'left' | 'right'

export const DIAMETER_SLOT: Record<DiamondShape, MeasurementSlot> = {
  triangle: 'bottom',
  round: 'bottom',
  princess: 'bottom',
  'square-cushion': 'bottom',
  asscher: 'bottom',
  trillion: 'right',
  'modified-trillion': 'right',
  oval: 'bottom',
  emerald: 'bottom',
  heart: 'bottom',
  marquise: 'bottom',
  pear: 'bottom',
  radiant: 'bottom',
  baguette: 'bottom',
  'long-cushion': 'bottom',
  'square-radiant': 'bottom',
  'half-moon': 'bottom',
  'step-cut-shield': 'bottom',
  octagon: 'bottom',
  'tapered-baguette': 'bottom',
}
