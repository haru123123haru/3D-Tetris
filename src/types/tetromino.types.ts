/**
 * テトロミノの種類
 */
export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

/**
 * 3D座標を表すベクトル
 */
export interface Vector3 {
  x: number
  y: number
  z: number
}

/**
 * テトロミノの3D形状
 * boolean[y][z][x] の配列
 * true = ブロックあり, false = ブロックなし
 */
export type TetrominoShape = boolean[][][]

/**
 * テトロミノオブジェクト
 */
export interface Tetromino {
  type: TetrominoType
  shape: TetrominoShape
  position: Vector3
  rotation: Vector3  // 回転角度（度数法）
  color: string
}

/**
 * テトロミノの定義データ
 */
export interface TetrominoDefinition {
  type: TetrominoType
  shape: TetrominoShape
  color: string
}
