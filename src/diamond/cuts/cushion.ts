import { BufferGeometry } from 'three'
import { superellipseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: superellipseOutline(32, 0.5, 0.5, 3.4),
    size,
    style: 'brilliant',
    tableRatio: 0.54,
    crownRatio: 0.16,
    pavilionRatio: 0.42,
    girdleRatio: 0.034,
  })
}
