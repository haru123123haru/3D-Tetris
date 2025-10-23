import React from 'react'

interface CameraToggleProps {
  cameraMode: 'manual' | 'auto'
  onToggle: () => void
}

export const CameraToggle: React.FC<CameraToggleProps> = ({ cameraMode, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        padding: '12px 20px',
        backgroundColor: cameraMode === 'auto' ? '#ffffff' : 'var(--accent-blue)',
        color: cameraMode === 'auto' ? '#0a0a0a' : 'var(--text-light)',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        transition: 'all 0.3s ease',
        zIndex: 100,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)'
      }}
    >
      {cameraMode === 'auto' ? '🎥 Auto Camera' : '🎮 Manual Camera'}
    </button>
  )
}
