import { BufferGeometry } from 'three'
import { trapezoidOutline } from '../../utils/geometry'
import { createGemGeometry } from '../DiamondGeometry'

export function createGeometry(size: number): BufferGeometry {
  return createGemGeometry({
    outline: trapezoidOutline(0.28, 0.48, 1, 5),
    size,
    style: 'step',
    tableRatio: 0.6,
    crownRatio: 0.12,
    pavilionRatio: 0.44,
    girdleRatio: 0.026,
    stepCount: 3,
  })
}
