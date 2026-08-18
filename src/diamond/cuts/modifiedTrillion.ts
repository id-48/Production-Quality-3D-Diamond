import { BufferGeometry } from 'three'
import { triangleOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: triangleOutline(12, 0.22),
    size,
    style: 'brilliant',
    tableRatio: 0.44,
    crownRatio: 0.16,
    pavilionRatio: 0.42,
    girdleRatio: 0.032,
  })
}
