import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(1, 1, 0.22, 4),
    size,
    style: 'step',
    tableRatio: 0.52,
    crownRatio: 0.14,
    pavilionRatio: 0.46,
    girdleRatio: 0.03,
    stepCount: 4,
  })
}
