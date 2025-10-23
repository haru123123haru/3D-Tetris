import React from 'react'

interface PauseScreenProps {
  onResume: () => void
  onRestart: () => void
  onMainMenu: () => void
}

export const PauseScreen: React.FC<PauseScreenProps> = ({ onResume, onRestart, onMainMenu }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1500,
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-blue)',
          borderRadius: '16px',
          padding: '40px',
          maxWidth: '400px',
          width: '90%',
          color: 'var(--text-light)',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        <h1
          style={{
            fontSize: '48px',
            marginBottom: '30px',
            color: '#c0c0c0',
          }}
        >
          Paused
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button
            onClick={onResume}
            style={{
              padding: '15px',
              backgroundColor: '#ffffff',
              color: '#0a0a0a',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(255,255,255,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Resume
          </button>

          <button
            onClick={onRestart}
            style={{
              padding: '15px',
              backgroundColor: 'var(--accent-blue)',
              color: 'var(--text-light)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(15,52,96,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Restart
          </button>

          <button
            onClick={onMainMenu}
            style={{
              padding: '15px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: 'var(--text-light)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Main Menu
          </button>
        </div>

        <div style={{ marginTop: '30px', fontSize: '14px', opacity: 0.6 }}>
          Press P to resume
        </div>
      </div>
    </div>
  )
}
