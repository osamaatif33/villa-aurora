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

  // entrance hall
  { progress: 0.15, position: [0, 1.7, 8.4], lookAt: [0, 1.6, 4], fov: 50 },
  { progress: 0.2, position: [0, 1.62, 5.4], lookAt: [0, 1.5, 0.5], fov: 52 },

  // living room: sofa, coffee table, armchair, TV wall
  { progress: 0.26, position: [-1.6, 1.62, 4.6], lookAt: [-5.0, 1.25, 3.4], fov: 54 },
  { progress: 0.31, position: [-2.2, 1.66, 2.3], lookAt: [-6.3, 1.08, 4.7], fov: 55 },
  { progress: 0.37, position: [-6.6, 1.62, 4.7], lookAt: [-5.2, 1.0, 0.9], fov: 50 },

  // kitchen
  { progress: 0.43, position: [-3.0, 1.62, 3.6], lookAt: [1.6, 1.45, 4.8], fov: 52 },
  { progress: 0.49, position: [2.6, 1.62, 4.5], lookAt: [6.4, 1.15, 5.4], fov: 52 },
  { progress: 0.55, position: [4.6, 1.62, 3.5], lookAt: [7.0, 1.1, 5.5], fov: 52 },

  // dining
  { progress: 0.61, position: [6.6, 1.62, 2.3], lookAt: [4.3, 1.05, 1.1], fov: 50 },

  // bedroom
  { progress: 0.67, position: [2.4, 1.62, 1.4], lookAt: [-2.6, 1.45, -1.0], fov: 52 },
  { progress: 0.72, position: [-3.0, 1.62, -1.4], lookAt: [-5.6, 1.1, -4.4], fov: 52 },
  { progress: 0.77, position: [-6.6, 1.62, -2.6], lookAt: [-4.6, 1.0, -5.4], fov: 50 },

  // bathroom
  { progress: 0.82, position: [-0.7, 1.62, -2.5], lookAt: [0.5, 1.1, -5.0], fov: 52 },
  { progress: 0.86, position: [1.05, 1.62, -2.95], lookAt: [-1.3, 1.05, -4.7], fov: 52 },

  // office
  { progress: 0.91, position: [2.9, 1.62, -1.5], lookAt: [5.6, 1.15, -4.9], fov: 52 },
  { progress: 0.95, position: [4.8, 1.62, -3.4], lookAt: [6.2, 1.0, -5.6], fov: 50 },

  // overview
  { progress: 1.0, position: [17, 13, 19], lookAt: [0, 0.4, 1], fov: 42 },
]
