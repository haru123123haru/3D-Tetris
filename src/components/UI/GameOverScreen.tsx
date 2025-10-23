import React, { useEffect, useState } from 'react'
import { getHighScore, getRankings } from '@/utils/storage'

interface GameOverScreenProps {
  score: number
  level: number
  linesCleared: number
  onRestart: () => void
  onMainMenu: () => void
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, level, linesCleared, onRestart, onMainMenu }) => {
  const [highScore, setHighScore] = useState(0)
  const [isNewHighScore, setIsNewHighScore] = useState(false)
  const [rankings, setRankings] = useState<any[]>([])

  useEffect(() => {
    const currentHighScore = getHighScore()
    setHighScore(currentHighScore)
    setIsNewHighScore(score > 0 && score >= currentHighScore)
    setRankings(getRankings().slice(0, 5))
  }, [score])

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-blue)',
          borderRadius: '16px',
          padding: '40px',
          maxWidth: '500px',
          width: '90%',
          color: 'var(--text-light)',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        <h1
          style={{
            fontSize: '48px',
            marginBottom: '20px',
            color: '#808080',
            textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
          }}
        >
          Game Over
        </h1>

        {isNewHighScore && (
          <div
            style={{
              fontSize: '24px',
              color: '#d0d0d0',
              marginBottom: '20px',
              fontWeight: 'bold',
              animation: 'pulse 1.5s infinite',
            }}
          >
            New High Score!
          </div>
        )}

        <div style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ fontSize: '14px', opacity: 0.7 }}>Final Score</div>
            <div className="mono" style={{ fontSize: '42px', fontWeight: 'bold', color: '#ffffff' }}>
              {score.toLocaleString()}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>Level</div>
              <div className="mono" style={{ fontSize: '24px', fontWeight: 'bold' }}>
                {level}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>Lines</div>
              <div className="mono" style={{ fontSize: '24px', fontWeight: 'bold' }}>
                {linesCleared}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>High Score</div>
              <div className="mono" style={{ fontSize: '24px', fontWeight: 'bold', color: '#c0c0c0' }}>
                {highScore.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {rankings.length > 0 && (
          <div
            style={{
              marginBottom: '30px',
              backgroundColor: 'rgba(255,255,255,0.05)',
              padding: '15px',
              borderRadius: '8px',
            }}
          >
            <h3 style={{ fontSize: '16px', marginBottom: '10px', opacity: 0.8 }}>Top 5 Scores</h3>
            <div style={{ fontSize: '12px', textAlign: 'left' }}>
              {rankings.map((record, index) => (
                <div
                  key={record.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '5px 0',
                    borderBottom: index < rankings.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  }}
                >
                  <span>
                    #{index + 1} {record.score === score && '👈'}
                  </span>
                  <span className="mono">{record.score.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={onRestart}
            style={{
              flex: 1,
              padding: '15px',
              backgroundColor: '#00f0f0',
              color: '#1a1a2e',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
          <button
            onClick={onMainMenu}
            style={{
              flex: 1,
              padding: '15px',
              backgroundColor: 'var(--accent-blue)',
              color: 'var(--text-light)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Main Menu
          </button>
        </div>
      </div>
    </div>
  )
}
