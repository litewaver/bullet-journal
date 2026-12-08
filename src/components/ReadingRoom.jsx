import { useEffect, useState } from 'react'
import CurrentDate from './CurrentDate'
import '../styles/ReadingRoom.css'

const USERNAME = 'victoria_joseph337'
const API = import.meta.env.DEV
  ? 'http://localhost:3001/api/books'
  : '/api/books'

async function getShelf(shelf) {
  const response = await fetch(
    `${API}/${encodeURIComponent(USERNAME)}/${shelf}`,
  )

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error('The books API returned an invalid response.')
  }

  if (!response.ok) {
    throw new Error(data.error || `Could not load the ${shelf} shelf.`)
  }
  if (!Array.isArray(data)) {
    throw new Error(`The ${shelf} shelf response was not a book list.`)
  }

  return data
}

function BookList({ title, books }) {
  return (
    <>
      <h3>{title}</h3>
      {books.length === 0 && <p>No books on this shelf yet.</p>}
      <ul className="book-grid">
        {books.map((book) => (
          <li key={book.id} className="book-card">
            {book.cover && <img src={book.cover} alt={`Cover of ${book.title}`} />}
            <strong>{book.title}</strong>
            <small>{book.authors?.join(', ') || 'Author unknown'}</small>
          </li>
        ))}
      </ul>
    </>
  )
}

function ReadingRoom({ onBack }) {
  const [shelves, setShelves] = useState({ reading: [], completed: [], wantToRead: [] })
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadShelves() {
      try {
        const [reading, completed, wantToRead] = await Promise.all([
          getShelf('currently-reading'),
          getShelf('already-read'),
          getShelf('want-to-read'),
        ])
        if (!active) return
        setShelves({ reading, completed, wantToRead })
        setStatus('done')
      } catch (error) {
        if (!active) return
        setErrorMessage(error instanceof Error ? error.message : String(error))
        setStatus('error')
      }
    }

    loadShelves()

    return () => {
      active = false
    }
  }, [])

  // shows a dash until the books have loaded
  const count = (list) => (status === 'done' ? list.length : '–')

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

        <button type="button" className="reading-back-button" onClick={onBack}>
          ← BACK
        </button>

        <div className="reading-header-icon">
          <span>📚</span>
        </div>
      </header>

      <section className="reading-stats">

        <article className="reading-stat-card">
          <span>Currently Reading</span>
          <strong>{count(shelves.reading)}</strong>
        </article>

        <article className="reading-stat-card">
          <span>Completed</span>
          <strong>{count(shelves.completed)}</strong>
        </article>

        <article className="reading-stat-card">
          <span>Want to Read</span>
          <strong>{count(shelves.wantToRead)}</strong>
        </article>

      </section>

      <section className="reading-collection">
        <h2>My Collection</h2>

        {status === 'loading' && <p>Loading your books...</p>}
        {status === 'error' && <p role="alert">{errorMessage}</p>}
        {status === 'done' && (
          <>
            <BookList title="Currently Reading" books={shelves.reading} />
            <BookList title="Want to Read" books={shelves.wantToRead} />
          </>
        )}
      </section>

    </main>
  )
}

export default ReadingRoom