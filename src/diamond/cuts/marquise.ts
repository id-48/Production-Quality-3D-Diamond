import { BufferGeometry } from 'three'
import { marquiseOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: marquiseOutline(32, 0.32, 0.5),
    size,
    style: 'brilliant',
    tableRatio: 0.48,
    crownRatio: 0.155,
    pavilionRatio: 0.43,
    girdleRatio: 0.03,
  })
}
