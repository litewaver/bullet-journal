import { useState, useEffect } from 'react'

function CurrentDate() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  const hour = now.getHours()

  let greeting

  if (hour < 12) {
    greeting = "GOOD MORNING."
  } else if (hour < 18) {
    greeting = "GOOD AFTERNOON."
  } else {
    greeting = "GOOD EVENING."
  }

  const currentDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <section className="date-time">
      <p className="time-greeting">{greeting}</p>
      <p className="current-date">{currentDate}</p>
    </section>
  )
}
export default CurrentDate

