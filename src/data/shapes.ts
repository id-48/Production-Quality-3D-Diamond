import type { DiamondShape, SelectOption } from '../types/diamond'

export const SHAPE_OPTIONS: SelectOption<DiamondShape>[] = [
  { value: 'triangle', label: 'Triangle' },
  { value: 'round', label: 'Round' },
  { value: 'princess', label: 'Princess' },
  { value: 'square-cushion', label: 'Square Cushion' },
  { value: 'asscher', label: 'Asscher' },
  { value: 'trillion', label: 'Trillion Cut' },
  { value: 'modified-trillion', label: 'Modified Trillion' },
  { value: 'oval', label: 'Oval' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'heart', label: 'Heart' },
  { value: 'marquise', label: 'Marquise' },
  { value: 'pear', label: 'Pear Cut' },
  { value: 'radiant', label: 'Radiant' },
  { value: 'baguette', label: 'Baguette' },
  { value: 'long-cushion', label: 'Long Cushion' },
  { value: 'square-radiant', label: 'Square Radiant' },
  { value: 'half-moon', label: 'Half Moon' },
  { value: 'step-cut-shield', label: 'Step Cut Shield Cut' },
  { value: 'octagon', label: 'Octagon Cut' },
  { value: 'tapered-baguette', label: 'Tapered Baguette' },
]

export const FALLBACK_SHAPE: DiamondShape = 'triangle'
