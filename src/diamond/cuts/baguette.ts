import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(0.42, 1, 0.04, 4),
    size,
    style: 'step',
    tableRatio: 0.62,
    crownRatio: 0.12,
    pavilionRatio: 0.46,
    girdleRatio: 0.026,
    stepCount: 3,
  })
}
