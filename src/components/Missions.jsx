function Missions() {
    const missions = [
  {
    id: 1,
    title: "Complete coding lesson",
    category: "CODING",
    xp: 100,
    difficulty: "EASY",
  },
  {
    id: 2,
    title: "Study for 30 minutes",
    category: "STUDY",
    xp: 150,
    difficulty: "MEDIUM",
  },
  {
    id: 3,
    title: "Practice self-care",
    category: "PERSONAL",
    xp: 50,
    difficulty: "EASY",
  },
]
  return (
    <main className="quest-screen">

      <header className="quest-header">
        <span>BULLET JOURNAL</span>
        <span>MISSION CONTROL</span>
      </header>

      <section className="quest-intro">
        <p>PLAYER 001 / DAILY MISSIONS</p>
        <h1>QUEST BOARD</h1>
        <p>let's fix ur life.</p>
      </section>

<section className="mission-list">

  {missions.map((mission) => (
    <article className="mission-card" key={mission.id}>

      <div>
        <p>{mission.category}</p>
        <h2>{mission.title}</h2>
        <span>{mission.difficulty}</span>
      </div>

      <div className="mission-xp">
        +{mission.xp} XP
      </div>

    </article>
  ))}

</section>
    </main>
  )
}

export default Missions