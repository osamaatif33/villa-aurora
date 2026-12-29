import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js'

interface VillaModelProps {
  scrollProgress: { current: number }
}

/** Merge multiple geometries into one (static parts) */
function mergeGeos(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = BufferGeometryUtils.mergeGeometries(parts, false)
  parts.forEach((p) => p.dispose())
  if (!merged) {
    // fallback empty
    return new THREE.BoxGeometry(0.01, 0.01, 0.01)
  }
  merged.computeVertexNormals()
  merged.computeBoundingSphere()
  return merged
}

function createMergedStructure(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = []

  // Floor slab
  const floor = new THREE.BoxGeometry(16, 0.12, 28)
  floor.translate(0, 0.05, -8)
  parts.push(floor)

  // Front walls left/right
  const fl = new THREE.BoxGeometry(5, 4, 0.3)
  fl.translate(-5.5, 2, 3)
  parts.push(fl)
  const fr = new THREE.BoxGeometry(5, 4, 0.3)
  fr.translate(5.5, 2, 3)
  parts.push(fr)

  // Door frame
  const df = new THREE.BoxGeometry(2.6, 4, 0.25)
  df.translate(0, 2, 3)
  parts.push(df)

  // Side walls
  const sl = new THREE.BoxGeometry(0.3, 4, 22)
  sl.translate(-8, 2, -8)
  parts.push(sl)
  const sr = new THREE.BoxGeometry(0.3, 4, 22)
  sr.translate(8, 2, -8)
  parts.push(sr)

  // Back walls
  const bl = new THREE.BoxGeometry(6, 4, 0.3)
  bl.translate(-4, 2, -19)
  parts.push(bl)
  const br = new THREE.BoxGeometry(6, 4, 0.3)
  br.translate(4, 2, -19)
  parts.push(br)

  // Roof
  const roof = new THREE.BoxGeometry(16.5, 0.25, 28.5)
  roof.translate(0, 4.15, -8)
  parts.push(roof)

  // Wood cladding accents
  const w1 = new THREE.BoxGeometry(4.5, 0.8, 0.15)
  w1.translate(-5.5, 3.5, 3.2)
  parts.push(w1)
  const w2 = new THREE.BoxGeometry(4.5, 0.8, 0.15)
  w2.translate(5.5, 3.5, 3.2)
  parts.push(w2)

  // Interior partitions
  const div = new THREE.BoxGeometry(0.2, 1.2, 6)
  div.translate(3, 0.6, -7)
  parts.push(div)
  const bedWall = new THREE.BoxGeometry(10, 4, 0.2)
  bedWall.translate(-2, 2, -12)
  parts.push(bedWall)
  const offWall = new THREE.BoxGeometry(8, 4, 0.2)
  offWall.translate(3, 2, -16)
  parts.push(offWall)
  const corr = new THREE.BoxGeometry(0.2, 4, 8)
  corr.translate(-5, 2, -10)
  parts.push(corr)

  // Balcony floor
  const bal = new THREE.BoxGeometry(8, 0.1, 5)
  bal.translate(0, 0.05, -22)
  parts.push(bal)

  return mergeGeos(parts)
}

