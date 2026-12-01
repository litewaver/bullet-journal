
import { useState } from 'react'
function GameScreen({ onOpenMusic }) {
  const [selectedMenu, setSelectedMenu] = useState(0)
   return (

    <main className="game-screen">
      <header className="game-header">
        <span>BULLET JOURNAL</span>
        <span>PLAYER 001</span>
        
      </header>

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


<nav className="game-menu">
  {['CONTINUE', 'NEW GAME', 'MISSION BOARD', 'COLLECTION', 'MUSIC ROOM'].map((item, index) => (
    <button
      key={item}
      className={`menu-option ${selectedMenu === index ? 'selected' : ''}`}
      onMouseEnter={() => setSelectedMenu(index)}
      onFocus={() => setSelectedMenu(index)}
      onClick={() => {
  setSelectedMenu(index)

  if (item === 'MUSIC ROOM') {
    onOpenMusic()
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

