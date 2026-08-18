import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(1, 0.74, 0.14, 4),
    size,
    style: 'brilliant',
    tableRatio: 0.54,
    crownRatio: 0.15,
    pavilionRatio: 0.46,
    girdleRatio: 0.03,
  })
}
