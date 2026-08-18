import { AmbientLight, DirectionalLight, PointLight, Scene } from 'three'

export function addStudioLighting(scene: Scene): void {
  const ambient = new AmbientLight(0xffffff, 0.4)
  scene.add(ambient)

  const key = new DirectionalLight(0xffffff, 1.05)
  key.position.set(5, 10, 8)
  scene.add(key)

  const fill = new PointLight(0xffffff, 0.4)
  fill.position.set(-6, 4, 5)
  fill.decay = 0
  scene.add(fill)

  const rim = new PointLight(0xffffff, 0.32)
  rim.position.set(2, -4, -7)
  rim.decay = 0
  scene.add(rim)
}
