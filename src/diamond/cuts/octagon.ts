import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(1, 1, 0.205, 4),
    size,
    style: 'step',
    tableRatio: 0.54,
    crownRatio: 0.13,
    pavilionRatio: 0.45,
    girdleRatio: 0.03,
    stepCount: 3,
  })
}
