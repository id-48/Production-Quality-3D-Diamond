import { BufferGeometry } from 'three'
import { superellipseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: superellipseOutline(32, 0.38, 0.5, 3.2),
    size,
    style: 'brilliant',
    tableRatio: 0.52,
    crownRatio: 0.155,
    pavilionRatio: 0.42,
    girdleRatio: 0.032,
  })
}
