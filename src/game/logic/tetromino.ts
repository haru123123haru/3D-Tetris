import { Tetromino, TetrominoDefinition, TetrominoShape, TetrominoType, Vector3 } from '@/types/tetromino.types'
import { TETROMINO_COLORS } from '../constants'

/**
 * テトロミノの形状定義
 * 3D配列: [y][z][x]
 */
const TETROMINO_SHAPES: Record<TetrominoType, TetrominoShape> = {
  // I型（縦棒）
  I: [
    [
      [false, false, false, false],
      [true, true, true, true],
      [false, false, false, false],
      [false, false, false, false],
    ],
  ],

  // O型（正方形）
  O: [
    [
      [false, false, false, false],
      [false, true, true, false],
      [false, true, true, false],
      [false, false, false, false],
    ],
  ],

  // T型
  T: [
    [
      [false, false, false],
      [true, true, true],
      [false, true, false],
    ],
  ],

  // S型
  S: [
    [
      [false, false, false],
      [false, true, true],
      [true, true, false],
    ],
  ],

  // Z型
  Z: [
    [
      [false, false, false],
      [true, true, false],
      [false, true, true],
    ],
  ],

  // J型
  J: [
    [
      [false, false, false],
      [true, true, true],
      [false, false, true],
    ],
  ],

  // L型
  L: [
    [
      [false, false, false],
      [true, true, true],
      [true, false, false],
    ],
  ],
}

/**
 * テトロミノ定義データ
 */
export const TETROMINO_DEFINITIONS: TetrominoDefinition[] = [
  { type: 'I', shape: TETROMINO_SHAPES.I, color: TETROMINO_COLORS.I },
  { type: 'O', shape: TETROMINO_SHAPES.O, color: TETROMINO_COLORS.O },
  { type: 'T', shape: TETROMINO_SHAPES.T, color: TETROMINO_COLORS.T },
  { type: 'S', shape: TETROMINO_SHAPES.S, color: TETROMINO_COLORS.S },
  { type: 'Z', shape: TETROMINO_SHAPES.Z, color: TETROMINO_COLORS.Z },
  { type: 'J', shape: TETROMINO_SHAPES.J, color: TETROMINO_COLORS.J },
  { type: 'L', shape: TETROMINO_SHAPES.L, color: TETROMINO_COLORS.L },
]

/**
 * ランダムなテトロミノを生成
 */
export const generateRandomTetromino = (): Tetromino => {
  const definition = TETROMINO_DEFINITIONS[Math.floor(Math.random() * TETROMINO_DEFINITIONS.length)]

  return {
    type: definition.type,
    shape: JSON.parse(JSON.stringify(definition.shape)), // Deep copy
    position: { x: 4, y: 18, z: 4 }, // グリッド上部中央
    rotation: { x: 0, y: 0, z: 0 },
    color: definition.color,
  }
}

/**
 * テトロミノを指定タイプで生成
 */
export const generateTetromino = (type: TetrominoType): Tetromino => {
  const definition = TETROMINO_DEFINITIONS.find(d => d.type === type)!

  return {
    type: definition.type,
    shape: JSON.parse(JSON.stringify(definition.shape)), // Deep copy
    position: { x: 4, y: 18, z: 4 },
    rotation: { x: 0, y: 0, z: 0 },
    color: definition.color,
  }
}

/**
 * 3D配列を90度回転（X軸周り）
 */
const rotateShapeX = (shape: TetrominoShape): TetrominoShape => {
  const height = shape.length
  const depth = shape[0].length
  const width = shape[0][0].length

  const newShape: TetrominoShape = Array(depth).fill(null).map(() =>
    Array(height).fill(null).map(() => Array(width).fill(false))
  )

  for (let y = 0; y < height; y++) {
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        newShape[z][height - 1 - y][x] = shape[y][z][x]
      }
    }
  }

  return newShape
}

/**
 * 3D配列を90度回転（Y軸周り）
 */
const rotateShapeY = (shape: TetrominoShape): TetrominoShape => {
  const height = shape.length
  const depth = shape[0].length
  const width = shape[0][0].length

  const newShape: TetrominoShape = Array(height).fill(null).map(() =>
    Array(width).fill(null).map(() => Array(depth).fill(false))
  )

  for (let y = 0; y < height; y++) {
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        newShape[y][x][depth - 1 - z] = shape[y][z][x]
      }
    }
  }

  return newShape
}

/**
 * 3D配列を90度回転（Z軸周り）
 */
const rotateShapeZ = (shape: TetrominoShape): TetrominoShape => {
  const height = shape.length
  const depth = shape[0].length
  const width = shape[0][0].length

  const newShape: TetrominoShape = Array(height).fill(null).map(() =>
    Array(width).fill(null).map(() => Array(depth).fill(false))
  )

  for (let y = 0; y < height; y++) {
    for (let z = 0; z < depth; z++) {
      for (let x = 0; x < width; x++) {
        newShape[y][width - 1 - x][z] = shape[y][z][x]
      }
    }
  }

  return newShape
}

/**
 * テトロミノを回転（X軸）
 */
export const rotateTetromino = (tetromino: Tetromino, axis: 'x' | 'y' | 'z', clockwise: boolean = true): Tetromino => {
  let newShape = JSON.parse(JSON.stringify(tetromino.shape))

  switch (axis) {
    case 'x':
      newShape = clockwise ? rotateShapeX(newShape) : rotateShapeX(rotateShapeX(rotateShapeX(newShape)))
      break
    case 'y':
      newShape = clockwise ? rotateShapeY(newShape) : rotateShapeY(rotateShapeY(rotateShapeY(newShape)))
      break
    case 'z':
      newShape = clockwise ? rotateShapeZ(newShape) : rotateShapeZ(rotateShapeZ(rotateShapeZ(newShape)))
      break
  }

  return {
    ...tetromino,
    shape: newShape,
  }
}

/**
 * テトロミノの実際の座標リストを取得
 */
export const getTetrominoBlocks = (tetromino: Tetromino): Vector3[] => {
  const blocks: Vector3[] = []
  const shape = tetromino.shape

  for (let y = 0; y < shape.length; y++) {
    for (let z = 0; z < shape[y].length; z++) {
      for (let x = 0; x < shape[y][z].length; x++) {
        if (shape[y][z][x]) {
          blocks.push({
            x: tetromino.position.x + x - Math.floor(shape[y][z].length / 2),
            y: tetromino.position.y + y - Math.floor(shape.length / 2),
            z: tetromino.position.z + z - Math.floor(shape[y].length / 2),
          })
        }
      }
    }
  }

  return blocks
}
