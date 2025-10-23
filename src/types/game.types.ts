import { Tetromino, TetrominoType } from './tetromino.types'

/**
 * 3Dグリッド
 * Grid3D[y][z][x]
 * null = 空, TetrominoType = そのタイプのブロックで埋まっている
 */
export type Grid3D = (TetrominoType | null)[][][]

/**
 * ゲームの状態
 */
export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameOver'

/**
 * ゲーム設定
 */
export interface GameSettings {
  gridSize: {
    width: number
    depth: number
    height: number
  }
  cameraMode: 'manual' | 'auto'
  autoRotateSpeed: number
  keyBindings: KeyBindings
  volume: {
    bgm: number
    sfx: number
  }
}

/**
 * キーバインディング設定
 */
export interface KeyBindings {
  moveLeft: string
  moveRight: string
  moveForward: string
  moveBackward: string
  rotateX: string
  rotateXReverse: string
  rotateY: string
  rotateYReverse: string
  rotateZ: string
  rotateZReverse: string
  hardDrop: string
  hold: string
  pause: string
  restart: string
}

/**
 * ゲーム状態
 */
export interface GameState {
  grid: Grid3D
  currentPiece: Tetromino | null
  nextPieces: Tetromino[]
  heldPiece: Tetromino | null
  canHold: boolean  // 連続ホールド防止フラグ
  score: number
  level: number
  linesCleared: number
  gameStatus: GameStatus
  settings: GameSettings
}

/**
 * スコア履歴（ランキング用）
 */
export interface ScoreRecord {
  id: string
  score: number
  level: number
  linesCleared: number
  date: string
}
