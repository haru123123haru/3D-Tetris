import React from 'react'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Vector3 } from 'three'
import { useCamera } from '@/hooks/useCamera'

interface CameraProps {
  autoRotate?: boolean
  autoRotateSpeed?: number
}

export const Camera: React.FC<CameraProps> = ({ autoRotate = false, autoRotateSpeed = 0.005 }) => {
  const target = new Vector3(0, 0, 0)
  const distance = 25

  useCamera({
    autoRotate,
    autoRotateSpeed,
    distance,
    target,
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[distance, distance * 0.6, distance]} fov={60} />
      {!autoRotate && (
        <OrbitControls
          target={target}
          enableDamping
          dampingFactor={0.05}
          minDistance={15}
          maxDistance={50}
          maxPolarAngle={Math.PI / 2}
        />
      )}
    </>
  )
}
