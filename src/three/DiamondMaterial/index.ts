import {
  Color,
  DoubleSide,
  MeshPhysicalMaterial,
  type BufferGeometry,
  type Texture,
} from 'three'
import type { QualitySettings } from '../../types/diamond'

export class DiamondMaterial extends MeshPhysicalMaterial {
  constructor(_envMap: Texture | null, _geometry: BufferGeometry, quality: QualitySettings) {
    super({
      color: new Color('#ffffff'),
      metalness: 0,
      roughness: quality.fastChroma ? 0.05 : 0.025,
      transmission: 0.88,
      thickness: 2.4,
      ior: 2.417,
      specularIntensity: 1,
      specularColor: new Color('#ffffff'),
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: quality.fastChroma ? 1.6 : 2.2,
      attenuationColor: new Color('#ffffff'),
      attenuationDistance: 0.8,
      transparent: true,
      opacity: 1,
      side: DoubleSide,
      depthWrite: true,
    })
    if (_envMap) this.envMap = _envMap
  }

  updateGeometry(_geometry: BufferGeometry): void {}

  setEnvMap(envMap: Texture | null): void {
    this.envMap = envMap
    this.needsUpdate = true
  }

  setColor(hex: string, absorption: number, isBlack = false): void {
    this.color.set(hex)
    this.attenuationColor.set(hex)
    this.specularColor.set(hex)
    if (isBlack) {
      this.transmission = 0.35
      this.metalness = 0.18
      this.roughness = 0.05
      this.attenuationDistance = 0.2
      this.envMapIntensity = 1.8
    } else {
      this.transmission = 0.88
      this.metalness = 0
      this.roughness = 0.025
      this.attenuationDistance = 0.45 + (1 - absorption) * 0.9
      this.envMapIntensity = 2.2
    }
    this.needsUpdate = true
  }

  setThickness(sizeMm: number): void {
    this.thickness = Math.max(1.4, sizeMm * 0.38)
  }

  setQuality(quality: QualitySettings): void {
    if (this.metalness < 0.15) {
      this.roughness = quality.fastChroma ? 0.05 : 0.025
      this.envMapIntensity = quality.fastChroma ? 1.6 : 2.2
    }
  }

  syncMatrices(
    _viewInverse: unknown,
    _projectionInverse: unknown,
    _modelInverse: unknown,
    _width: number,
    _height: number,
  ): void {}
}
