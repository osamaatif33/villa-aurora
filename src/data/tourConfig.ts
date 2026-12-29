import { rooms, stages } from './villa'

export { rooms, stages }

export interface CameraKeyframe {
  progress: number
  position: [number, number, number]
  lookAt: [number, number, number]
  fov: number
}

export const cameraPath: CameraKeyframe[] = [
  // facade approach
  { progress: 0.0, position: [16, 7.5, 27], lookAt: [0, 2.4, 5], fov: 42 },
  { progress: 0.05, position: [8, 5.2, 20], lookAt: [0, 2.2, 5.5], fov: 44 },
  { progress: 0.1, position: [1.5, 2.6, 13], lookAt: [0, 1.9, 6], fov: 46 },

  // entrance
  { progress: 0.15, position: [0, 1.68, 7.6], lookAt: [0, 1.6, 3], fov: 50 },
  { progress: 0.2, position: [0, 1.62, 5.0], lookAt: [0, 1.55, 0.5], fov: 52 },

  // living room
  { progress: 0.26, position: [-0.9, 1.6, 4.2], lookAt: [-4.8, 1.35, 3.6], fov: 54 },
  { progress: 0.32, position: [-3.8, 1.6, 4.7], lookAt: [-6.3, 1.1, 3.4], fov: 52 },
  { progress: 0.38, position: [-6.1, 1.6, 4.3], lookAt: [-5.6, 1.05, 0.6], fov: 50 },

  // kitchen
  { progress: 0.44, position: [-3.9, 1.6, 3.0], lookAt: [0.8, 1.5, 4.6], fov: 52 },
  { progress: 0.5, position: [0.4, 1.6, 4.4], lookAt: [5.6, 1.45, 5.4], fov: 52 },
  { progress: 0.56, position: [3.6, 1.6, 4.3], lookAt: [6.8, 1.15, 5.6], fov: 52 },

  // dining
  { progress: 0.62, position: [5.4, 1.6, 2.3], lookAt: [5.4, 1.05, 1.1], fov: 50 },

  // bedroom
  { progress: 0.68, position: [3.2, 1.6, 1.0], lookAt: [-2.2, 1.45, -1.2], fov: 52 },
  { progress: 0.74, position: [-3.2, 1.6, -1.4], lookAt: [-5.4, 1.15, -4.6], fov: 52 },
  { progress: 0.79, position: [-5.4, 1.6, -2.5], lookAt: [-5.4, 0.95, -5.4], fov: 50 },

  // bathroom
  { progress: 0.84, position: [-1.2, 1.6, -2.7], lookAt: [0.4, 1.15, -5.2], fov: 52 },
  { progress: 0.88, position: [0.2, 1.6, -3.4], lookAt: [1.0, 1.05, -5.4], fov: 50 },

  // office
  { progress: 0.92, position: [2.6, 1.6, -1.7], lookAt: [5.4, 1.2, -5.2], fov: 52 },
  { progress: 0.96, position: [4.6, 1.6, -3.7], lookAt: [5.7, 0.95, -5.6], fov: 50 },

  // overview
  { progress: 1.0, position: [17, 13, 19], lookAt: [0, 0.4, 1], fov: 42 },
]
