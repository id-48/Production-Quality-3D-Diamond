import { Vector2 } from 'three'

export function normalizeOutline(points: Vector2[], rx = 0.5, rz = 0.5): Vector2[] {
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const point of points) {
    minX = Math.min(minX, point.x)
    maxX = Math.max(maxX, point.x)
    minY = Math.min(minY, point.y)
    maxY = Math.max(maxY, point.y)
  }
  const width = Math.max(maxX - minX, 1e-6)
  const height = Math.max(maxY - minY, 1e-6)
  const cx = (minX + maxX) * 0.5
  const cy = (minY + maxY) * 0.5
  return points.map(
    (point) => new Vector2(((point.x - cx) / width) * 2 * rx, ((point.y - cy) / height) * 2 * rz),
  )
}

export function polygonOutline(vertices: Vector2[], perEdge: number): Vector2[] {
  const points: Vector2[] = []
  const count = vertices.length
  for (let i = 0; i < count; i += 1) {
    const a = vertices[i]
    const b = vertices[(i + 1) % count]
    for (let step = 0; step < perEdge; step += 1) {
      const t = step / perEdge
      points.push(new Vector2(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t))
    }
  }
  return points
}

export function ellipseOutline(count: number, rx: number, rz: number): Vector2[] {
  const points: Vector2[] = []
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2
    points.push(new Vector2(Math.sin(t) * rx, Math.cos(t) * rz))
  }
  return points
}

export function superellipseOutline(count: number, rx: number, rz: number, power: number): Vector2[] {
  const points: Vector2[] = []
  const exp = 2 / power
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2
    const s = Math.sin(t)
    const c = Math.cos(t)
    points.push(
      new Vector2(
        rx * Math.sign(s) * Math.pow(Math.abs(s), exp),
        rz * Math.sign(c) * Math.pow(Math.abs(c), exp),
      ),
    )
  }
  return points
}

export function clippedRectOutline(width: number, depth: number, clip: number, perEdge: number): Vector2[] {
  const hx = width * 0.5
  const hz = depth * 0.5
  const c = Math.min(clip, hx * 0.45, hz * 0.45)
  return polygonOutline(
    [
      new Vector2(hx - c, hz),
      new Vector2(hx, hz - c),
      new Vector2(hx, -hz + c),
      new Vector2(hx - c, -hz),
      new Vector2(-hx + c, -hz),
      new Vector2(-hx, -hz + c),
      new Vector2(-hx, hz - c),
      new Vector2(-hx + c, hz),
    ],
    perEdge,
  )
}

export function triangleOutline(perEdge: number, bowed = 0): Vector2[] {
  const h = Math.sqrt(3) / 2
  const verts = [
    new Vector2(0, 0.5),
    new Vector2(0.5, 0.5 - h),
    new Vector2(-0.5, 0.5 - h),
  ]
  if (bowed <= 0) return polygonOutline(verts, perEdge)
  const points: Vector2[] = []
  for (let i = 0; i < 3; i += 1) {
    const a = verts[i]
    const b = verts[(i + 1) % 3]
    const mid = new Vector2((a.x + b.x) * 0.5, (a.y + b.y) * 0.5)
    const outward = mid.clone().multiplyScalar(bowed)
    for (let step = 0; step < perEdge; step += 1) {
      const t = step / perEdge
      const omt = 1 - t
      const x = omt * omt * a.x + 2 * omt * t * (mid.x + outward.x) + t * t * b.x
      const y = omt * omt * a.y + 2 * omt * t * (mid.y + outward.y) + t * t * b.y
      points.push(new Vector2(x, y))
    }
  }
  return normalizeOutline(points, 0.5, 0.5)
}

export function marquiseOutline(count: number, rx: number, rz: number): Vector2[] {
  const points: Vector2[] = []
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2
    const s = Math.sin(t)
    const c = Math.cos(t)
    points.push(new Vector2(s * rx, Math.sign(c) * Math.pow(Math.abs(c), 0.62) * rz))
  }
  return points
}

export function pearOutline(count: number, rx: number, rz: number): Vector2[] {
  const points: Vector2[] = []
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2
    const s = Math.sin(t)
    const c = Math.cos(t)
    const bulge = 0.38 + 0.62 * Math.pow(0.5 + 0.5 * c, 0.85)
    points.push(new Vector2(s * rx * bulge, c * rz))
  }
  return points
}

export function heartOutline(count: number): Vector2[] {
  const raw: Vector2[] = []
  for (let i = 0; i < count; i += 1) {
    const t = Math.PI - (i / count) * Math.PI * 2
    const x = 16 * Math.pow(Math.sin(t), 3)
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    raw.push(new Vector2(x, y))
  }
  return normalizeOutline(raw, 0.5, 0.52)
}

export function halfMoonOutline(count: number): Vector2[] {
  const points: Vector2[] = []
  const arc = Math.max(8, count - 4)
  for (let i = 0; i < arc; i += 1) {
    const t = Math.PI + (i / (arc - 1)) * Math.PI
    points.push(new Vector2(Math.cos(t) * 0.5, Math.sin(t) * 0.5))
  }
  const base = 4
  const start = points[points.length - 1]
  const end = points[0]
  for (let i = 1; i < base; i += 1) {
    const t = i / base
    const x = start.x + (end.x - start.x) * t
    const y = start.y + (end.y - start.y) * t - Math.sin(t * Math.PI) * 0.04
    points.push(new Vector2(x, y))
  }
  return normalizeOutline(points, 0.5, 0.32)
}

export function shieldOutline(perEdge: number): Vector2[] {
  return polygonOutline(
    [
      new Vector2(0, 0.5),
      new Vector2(0.46, 0.18),
      new Vector2(0.38, -0.42),
      new Vector2(-0.38, -0.42),
      new Vector2(-0.46, 0.18),
    ],
    perEdge,
  )
}

export function trapezoidOutline(top: number, bottom: number, depth: number, perEdge: number): Vector2[] {
  const hz = depth * 0.5
  return polygonOutline(
    [
      new Vector2(top * 0.5, hz),
      new Vector2(bottom * 0.5, -hz),
      new Vector2(-bottom * 0.5, -hz),
      new Vector2(-top * 0.5, hz),
    ],
    perEdge,
  )
}
