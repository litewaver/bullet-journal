import { useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from '../../supabaseClient'
import '../../styles/Notepad.css'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function Notepad({ onBack }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(Boolean(supabase))
  const [authMode, setAuthMode] = useState('signIn')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(false)
  const [notesError, setNotesError] = useState('')
  const [actionError, setActionError] = useState('')
  const [authSubmitting, setAuthSubmitting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingNoteId, setDeletingNoteId] = useState(null)

  useEffect(() => {
    if (!supabase) {
      return undefined
    }

    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
        if (!session?.user) {
          setNotes([])
          setNotesLoading(false)
          setNotesError('')
        }
        setAuthError('')
        setAuthMessage('')
      },
    )

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setAuthError(error.message)
        } else {
          setUser(data.session?.user ?? null)
        }
        setAuthLoading(false)
      })
      .catch((error) => {
        if (!active) return
        setAuthError(getErrorMessage(error))
        setAuthLoading(false)
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const userId = user?.id

  useEffect(() => {
    if (!supabase || !userId) {
      return undefined
    }

    let active = true

    async function loadNotes() {
      setNotesLoading(true)
      setNotesError('')

      try {
        const savedNotes = localStorage.getItem('journalNotes')
        const migrationOwner = localStorage.getItem('journalNotesMigrationOwner')
        if (savedNotes && (!migrationOwner || migrationOwner === userId)) {
          const parsedNotes = JSON.parse(savedNotes)
          if (!Array.isArray(parsedNotes)) {
            throw new Error('Browser-saved notes are not in the expected format.')
          }

          const legacyNotes = parsedNotes
            .filter((note) => note && typeof note === 'object')
            .map((note, index) => ({
              user_id: userId,
              legacy_id: String(note.id ?? index),
              title: typeof note.title === 'string' && note.title.trim()
                ? note.title.trim()
                : 'Untitled note',
              content: typeof note.content === 'string' ? note.content : '',
            }))

          if (legacyNotes.length > 0) {
            const { error: importError } = await supabase
              .from('notes')
              .upsert(legacyNotes, {
                onConflict: 'user_id,legacy_id',
                ignoreDuplicates: true,
              })

            if (importError) throw importError
            localStorage.setItem('journalNotesMigrationOwner', userId)
          }
        }

        const { data, error } = await supabase
          .from('notes')
          .select('id, title, content, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })

        if (error) throw error
        if (active) setNotes(data)
      } catch (error) {
        if (active) setNotesError(getErrorMessage(error))
      } finally {
        if (active) setNotesLoading(false)
      }
    }

    loadNotes()

    return () => {
      active = false
    }
  }, [userId])

  async function handleAuthSubmit(event) {
    event.preventDefault()
    if (!supabase) return

    setAuthSubmitting(true)
    setAuthError('')
    setAuthMessage('')

    try {
      if (authMode === 'signUp') {
        const { data, error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        if (!data.session) {
          setAuthMessage('Account created. Check your email to confirm it, then sign in.')
        } else {
          setAuthMessage('Your account is ready.')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (error) {
      setAuthError(getErrorMessage(error))
    } finally {
      setAuthSubmitting(false)
    }
  }

  async function handleSignOut() {
    if (!supabase) return

    setActionError('')
    try {
      const { error } = await supabase.auth.signOut()
      if (error) setActionError(error.message)
    } catch (error) {
      setActionError(getErrorMessage(error))
    }
  }

  async function handleSaveNote() {
    if (!supabase || !userId || (!title.trim() && !content.trim())) return

    setSaving(true)
    setActionError('')

    try {
      const { data, error } = await supabase
        .from('notes')
        .insert({
          user_id: userId,
          title: title.trim() || 'Untitled note',
          content: content.trim(),
        })
        .select('id, title, content, created_at')
        .single()

      if (error) throw error
      setNotes((currentNotes) => [data, ...currentNotes])
      setTitle('')
      setContent('')
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteNote(noteId) {
    if (!supabase || !userId) return

    setDeletingNoteId(noteId)
    setActionError('')

    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId)
        .eq('user_id', userId)

      if (error) throw error
      setNotes((currentNotes) => currentNotes.filter((note) => note.id !== noteId))
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setDeletingNoteId(null)
    }
  }

  return (
    <main className="notepad-screen">
      <header className="notepad-header">
        <div>
          <p className="notepad-eyebrow">VYKTORYA&apos;S NOTES</p>
          <h1>Personal Archive</h1>
          <p className="notepad-description">
            A private space for your thoughts and ideas.
          </p>
        </div>
        <button onClick={onBack} className="music-back" type="button">
          ← BACK
        </button>
        <div className="notepad-header-icon" aria-hidden="true">
          ✧
        </div>
      </header>

      {!supabase ? (
        <section className="cloud-setup-message" role="alert">
          <h2>{supabaseConfigError ? 'Check your Supabase settings' : 'Cloud notes need setup'}</h2>
          <p>
            {supabaseConfigError || (
              <>
                Add your Supabase project URL and publishable key to
                {' '}
                <code>.env.local</code>
                {' '}
                in the project root, then restart the development server. See the README for setup steps.
              </>
            )}
          </p>
        </section>
      ) : authLoading ? (
        <p className="notepad-loading" role="status">Checking your sign-in…</p>
      ) : !user ? (
        <section className="note-editor auth-panel">
          <div className="section-heading">
            <div>
              <p className="notepad-eyebrow">SYNC YOUR NOTES</p>
              <h2>{authMode === 'signUp' ? 'Create your account' : 'Sign in'}</h2>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit}>
            <label htmlFor="account-email">EMAIL</label>
            <input
              id="account-email"
              className="note-title-input"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="account-password">PASSWORD</label>
            <input
              id="account-password"
              className="note-title-input"
              type="password"
              autoComplete={authMode === 'signUp' ? 'new-password' : 'current-password'}
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            {authError && <p className="notepad-error" role="alert">{authError}</p>}
            {authMessage && <p className="notepad-message" role="status">{authMessage}</p>}

            <button className="save-note-button" type="submit" disabled={authSubmitting}>
              {authSubmitting
                ? 'Please wait…'
                : authMode === 'signUp'
                  ? 'Create account'
                  : 'Sign in'}
            </button>
          </form>

          <p className="auth-switch">
            {authMode === 'signUp' ? 'Already have an account?' : 'New here?'}
            {' '}
            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === 'signUp' ? 'signIn' : 'signUp')
                setAuthError('')
                setAuthMessage('')
              }}
            >
              {authMode === 'signUp' ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </section>
      ) : (
        <>
          <div className="notepad-account-bar">
            <span>Signed in as {user.email}</span>
            <button className="account-signout-button" type="button" onClick={handleSignOut}>
              Sign out
            </button>
          </div>

          {actionError && <p className="notepad-error" role="alert">{actionError}</p>}
          {notesError && <p className="notepad-error" role="alert">{notesError}</p>}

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
              disabled={saving || (!title.trim() && !content.trim())}
            >
              <span>＋</span>
              {saving ? 'Saving…' : 'Save entry'}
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

            {notesLoading ? (
              <p className="notepad-loading" role="status">Loading your notes…</p>
            ) : notes.length === 0 ? (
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
                      <p className="saved-note-date">
                        {new Date(note.created_at).toLocaleDateString()}
                      </p>
                      <p className="saved-note-content">{note.content}</p>
                    </div>

                    <button
                      className="delete-note-button"
                      type="button"
                      onClick={() => handleDeleteNote(note.id)}
                      disabled={deletingNoteId === note.id}
                      aria-label={`Delete ${note.title}`}
                    >
                      {deletingNoteId === note.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default Notepad
