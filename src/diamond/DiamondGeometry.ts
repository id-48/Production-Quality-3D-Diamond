import { BufferAttribute, BufferGeometry, Vector2, Vector3 } from 'three'

export type GemStyle = 'brilliant' | 'step'

export interface GemBuildOptions {
  outline: Vector2[]
  size: number
  style: GemStyle
  tableRatio: number
  crownRatio: number
  pavilionRatio: number
  girdleRatio: number
  stepCount?: number
}

function pushTri(positions: number[], a: Vector3, b: Vector3, c: Vector3): void {
  positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
}

function ringFromOutline(outline: Vector2[], y: number, scale: number, twist: number): Vector3[] {
  const count = outline.length
  const ring: Vector3[] = []
  for (let i = 0; i < count; i += 1) {
    const f = (i + twist + count) % count
    const i0 = Math.floor(f) % count
    const i1 = (i0 + 1) % count
    const t = f - Math.floor(f)
    const x = outline[i0].x * (1 - t) + outline[i1].x * t
    const z = outline[i0].y * (1 - t) + outline[i1].y * t
    ring.push(new Vector3(x * scale, y, z * scale))
  }
  return ring
}

function connectRings(positions: number[], a: Vector3[], b: Vector3[]): void {
  const count = a.length
  for (let i = 0; i < count; i += 1) {
    const n = (i + 1) % count
    pushTri(positions, a[i], a[n], b[n])
    pushTri(positions, a[i], b[n], b[i])
  }
}

function capFan(positions: number[], ring: Vector3[], center: Vector3, flip: boolean): void {
  const count = ring.length
  for (let i = 0; i < count; i += 1) {
    const n = (i + 1) % count
    if (flip) pushTri(positions, center, ring[n], ring[i])
    else pushTri(positions, center, ring[i], ring[n])
  }
}

function pointToCulet(positions: number[], ring: Vector3[], culet: Vector3): void {
  const count = ring.length
  for (let i = 0; i < count; i += 1) {
    const n = (i + 1) % count
    pushTri(positions, ring[i], ring[n], culet)
  }
}

export function createGemGeometry(options: GemBuildOptions): BufferGeometry {
  const {
    outline,
    size,
    style,
    tableRatio,
    crownRatio,
    pavilionRatio,
    girdleRatio,
    stepCount = 3,
  } = options

  const diameter = 1
  const crown = diameter * crownRatio
  const pavilion = diameter * pavilionRatio
  const girdle = diameter * girdleRatio
  const girdleTop = girdle * 0.5
  const girdleBottom = -girdle * 0.5
  const tableY = girdleTop + crown
  const culetY = girdleBottom - pavilion
  const positions: number[] = []

  const girdleUpper = ringFromOutline(outline, girdleTop, 1, 0)
  const girdleLower = ringFromOutline(outline, girdleBottom, 1, 0)

  if (style === 'step') {
    const rings: Vector3[][] = []
    const steps = Math.max(2, stepCount)
    for (let i = 0; i < steps; i += 1) {
      const t = i / (steps - 1)
      const scale = 1 - (1 - tableRatio) * t
      const y = girdleTop + crown * t
      rings.push(ringFromOutline(outline, y, scale, 0))
    }
    const table = rings[rings.length - 1]
    capFan(positions, table, new Vector3(0, tableY, 0), false)
    for (let i = rings.length - 1; i > 0; i -= 1) {
      connectRings(positions, rings[i], rings[i - 1])
    }
    connectRings(positions, rings[0], girdleUpper)
    connectRings(positions, girdleUpper, girdleLower)

    const pavilionRings: Vector3[][] = [girdleLower]
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps
      const scale = 1 - t * 0.78
      const y = girdleBottom - pavilion * t
      pavilionRings.push(ringFromOutline(outline, y, scale, 0))
    }
    for (let i = 0; i < pavilionRings.length - 1; i += 1) {
      connectRings(positions, pavilionRings[i], pavilionRings[i + 1])
    }
    pointToCulet(positions, pavilionRings[pavilionRings.length - 1], new Vector3(0, culetY, 0))
  } else {
    const table = ringFromOutline(outline, tableY, tableRatio, 0)
    const star = ringFromOutline(outline, girdleTop + crown * 0.52, tableRatio + (1 - tableRatio) * 0.42, 0.5)
    const breakRing = ringFromOutline(outline, girdleBottom - pavilion * 0.42, 0.58, 0.5)
    capFan(positions, table, new Vector3(0, tableY, 0), false)
    connectRings(positions, table, star)
    connectRings(positions, star, girdleUpper)
    connectRings(positions, girdleUpper, girdleLower)
    connectRings(positions, girdleLower, breakRing)
    pointToCulet(positions, breakRing, new Vector3(0, culetY, 0))
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  const box = geometry.boundingBox
  if (box) {
    const cx = (box.min.x + box.max.x) * 0.5
    const cy = (box.min.y + box.max.y) * 0.5
    const cz = (box.min.z + box.max.z) * 0.5
    geometry.translate(-cx, -cy, -cz)
    geometry.computeBoundingBox()
    const fitted = geometry.boundingBox
    if (fitted) {
      const width = fitted.max.x - fitted.min.x
      const depth = fitted.max.z - fitted.min.z
      const scale = size / Math.max(width, depth, 1e-6)
      geometry.scale(scale, scale, scale)
    }
  }
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()
  return geometry
}
