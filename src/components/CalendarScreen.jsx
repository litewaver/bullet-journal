import { useState } from 'react'
import CalendarDayNote from './CalendarDayNote'
import '../styles/CalendarScreen.css'

function CalendarScreen({ onBack, onOpenNotepad }) {

  // Remember which month we're looking at
  const [viewDate, setViewDate] = useState(() => new Date())

  // Remember which day the user selected
  const [selectedDate, setSelectedDate] = useState(() => new Date())

  // Get the current year and month
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  // Find which weekday the month starts on
  const firstDay = new Date(year, month, 1).getDay()

  // Find how many days are in this month
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Create an array representing all calendar cells
  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from(
      { length: daysInMonth },
      (_, index) => index + 1
    )
  ]

  return (
    
    <main className="calendar-screen">

      <header className="calendar-header">
        <button onClick={onBack} className="music-back">
          ← BACK
        </button>
        <span>BULLET JOURNAL</span>
        <span>MISSION PLANNER</span>
      </header>

      <section className="calendar-container ">

        <h1>CALENDAR</h1>

        <div className="calendar-month-navigation">
          <button
            type="button"
            className="calendar-month-button"
            aria-label="Previous month"
            onClick={() => setViewDate(new Date(year, month - 1, 1))}
          >
            ‹
          </button>
          <p aria-live="polite">
            {viewDate.toLocaleString('default', {
              month: 'long',
              year: 'numeric'
            })}
          </p>
          <button
            type="button"
            className="calendar-month-button"
            aria-label="Next month"
            onClick={() => setViewDate(new Date(year, month + 1, 1))}
          >
            ›
          </button>
        </div>

        <div className="calendar-grid">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={index} className="calendar-day" aria-hidden="true" />
            }

            const isSelected =
              selectedDate.getDate() === day &&
              selectedDate.getMonth() === month &&
              selectedDate.getFullYear() === year

            return (
              <button
                key={index}
                type="button"
                className={`calendar-day ${isSelected ? 'selected' : ''}`}
                aria-pressed={isSelected}
                aria-label={new Date(year, month, day).toLocaleDateString()}
                onClick={() => setSelectedDate(new Date(year, month, day))}
              >
                {day}
              </button>
            )
          })}
        </div>

      </section>

      <CalendarDayNote
        key={`${selectedDate.getFullYear()}-${selectedDate.getMonth()}-${selectedDate.getDate()}`}
        date={selectedDate}
        onOpenNotepad={onOpenNotepad}
      />
    </main>
  )
}

export default CalendarScreen