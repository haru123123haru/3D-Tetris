import React from 'react'

interface GameControlsProps {
  onStart: () => void
  onPause: () => void
  onRestart: () => void
  gameStatus: string
}

const buttonStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: 'var(--accent-blue)',
  color: 'var(--text-light)',
  border: 'none',
  borderRadius: '4px',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
  width: '100%',
  marginBottom: '10px',
}

export const GameControls: React.FC<GameControlsProps> = ({ onStart, onPause, onRestart, gameStatus }) => {
  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'var(--bg-blue)',
        borderRadius: '8px',
        minWidth: '200px',
      }}
    >
      <h3 style={{ marginBottom: '15px', color: 'var(--text-light)' }}>Controls</h3>

      {gameStatus === 'idle' && (
        <button style={buttonStyle} onClick={onStart}>
          Start Game
        </button>
      )}

      {gameStatus === 'playing' && (
        <button style={buttonStyle} onClick={onPause}>
          Pause
        </button>
      )}

      {gameStatus === 'paused' && (
        <button style={buttonStyle} onClick={onPause}>
          Resume
        </button>
      )}

      {gameStatus === 'gameOver' && (
        <div style={{ marginBottom: '10px', color: '#f00000', fontWeight: 'bold', fontSize: '18px' }}>
          Game Over!
        </div>
      )}

      {(gameStatus === 'playing' || gameStatus === 'paused' || gameStatus === 'gameOver') && (
        <button style={buttonStyle} onClick={onRestart}>
          Restart
        </button>
      )}

      <div style={{ marginTop: '20px', fontSize: '12px', color: 'var(--text-light)', opacity: 0.7 }}>
        <div style={{ marginBottom: '5px', fontWeight: 'bold' }}>Keyboard:</div>
        <div>← → ↑ ↓ : Move</div>
        <div>A D W S Q E : Rotate</div>
        <div>Space : Hard Drop</div>
        <div>Shift : Hold</div>
        <div>P : Pause</div>
      </div>
    </div>
  )
}
