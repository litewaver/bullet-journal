import { useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from '../supabaseClient'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function CalendarDayNote({ date, onOpenNotepad }) {
  const dateKey = toDateKey(date)
  const [userId, setUserId] = useState(null)
  const [authLoading, setAuthLoading] = useState(Boolean(supabase))
  const [content, setContent] = useState('')
  const [hasNote, setHasNote] = useState(false)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUserId(session?.user?.id ?? null)
      },
    )

    supabase.auth.getSession()
      .then(({ data, error: sessionError }) => {
        if (!active) return
        if (sessionError) {
          setError(sessionError.message)
        } else {
          setUserId(data.session?.user?.id ?? null)
        }
        setAuthLoading(false)
      })
      .catch((sessionError) => {
        if (!active) return
        setError(getErrorMessage(sessionError))
        setAuthLoading(false)
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!supabase || !userId) return undefined

    let active = true

    async function loadDayNote() {
      setLoading(true)
      setError('')
      setStatus('')

      try {
        const { data, error: loadError } = await supabase
          .from('notes')
          .select('content')
          .eq('user_id', userId)
          .eq('note_date', dateKey)
          .maybeSingle()

        if (loadError) throw loadError
        if (active) {
          setContent(data?.content ?? '')
          setHasNote(Boolean(data))
        }
      } catch (loadError) {
        if (active) setError(getErrorMessage(loadError))
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDayNote()

    return () => {
      active = false
    }
  }, [dateKey, userId])

  async function handleSave() {
    if (!supabase || !userId || saving) return
    if (!content.trim() && !hasNote) return

    setSaving(true)
    setError('')
    setStatus('')

    try {
      if (!content.trim()) {
        const { error: deleteError } = await supabase
          .from('notes')
          .delete()
          .eq('user_id', userId)
          .eq('note_date', dateKey)

        if (deleteError) throw deleteError
        setHasNote(false)
        setStatus('Daily note cleared.')
      } else {
        const { error: saveError } = await supabase
          .from('notes')
          .upsert({
            user_id: userId,
            note_date: dateKey,
            title: `Daily note - ${date.toLocaleDateString()}`,
            content: content.trim(),
          }, {
            onConflict: 'user_id,note_date',
          })

        if (saveError) throw saveError
        setHasNote(true)
        setStatus('Daily note saved.')
      }
    } catch (saveError) {
      setError(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="daily-note-editor" aria-labelledby="daily-note-title">
      <p className="calendar-note-eyebrow">DAILY NOTES</p>
      <h2 id="daily-note-title">
        {date.toLocaleDateString(undefined, {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })}
      </h2>

      {supabaseConfigError ? (
        <p className="calendar-note-message" role="alert">
          Supabase setup issue: {supabaseConfigError}
        </p>
      ) : !supabase ? (
        <p className="calendar-note-message" role="alert">
          Set up Supabase before saving daily notes.
        </p>
      ) : authLoading ? (
        <p className="calendar-note-message" role="status">Checking your sign-in…</p>
      ) : !userId ? (
        <div className="calendar-note-message">
          <p>Sign in to your Notepad account to save notes for this day.</p>
          {onOpenNotepad && (
            <button type="button" className="calendar-note-button" onClick={onOpenNotepad}>
              Open Notepad sign-in
            </button>
          )}
        </div>
      ) : loading ? (
        <p className="calendar-note-message" role="status">Loading this day’s note…</p>
      ) : (
        <>
          <textarea
            aria-label="Note for selected day"
            value={content}
            onChange={(event) => {
              setContent(event.target.value)
              setStatus('')
            }}
            placeholder="Write about this day..."
            rows={6}
          />
          {error && <p className="calendar-note-error" role="alert">{error}</p>}
          {status && <p className="calendar-note-status" role="status">{status}</p>}
          <button
            type="button"
            className="calendar-note-button"
            onClick={handleSave}
            disabled={saving || (!content.trim() && !hasNote)}
          >
            {saving ? 'Saving…' : content.trim() ? 'Save daily note' : 'Clear daily note'}
          </button>
        </>
      )}
    </section>
  )
}

export default CalendarDayNote
