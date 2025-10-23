import React, { useState } from 'react'
import { GameScreen } from './components/Screens/GameScreen'
import { MainMenu } from './components/Screens/MainMenu'
import { DifficultyLevel } from './game/logic/difficulty'

type AppScreen = 'menu' | 'game'

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('menu')
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('normal')

  const handleStartGame = (difficulty: DifficultyLevel) => {
    setSelectedDifficulty(difficulty)
    setCurrentScreen('game')
  }

  const handleBackToMenu = () => {
    setCurrentScreen('menu')
  }

  return (
    <>
      {currentScreen === 'menu' && <MainMenu onStartGame={handleStartGame} />}
      {currentScreen === 'game' && (
        <GameScreen difficulty={selectedDifficulty} onBackToMenu={handleBackToMenu} />
      )}
    </>
  )
}

export default App
