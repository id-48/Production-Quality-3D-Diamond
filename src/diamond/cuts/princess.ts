import { BufferGeometry } from 'three'
import { superellipseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: superellipseOutline(32, 0.5, 0.5, 12),
    size,
    style: 'brilliant',
    tableRatio: 0.56,
    crownRatio: 0.14,
    pavilionRatio: 0.48,
    girdleRatio: 0.028,
  })
}
