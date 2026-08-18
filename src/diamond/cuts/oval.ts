import { BufferGeometry } from 'three'
import { ellipseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: ellipseOutline(32, 0.5, 0.36),
    size,
    style: 'brilliant',
    tableRatio: 0.52,
    crownRatio: 0.155,
    pavilionRatio: 0.43,
    girdleRatio: 0.03,
  })
}
