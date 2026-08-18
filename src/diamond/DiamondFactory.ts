import { BufferGeometry } from 'three'
import { FALLBACK_SHAPE } from '../data/shapes'
import type { DiamondShape } from '../types/diamond'
import { createGeometry as createAsscher } from './cuts/asscher'
import { createGeometry as createBaguette } from './cuts/baguette'
import { createGeometry as createCushion } from './cuts/cushion'
import { createGeometry as createEmerald } from './cuts/emerald'
import { createGeometry as createHalfMoon } from './cuts/halfMoon'
import { createGeometry as createHeart } from './cuts/heart'
import { createGeometry as createLongCushion } from './cuts/longCushion'
import { createGeometry as createMarquise } from './cuts/marquise'
import { createGeometry as createModifiedTrillion } from './cuts/modifiedTrillion'
import { createGeometry as createOctagon } from './cuts/octagon'
import { createGeometry as createOval } from './cuts/oval'
import { createGeometry as createPear } from './cuts/pear'
import { createGeometry as createPrincess } from './cuts/princess'
import { createGeometry as createRadiant } from './cuts/radiant'
import { createGeometry as createRound } from './cuts/round'
import { createGeometry as createSquareRadiant } from './cuts/squareRadiant'
import { createGeometry as createStepCutShield } from './cuts/stepCutShield'
import { createGeometry as createTaperedBaguette } from './cuts/taperedBaguette'
import { createGeometry as createTriangle } from './cuts/triangle'
import { createGeometry as createTrillion } from './cuts/trillion'

type CutBuilder = (size: number) => BufferGeometry

const CUT_BUILDERS: Record<DiamondShape, CutBuilder> = {
  triangle: createTriangle,
  round: createRound,
  princess: createPrincess,
  'square-cushion': createCushion,
  asscher: createAsscher,
  trillion: createTrillion,
  'modified-trillion': createModifiedTrillion,
  oval: createOval,
  emerald: createEmerald,
  heart: createHeart,
  marquise: createMarquise,
  pear: createPear,
  radiant: createRadiant,
  baguette: createBaguette,
  'long-cushion': createLongCushion,
  'square-radiant': createSquareRadiant,
  'half-moon': createHalfMoon,
  'step-cut-shield': createStepCutShield,
  octagon: createOctagon,
  'tapered-baguette': createTaperedBaguette,
}

const geometryCache = new Map<DiamondShape, BufferGeometry>()

export function createDiamondGeometry(shape: DiamondShape, size = 1): BufferGeometry {
  const builder = CUT_BUILDERS[shape] ?? CUT_BUILDERS[FALLBACK_SHAPE]
  try {
    return builder(size)
  } catch {
    return CUT_BUILDERS[FALLBACK_SHAPE](size)
  }
}

export function getCachedGeometry(shape: DiamondShape): BufferGeometry {
  const cached = geometryCache.get(shape)
  if (cached) return cached
  const geometry = createDiamondGeometry(shape, 1)
  geometryCache.set(shape, geometry)
  return geometry
}

export function disposeGeometryCache(): void {
  geometryCache.forEach((geometry) => geometry.dispose())
  geometryCache.clear()
}
