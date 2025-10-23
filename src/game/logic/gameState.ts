import { GameSettings, GameState } from '@/types/game.types'
import { Tetromino, Vector3 } from '@/types/tetromino.types'
import { AUTO_ROTATE_SPEED, DEFAULT_KEY_BINDINGS, GRID_SIZE, NEXT_PIECES_COUNT } from '../constants'
import { createEmptyGrid, addBlocksToGrid, findCompletedLayers, clearLayers } from './grid'
import { generateRandomTetromino, getTetrominoBlocks, rotateTetromino } from './tetromino'
import { canMove, canRotate, hasLanded, isValidPosition } from './collision'
import { calculateLevel, calculateScore } from './scoring'

/**
 * 初期ゲーム設定を作成
 */
export const createDefaultSettings = (): GameSettings => {
  return {
    gridSize: {
      width: GRID_SIZE.WIDTH,
      depth: GRID_SIZE.DEPTH,
      height: GRID_SIZE.HEIGHT,
    },
    cameraMode: 'manual',
    autoRotateSpeed: AUTO_ROTATE_SPEED,
    keyBindings: { ...DEFAULT_KEY_BINDINGS },
    volume: {
      bgm: 0.5,
      sfx: 0.7,
    },
  }
}

/**
 * 初期ゲーム状態を作成
 */
export const createInitialGameState = (): GameState => {
  const nextPieces: Tetromino[] = []
  for (let i = 0; i < NEXT_PIECES_COUNT; i++) {
    nextPieces.push(generateRandomTetromino())
  }

  return {
    grid: createEmptyGrid(),
    currentPiece: generateRandomTetromino(),
    nextPieces,
    heldPiece: null,
    canHold: true,
    score: 0,
    level: 1,
    linesCleared: 0,
    gameStatus: 'idle',
    settings: createDefaultSettings(),
  }
}

/**
 * テトロミノを移動
 */
export const moveTetromino = (state: GameState, direction: Vector3): GameState => {
  if (!state.currentPiece || state.gameStatus !== 'playing') {
    return state
  }

  if (canMove(state.grid, state.currentPiece, direction)) {
    return {
      ...state,
      currentPiece: {
        ...state.currentPiece,
        position: {
          x: state.currentPiece.position.x + direction.x,
          y: state.currentPiece.position.y + direction.y,
          z: state.currentPiece.position.z + direction.z,
        },
      },
    }
  }

  return state
}

/**
 * テトロミノを回転
 */
export const rotateTetro = (state: GameState, axis: 'x' | 'y' | 'z', clockwise: boolean = true): GameState => {
  if (!state.currentPiece || state.gameStatus !== 'playing') {
    return state
  }

  const rotated = rotateTetromino(state.currentPiece, axis, clockwise)

  if (canRotate(state.grid, rotated)) {
    return {
      ...state,
      currentPiece: rotated,
    }
  }

  return state
}

/**
 * テトロミノをハードドロップ
 */
export const hardDrop = (state: GameState): GameState => {
  if (!state.currentPiece || state.gameStatus !== 'playing') {
    return state
  }

  let droppedPiece = { ...state.currentPiece }

  // 下に移動できる限り下げる
  while (canMove(state.grid, droppedPiece, { x: 0, y: -1, z: 0 })) {
    droppedPiece = {
      ...droppedPiece,
      position: { ...droppedPiece.position, y: droppedPiece.position.y - 1 },
    }
  }

  // ブロックを固定
  return lockTetromino({ ...state, currentPiece: droppedPiece })
}

/**
 * テトロミノを固定してグリッドに追加
 */
export const lockTetromino = (state: GameState): GameState => {
  if (!state.currentPiece) {
    return state
  }

  const blocks = getTetrominoBlocks(state.currentPiece)
  let newGrid = addBlocksToGrid(state.grid, blocks, state.currentPiece.type)

  // 完成した層を検出・消去
  const completedLayers = findCompletedLayers(newGrid)
  if (completedLayers.length > 0) {
    newGrid = clearLayers(newGrid, completedLayers)
  }

  // スコア・レベル計算
  const newLinesCleared = state.linesCleared + completedLayers.length
  const newLevel = calculateLevel(newLinesCleared)
  const scoreGained = completedLayers.length > 0 ? calculateScore(completedLayers.length, state.level) : 0

  // 次のテトロミノを取得
  const nextPiece = state.nextPieces[0]
  const newNextPieces = [...state.nextPieces.slice(1), generateRandomTetromino()]

  // ゲームオーバー判定
  if (!isValidPosition(newGrid, nextPiece)) {
    return {
      ...state,
      grid: newGrid,
      currentPiece: nextPiece,
      gameStatus: 'gameOver',
    }
  }

  return {
    ...state,
    grid: newGrid,
    currentPiece: nextPiece,
    nextPieces: newNextPieces,
    canHold: true, // ホールド可能に戻す
    score: state.score + scoreGained,
    level: newLevel,
    linesCleared: newLinesCleared,
  }
}

/**
 * テトロミノをホールド
 */
export const holdTetromino = (state: GameState): GameState => {
  if (!state.currentPiece || !state.canHold || state.gameStatus !== 'playing') {
    return state
  }

  if (state.heldPiece === null) {
    // ホールドが空の場合、次のピースを取得
    const nextPiece = state.nextPieces[0]
    const newNextPieces = [...state.nextPieces.slice(1), generateRandomTetromino()]

    return {
      ...state,
      heldPiece: { ...state.currentPiece, position: { x: 4, y: 18, z: 4 }, rotation: { x: 0, y: 0, z: 0 } },
      currentPiece: nextPiece,
      nextPieces: newNextPieces,
      canHold: false,
    }
  } else {
    // ホールドと現在のピースを交換
    const temp = state.heldPiece
    return {
      ...state,
      heldPiece: { ...state.currentPiece, position: { x: 4, y: 18, z: 4 }, rotation: { x: 0, y: 0, z: 0 } },
      currentPiece: { ...temp, position: { x: 4, y: 18, z: 4 } },
      canHold: false,
    }
  }
}

/**
 * ゲーム開始
 */
export const startGame = (state: GameState): GameState => {
  if (state.gameStatus === 'idle' || state.gameStatus === 'gameOver') {
    return {
      ...createInitialGameState(),
      settings: state.settings, // 設定は保持
      gameStatus: 'playing',
    }
  }
  return state
}

/**
 * ゲーム一時停止
 */
export const pauseGame = (state: GameState): GameState => {
  if (state.gameStatus === 'playing') {
    return { ...state, gameStatus: 'paused' }
  } else if (state.gameStatus === 'paused') {
    return { ...state, gameStatus: 'playing' }
  }
  return state
}

/**
 * ゲームリスタート
 */
export const restartGame = (state: GameState): GameState => {
  return {
    ...createInitialGameState(),
    settings: state.settings,
    gameStatus: 'playing',
  }
}

/**
 * ゲーム更新（自動落下用）
 */
export const updateGame = (state: GameState): GameState => {
  if (state.gameStatus !== 'playing' || !state.currentPiece) {
    return state
  }

  // テトロミノを1マス下に移動
  if (canMove(state.grid, state.currentPiece, { x: 0, y: -1, z: 0 })) {
    return moveTetromino(state, { x: 0, y: -1, z: 0 })
  } else {
    // 着地した場合、固定
    return lockTetromino(state)
  }
}
