import { useCallback, useEffect, useReducer, useRef } from 'react'
import { GameState } from '@/types/game.types'
import { Vector3 } from '@/types/tetromino.types'
import {
  createInitialGameState,
  moveTetromino,
  rotateTetro,
  hardDrop,
  holdTetromino,
  startGame,
  pauseGame,
  restartGame,
  updateGame,
} from '@/game/logic/gameState'
import { getFallSpeed } from '@/game/logic/scoring'
import { saveScoreRecord } from '@/utils/storage'

type GameAction =
  | { type: 'MOVE'; payload: Vector3 }
  | { type: 'ROTATE'; payload: { axis: 'x' | 'y' | 'z'; clockwise: boolean } }
  | { type: 'HARD_DROP' }
  | { type: 'HOLD' }
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESTART' }
  | { type: 'UPDATE' }

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'MOVE':
      return moveTetromino(state, action.payload)
    case 'ROTATE':
      return rotateTetro(state, action.payload.axis, action.payload.clockwise)
    case 'HARD_DROP':
      return hardDrop(state)
    case 'HOLD':
      return holdTetromino(state)
    case 'START':
      return startGame(state)
    case 'PAUSE':
      return pauseGame(state)
    case 'RESTART':
      return restartGame(state)
    case 'UPDATE':
      return updateGame(state)
    default:
      return state
  }
}

export const useGameLoop = () => {
  const [gameState, dispatch] = useReducer(gameReducer, null, createInitialGameState)
  const lastUpdateTime = useRef<number>(Date.now())

  // 自動落下処理
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') {
      return
    }

    const fallSpeed = getFallSpeed(gameState.level)

    const interval = setInterval(() => {
      const now = Date.now()
      if (now - lastUpdateTime.current >= fallSpeed) {
        dispatch({ type: 'UPDATE' })
        lastUpdateTime.current = now
      }
    }, 50) // 50msごとにチェック

    return () => clearInterval(interval)
  }, [gameState.gameStatus, gameState.level])

  // ゲームオーバー時にスコアを保存
  useEffect(() => {
    if (gameState.gameStatus === 'gameOver' && gameState.score > 0) {
      saveScoreRecord(gameState.score, gameState.level, gameState.linesCleared)
    }
  }, [gameState.gameStatus, gameState.score, gameState.level, gameState.linesCleared])

  // ゲーム操作関数
  const move = useCallback((direction: Vector3) => {
    dispatch({ type: 'MOVE', payload: direction })
  }, [])

  const rotate = useCallback((axis: 'x' | 'y' | 'z', clockwise: boolean = true) => {
    dispatch({ type: 'ROTATE', payload: { axis, clockwise } })
  }, [])

  const drop = useCallback(() => {
    dispatch({ type: 'HARD_DROP' })
  }, [])

  const hold = useCallback(() => {
    dispatch({ type: 'HOLD' })
  }, [])

  const start = useCallback(() => {
    dispatch({ type: 'START' })
    lastUpdateTime.current = Date.now()
  }, [])

  const pause = useCallback(() => {
    dispatch({ type: 'PAUSE' })
  }, [])

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' })
    lastUpdateTime.current = Date.now()
  }, [])

  return {
    gameState,
    move,
    rotate,
    drop,
    hold,
    start,
    pause,
    restart,
  }
}
