import {
  ACESFilmicToneMapping,
  Color,
  GridHelper,
  Group,
  Matrix4,
  Mesh,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three'
import { createDiamondGeometry } from '../../diamond/DiamondFactory'
import { loadShapeGeometry } from '../../diamond/loadShapeGeometry'
import { FANCY_INTENSITIES } from '../../types/diamond'
import type { DiamondConfig, QualitySettings } from '../../types/diamond'
import { resolveDiamondColor } from '../../utils/color'
import { CameraController } from '../CameraController'
import { DiamondMaterial } from '../DiamondMaterial'
import { EnvironmentManager } from '../EnvironmentManager'
import { addStudioLighting } from '../Lighting'
import { MeasurementGuide3D } from '../MeasurementGuide'

const ROTATION_SPEED = (0.25 * Math.PI * 2) / 60
const STUDIO_BG = new Color('#ece7de')

function absorptionFor(config: DiamondConfig): number {
  if (config.colorType === 'colorless') {
    return 'DEFGHIJKLM'.indexOf(config.grade) * 0.018
  }
  const intensityIndex = FANCY_INTENSITIES.indexOf(config.intensity)
  const strength = 1 - intensityIndex / Math.max(FANCY_INTENSITIES.length - 1, 1)
  if (config.fancyColor === 'black') return 0.4 + strength * 0.45
  return 0.16 + strength * 0.42
}

export class DiamondRenderer {
  private renderer: WebGLRenderer
  private scene: Scene
  private cameraController: CameraController
  private environmentManager: EnvironmentManager
  private diamondGroup: Group
  private diamondMesh: Mesh
  private material: DiamondMaterial
  private measurement: MeasurementGuide3D
  private gridGroup: Group
  private container: HTMLElement
  private canvas: HTMLCanvasElement
  private config: DiamondConfig | null = null
  private frameId = 0
  private lastTime = 0
  private disposed = false
  private drawingSize = new Vector2()
  private dummyMatrix = new Matrix4()
  private resizeObserver: ResizeObserver
  private onReady: () => void
  private dragging = false
  private lastPointer = { x: 0, y: 0 }
  private shapeToken = 0

  constructor(
    canvas: HTMLCanvasElement,
    container: HTMLElement,
    quality: QualitySettings,
    onReady: () => void,
  ) {
    this.canvas = canvas
    this.container = container
    this.onReady = onReady

    this.renderer = new WebGLRenderer({
      canvas,
      antialias: quality.antialias,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    })
    this.renderer.setClearColor(STUDIO_BG)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality.pixelRatio))
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1

    this.scene = new Scene()
    this.scene.background = STUDIO_BG
    addStudioLighting(this.scene)

    const { width, height } = this.measure()
    this.cameraController = new CameraController(canvas, width / Math.max(height, 1))
    this.environmentManager = new EnvironmentManager(this.renderer)

    this.diamondGroup = new Group()
    this.scene.add(this.diamondGroup)

    const geometry = createDiamondGeometry('triangle', 1)
    this.material = new DiamondMaterial(null, geometry, quality)
    this.diamondMesh = new Mesh(geometry, this.material)
    this.diamondMesh.frustumCulled = false
    this.diamondGroup.add(this.diamondMesh)

    this.measurement = new MeasurementGuide3D()
    this.diamondGroup.add(this.measurement.group)

    this.gridGroup = new Group()
    this.gridGroup.visible = false
    const gridSize = 16
    const gridA = new GridHelper(gridSize, 16, 0x8aa0b8, 0xc5d0da)
    const gridB = new GridHelper(gridSize, 16, 0x8aa0b8, 0xc5d0da)
    gridB.rotation.x = Math.PI / 2
    const gridC = new GridHelper(gridSize, 16, 0x8aa0b8, 0xc5d0da)
    gridC.rotation.z = Math.PI / 2
    this.gridGroup.add(gridA, gridB, gridC)
    this.scene.add(this.gridGroup)

    this.bindPointer()
    this.resize()
    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    this.loop = this.loop.bind(this)
    this.frameId = requestAnimationFrame(this.loop)
  }

  async applyConfig(next: DiamondConfig, prev?: DiamondConfig | null): Promise<void> {
    if (this.disposed) return
    const shapeChanged = !prev || prev.shape !== next.shape
    const sizeChanged = !prev || prev.sizeMm !== next.sizeMm
    const envChanged = !prev || prev.environment !== next.environment
    const colorChanged =
      !prev ||
      prev.colorType !== next.colorType ||
      prev.grade !== next.grade ||
      prev.fancyColor !== next.fancyColor ||
      prev.intensity !== next.intensity

    if (shapeChanged) await this.setShape(next.shape)
    if (sizeChanged || shapeChanged) this.setSize(next.sizeMm, next.shape)
    this.measurement.update(next.sizeMm, true, this.diamondMesh, next.shape)
    if (colorChanged || shapeChanged) this.setColor(next)
    if (!prev || prev.showGrid !== next.showGrid) this.gridGroup.visible = next.showGrid
    this.config = next

    if (envChanged || !prev) {
      await this.setEnvironment(next.environment)
    }
  }

  private async setShape(shape: DiamondConfig['shape']): Promise<void> {
    const token = ++this.shapeToken
    const geometry = await loadShapeGeometry(shape)
    if (this.disposed || token !== this.shapeToken) return
    this.diamondMesh.geometry = geometry
    this.material.updateGeometry(geometry)
    this.diamondMesh.visible = true
  }

  private setSize(sizeMm: number, shape: DiamondConfig['shape']): void {
    this.diamondGroup.scale.setScalar(sizeMm)
    this.material.setThickness(sizeMm)
    this.measurement.update(sizeMm, true, this.diamondMesh, shape)
    const gridScale = Math.max(sizeMm / 6.5, 0.6)
    this.gridGroup.scale.setScalar(gridScale)
    this.cameraController.frame(sizeMm)
  }

  private setColor(config: DiamondConfig): void {
    const hex = resolveDiamondColor(config.colorType, config.grade, config.fancyColor, config.intensity)
    const isBlack = config.colorType === 'fancy' && config.fancyColor === 'black'
    this.material.setColor(hex, absorptionFor(config), isBlack)
  }

  private async setEnvironment(id: DiamondConfig['environment']): Promise<void> {
    try {
      const texture = await this.environmentManager.load(id)
      if (this.disposed) return
      this.scene.environment = texture
      this.scene.background = STUDIO_BG
      this.material.setEnvMap(texture)
      this.onReady()
    } catch {
      this.scene.background = STUDIO_BG
      this.onReady()
    }
  }

  private bindPointer(): void {
    this.canvas.addEventListener('pointerdown', this.onPointerDown)
    this.canvas.addEventListener('pointermove', this.onPointerMove)
    this.canvas.addEventListener('pointerup', this.onPointerUp)
    this.canvas.addEventListener('pointercancel', this.onPointerUp)
  }

  private onPointerDown = (event: PointerEvent): void => {
    if (event.pointerType === 'touch' && !event.isPrimary) return
    this.dragging = true
    this.lastPointer.x = event.clientX
    this.lastPointer.y = event.clientY
    this.canvas.setPointerCapture(event.pointerId)
  }

  private onPointerMove = (event: PointerEvent): void => {
    if (!this.dragging) return
    const dx = event.clientX - this.lastPointer.x
    const dy = event.clientY - this.lastPointer.y
    this.lastPointer.x = event.clientX
    this.lastPointer.y = event.clientY
    this.diamondGroup.rotation.y += dx * 0.008
    this.diamondGroup.rotation.x += dy * 0.008
  }

  private onPointerUp = (event: PointerEvent): void => {
    this.dragging = false
    if (this.canvas.hasPointerCapture(event.pointerId)) {
      this.canvas.releasePointerCapture(event.pointerId)
    }
  }

  private measure(): { width: number; height: number } {
    const width = Math.max(this.container.clientWidth, 1)
    const height = Math.max(this.container.clientHeight, 1)
    return { width, height }
  }

  private resize(): void {
    if (this.disposed) return
    const { width, height } = this.measure()
    this.renderer.setSize(width, height, false)
    this.cameraController.setAspect(width / height)
    this.cameraController.frame(this.config?.sizeMm ?? 6.5)
  }

  private loop(time: number): void {
    if (this.disposed) return
    const delta = this.lastTime ? (time - this.lastTime) / 1000 : 0
    this.lastTime = time
    this.cameraController.update()
    if (this.config?.autoRotate && !this.cameraController.isAutoRotatePaused(time) && !this.dragging) {
      this.diamondGroup.rotation.y += ROTATION_SPEED * delta
    }
    this.diamondGroup.updateMatrixWorld(true)
    this.measurement.syncLabel(this.cameraController.camera, this.diamondGroup.scale.x)
    this.renderer.getDrawingBufferSize(this.drawingSize)
    this.material.syncMatrices(this.dummyMatrix, this.dummyMatrix, this.dummyMatrix, this.drawingSize.x, this.drawingSize.y)
    this.renderer.render(this.scene, this.cameraController.camera)
    this.frameId = requestAnimationFrame(this.loop)
  }

  dispose(): void {
    this.disposed = true
    cancelAnimationFrame(this.frameId)
    this.resizeObserver.disconnect()
    this.canvas.removeEventListener('pointerdown', this.onPointerDown)
    this.canvas.removeEventListener('pointermove', this.onPointerMove)
    this.canvas.removeEventListener('pointerup', this.onPointerUp)
    this.canvas.removeEventListener('pointercancel', this.onPointerUp)
    this.cameraController.dispose()
    this.environmentManager.dispose()
    this.measurement.dispose()
    this.material.dispose()
    this.renderer.dispose()
  }
}
