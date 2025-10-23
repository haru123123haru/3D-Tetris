import React, { useCallback, useState, useEffect } from 'react'
import { GameBoard } from '../Game/GameBoard'
import { GameInfo } from '../UI/GameInfo'
import { GameControls } from '../UI/GameControls'
import { NextPreview } from '../UI/NextPreview'
import { HoldPanel } from '../UI/HoldPanel'
import { ControlsModal } from '../UI/ControlsModal'
import { CameraToggle } from '../UI/CameraToggle'
import { GameOverScreen } from '../UI/GameOverScreen'
import { PauseScreen } from '../UI/PauseScreen'
import { useGameLoop } from '@/hooks/useGameLoop'
import { useControls } from '@/hooks/useControls'
import { DifficultyLevel } from '@/game/logic/difficulty'

interface GameScreenProps {
  difficulty: DifficultyLevel
  onBackToMenu: () => void
}

export const GameScreen: React.FC<GameScreenProps> = ({ difficulty, onBackToMenu }) => {
  const { gameState, move, rotate, drop, hold, start, pause, restart } = useGameLoop()
  const [showControls, setShowControls] = useState(false)
  const [cameraMode, setCameraMode] = useState<'manual' | 'auto'>('manual')

  // ゲーム開始時に自動でスタート
  useEffect(() => {
    if (gameState.gameStatus === 'idle') {
      start()
    }
  }, [])

  // キーボードコールバック
  const controlCallbacks = {
    onMoveLeft: useCallback(() => move({ x: -1, y: 0, z: 0 }), [move]),
    onMoveRight: useCallback(() => move({ x: 1, y: 0, z: 0 }), [move]),
    onMoveForward: useCallback(() => move({ x: 0, y: 0, z: -1 }), [move]),
    onMoveBackward: useCallback(() => move({ x: 0, y: 0, z: 1 }), [move]),
    onRotateX: useCallback(() => rotate('x', true), [rotate]),
    onRotateXReverse: useCallback(() => rotate('x', false), [rotate]),
    onRotateY: useCallback(() => rotate('y', true), [rotate]),
    onRotateYReverse: useCallback(() => rotate('y', false), [rotate]),
    onRotateZ: useCallback(() => rotate('z', true), [rotate]),
    onRotateZReverse: useCallback(() => rotate('z', false), [rotate]),
    onHardDrop: useCallback(() => drop(), [drop]),
    onHold: useCallback(() => hold(), [hold]),
    onPause: useCallback(() => pause(), [pause]),
    onRestart: useCallback(() => restart(), [restart]),
  }

  // キーボード操作を有効化
  useControls(gameState.settings.keyBindings, controlCallbacks, gameState.gameStatus !== 'idle')

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'row',
        backgroundColor: 'var(--bg-dark)',
      }}
    >
      {/* Left Panel */}
      <div
        style={{
          width: '250px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <HoldPanel heldPiece={gameState.heldPiece} canHold={gameState.canHold} />
        <GameInfo gameState={gameState} />
      </div>

      {/* Center - 3D Game */}
      <div style={{ flex: 1, position: 'relative' }}>
        <GameBoard gameState={{ ...gameState, settings: { ...gameState.settings, cameraMode } }} />

        {/* Title Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'var(--text-light)',
            fontSize: '36px',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            pointerEvents: 'none',
          }}
        >
          3D Tetris
        </div>

        {/* Help Button */}
        <button
          onClick={() => setShowControls(true)}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            padding: '10px 20px',
            backgroundColor: 'rgba(15, 52, 96, 0.8)',
            color: 'var(--text-light)',
            border: '2px solid var(--accent-blue)',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 'bold',
            cursor: 'pointer',
            zIndex: 100,
          }}
        >
          ? Controls
        </button>

        {/* Camera Toggle */}
        <CameraToggle cameraMode={cameraMode} onToggle={() => setCameraMode(cameraMode === 'auto' ? 'manual' : 'auto')} />
      </div>

      {/* Controls Modal */}
      <ControlsModal isOpen={showControls} onClose={() => setShowControls(false)} />

      {/* Right Panel */}
      <div
        style={{
          width: '250px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <NextPreview nextPieces={gameState.nextPieces} />
        <GameControls onStart={start} onPause={pause} onRestart={restart} gameStatus={gameState.gameStatus} />
      </div>

      {/* Pause Screen */}
      {gameState.gameStatus === 'paused' && (
        <PauseScreen onResume={pause} onRestart={restart} onMainMenu={onBackToMenu} />
      )}

      {/* Game Over Screen */}
      {gameState.gameStatus === 'gameOver' && (
        <GameOverScreen
          score={gameState.score}
          level={gameState.level}
          linesCleared={gameState.linesCleared}
          onRestart={restart}
          onMainMenu={onBackToMenu}
        />
      )}
    </div>
  )
}
