import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Tetromino as TetrominoType } from '@/types/tetromino.types'
import { getTetrominoBlocks } from '@/game/logic/tetromino'

interface HoldPanelProps {
  heldPiece: TetrominoType | null
  canHold: boolean
}

const HoldTetromino: React.FC<{ tetromino: TetrominoType }> = ({ tetromino }) => {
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

export const HoldPanel: React.FC<HoldPanelProps> = ({ heldPiece, canHold }) => {
  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'var(--bg-blue)',
        borderRadius: '8px',
        color: 'var(--text-light)',
        minWidth: '200px',
        opacity: canHold ? 1 : 0.5,
      }}
    >
      <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Hold</h3>

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px',
          overflow: 'hidden',
          height: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {heldPiece ? (
          <Canvas style={{ width: '100%', height: '100%' }} camera={{ position: [3, 3, 3], fov: 50 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} />
            <HoldTetromino tetromino={heldPiece} />
          </Canvas>
        ) : (
          <div style={{ fontSize: '12px', opacity: 0.5 }}>Empty</div>
        )}
      </div>

      {!canHold && (
        <div style={{ marginTop: '10px', fontSize: '11px', opacity: 0.7, textAlign: 'center' }}>
          Already used
        </div>
      )}
    </div>
  )
}
