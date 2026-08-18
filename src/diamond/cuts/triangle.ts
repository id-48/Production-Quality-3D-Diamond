import { BufferGeometry } from 'three'
import { triangleOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: triangleOutline(10, 0),
    size,
    style: 'brilliant',
    tableRatio: 0.48,
    crownRatio: 0.18,
    pavilionRatio: 0.44,
    girdleRatio: 0.032,
  })
}
