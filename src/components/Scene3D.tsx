import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, PerspectiveCamera, Preload } from '@react-three/drei'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { VillaModel } from './VillaModel'
import { Loader } from './Loader'

interface Scene3DProps {
  scrollProgress: { current: number }
}

function Lights() {
  return (
    <>
      <directionalLight
        position={[15, 20, 10]}
        intensity={1.3}
        color="#ffb070"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={2}
        shadow-camera-far={45}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0003}
        shadow-normalBias={0.04}
      />
      <directionalLight position={[-10, 8, -5]} intensity={0.35} color="#8090b0" />
      <ambientLight intensity={0.25} color="#c0d0e0" />

      {/* Interior warm lights – no shadows */}
      <pointLight position={[0, 3.2, -3]} intensity={10} color="#ffcc88" distance={9} decay={2} />
      <pointLight position={[5, 3, -9]} intensity={8} color="#ffe0a0" distance={8} decay={2} />
      <pointLight position={[-5, 3, -15]} intensity={7} color="#ffd0a0" distance={7} decay={2} />
      <pointLight position={[5, 3, -17.5]} intensity={6} color="#e8f0ff" distance={6} decay={2} />
    </>
  )
}

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

export function Scene3D({ scrollProgress }: Scene3DProps) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        style={{
          background: 'linear-gradient(180deg, #1a1520 0%, #2a2030 40%, #1a1810 100%)',
        }}
      >
        <PerspectiveCamera makeDefault fov={50} near={0.1} far={120} />
        <Suspense fallback={<Loader />}>
          <Lights />
          <Environment preset="sunset" environmentIntensity={0.4} />
          <VillaModel scrollProgress={scrollProgress} />
          {!isMobile && (
            <ContactShadows
              position={[0, 0.02, -8]}
              opacity={0.35}
              scale={32}
              blur={2}
              far={10}
              resolution={256}
              frames={1}
            />
          )}
          <CameraRig scrollProgress={scrollProgress} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
