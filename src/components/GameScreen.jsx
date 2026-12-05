
import { useState } from 'react'
import CurrentDate from './CurrentDate'
import StreakCounter from './StreakCounter'
function GameScreen({
  onOpenMusic,
  onOpenCalendar,
  onOpenNotepad,
  onOpenReadingRoom,
  onOpenStreakCounter,
  onOpenMoodTracker
}) {
  const [selectedMenu, setSelectedMenu] = useState(0)

  return (

    <main className="game-screen">
      <header className="game-header">
        <span>BULLET JOURNAL</span>
        <span>PLAYER 001</span>

      </header>
      <div className="floating-streak">
        <StreakCounter />
      </div>

<section className="game-title">
  <p className="game-subtitle">WELCOME TO:</p>

  <h1>AFTER HOURS</h1>

<p className="game-tagline">
  <a
    href="https://litewaver.github.io"
    target="_blank"
    rel="noopener noreferrer"
    className="game-author"
  >
    VYKTORYA JOSEPH
  </a>

  <span className="game-description">
    The mind of this Tampa hacker &amp; developer awaits here...
  </span>
</p>
</section>

<CurrentDate />

<nav className="game-menu">
  {['CONTINUE', 'NEW GAME', 'NOTEPAD', 'CALENDAR', 'MUSIC ROOM', 'READING ROOM', 'STREAK COUNTER', 'MOOD TRACKER'].map((item, index) => (
    <button
      key={item}
      className={`menu-option ${selectedMenu === index ? 'selected' : ''}`}
      onMouseEnter={() => setSelectedMenu(index)}
      onFocus={() => setSelectedMenu(index)}
      onClick={() => {
  setSelectedMenu(index)

  if (item === 'MUSIC ROOM' || item === 'CALENDAR' || item === 'NOTEPAD' || item === 'READING ROOM' || item === 'STREAK COUNTER' || item === 'MOOD TRACKER') {
    if (item === 'MUSIC ROOM') {
      onOpenMusic()
    } else if (item === 'CALENDAR') {
      onOpenCalendar()
    } else if (item === 'NOTEPAD') {
      onOpenNotepad()
    } else if (item === 'READING ROOM') {
      onOpenReadingRoom()
    } else if (item === 'STREAK COUNTER') {
         onOpenStreakCounter()
    } else if (item === 'MOOD TRACKER') {
         onOpenMoodTracker()

   }

  }
}}
    >
      <span className="menu-number">
        0{index + 1}
      </span>

      <span>{item}</span>

      {selectedMenu === index && (
        <span className="menu-arrow">▶</span>
      )}
    </button>
  ))}
</nav>

      <footer className="game-footer">
        <span>Victoria Joseph // EST. 2026</span>
        <span>RANK: D</span>
      </footer>
    </main>
  )
}

export default GameScreen

