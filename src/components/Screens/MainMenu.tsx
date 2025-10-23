import React from 'react'
import { Canvas } from '@react-three/fiber'
import { DifficultyLevel, DIFFICULTY_CONFIGS } from '@/game/logic/difficulty'

interface MainMenuProps {
  onStartGame: (difficulty: DifficultyLevel) => void
}

const RotatingCube: React.FC = () => {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#00f0f0" wireframe />
    </mesh>
  )
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStartGame }) => {
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<DifficultyLevel>('normal')

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-light)',
      }}
    >
      {/* Background 3D Animation */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.3,
          zIndex: 0,
        }}
      >
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} />
          <RotatingCube />
        </Canvas>
      </div>

      {/* Main Menu Content */}
      <div style={{ zIndex: 1, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '72px',
            fontWeight: 'bold',
            marginBottom: '20px',
            textShadow: '4px 4px 8px rgba(0,0,0,0.5)',
            background: 'linear-gradient(135deg, #ffffff, #606060)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          3D Tetris
        </h1>

        <p style={{ fontSize: '18px', marginBottom: '50px', opacity: 0.8 }}>
          A new dimension of classic gameplay
        </p>

        {/* Difficulty Selection */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Select Difficulty</h2>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            {(Object.keys(DIFFICULTY_CONFIGS) as DifficultyLevel[]).map((level) => {
              const config = DIFFICULTY_CONFIGS[level]
              const isSelected = selectedDifficulty === level

              return (
                <button
                  key={level}
                  onClick={() => setSelectedDifficulty(level)}
                  style={{
                    padding: '20px 30px',
                    backgroundColor: isSelected ? config.color : 'var(--bg-blue)',
                    color: 'var(--text-light)',
                    border: isSelected ? `3px solid ${config.color}` : '3px solid transparent',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    minWidth: '140px',
                    textAlign: 'center',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isSelected ? `0 0 20px ${config.color}` : 'none',
                  }}
                >
                  <div style={{ fontSize: '18px', marginBottom: '8px' }}>{config.name}</div>
                  <div style={{ fontSize: '12px', opacity: 0.8 }}>{config.description}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={() => onStartGame(selectedDifficulty)}
          style={{
            padding: '20px 60px',
            backgroundColor: DIFFICULTY_CONFIGS[selectedDifficulty].color,
            color: 'var(--text-light)',
            border: 'none',
            borderRadius: '12px',
            fontSize: '24px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: `0 8px 16px rgba(0,0,0,0.3)`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.3)'
          }}
        >
          Start Game
        </button>

        {/* Footer */}
        <div style={{ marginTop: '60px', fontSize: '14px', opacity: 0.5 }}>
          <p>Use arrow keys to move • A/D W/S Q/E to rotate • Space to drop</p>
        </div>
      </div>
    </div>
  )
}
