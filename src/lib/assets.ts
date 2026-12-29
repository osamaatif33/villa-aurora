import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'

export const PROP_SLUGS = [
  'sofa', 'armchair', 'coffee-table', 'tv-stand', 'floor-lamp', 'table-lamp',
  'bookshelf', 'rag-rug', 'crimson-runner-rug', 'cream-boucle-cushion', 'sage-linen-cushion',
  'corner-sofa', 'kitchen-base-units', 'kitchen-base-unit-sink', 'kitchen-wall-units',
  'cooker', 'black-microwave-oven', 'bar-stool', 'kitchen-table', 'dining-table',
  'dining-chair', 'double-bed', 'wardrobe', 'chest-of-drawers', 'wall-clock',
  'bathroom-vanity', 'toilet', 'bathtub', 'shower-enclosure', 'round-bath-rug',
  'bathroom-accessories', 'office-desk', 'office-chair', 'desktop-monitor',
  'potted-houseplant', 'potted-aspidistra', 'potted-pruned-pine-small', 'potted-red-geranium',
]

export type SurfaceKind = 'oak' | 'plaster' | 'tile' | 'concrete'

const TEXTURE_SETS: Record<SurfaceKind, { color: string; normal: string; orm: string; tile: number }> = {
  oak: { color: '/textures/oak-floorboards-color.ktx2', normal: '/textures/oak-floorboards-normal.ktx2', orm: '/textures/oak-floorboards-orm.ktx2', tile: 2 },
  plaster: { color: '/textures/white-plaster-color.ktx2', normal: '/textures/white-plaster-normal.ktx2', orm: '/textures/white-plaster-orm.ktx2', tile: 2 },
  tile: { color: '/textures/ceramic-tiles-color.ktx2', normal: '/textures/ceramic-tiles-normal.ktx2', orm: '/textures/ceramic-tiles-orm.ktx2', tile: 1.2 },
  concrete: { color: '/textures/worn-concrete-color.ktx2', normal: '/textures/worn-concrete-normal.ktx2', orm: '/textures/worn-concrete-orm.ktx2', tile: 2 },
}

const props: Record<string, THREE.Object3D> = {}
const textures: Partial<Record<SurfaceKind, { color: THREE.Texture; normal: THREE.Texture; orm: THREE.Texture }>> = {}
const materialCache: Record<string, THREE.MeshStandardMaterial> = {}

let started = false
let ready = false
let progress = 0
const subs = new Set<() => void>()

function notify() {
  subs.forEach((fn) => fn())
}

export function subscribeAssets(fn: () => void) {
  subs.add(fn)
  return () => {
    subs.delete(fn)
  }
}

export function assetState() {
  return { ready, progress }
}

export function getProp(slug: string): THREE.Object3D | undefined {
  return props[slug]
}

export function startLoading(renderer: THREE.WebGLRenderer) {
  if (started) return
  started = true

  const ktx2 = new KTX2Loader().setTranscoderPath('/basis/').detectSupport(renderer)
  const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).setKTX2Loader(ktx2)

  const total = Object.keys(TEXTURE_SETS).length * 3 + PROP_SLUGS.length
  let done = 0
  const tick = () => {
    done += 1
    progress = Math.min(0.995, done / total)
    notify()
  }

  const loadTextures = async () => {
    await Promise.all(
      (Object.keys(TEXTURE_SETS) as SurfaceKind[]).map(async (kind) => {
        const def = TEXTURE_SETS[kind]
        const t0 = performance.now()
        const [color, normal, orm] = await Promise.all([
          ktx2.loadAsync(def.color),
          ktx2.loadAsync(def.normal),
          ktx2.loadAsync(def.orm),
        ])
        color.colorSpace = THREE.SRGBColorSpace
        for (const t of [color, normal, orm]) {
          t.wrapS = THREE.RepeatWrapping
          t.wrapT = THREE.RepeatWrapping
          t.anisotropy = 4
        }
        textures[kind] = { color, normal, orm }
        console.log('texture', kind, Math.round(performance.now() - t0), 'ms')
        done += 3
        progress = Math.min(0.995, done / total)
        notify()
      }),
    )
  }

  const loadProps = async () => {
    const queue = [...PROP_SLUGS]
    const workers = Array.from({ length: 6 }, async () => {
      while (queue.length) {
        const slug = queue.shift()
        if (!slug) break
        const t0 = performance.now()
        try {
          const gltfScene = await gltf.loadAsync(`/models/${slug}.glb`)
          console.log('prop', slug, Math.round(performance.now() - t0), 'ms')
          props[slug] = gltfScene.scene
        } catch (err) {
          console.warn('prop failed', slug, err)
        }
        tick()
      }
    })
    await Promise.all(workers)
  }

  const finish = () => {
    if (ready) return
    ready = true
    progress = 1
    notify()
  }

  Promise.race([
    Promise.all([loadTextures(), loadProps()]),
    new Promise((resolve) => setTimeout(resolve, 60000)),
  ])
    .then(finish)
    .catch((err) => {
      console.error('asset load failed', err)
      finish()
    })
}

export function getSurfaceMaterial(kind: SurfaceKind, repeatX: number, repeatY = repeatX) {
  const key = `${kind}:${repeatX.toFixed(2)}:${repeatY.toFixed(2)}`
  const cached = materialCache[key]
  if (cached) return cached
  const set = textures[kind]
  if (!set) return new THREE.MeshStandardMaterial({ color: '#d8d2c8' })

  const map = set.color.clone()
  const normalMap = set.normal.clone()
  const orm = set.orm.clone()
  for (const t of [map, normalMap, orm]) {
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
    t.repeat.set(repeatX, repeatY)
    t.needsUpdate = true
  }
  map.colorSpace = THREE.SRGBColorSpace

  const mat = new THREE.MeshStandardMaterial({
    map,
    normalMap,
    roughnessMap: orm,
    metalnessMap: orm,
    roughness: 1,
    metalness: 0,
    normalScale: new THREE.Vector2(kind === 'plaster' ? 0.5 : 0.9, kind === 'plaster' ? 0.5 : 0.9),
  })
  materialCache[key] = mat
  return mat
}

export function tileSize(kind: SurfaceKind) {
  return TEXTURE_SETS[kind].tile
}

// Clone a prop and re-origin it: centre on X/Z, base at Y=0 so placement is predictable.
export function instantiateProp(slug: string): THREE.Object3D | null {
  const source = props[slug]
  if (!source) return null
  const clone = source.clone(true)
  clone.traverse((child) => {
    const mesh = child as THREE.Mesh
    if (mesh.isMesh) {
      mesh.castShadow = true
      mesh.receiveShadow = true
    }
  })
  const box = new THREE.Box3().setFromObject(clone)
  const center = box.getCenter(new THREE.Vector3())
  clone.position.set(-center.x, -box.min.y, -center.z)
  const group = new THREE.Group()
  group.add(clone)
  return group
}
