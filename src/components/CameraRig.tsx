import { useRef, useMemo, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { cameraPath } from '../data/tourConfig'

interface CameraRigProps {
  scrollProgress: { current: number }
}

export function CameraRig({ scrollProgress }: CameraRigProps) {
  const { camera, invalidate } = useThree()
  const currentPos = useRef(new THREE.Vector3())
  const currentLook = useRef(new THREE.Vector3())
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())
  const tempVec = useRef(new THREE.Vector3())

  const { posCurve, lookCurve, fovStops } = useMemo(() => {
    const posPoints = cameraPath.map((k) => new THREE.Vector3(...k.position))
    const lookPoints = cameraPath.map((k) => new THREE.Vector3(...k.lookAt))
    const posCurve = new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.5)
    const lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.5)
    const fovStops = cameraPath.map((k) => ({ p: k.progress, fov: k.fov }))
    return { posCurve, lookCurve, fovStops }
  }, [])

  const progressToT = (progress: number): number => {
    const keys = cameraPath
    if (progress <= keys[0].progress) return 0
    if (progress >= keys[keys.length - 1].progress) return 1
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i]
      const b = keys[i + 1]
      if (progress >= a.progress && progress <= b.progress) {
        const local = (progress - a.progress) / (b.progress - a.progress)
        return (i + local) / (keys.length - 1)
      }
    }
    return 1
  }

  const getFov = (progress: number): number => {
    const stops = fovStops
    if (progress <= stops[0].p) return stops[0].fov
    if (progress >= stops[stops.length - 1].p) return stops[stops.length - 1].fov
    for (let i = 0; i < stops.length - 1; i++) {
      if (progress >= stops[i].p && progress <= stops[i + 1].p) {
        const t = (progress - stops[i].p) / (stops[i + 1].p - stops[i].p)
        return THREE.MathUtils.lerp(stops[i].fov, stops[i + 1].fov, t)
      }
    }
    return 45
  }

  useEffect(() => {
    const first = cameraPath[0]
    currentPos.current.set(...first.position)
    currentLook.current.set(...first.lookAt)
    camera.position.copy(currentPos.current)
    camera.lookAt(currentLook.current)
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = first.fov
      camera.updateProjectionMatrix()
    }
  }, [camera])

  useFrame((_, delta) => {
    const p = scrollProgress.current
    const t = progressToT(p)

    posCurve.getPoint(t, targetPos.current)
    lookCurve.getPoint(t, targetLook.current)

    const dampFactor = 4
    currentPos.current.x = THREE.MathUtils.damp(currentPos.current.x, targetPos.current.x, dampFactor, delta)
    currentPos.current.y = THREE.MathUtils.damp(currentPos.current.y, targetPos.current.y, dampFactor, delta)
    currentPos.current.z = THREE.MathUtils.damp(currentPos.current.z, targetPos.current.z, dampFactor, delta)

    currentLook.current.x = THREE.MathUtils.damp(currentLook.current.x, targetLook.current.x, dampFactor, delta)
    currentLook.current.y = THREE.MathUtils.damp(currentLook.current.y, targetLook.current.y, dampFactor, delta)
    currentLook.current.z = THREE.MathUtils.damp(currentLook.current.z, targetLook.current.z, dampFactor, delta)

    camera.position.copy(currentPos.current)
    tempVec.current.copy(currentLook.current)
    camera.lookAt(tempVec.current)

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = getFov(p)
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, dampFactor, delta)
      camera.updateProjectionMatrix()
    }

    invalidate()
  })

  return null
}
