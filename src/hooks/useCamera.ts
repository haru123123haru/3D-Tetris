import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { Vector3 } from 'three'

export interface CameraOptions {
  autoRotate: boolean
  autoRotateSpeed: number
  distance: number
  target: Vector3
}

export const useCamera = (options: CameraOptions) => {
  const { camera } = useThree()
  const angle = useRef(0)

  useFrame(() => {
    if (options.autoRotate) {
      // 自動回転
      angle.current += options.autoRotateSpeed

      // カメラをターゲットの周りを円形に移動
      const x = options.target.x + Math.cos(angle.current) * options.distance
      const z = options.target.z + Math.sin(angle.current) * options.distance

      camera.position.set(x, options.target.y + options.distance * 0.6, z)
      camera.lookAt(options.target)
    }
  })

  const resetCamera = () => {
    angle.current = 0
    camera.position.set(
      options.target.x + options.distance,
      options.target.y + options.distance * 0.6,
      options.target.z + options.distance
    )
    camera.lookAt(options.target)
  }

  return { resetCamera }
}
