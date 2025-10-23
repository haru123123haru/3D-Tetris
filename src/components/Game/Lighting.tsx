import React from 'react'

export const Lighting: React.FC = () => {
  return (
    <>
      {/* 環境光 */}
      <ambientLight intensity={0.5} />

      {/* 指向性ライト */}
      <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
      <directionalLight position={[-10, 10, -10]} intensity={0.5} />

      {/* ポイントライト（アクセント） */}
      <pointLight position={[0, 10, 0]} intensity={0.3} />
    </>
  )
}
