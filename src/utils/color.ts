import { COLORLESS_HEX, FANCY_HEX } from '../data/colors'
import type { ColorType, DiamondGrade, FancyColor, FancyIntensity } from '../types/diamond'

export function resolveDiamondColor(
  colorType: ColorType,
  grade: DiamondGrade,
  fancyColor: FancyColor,
  intensity: FancyIntensity,
): string {
  if (colorType === 'colorless') {
    return COLORLESS_HEX[grade]
  }
  return FANCY_HEX[fancyColor][intensity]
}

export function gradeToIndex(grade: DiamondGrade): number {
  return 'DEFGHIJKLM'.indexOf(grade)
}

export function indexToGrade(index: number): DiamondGrade {
  const grades: DiamondGrade[] = ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']
  const clamped = Math.max(0, Math.min(grades.length - 1, Math.round(index)))
  return grades[clamped]
}
