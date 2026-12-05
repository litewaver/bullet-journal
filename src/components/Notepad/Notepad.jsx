import { useState } from 'react'
import { useLocalStorage } from '../../useLocalStorage'
import "../../styles/Notepad.css";

function Notepad({ onBack }) {
  // React remembers what the user types in these two fields.
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

// Load saved notes and keep them synchronized with localStorage.
const [notes, setNotes] = useLocalStorage('journalNotes', [])

  // Save a new note to our notes array.
  function handleSaveNote() {
    // Prevent empty notes from being saved.
    if (!title.trim() && !content.trim()) {
      return
    }

    const newNote = {
      id: Date.now(),
      title: title.trim() || 'Untitled note',
      content: content.trim(),
      date: new Date().toLocaleDateString()
    }

    
    // Keep the existing notes and add the new note.
    setNotes([...notes, newNote])

    // Clear the editor after saving.
    setTitle('')
    setContent('')
  }

  // Remove a note using its unique ID.
  function handleDeleteNote(noteId) {
    setNotes(notes.filter((note) => note.id !== noteId))
  }

  return (
    <main className="notepad-screen">

      <header className="notepad-header">
        
        <div>
          <p className="notepad-eyebrow">VYKTORYA'S NOTES</p>
          <h1>Personal Archive</h1>
          <p className="notepad-description">
            A private space for your thoughts and ideas.
          </p>
        </div>
        <button onClick={onBack} className="music-back">
       ← BACK
       </button>

        <div className="notepad-header-icon" aria-hidden="true">
          ✧
        </div>
      </header>

      <section className="note-editor">

        <div className="section-heading">
          <div>
            <p className="notepad-eyebrow">YOUR WORKSPACE</p>
            <h2>Create a note</h2>
          </div>

          <span className="note-status">NEW ENTRY</span>
        </div>

        <label htmlFor="note-title">NOTE TITLE</label>

        <input
          id="note-title"
          className="note-title-input"
          type="text"
          placeholder="Give your note a title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="note-content">YOUR THOUGHTS</label>

        <textarea
          id="note-content"
          className="note-content-input"
          placeholder="Start writing here..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={7}
        />

        <button
          className="save-note-button"
          type="button"
          onClick={handleSaveNote}
        >
          <span>＋</span>
          Save entry
        </button>

      </section>

      <section className="notes-archive">

        <div className="section-heading">
          <div>
            <p className="notepad-eyebrow">YOUR COLLECTION</p>
            <h2>Recent entries</h2>
          </div>

          <span className="note-count">
            {notes.length} {notes.length === 1 ? 'ENTRY' : 'ENTRIES'}
          </span>
        </div>

        {notes.length === 0 ? (
          <div className="empty-archive">
            <span className="empty-archive-icon">✧</span>
            <h3>Your archive is waiting</h3>
            <p>Your saved notes will appear here.</p>
          </div>
        ) : (
          <div className="notes-list">
            {notes.map((note) => (
              <article className="saved-note-card" key={note.id}>
                <div>
                  <h3>{note.title}</h3>
                  <p className="saved-note-date">{note.date}</p>
                  <p className="saved-note-content">{note.content}</p>
                </div>

                <button
                  className="delete-note-button"
                  type="button"
                  onClick={() => handleDeleteNote(note.id)}
                  aria-label={`Delete ${note.title}`}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}

      </section>

    </main>
  )
}

export default Notepad
