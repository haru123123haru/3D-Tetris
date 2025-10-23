import { LINES_PER_LEVEL, MAX_LEVEL, SCORE_VALUES, calculateFallSpeed } from '../constants'

/**
 * 消去したライン数からスコアを計算
 */
export const calculateScore = (linesCleared: number, level: number): number => {
  let baseScore = 0

  switch (linesCleared) {
    case 1:
      baseScore = SCORE_VALUES.SINGLE
      break
    case 2:
      baseScore = SCORE_VALUES.DOUBLE
      break
    case 3:
      baseScore = SCORE_VALUES.TRIPLE
      break
    case 4:
    default:
      baseScore = SCORE_VALUES.TETRIS
      break
  }

  return baseScore * level
}

/**
 * 総消去ライン数からレベルを計算
 */
export const calculateLevel = (totalLinesCleared: number): number => {
  const level = Math.floor(totalLinesCleared / LINES_PER_LEVEL) + 1
  return Math.min(level, MAX_LEVEL)
}

/**
 * レベルから落下速度を計算
 */
export const getFallSpeed = (level: number): number => {
  return calculateFallSpeed(level)
}

/**
 * ボーナス倍率を取得
 */
export const getBonusMultiplier = (linesCleared: number): number => {
  switch (linesCleared) {
    case 1:
      return 1.0
    case 2:
      return 2.5
    case 3:
      return 5.0
    case 4:
    default:
      return 10.0
  }
}
