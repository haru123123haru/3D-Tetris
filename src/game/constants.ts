import { KeyBindings } from '@/types/game.types'

/**
 * グリッドサイズ
 */
export const GRID_SIZE = {
  WIDTH: 10,
  DEPTH: 10,
  HEIGHT: 20,
} as const

/**
 * テトロミノの色（モノクロ）
 */
export const TETROMINO_COLORS = {
  I: '#f0f0f0', // 明るいグレー
  O: '#d0d0d0', // グレー
  T: '#b0b0b0', // 中間グレー
  S: '#909090', // ミディアムグレー
  Z: '#707070', // ダークグレー
  J: '#505050', // より暗いグレー
  L: '#303030', // 非常に暗いグレー
} as const

/**
 * 初期落下速度（ミリ秒）
 */
export const INITIAL_FALL_SPEED = 1000

/**
 * スコア値
 */
export const SCORE_VALUES = {
  SINGLE: 100,
  DOUBLE: 250,
  TRIPLE: 500,
  TETRIS: 1000,
} as const

/**
 * レベルアップに必要なライン数
 */
export const LINES_PER_LEVEL = 10

/**
 * 最大レベル
 */
export const MAX_LEVEL = 15

/**
 * レベルごとの落下速度計算
 * @param level 現在のレベル
 * @returns 落下速度（ミリ秒）
 */
export const calculateFallSpeed = (level: number): number => {
  return Math.max(100, 1000 - (level - 1) * 60)
}

/**
 * デフォルトキーバインディング
 */
export const DEFAULT_KEY_BINDINGS: KeyBindings = {
  moveLeft: 'ArrowLeft',
  moveRight: 'ArrowRight',
  moveForward: 'ArrowUp',
  moveBackward: 'ArrowDown',
  rotateX: 'a',
  rotateXReverse: 'd',
  rotateY: 'w',
  rotateYReverse: 's',
  rotateZ: 'q',
  rotateZReverse: 'e',
  hardDrop: ' ', // Space
  hold: 'Shift',
  pause: 'p',
  restart: 'r',
}

/**
 * 次のテトロミノプレビュー数
 */
export const NEXT_PIECES_COUNT = 3

/**
 * カメラ自動回転速度（ラジアン/フレーム）
 */
export const AUTO_ROTATE_SPEED = 0.005