function createMergedFurniture(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = []

  // Sofa
  const sofa = new THREE.BoxGeometry(3.5, 0.7, 1.2)
  sofa.translate(-2, 0.4, -3)
  parts.push(sofa)
  const sofaBack = new THREE.BoxGeometry(3.5, 0.5, 0.3)
  sofaBack.translate(-2, 0.9, -3.4)
  parts.push(sofaBack)

  // Coffee table
  const table = new THREE.BoxGeometry(1.8, 0.4, 0.9)
  table.translate(-2, 0.25, -5)
  parts.push(table)

  // Kitchen island
  const island = new THREE.BoxGeometry(2.5, 0.9, 1.2)
  island.translate(5.5, 0.5, -8)
  parts.push(island)

  // Cabinets
  const cab = new THREE.BoxGeometry(1.2, 2.2, 4)
  cab.translate(7.2, 1.2, -9.5)
  parts.push(cab)

  // Dining table
  const dt = new THREE.BoxGeometry(2.2, 0.08, 1.2)
  dt.translate(5, 0.4, -11.5)
  parts.push(dt)
  const dleg = new THREE.BoxGeometry(0.1, 0.4, 0.1)
  dleg.translate(5, 0.2, -11.5)
  parts.push(dleg)

  // Bed
  const bed = new THREE.BoxGeometry(2.2, 0.5, 2.4)
  bed.translate(-5, 0.35, -15)
  parts.push(bed)
  const head = new THREE.BoxGeometry(2.2, 0.6, 0.3)
  head.translate(-5, 0.7, -15.9)
  parts.push(head)

  // Desk
  const desk = new THREE.BoxGeometry(2, 0.08, 0.9)
  desk.translate(5, 0.4, -17.5)
  parts.push(desk)
  const deskLeg = new THREE.CylinderGeometry(0.04, 0.04, 0.4)
  deskLeg.translate(5, 0.2, -17.5)
  parts.push(deskLeg)

  // Chair seat
  const chair = new THREE.BoxGeometry(0.6, 0.1, 0.6)
  chair.translate(5, 0.35, -16.6)
  parts.push(chair)

  return mergeGeos(parts)
}

function createMergedChair(): THREE.BufferGeometry {
  const seat = new THREE.BoxGeometry(0.55, 0.08, 0.55)
  seat.translate(0, 0.42, 0)
  const back = new THREE.BoxGeometry(0.55, 0.52, 0.06)
  back.translate(0, 0.72, -0.245)
  const legGeo = new THREE.BoxGeometry(0.05, 0.4, 0.05)
  const leg1 = legGeo.clone().translate(-0.22, 0.2, -0.22)
  const leg2 = legGeo.clone().translate(0.22, 0.2, -0.22)
  const leg3 = legGeo.clone().translate(-0.22, 0.2, 0.22)
  const leg4 = legGeo.clone().translate(0.22, 0.2, 0.22)
  legGeo.dispose()
  return mergeGeos([seat, back, leg1, leg2, leg3, leg4])
}

/** Instanced dining chairs */
function DiningChairs() {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const geometry = useMemo(() => createMergedChair(), [])
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        roughness: 0.65,
        metalness: 0.05,
      }),
    []
  )
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const placements = useMemo(
    () => [
      { x: 4.2, z: -11.0, ry: Math.PI / 2 },
      { x: 5.8, z: -11.0, ry: -Math.PI / 2 },
      { x: 5.0, z: -10.3, ry: Math.PI },
      { x: 5.0, z: -12.2, ry: 0 },
    ],
    []
  )

  useEffect(() => {
    if (!meshRef.current) return
    placements.forEach((p, i) => {
      dummy.position.set(p.x, 0, p.z)
      dummy.rotation.set(0, p.ry, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [placements, dummy])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, placements.length]} castShadow receiveShadow />
  )
}

/** Instanced ceiling spot fixtures */
function CeilingSpots() {
  const count = 12
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => {
    if (!meshRef.current) return
    for (let i = 0; i < count; i++) {
      const x = -4 + (i % 4) * 2.5
      const z = -2 - Math.floor(i / 4) * 3.5
      dummy.position.set(x, 3.85, z)
      dummy.rotation.set(Math.PI, 0, 0)
      dummy.scale.set(0.12, 0.12, 0.06)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow={false}>
      <cylinderGeometry args={[1, 1, 1, 12]} />
      <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.8} />
    </instancedMesh>
  )
}

/** Instanced railing posts */
function RailingPosts() {
  const count = 8
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => {
    if (!meshRef.current) return
    for (let i = 0; i < count; i++) {
      const x = -3.5 + i * 1.0
      dummy.position.set(x, 0.65, -24.35)
      dummy.scale.set(0.04, 1.3, 0.04)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.85} />
    </instancedMesh>
  )
}

