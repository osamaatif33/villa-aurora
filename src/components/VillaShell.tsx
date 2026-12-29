import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { getSurfaceMaterial, tileSize } from '../lib/assets'
import { EXT_THICK, WALL_HEIGHT, rooms, walls } from '../data/villa'

type Box = { pos: [number, number, number]; size: [number, number, number]; rot: number; ext: boolean }

function useWallGeometry() {
  return useMemo(() => {
    const boxes: Box[] = []
    const skirting: Box[] = []
    const windows: { pos: [number, number, number]; size: [number, number, number]; rot: number }[] = []

    for (const wall of walls) {
      const [x1, z1] = wall.from
      const [x2, z2] = wall.to
      const dx = x2 - x1
      const dz = z2 - z1
      const len = Math.hypot(dx, dz)
      const dirX = dx / len
      const dirZ = dz / len
      const rot = -Math.atan2(dz, dx)
      const ext = wall.thick === EXT_THICK
      const openings = [...(wall.openings ?? [])].sort((a, b) => a.at - b.at)

      const push = (startAlong: number, width: number, y0: number, y1: number) => {
        if (width <= 0.001 || y1 - y0 <= 0.001) return
        const alongCenter = startAlong + width / 2
        boxes.push({
          pos: [x1 + dirX * alongCenter, (y0 + y1) / 2, z1 + dirZ * alongCenter],
          size: [width, y1 - y0, wall.thick],
          rot,
          ext,
        })
      }

      const pushSkirting = (startAlong: number, width: number) => {
        if (width <= 0.02) return
        const alongCenter = startAlong + width / 2
        skirting.push({
          pos: [x1 + dirX * alongCenter, 0.055, z1 + dirZ * alongCenter],
          size: [width - 0.02, 0.11, wall.thick + 0.03],
          rot,
          ext: false,
        })
      }

      let cursor = 0
      for (const op of openings) {
        const start = op.at - op.width / 2
        const end = op.at + op.width / 2
        push(cursor, start - cursor, 0, WALL_HEIGHT)
        pushSkirting(cursor, start - cursor)
        if (op.bottom > 0) push(start, op.width, 0, op.bottom)
        if (op.bottom > 0.3) pushSkirting(start, op.width)
        if (op.top < WALL_HEIGHT) push(start, op.width, op.top, WALL_HEIGHT)
        if (op.kind === 'window') {
          windows.push({
            pos: [x1 + dirX * op.at, (op.bottom + op.top) / 2, z1 + dirZ * op.at],
            size: [op.width, op.top - op.bottom, 0.04],
            rot,
          })
        }
        cursor = Math.max(cursor, end)
      }
      push(cursor, len - cursor, 0, WALL_HEIGHT)
      pushSkirting(cursor, len - cursor)
    }
    return { boxes, skirting, windows }
  }, [])
}

function Roof({ scrollProgress }: { scrollProgress: { current: number } }) {
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    if (group.current) group.current.visible = scrollProgress.current < 0.92
  })
  const roofMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e7e2d8', roughness: 0.85 }), [])
  const trimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#cfc8bb', roughness: 0.9 }), [])
  return (
    <group ref={group}>
      <mesh position={[0, 3.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[18.4, 0.2, 12.4]} />
        <primitive object={roofMat} attach="material" />
      </mesh>
      <mesh position={[0, 3.25, 6.1]} castShadow>
        <boxGeometry args={[18.4, 0.5, 0.2]} />
        <primitive object={trimMat} attach="material" />
      </mesh>
      <mesh position={[0, 3.25, -6.1]} castShadow>
        <boxGeometry args={[18.4, 0.5, 0.2]} />
        <primitive object={trimMat} attach="material" />
      </mesh>
      <mesh position={[-9.1, 3.25, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 12.4]} />
        <primitive object={trimMat} attach="material" />
      </mesh>
      <mesh position={[9.1, 3.25, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 12.4]} />
        <primitive object={trimMat} attach="material" />
      </mesh>
      <mesh position={[0, 2.6, 7.0]} castShadow>
        <boxGeometry args={[4.6, 0.16, 2.4]} />
        <primitive object={roofMat} attach="material" />
      </mesh>
    </group>
  )
}

