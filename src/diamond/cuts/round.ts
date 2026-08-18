import { BufferGeometry } from 'three'
import { ellipseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: ellipseOutline(32, 0.5, 0.5),
    size,
    style: 'brilliant',
    tableRatio: 0.53,
    crownRatio: 0.162,
    pavilionRatio: 0.43,
    girdleRatio: 0.03,
  })
}
