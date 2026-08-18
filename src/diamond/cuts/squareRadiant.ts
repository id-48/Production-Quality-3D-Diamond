import { BufferGeometry } from 'three'
import { clippedRectOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: clippedRectOutline(1, 1, 0.16, 4),
    size,
    style: 'brilliant',
    tableRatio: 0.54,
    crownRatio: 0.145,
    pavilionRatio: 0.47,
    girdleRatio: 0.03,
  })
}
