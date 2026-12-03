
import { useState, useEffect } from "react";
import '../styles.css/ReadingRoom.css'
import CurrentDate from './CurrentDate'

function ReadingRoom() {


  return (
    <main className="reading-room">

      <header className="reading-header">
        <div>
          <p className="reading-eyebrow">
            AFTER HOURS LIBRARY 
          </p>
           <CurrentDate />
          <h1>Reading Room</h1>

          <p className="reading-description">
            Your personal reading collection.
          </p>
        </div>

        <div className="reading-header-icon">
          <span>📚</span>
        </div>
      </header>

      <section className="reading-stats">

        <article className="reading-stat-card">
          <span>Currently Reading</span>
          <strong>0</strong>
        </article>

        <article className="reading-stat-card">
          <span>Completed</span>
          <strong>0</strong>
        </article>

        <article className="reading-stat-card">
          <span>Want to Read</span>
          <strong>0</strong>
        </article>

      </section>

      <section className="reading-collection">
        <h2>My Collection</h2>

        <p>Your books will appear here.</p>
      </section>

    </main>
  )
}

export default ReadingRoom
