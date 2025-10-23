import { ScoreRecord } from '@/types/game.types'

const STORAGE_KEYS = {
  HIGH_SCORE: '3d-tetris-high-score',
  RANKINGS: '3d-tetris-rankings',
  SETTINGS: '3d-tetris-settings',
} as const

/**
 * ハイスコアを保存
 */
export const saveHighScore = (score: number): void => {
  try {
    const currentHighScore = getHighScore()
    if (score > currentHighScore) {
      localStorage.setItem(STORAGE_KEYS.HIGH_SCORE, score.toString())
    }
  } catch (error) {
    console.error('Failed to save high score:', error)
  }
}

/**
 * ハイスコアを取得
 */
export const getHighScore = (): number => {
  try {
    const score = localStorage.getItem(STORAGE_KEYS.HIGH_SCORE)
    return score ? parseInt(score, 10) : 0
  } catch (error) {
    console.error('Failed to get high score:', error)
    return 0
  }
}

/**
 * スコアレコードを保存
 */
export const saveScoreRecord = (score: number, level: number, linesCleared: number): void => {
  try {
    const rankings = getRankings()
    const newRecord: ScoreRecord = {
      id: Date.now().toString(),
      score,
      level,
      linesCleared,
      date: new Date().toISOString(),
    }

    rankings.push(newRecord)
    rankings.sort((a, b) => b.score - a.score) // スコアの降順
    const topRankings = rankings.slice(0, 10) // トップ10のみ保存

    localStorage.setItem(STORAGE_KEYS.RANKINGS, JSON.stringify(topRankings))

    // ハイスコアも更新
    saveHighScore(score)
  } catch (error) {
    console.error('Failed to save score record:', error)
  }
}

/**
 * ランキングを取得
 */
export const getRankings = (): ScoreRecord[] => {
  try {
    const rankings = localStorage.getItem(STORAGE_KEYS.RANKINGS)
    return rankings ? JSON.parse(rankings) : []
  } catch (error) {
    console.error('Failed to get rankings:', error)
    return []
  }
}

/**
 * ランキングをクリア
 */
export const clearRankings = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.RANKINGS)
    localStorage.removeItem(STORAGE_KEYS.HIGH_SCORE)
  } catch (error) {
    console.error('Failed to clear rankings:', error)
  }
}

/**
 * 設定を保存
 */
export const saveSettings = (settings: any): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  } catch (error) {
    console.error('Failed to save settings:', error)
  }
}

/**
 * 設定を取得
 */
export const getSettings = (): any | null => {
  try {
    const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    return settings ? JSON.parse(settings) : null
  } catch (error) {
    console.error('Failed to get settings:', error)
    return null
  }
}
