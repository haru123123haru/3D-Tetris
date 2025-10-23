import React from 'react'

interface ControlsModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ControlsModal: React.FC<ControlsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-blue)',
          borderRadius: '12px',
          padding: '30px',
          maxWidth: '600px',
          color: 'var(--text-light)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ marginBottom: '20px', fontSize: '28px' }}>Controls</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#00f0f0' }}>Movement</h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div><strong>← →</strong> : Move Left/Right</div>
              <div><strong>↑ ↓</strong> : Move Forward/Backward</div>
              <div><strong>Space</strong> : Hard Drop</div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#a000f0' }}>Rotation</h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div><strong>A / D</strong> : Rotate X-axis</div>
              <div><strong>W / S</strong> : Rotate Y-axis</div>
              <div><strong>Q / E</strong> : Rotate Z-axis</div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#f0a000' }}>Game Control</h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div><strong>Shift</strong> : Hold Piece</div>
              <div><strong>P</strong> : Pause</div>
              <div><strong>R</strong> : Restart</div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#00f000' }}>Camera</h3>
            <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
              <div><strong>Drag</strong> : Rotate View</div>
              <div><strong>Scroll</strong> : Zoom In/Out</div>
              <div><strong>Double Click</strong> : Reset</div>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: '30px',
            padding: '12px 30px',
            backgroundColor: 'var(--accent-blue)',
            color: 'var(--text-light)',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}
