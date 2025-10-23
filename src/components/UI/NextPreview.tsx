import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Tetromino as TetrominoType } from '@/types/tetromino.types'
import { getTetrominoBlocks } from '@/game/logic/tetromino'

interface NextPreviewProps {
  nextPieces: TetrominoType[]
}

const PreviewTetromino: React.FC<{ tetromino: TetrominoType }> = ({ tetromino }) => {
  const blocks = getTetrominoBlocks(tetromino)

  return (
    <group>
      {blocks.map((block, index) => (
        <mesh key={index} position={[block.x - 4, block.y - 18, block.z - 4]}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color={tetromino.color} />
        </mesh>
      ))}
    </group>
  )
}

const PreviewCanvas: React.FC<{ tetromino: TetrominoType }> = ({ tetromino }) => {
  return (
    <Canvas
      style={{ width: '100%', height: '80px', borderRadius: '4px' }}
      camera={{ position: [3, 3, 3], fov: 50 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <PreviewTetromino tetromino={tetromino} />
    </Canvas>
  )
}

export const NextPreview: React.FC<NextPreviewProps> = ({ nextPieces }) => {
  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'var(--bg-blue)',
        borderRadius: '8px',
        color: 'var(--text-light)',
        minWidth: '200px',
      }}
    >
      <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Next</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {nextPieces.slice(0, 3).map((piece, index) => (
          <div
            key={index}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            <PreviewCanvas tetromino={piece} />
          </div>
        ))}
      </div>
    </div>
  )
}
