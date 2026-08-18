import {
  Box3,
  BufferGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  Sprite,
  SpriteMaterial,
  Vector3,
  type Camera,
} from 'three'
import { DIAMETER_SLOT } from '../../data/measurementPositions'
import type { DiamondShape } from '../../types/diamond'

const LINE_COLOR = 0x5ba4e5
const TICK_COUNT = 10

function createPillTexture(text: string): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) return new CanvasTexture(canvas)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = 'bold 52px Segoe UI, Arial, sans-serif'
  const textWidth = ctx.measureText(text).width
  const pillW = Math.min(460, textWidth + 72)
  const pillH = 78
  const x = (canvas.width - pillW) / 2
  const y = (canvas.height - pillH) / 2
  const r = pillH / 2
  ctx.fillStyle = 'rgba(36, 42, 52, 0.9)'
  ctx.beginPath()
  ctx.roundRect(x, y, pillW, pillH, r)
  ctx.fill()
  ctx.strokeStyle = 'rgba(91, 164, 229, 0.55)'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1)
  const texture = new CanvasTexture(canvas)
  texture.premultiplyAlpha = true
  texture.needsUpdate = true
  return texture
}

function addSegment(points: number[], ax: number, ay: number, az: number, bx: number, by: number, bz: number): void {
  points.push(ax, ay, az, bx, by, bz)
}

export class MeasurementGuide3D {
  readonly group = new Group()
  private ruler: LineSegments
  private sprite: Sprite
  private lineMaterial: LineBasicMaterial
  private spriteMaterial: SpriteMaterial
  private labelTexture: CanvasTexture | null = null
  private box = new Box3()
  private size = new Vector3()
  private worldPos = new Vector3()

  constructor() {
    this.lineMaterial = new LineBasicMaterial({
      color: new Color(LINE_COLOR),
      transparent: true,
      opacity: 1,
      depthTest: false,
    })
    this.ruler = new LineSegments(new BufferGeometry(), this.lineMaterial)
    this.ruler.frustumCulled = false

    this.labelTexture = createPillTexture('6.5mm')
    this.spriteMaterial = new SpriteMaterial({
      map: this.labelTexture,
      transparent: true,
      depthTest: false,
    })
    this.sprite = new Sprite(this.spriteMaterial)
    this.sprite.frustumCulled = false
    this.sprite.center.set(0.5, 0.5)

    this.group.add(this.ruler, this.sprite)
    this.group.frustumCulled = false
  }

  update(widthMm: number, visible: boolean, mesh?: Mesh, shape: DiamondShape = 'triangle'): void {
    this.group.visible = visible
    this.labelTexture?.dispose()
    this.labelTexture = createPillTexture(`${widthMm.toFixed(1)}mm`)
    this.spriteMaterial.map?.dispose()
    this.spriteMaterial.map = this.labelTexture
    this.spriteMaterial.needsUpdate = true

    if (!mesh) return
    mesh.geometry.computeBoundingBox()
    const bbox = mesh.geometry.boundingBox
    if (!bbox) return
    this.box.copy(bbox)
    this.box.getSize(this.size)

    const halfW = (this.size.x / 2) * 0.93
    const halfZ = (this.size.z / 2) * 0.93
    const y = this.box.max.y
    const gap = Math.max(this.size.x, this.size.z) * 0.1
    const cap = Math.max(this.size.x, this.size.z) * 0.045
    const small = cap * 0.42
    const mid = cap * 0.72
    const slot = DIAMETER_SLOT[shape]
    const points: number[] = []
    let sx = 0
    let sy = y
    let sz = 0
    let ex = 0
    let ey = y
    let ez = 0
    let horizontal = true

    if (slot === 'right') {
      sx = halfW + gap
      sz = -halfZ
      ex = halfW + gap
      ez = halfZ
      horizontal = false
    } else if (slot === 'left') {
      sx = -(halfW + gap)
      sz = -halfZ
      ex = -(halfW + gap)
      ez = halfZ
      horizontal = false
    } else if (slot === 'top') {
      sx = -halfW
      sz = -(halfZ + gap)
      ex = halfW
      ez = -(halfZ + gap)
    } else {
      sx = -halfW
      sz = halfZ + gap
      ex = halfW
      ez = halfZ + gap
    }

    addSegment(points, sx, sy, sz, ex, ey, ez)
    if (horizontal) {
      addSegment(points, sx, sy, sz - cap, sx, sy, sz + cap)
      addSegment(points, ex, ey, ez - cap, ex, ey, ez + cap)
    } else {
      addSegment(points, sx - cap, sy, sz, sx + cap, sy, sz)
      addSegment(points, ex - cap, ey, ez, ex + cap, ey, ez)
    }

    for (let i = 1; i < TICK_COUNT; i += 1) {
      const t = i / TICK_COUNT
      const x = sx + (ex - sx) * t
      const z = sz + (ez - sz) * t
      const len = i === TICK_COUNT / 2 ? mid : small
      if (horizontal) addSegment(points, x, y, z - len, x, y, z + len)
      else addSegment(points, x - len, y, z, x + len, y, z)
    }

    this.ruler.geometry.dispose()
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
    this.ruler.geometry = geometry
    this.sprite.position.set((sx + ex) / 2, y, (sz + ez) / 2)
  }

  syncLabel(camera: Camera, groupScale: number): void {
    this.group.getWorldPosition(this.worldPos)
    const distance = camera.position.distanceTo(this.worldPos)
    const worldW = Math.max(1.35, Math.min(2.8, distance * 0.16))
    const local = worldW / Math.max(groupScale, 0.001)
    this.sprite.scale.set(local, local * 0.25, 1)
  }

  dispose(): void {
    this.ruler.geometry.dispose()
    this.lineMaterial.dispose()
    this.labelTexture?.dispose()
    this.spriteMaterial.map?.dispose()
    this.spriteMaterial.dispose()
  }
}
