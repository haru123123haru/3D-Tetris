import React from 'react'
import { Grid3D } from '@/types/game.types'
import { getAllBlocks } from '@/game/logic/grid'
import { TETROMINO_COLORS, GRID_SIZE } from '@/game/constants'

interface PlacedBlocksProps {
  grid: Grid3D
}

export const PlacedBlocks: React.FC<PlacedBlocksProps> = ({ grid }) => {
  const blocks = getAllBlocks(grid)

  return (
    <group>
      {blocks.map((block, index) => (
        <mesh
          key={index}
          position={[
            block.position.x - GRID_SIZE.WIDTH / 2 + 0.5,
            block.position.y - GRID_SIZE.HEIGHT / 2 + 0.5,
            block.position.z - GRID_SIZE.DEPTH / 2 + 0.5,
          ]}
        >
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial color={TETROMINO_COLORS[block.type]} />
        </mesh>
      ))}
    </group>
  )
}
