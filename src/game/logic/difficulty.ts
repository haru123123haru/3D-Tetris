/**
 * 難易度レベル
 */
export type DifficultyLevel = 'easy' | 'normal' | 'hard' | 'expert'

/**
 * 難易度設定
 */
export interface DifficultyConfig {
  level: DifficultyLevel
  name: string
  description: string
  gridSize: {
    width: number
    depth: number
    height: number
  }
  initialFallSpeed: number
  speedMultiplier: number
  showGhostBlock: boolean
  color: string
}

/**
 * 難易度設定データ
 */
export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  easy: {
    level: 'easy',
    name: 'Easy',
    description: 'Slower speed, helpful guides',
    gridSize: {
      width: 8,
      depth: 8,
      height: 16,
    },
    initialFallSpeed: 1200,
    speedMultiplier: 0.9,
    showGhostBlock: true,
    color: '#303030',
  },
  normal: {
    level: 'normal',
    name: 'Normal',
    description: 'Standard experience',
    gridSize: {
      width: 10,
      depth: 10,
      height: 20,
    },
    initialFallSpeed: 1000,
    speedMultiplier: 0.94,
    showGhostBlock: true,
    color: '#303030',
  },
  hard: {
    level: 'hard',
    name: 'Hard',
    description: 'Faster speed, dimmed ghost',
    gridSize: {
      width: 10,
      depth: 10,
      height: 25,
    },
    initialFallSpeed: 800,
    speedMultiplier: 0.96,
    showGhostBlock: true,
    color: '#303030',
  },
  expert: {
    level: 'expert',
    name: 'Expert',
    description: 'Maximum challenge',
    gridSize: {
      width: 12,
      depth: 12,
      height: 30,
    },
    initialFallSpeed: 600,
    speedMultiplier: 0.98,
    showGhostBlock: false,
    color: '#303030',
  },
}

/**
 * 難易度設定を取得
 */
export const getDifficultyConfig = (level: DifficultyLevel): DifficultyConfig => {
  return DIFFICULTY_CONFIGS[level]
}

/**
 * 難易度に応じた落下速度を計算
 */
export const calculateDifficultyFallSpeed = (level: DifficultyLevel, gameLevel: number): number => {
  const config = getDifficultyConfig(level)
  return Math.max(100, config.initialFallSpeed * Math.pow(config.speedMultiplier, gameLevel - 1))
}