export function VillaModel({ scrollProgress }: VillaModelProps) {
  const doorRef = useRef<THREE.Mesh>(null)
  const doorPivot = useRef(0)

  const concrete = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c4c0b8',
        roughness: 0.85,
        metalness: 0.05,
      }),
    []
  )
  const warmWood = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8b6914',
        roughness: 0.7,
        metalness: 0.0,
      }),
    []
  )
  const furnitureMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4a4038',
        roughness: 0.7,
        metalness: 0.05,
      }),
    []
  )
  const glass = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#a8c8d8',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.35,
      }),
    []
  )
  const groundMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2a3328',
        roughness: 0.95,
      }),
    []
  )
  const rugMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#6b5b4f',
        roughness: 0.9,
      }),
    []
  )
  const metalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2a2a2a',
        roughness: 0.3,
        metalness: 0.8,
      }),
    []
  )

  const structureGeo = useMemo(() => createMergedStructure(), [])
  const furnitureGeo = useMemo(() => createMergedFurniture(), [])

  useEffect(() => {
    return () => {
      structureGeo.dispose()
      furnitureGeo.dispose()
      concrete.dispose()
      warmWood.dispose()
      furnitureMat.dispose()
      glass.dispose()
      groundMat.dispose()
      rugMat.dispose()
      metalMat.dispose()
    }
  }, [structureGeo, furnitureGeo, concrete, warmWood, furnitureMat, glass, groundMat, rugMat, metalMat])

  useFrame(() => {
    if (!doorRef.current) return
    const p = scrollProgress.current
    const t = THREE.MathUtils.clamp((p - 0.14) / 0.08, 0, 1)
    const target = -t * (Math.PI * 0.85)
    doorPivot.current = THREE.MathUtils.damp(doorPivot.current, target, 6, 0.016)
    doorRef.current.rotation.y = doorPivot.current
  })

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -6]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <primitive object={groundMat} attach="material" />
      </mesh>

      {/* Merged structure (walls, floor, roof, partitions) */}
      <mesh geometry={structureGeo} material={concrete} castShadow receiveShadow />

      {/* Door (animated) */}
      <group position={[-1.1, 1.9, 3.05]}>
        <mesh ref={doorRef} position={[1.1, 0, 0]} castShadow>
          <boxGeometry args={[2.2, 3.6, 0.08]} />
          <primitive object={warmWood} attach="material" />
        </mesh>
      </group>

      {/* Merged furniture */}
      <mesh geometry={furnitureGeo} material={furnitureMat} castShadow receiveShadow />

      {/* Rug (separate – different material, no cast) */}
      <mesh position={[-2, 0.08, -4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 3]} />
        <primitive object={rugMat} attach="material" />
      </mesh>

      {/* Glass panels – StandardMaterial (cheaper than Physical) */}
      <mesh position={[0, 2, -19]} castShadow={false}>
        <boxGeometry args={[4, 3.6, 0.08]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[-5.5, 2, 2.9]} castShadow={false}>
        <boxGeometry args={[3.5, 2.5, 0.05]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[5.5, 2, 2.9]} castShadow={false}>
        <boxGeometry args={[3.5, 2.5, 0.05]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[-7.9, 2, -4]} castShadow={false}>
        <boxGeometry args={[0.05, 2.8, 4]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[7.9, 2, -4]} castShadow={false}>
        <boxGeometry args={[0.05, 2.8, 4]} />
        <primitive object={glass} attach="material" />
      </mesh>

      {/* Balcony glass railing */}
      <mesh position={[0, 0.7, -24.4]} castShadow={false}>
        <boxGeometry args={[7.5, 1.2, 0.06]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[-3.8, 0.7, -22]} castShadow={false}>
        <boxGeometry args={[0.06, 1.2, 4.5]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[3.8, 0.7, -22]} castShadow={false}>
        <boxGeometry args={[0.06, 1.2, 4.5]} />
        <primitive object={glass} attach="material" />
      </mesh>
      <mesh position={[0, 1.3, -24.4]} castShadow>
        <boxGeometry args={[7.6, 0.05, 0.08]} />
        <primitive object={metalMat} attach="material" />
      </mesh>

      {/* Instanced elements */}
      <DiningChairs />
      <CeilingSpots />
      <RailingPosts />
    </group>
  )
}
