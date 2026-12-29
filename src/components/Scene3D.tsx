import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'
import { CameraRig } from './CameraRig'
import { VillaModel } from './VillaModel'
import { startLoading } from '../lib/assets'

interface Scene3DProps {
  scrollProgress: { current: number }
}

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
const lite = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('lite')

function SceneSetup() {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)

  useEffect(() => {
    startLoading(gl)
    const pmrem = new THREE.PMREMGenerator(gl)
    pmrem.compileEquirectangularShader()
    const rgbe = new RGBELoader()
    let envTexture: THREE.Texture | null = null
    let hdrTexture: THREE.Texture | null = null
    let cancelled = false
    rgbe.load('/hdr/partly-cloudy-1k.hdr', (hdr) => {
      if (cancelled) return
      hdr.mapping = THREE.EquirectangularReflectionMapping
      hdrTexture = hdr
      envTexture = pmrem.fromEquirectangular(hdr).texture
      scene.environment = envTexture
      scene.environmentIntensity = 0.85
      scene.background = hdr
      scene.backgroundIntensity = 0.95
      scene.backgroundBlurriness = 0.4
    })
    return () => {
      cancelled = true
      envTexture?.dispose()
      hdrTexture?.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return null
}

function Lights() {
  return (
    <>
      <directionalLight
        position={[12, 15, 16]}
        intensity={2.4}
        color="#ffe9cf"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />
      <directionalLight position={[-14, 8, -12]} intensity={0.45} color="#b9cbe6" />
      {/* warm interior practicals */}
      <pointLight position={[-5.4, 2.45, 3.4]} intensity={7} color="#ffdcbb" distance={9} decay={2} />
      <pointLight position={[-8.2, 1.5, 4.6]} intensity={4} color="#ffcf9a" distance={4} decay={2} />
      <pointLight position={[3.2, 2.45, 4.6]} intensity={9} color="#ffe0bb" distance={8} decay={2} />
      <pointLight position={[5.4, 2.45, 1.2]} intensity={7} color="#ffe0bb" distance={7} decay={2} />
      <pointLight position={[-5.4, 2.45, -3.2]} intensity={8} color="#ffd6b0" distance={9} decay={2} />
      <pointLight position={[-7.9, 1.4, -5.0]} intensity={4} color="#ffcf9a" distance={4} decay={2} />
      <pointLight position={[0, 2.45, -3.8]} intensity={6} color="#e8f2ff" distance={7} decay={2} />
      <pointLight position={[5.4, 2.45, -3.2]} intensity={8} color="#ffe8c8" distance={9} decay={2} />
      <pointLight position={[0, 2.5, 4.6]} intensity={5} color="#ffe0b8" distance={7} decay={2} />
    </>
  )
}

export function Scene3D({ scrollProgress }: Scene3DProps) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        shadows={lite ? false : 'soft'}
        dpr={lite ? 1 : [1, isMobile ? 1.2 : 1.6]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <PerspectiveCamera makeDefault fov={50} near={0.1} far={220} position={[16, 7.5, 27]} />
        <SceneSetup />
        <Lights />
        <Suspense fallback={null}>
          <VillaModel scrollProgress={scrollProgress} />
        </Suspense>
        {!lite && (
          <ContactShadows
            position={[0, 0.02, 0]}
            opacity={0.45}
            scale={26}
            blur={2.4}
            far={3}
            resolution={512}
            frames={1}
            color="#2a2622"
          />
        )}
        <CameraRig scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  )
}
