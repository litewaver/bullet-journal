
import { useState } from 'react'
import GameScreen from './components/GameScreen'
import MusicScreen from './components/MusicScreen'
import CalendarScreen from './components/CalendarScreen'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('game')

 
return (
  <>
    {currentScreen === 'game' && (
      <GameScreen
        onOpenMusic={() => setCurrentScreen('music')}
        onOpenCalendar={() => setCurrentScreen('calendar')}
      />
    )}

    {currentScreen === 'music' && (
      <MusicScreen
        onBack={() => setCurrentScreen('game')}
      />
    )}

    {currentScreen === 'calendar' && (
      <CalendarScreen
        onBack={() => setCurrentScreen('game')}
      />
    )}
  </>
)
}

export default App
