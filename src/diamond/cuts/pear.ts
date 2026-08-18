import { BufferGeometry } from 'three'
import { pearOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: pearOutline(32, 0.38, 0.5),
    size,
    style: 'brilliant',
    tableRatio: 0.46,
    crownRatio: 0.16,
    pavilionRatio: 0.43,
    girdleRatio: 0.03,
  })
}
