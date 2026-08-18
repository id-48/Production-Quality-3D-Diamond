import type { DiamondGrade, SelectOption } from '../types/diamond'

export const GRADE_OPTIONS: SelectOption<DiamondGrade>[] = [
  { value: 'D', label: 'D (Colorless)' },
  { value: 'E', label: 'E (Colorless)' },
  { value: 'F', label: 'F (Colorless)' },
  { value: 'G', label: 'G (Near Colorless)' },
  { value: 'H', label: 'H (Near Colorless)' },
  { value: 'I', label: 'I (Near Colorless)' },
  { value: 'J', label: 'J (Faint Yellow)' },
  { value: 'K', label: 'K (Faint Yellow)' },
  { value: 'L', label: 'L (Light Yellow)' },
  { value: 'M', label: 'M (Light Yellow)' },
]

export const GRADE_LABELS: Record<DiamondGrade, string> = {
  D: 'D (Colorless)',
  E: 'E (Colorless)',
  F: 'F (Colorless)',
  G: 'G (Near Colorless)',
  H: 'H (Near Colorless)',
  I: 'I (Near Colorless)',
  J: 'J (Faint Yellow)',
  K: 'K (Faint Yellow)',
  L: 'L (Light Yellow)',
  M: 'M (Light Yellow)',
}
