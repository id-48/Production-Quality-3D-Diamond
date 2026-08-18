import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(1, 0.68, 0.12, 4),
    size,
    style: 'step',
    tableRatio: 0.58,
    crownRatio: 0.13,
    pavilionRatio: 0.48,
    girdleRatio: 0.028,
    stepCount: 4,
  })
}
