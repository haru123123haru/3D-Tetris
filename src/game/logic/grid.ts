import { Grid3D } from '@/types/game.types'
import { TetrominoType, Vector3 } from '@/types/tetromino.types'
import { GRID_SIZE } from '../constants'

/**
 * 空のグリッドを初期化
 */
export const createEmptyGrid = (): Grid3D => {
  const grid: Grid3D = []

  for (let y = 0; y < GRID_SIZE.HEIGHT; y++) {
    grid[y] = []
    for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
      grid[y][z] = []
      for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
        grid[y][z][x] = null
      }
    }
  }

  return grid
}

/**
 * グリッドをコピー
 */
export const copyGrid = (grid: Grid3D): Grid3D => {
  return JSON.parse(JSON.stringify(grid))
}

/**
 * グリッドの特定座標が埋まっているか確認
 */
export const isGridCellOccupied = (grid: Grid3D, position: Vector3): boolean => {
  const { x, y, z } = position

  // 範囲外チェック
  if (x < 0 || x >= GRID_SIZE.WIDTH || z < 0 || z >= GRID_SIZE.DEPTH || y < 0 || y >= GRID_SIZE.HEIGHT) {
    return true
  }

  return grid[y][z][x] !== null
}

/**
 * グリッドにブロックを追加
 */
export const addBlocksToGrid = (grid: Grid3D, blocks: Vector3[], type: TetrominoType): Grid3D => {
  const newGrid = copyGrid(grid)

  blocks.forEach(block => {
    const { x, y, z } = block
    if (x >= 0 && x < GRID_SIZE.WIDTH && z >= 0 && z < GRID_SIZE.DEPTH && y >= 0 && y < GRID_SIZE.HEIGHT) {
      newGrid[y][z][x] = type
    }
  })

  return newGrid
}

/**
 * 完成した層を検出
 * @returns 完成した層のY座標配列
 */
export const findCompletedLayers = (grid: Grid3D): number[] => {
  const completedLayers: number[] = []

  for (let y = 0; y < GRID_SIZE.HEIGHT; y++) {
    let isComplete = true

    for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
      for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
        if (grid[y][z][x] === null) {
          isComplete = false
          break
        }
      }
      if (!isComplete) break
    }

    if (isComplete) {
      completedLayers.push(y)
    }
  }

  return completedLayers
}

/**
 * 指定された層を消去し、上の層を下げる
 */
export const clearLayers = (grid: Grid3D, layers: number[]): Grid3D => {
  const newGrid = copyGrid(grid)
  const sortedLayers = [...layers].sort((a, b) => a - b) // 下から順に

  sortedLayers.forEach(layerY => {
    // 指定された層を消去
    for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
      for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
        newGrid[layerY][z][x] = null
      }
    }

    // その層より上のブロックを1つ下げる
    for (let y = layerY; y < GRID_SIZE.HEIGHT - 1; y++) {
      for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
        for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
          newGrid[y][z][x] = newGrid[y + 1][z][x]
        }
      }
    }

    // 最上層を空にする
    for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
      for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
        newGrid[GRID_SIZE.HEIGHT - 1][z][x] = null
      }
    }
  })

  return newGrid
}

/**
 * グリッド内の全ブロック座標を取得
 */
export const getAllBlocks = (grid: Grid3D): { position: Vector3; type: TetrominoType }[] => {
  const blocks: { position: Vector3; type: TetrominoType }[] = []

  for (let y = 0; y < GRID_SIZE.HEIGHT; y++) {
    for (let z = 0; z < GRID_SIZE.DEPTH; z++) {
      for (let x = 0; x < GRID_SIZE.WIDTH; x++) {
        const type = grid[y][z][x]
        if (type !== null) {
          blocks.push({
            position: { x, y, z },
            type,
          })
        }
      }
    }
  }

  return blocks
}
