import { BufferGeometry } from 'three'
import { triangleOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: triangleOutline(12, 0.08),
    size,
    style: 'brilliant',
    tableRatio: 0.46,
    crownRatio: 0.17,
    pavilionRatio: 0.43,
    girdleRatio: 0.03,
  })
}
