import React from 'react'
import { Canvas } from '@react-three/fiber'
import { GameState } from '@/types/game.types'
import { Grid } from './Grid'
import { Tetromino } from './Tetromino'
import { PlacedBlocks } from './PlacedBlocks'
import { GhostBlock } from './GhostBlock'
import { Lighting } from './Lighting'
import { Camera } from './Camera'

interface GameBoardProps {
  gameState: GameState
}

export const GameBoard: React.FC<GameBoardProps> = ({ gameState }) => {
  const autoRotate = gameState.settings.cameraMode === 'auto'

  return (
    <Canvas
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #0f3460 0%, #1a1a2e 100%)',
      }}
    >
      <Camera autoRotate={autoRotate} autoRotateSpeed={gameState.settings.autoRotateSpeed} />
      <Lighting />
      <Grid />
      <PlacedBlocks grid={gameState.grid} />
      {gameState.currentPiece && (
        <>
          <GhostBlock tetromino={gameState.currentPiece} grid={gameState.grid} />
          <Tetromino tetromino={gameState.currentPiece} />
        </>
      )}
    </Canvas>
  )
}
