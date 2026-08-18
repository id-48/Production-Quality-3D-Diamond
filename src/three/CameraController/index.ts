import { PerspectiveCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export class CameraController {
  readonly camera: PerspectiveCamera
  readonly controls: OrbitControls
  private interacting = false
  private resumeAt = 0

  constructor(canvas: HTMLCanvasElement, aspect: number) {
    this.camera = new PerspectiveCamera(40, aspect, 0.1, 400)
    this.camera.position.set(0, 3.2, 12)
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.enablePan = false
    this.controls.enableRotate = false
    this.controls.enableZoom = true
    this.controls.minDistance = 3
    this.controls.maxDistance = 28
    this.controls.target.set(0, 0, 0)
    this.controls.update()
    this.controls.addEventListener('start', () => {
      this.interacting = true
    })
    this.controls.addEventListener('end', () => {
      this.interacting = false
      this.resumeAt = performance.now() + 900
    })
  }

  setAspect(aspect: number): void {
    this.camera.aspect = Math.max(aspect, 0.2)
    this.camera.updateProjectionMatrix()
  }

  frame(sizeMm: number): void {
    const aspect = Math.max(this.camera.aspect, 0.35)
    const half = sizeMm * 0.78
    const vFov = (this.camera.fov * Math.PI) / 180
    const distHeight = half / Math.tan(vFov / 2)
    const distWidth = half / (Math.tan(vFov / 2) * aspect)
    const dist = Math.max(distHeight, distWidth, sizeMm * 2.15, 9)
    this.camera.position.set(0, dist * 0.38, dist)
    this.controls.target.set(0, 0, 0)
    this.controls.minDistance = Math.max(sizeMm * 1.15, 4)
    this.controls.maxDistance = Math.max(dist * 2.4, 28)
    this.camera.near = 0.05
    this.camera.far = 400
    this.camera.lookAt(new Vector3(0, 0, 0))
    this.camera.updateProjectionMatrix()
    this.controls.update()
  }

  isAutoRotatePaused(now: number): boolean {
    return this.interacting || now < this.resumeAt
  }

  update(): void {
    this.controls.update()
  }

  dispose(): void {
    this.controls.dispose()
  }
}
