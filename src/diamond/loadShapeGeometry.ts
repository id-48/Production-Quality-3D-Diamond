import { BufferGeometry, Mesh, Object3D, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { SHAPE_MODEL_FILES } from '../data/models'
import { FALLBACK_SHAPE } from '../data/shapes'
import type { DiamondShape } from '../types/diamond'
import { createDiamondGeometry } from './DiamondFactory'

const loader = new GLTFLoader()
const cache = new Map<DiamondShape, BufferGeometry>()
const inflight = new Map<DiamondShape, Promise<BufferGeometry>>()

function mergeGltf(root: Object3D): BufferGeometry {
  root.updateWorldMatrix(true, true)
  const parts: BufferGeometry[] = []
  root.traverse((child) => {
    const mesh = child as Mesh
    if (mesh.isMesh && mesh.geometry) {
      const geo = mesh.geometry.clone()
      geo.applyMatrix4(mesh.matrixWorld)
      parts.push(geo)
    }
  })
  if (parts.length === 0) return new BufferGeometry()
  const merged = parts.length === 1 ? parts[0] : mergeGeometries(parts, false)
  parts.forEach((geo) => {
    if (geo !== merged) geo.dispose()
  })
  return merged ?? new BufferGeometry()
}

function hasPositions(geometry: BufferGeometry): boolean {
  const position = geometry.getAttribute('position')
  return Boolean(position && position.count > 0)
}

function normalizeGeometry(geometry: BufferGeometry): BufferGeometry {
  geometry.computeBoundingBox()
  const box = geometry.boundingBox
  if (!box) return geometry
  const center = new Vector3()
  box.getCenter(center)
  geometry.translate(-center.x, -center.y, -center.z)
  geometry.computeBoundingBox()
  const fitted = geometry.boundingBox
  if (fitted) {
    const width = fitted.max.x - fitted.min.x
    const depth = fitted.max.z - fitted.min.z
    const height = fitted.max.y - fitted.min.y
    const scale = 1 / Math.max(width, depth, height, 1e-6)
    geometry.scale(scale, scale, scale)
  }
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()
  return geometry
}

async function loadGlb(shape: DiamondShape): Promise<BufferGeometry> {
  const file = SHAPE_MODEL_FILES[shape]
  const url = `${import.meta.env.BASE_URL}models/${encodeURIComponent(file)}`
  const gltf = await loader.loadAsync(url)
  const merged = mergeGltf(gltf.scene)
  if (!hasPositions(merged)) {
    throw new Error(`Empty geometry for ${shape}`)
  }
  return normalizeGeometry(merged)
}

export async function loadShapeGeometry(shape: DiamondShape): Promise<BufferGeometry> {
  const cached = cache.get(shape)
  if (cached) return cached
  const pending = inflight.get(shape)
  if (pending) return pending

  const task = loadGlb(shape)
    .catch(async () => {
      if (shape !== FALLBACK_SHAPE) {
        try {
          return await loadGlb(FALLBACK_SHAPE)
        } catch {
          return createDiamondGeometry(FALLBACK_SHAPE, 1)
        }
      }
      return createDiamondGeometry(FALLBACK_SHAPE, 1)
    })
    .then((geometry) => {
      cache.set(shape, geometry)
      inflight.delete(shape)
      return geometry
    })

  inflight.set(shape, task)
  return task
}
