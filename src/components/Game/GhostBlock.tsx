import React from 'react'
import { Tetromino as TetrominoType } from '@/types/tetromino.types'
import { Grid3D } from '@/types/game.types'
import { calculateGhostPosition } from '@/game/logic/collision'
import { Tetromino } from './Tetromino'

interface GhostBlockProps {
  tetromino: TetrominoType
  grid: Grid3D
}

export const GhostBlock: React.FC<GhostBlockProps> = ({ tetromino, grid }) => {
  const ghostPosition = calculateGhostPosition(grid, tetromino)

  // ゴーストブロックが現在のブロックと同じ位置なら表示しない
  if (ghostPosition.y === tetromino.position.y) {
    return null
  }

  const ghostTetromino: TetrominoType = {
    ...tetromino,
    position: ghostPosition,
  }

  return <Tetromino tetromino={ghostTetromino} opacity={0.3} />
}
