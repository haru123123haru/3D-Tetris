import React, { useEffect, useState } from 'react'
import { GameState } from '@/types/game.types'
import { getHighScore } from '@/utils/storage'

interface GameInfoProps {
  gameState: GameState
}

export const GameInfo: React.FC<GameInfoProps> = ({ gameState }) => {
  const [highScore, setHighScore] = useState(0)

  useEffect(() => {
    setHighScore(getHighScore())
  }, [gameState.score])

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'var(--bg-blue)',
        borderRadius: '8px',
        color: 'var(--text-light)',
        minWidth: '200px',
      }}
    >
      <h2 style={{ marginBottom: '20px', fontSize: '24px' }}>Game Info</h2>

      <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '14px', opacity: 0.7 }}>Score</div>
        <div className="mono" style={{ fontSize: '28px', fontWeight: 'bold' }}>
          {gameState.score.toLocaleString()}
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '14px', opacity: 0.7 }}>High Score</div>
        <div className="mono" style={{ fontSize: '20px', fontWeight: 'bold', color: '#c0c0c0' }}>
          {highScore.toLocaleString()}
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '14px', opacity: 0.7 }}>Level</div>
        <div className="mono" style={{ fontSize: '24px', fontWeight: 'bold' }}>
          {gameState.level}
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '14px', opacity: 0.7 }}>Lines</div>
        <div className="mono" style={{ fontSize: '24px', fontWeight: 'bold' }}>
          {gameState.linesCleared}
        </div>
      </div>

      <div style={{ marginTop: '20px', fontSize: '12px', opacity: 0.5 }}>
        <div>Status: {gameState.gameStatus}</div>
      </div>
    </div>
  )
}
