import { BufferGeometry } from 'three'
import { heartOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: heartOutline(40),
    size,
    style: 'brilliant',
    tableRatio: 0.42,
    crownRatio: 0.16,
    pavilionRatio: 0.42,
    girdleRatio: 0.032,
  })
}
