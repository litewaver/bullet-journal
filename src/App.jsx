
import { useState } from 'react'
import GameScreen from './components/GameScreen'
import MusicScreen from './components/MusicScreen'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('game')

  return (
    <>
      {currentScreen === 'game' ? (
        <GameScreen onOpenMusic={() => setCurrentScreen('music')} />
      ) : (
        <MusicScreen onBack={() => setCurrentScreen('game')} />
      )}
    </>
  )
}

export default App
