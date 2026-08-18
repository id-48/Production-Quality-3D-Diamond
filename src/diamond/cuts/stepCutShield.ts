import { BufferGeometry } from 'three'
import { shieldOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: shieldOutline(6),
    size,
    style: 'step',
    tableRatio: 0.5,
    crownRatio: 0.14,
    pavilionRatio: 0.44,
    girdleRatio: 0.03,
    stepCount: 3,
  })
}
