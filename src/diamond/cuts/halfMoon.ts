import { BufferGeometry } from 'three'
import { halfMoonOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: halfMoonOutline(28),
    size,
    style: 'brilliant',
    tableRatio: 0.5,
    crownRatio: 0.16,
    pavilionRatio: 0.4,
    girdleRatio: 0.03,
  })
}
