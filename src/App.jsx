import { useState } from 'react'
import GameScreen from './components/GameScreen'
import MusicScreen from './components/MusicScreen'
import CalendarScreen from './components/CalendarScreen'
import Notepad from './components/Notepad/Notepad'
import ReadingRoom from './components/ReadingRoom'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('game')

  return (
    <>
      {currentScreen === 'game' && (
        <GameScreen
          onOpenMusic={() => setCurrentScreen('music')}
          onOpenCalendar={() => setCurrentScreen('calendar')}
          onOpenNotepad={() => setCurrentScreen('notepad')}
          onOpenReadingRoom={() => setCurrentScreen('readingRoom')}
        />
      )}

      {currentScreen === 'music' && (
        <MusicScreen onBack={() => setCurrentScreen('game')} />
      )}

      {currentScreen === 'calendar' && (
        <CalendarScreen onBack={() => setCurrentScreen('game')} />
      )}

      {/* ADD THE NOTEPAD SECTION RIGHT HERE */}
      {currentScreen === 'notepad' && (
        <Notepad
          onBack={() => setCurrentScreen('game')}
        />
      )}
      {currentScreen === 'readingRoom' && (
        <ReadingRoom
          onBack={() => setCurrentScreen('game')}
        />
      )}
    </>
  )
}

export default App