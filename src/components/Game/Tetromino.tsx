import React from 'react'
import { Tetromino as TetrominoType } from '@/types/tetromino.types'
import { getTetrominoBlocks } from '@/game/logic/tetromino'
import { GRID_SIZE } from '@/game/constants'

interface TetrominoProps {
  tetromino: TetrominoType
  opacity?: number
}

export const Tetromino: React.FC<TetrominoProps> = ({ tetromino, opacity = 1 }) => {
  const blocks = getTetrominoBlocks(tetromino)

  return (
    <group>
      {blocks.map((block, index) => (
        <mesh
          key={index}
          position={[
            block.x - GRID_SIZE.WIDTH / 2 + 0.5,
            block.y - GRID_SIZE.HEIGHT / 2 + 0.5,
            block.z - GRID_SIZE.DEPTH / 2 + 0.5,
          ]}
        >
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial
            color={tetromino.color}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  )
}
