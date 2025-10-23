import { Grid3D } from '@/types/game.types'
import { Tetromino, Vector3 } from '@/types/tetromino.types'
import { GRID_SIZE } from '../constants'
import { getTetrominoBlocks } from './tetromino'
import { isGridCellOccupied } from './grid'

/**
 * テトロミノが境界外にあるかチェック
 */
export const isOutOfBounds = (blocks: Vector3[]): boolean => {
  return blocks.some(block => {
    return (
      block.x < 0 ||
      block.x >= GRID_SIZE.WIDTH ||
      block.z < 0 ||
      block.z >= GRID_SIZE.DEPTH ||
      block.y < 0 ||
      block.y >= GRID_SIZE.HEIGHT
    )
  })
}

/**
 * テトロミノがグリッド内の他のブロックと衝突しているかチェック
 */
export const isCollidingWithGrid = (grid: Grid3D, blocks: Vector3[]): boolean => {
  return blocks.some(block => isGridCellOccupied(grid, block))
}

/**
 * テトロミノが有効な位置にあるかチェック（境界 + 衝突）
 */
export const isValidPosition = (grid: Grid3D, tetromino: Tetromino): boolean => {
  const blocks = getTetrominoBlocks(tetromino)

  // 境界外チェック
  if (isOutOfBounds(blocks)) {
    return false
  }

  // グリッドとの衝突チェック
  if (isCollidingWithGrid(grid, blocks)) {
    return false
  }

  return true
}

/**
 * テトロミノを移動できるかチェック
 */
export const canMove = (grid: Grid3D, tetromino: Tetromino, direction: Vector3): boolean => {
  const movedTetromino: Tetromino = {
    ...tetromino,
    position: {
      x: tetromino.position.x + direction.x,
      y: tetromino.position.y + direction.y,
      z: tetromino.position.z + direction.z,
    },
  }

  return isValidPosition(grid, movedTetromino)
}

/**
 * テトロミノを回転できるかチェック
 */
export const canRotate = (grid: Grid3D, rotatedTetromino: Tetromino): boolean => {
  return isValidPosition(grid, rotatedTetromino)
}

/**
 * テトロミノが着地しているかチェック（下に移動できない）
 */
export const hasLanded = (grid: Grid3D, tetromino: Tetromino): boolean => {
  return !canMove(grid, tetromino, { x: 0, y: -1, z: 0 })
}

/**
 * テトロミノのゴースト位置を計算（着地予測）
 */
export const calculateGhostPosition = (grid: Grid3D, tetromino: Tetromino): Vector3 => {
  let ghostY = tetromino.position.y

  // 下に移動できる限り下げる
  while (canMove(grid, { ...tetromino, position: { ...tetromino.position, y: ghostY - 1 } }, { x: 0, y: 0, z: 0 })) {
    ghostY--
  }

  return { ...tetromino.position, y: ghostY }
}