export function VillaShell({ scrollProgress }: { scrollProgress: { current: number } }) {
  const { boxes, skirting, windows } = useWallGeometry()

  const plasterExt = getSurfaceMaterial('plaster', 3, 1.5)
  const plasterInt = getSurfaceMaterial('plaster', 2.5, 1.5)
  const glass = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#dbe9f2',
        roughness: 0.05,
        metalness: 0,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [],
  )
  const frameMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2f3134', roughness: 0.45, metalness: 0.35 }),
    [],
  )
  const ceilingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f7f7f4', roughness: 1, metalness: 0, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.42 }),
    [],
  )
  const skirtMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.7 }),
    [],
  )
  const curtainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#e9e2d5',
        roughness: 0.98,
        side: THREE.DoubleSide,
      }),
    [],
  )
  const groundMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#6d7a5c', roughness: 1 }),
    [],
  )
  const plinthMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#a9a396', roughness: 0.9 }),
    [],
  )

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <primitive object={groundMat} attach="material" />
      </mesh>

      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[18.6, 0.3, 12.6]} />
        <primitive object={plinthMat} attach="material" />
      </mesh>

      {boxes.map((b, i) => (
        <mesh key={`w${i}`} position={b.pos} rotation={[0, b.rot, 0]} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <primitive object={b.ext ? plasterExt : plasterInt} attach="material" />
        </mesh>
      ))}

      {skirting.map((b, i) => (
        <mesh key={`s${i}`} position={b.pos} rotation={[0, b.rot, 0]} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <primitive object={skirtMat} attach="material" />
        </mesh>
      ))}

      {windows.map((w, i) => (
        <group key={`win${i}`} position={w.pos} rotation={[0, w.rot, 0]}>
          <mesh>
            <boxGeometry args={[w.size[0], w.size[1], 0.03]} />
            <primitive object={glass} attach="material" />
          </mesh>
          <mesh position={[0, w.size[1] / 2, 0]}>
            <boxGeometry args={[w.size[0] + 0.06, 0.06, 0.08]} />
            <primitive object={frameMat} attach="material" />
          </mesh>
          <mesh position={[0, -w.size[1] / 2, 0]}>
            <boxGeometry args={[w.size[0] + 0.06, 0.06, 0.08]} />
            <primitive object={frameMat} attach="material" />
          </mesh>
          <mesh position={[-w.size[0] / 2, 0, 0]}>
            <boxGeometry args={[0.06, w.size[1], 0.08]} />
            <primitive object={frameMat} attach="material" />
          </mesh>
          <mesh position={[w.size[0] / 2, 0, 0]}>
            <boxGeometry args={[0.06, w.size[1], 0.08]} />
            <primitive object={frameMat} attach="material" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.04, w.size[1], 0.06]} />
            <primitive object={frameMat} attach="material" />
          </mesh>

          {/* curtains: a panel each side plus a rod */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * (w.size[0] / 2 + 0.18), -0.05, 0.09]}
              castShadow
            >
              <boxGeometry args={[0.42, w.size[1] + 0.28, 0.05]} />
              <primitive object={curtainMat} attach="material" />
            </mesh>
          ))}
          <mesh position={[0, w.size[1] / 2 + 0.16, 0.09]}>
            <boxGeometry args={[w.size[0] + 1.0, 0.04, 0.04]} />
            <primitive object={frameMat} attach="material" />
          </mesh>
        </group>
      ))}

      {rooms
        .filter((r) => r.id !== 'exterior' && r.id !== 'overview')
        .map((room) => {
          const w = room.x[1] - room.x[0]
          const d = room.z[1] - room.z[0]
          const t = tileSize(room.floor)
          const mat = getSurfaceMaterial(room.floor, w / t, d / t)
          return (
            <mesh
              key={room.id}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[(room.x[0] + room.x[1]) / 2, 0.001, (room.z[0] + room.z[1]) / 2]}
              receiveShadow
            >
              <planeGeometry args={[w, d]} />
              <primitive object={mat} attach="material" />
            </mesh>
          )
        })}

      {rooms
        .filter((r) => r.id !== 'exterior' && r.id !== 'overview')
        .map((room) => {
          const w = room.x[1] - room.x[0]
          const d = room.z[1] - room.z[0]
          return (
            <mesh
              key={`c-${room.id}`}
              rotation={[Math.PI / 2, 0, 0]}
              position={[(room.x[0] + room.x[1]) / 2, WALL_HEIGHT - 0.01, (room.z[0] + room.z[1]) / 2]}
              receiveShadow
            >
              <planeGeometry args={[w, d]} />
              <primitive object={ceilingMat} attach="material" />
            </mesh>
          )
        })}

      <mesh position={[0, 0.02, 7.5]} receiveShadow>
        <boxGeometry args={[10, 0.12, 3]} />
        <primitive object={getSurfaceMaterial('concrete', 5, 1.5)} attach="material" />
      </mesh>

      <mesh position={[0, 0.55, 9]} castShadow receiveShadow>
        <boxGeometry args={[10, 1.1, 0.16]} />
        <primitive object={plasterExt} attach="material" />
      </mesh>
      <mesh position={[-5, 0.55, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 1.1, 3]} />
        <primitive object={plasterExt} attach="material" />
      </mesh>
      <mesh position={[5, 0.55, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 1.1, 3]} />
        <primitive object={plasterExt} attach="material" />
      </mesh>

      <Roof scrollProgress={scrollProgress} />
    </group>
  )
}
