import {
  EquirectangularReflectionMapping,
  PMREMGenerator,
  type Texture,
  type WebGLRenderer,
} from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { ENVIRONMENT_ASSETS, ENVIRONMENT_FALLBACK, getEnvironmentAsset } from '../../data/environments'
import type { EnvironmentPreset } from '../../types/diamond'

export class EnvironmentManager {
  private cache = new Map<string, Texture>()
  private loader = new RGBELoader()
  private failed = new Set<string>()
  private pmrem: PMREMGenerator

  constructor(renderer: WebGLRenderer) {
    this.pmrem = new PMREMGenerator(renderer)
    this.pmrem.compileEquirectangularShader()
  }

  async load(id: EnvironmentPreset): Promise<Texture> {
    const cached = this.cache.get(id)
    if (cached) return cached

    const order = [id, ENVIRONMENT_FALLBACK, ...ENVIRONMENT_ASSETS.map((item) => item.id)]
    const unique = order.filter((value, index) => order.indexOf(value) === index)

    for (const candidate of unique) {
      if (this.failed.has(candidate)) continue
      const hit = this.cache.get(candidate)
      if (hit) {
        this.cache.set(id, hit)
        return hit
      }
      try {
        const texture = await this.loadFile(candidate)
        this.cache.set(candidate, texture)
        this.cache.set(id, texture)
        return texture
      } catch {
        this.failed.add(candidate)
      }
    }

    throw new Error('Unable to load any HDR environment')
  }

  private loadFile(id: EnvironmentPreset): Promise<Texture> {
    const asset = getEnvironmentAsset(id)
    const url = `${import.meta.env.BASE_URL}environments/${asset.file}`
    return new Promise((resolve, reject) => {
      this.loader.load(
        url,
        (hdr) => {
          hdr.mapping = EquirectangularReflectionMapping
          const env = this.pmrem.fromEquirectangular(hdr).texture
          hdr.dispose()
          resolve(env)
        },
        undefined,
        reject,
      )
    })
  }

  dispose(): void {
    this.cache.forEach((texture) => texture.dispose())
    this.cache.clear()
    this.pmrem.dispose()
  }
}
