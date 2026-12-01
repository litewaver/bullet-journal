import { useState, useEffect } from 'react'
const favoriteTracks = [

  {
  id: 2,
  title: '5150',
  artist: 'mgk',
  label: 'FAVORITE',
  artwork: '/images/music/mainstream-sellout.jpg',
   spotifyUrl: 'https://open.spotify.com/track/14UzhtAQyCRGsuSjInmiJi?si=09448576244b4585',
   genre: 'pop-punk',
},
{
  id: 3,
  title: 'Say Yes to Heaven',
  artist: 'Lana Del Rey',
  label: 'FAVORITE',
  artwork: '/images/music/say-yes-to-heaven.jpg',
   spotifyUrl: 'https://open.spotify.com/track/6GGtHZgBycCgGBUhZo81xe?si=11e6963b1aa94e64',
   genre: 'indie pop',
},
]
const achievements = [
  {
    id: 1,
    title: 'FIRST LISTEN',
    description: 'Select your first track',
  },
  {
    id: 2,
    title: 'COLLECTOR',
    description: 'Favorite three tracks',
  },
  {
    id: 3,
    title: 'MUSIC OBSESSED',
    description: 'Select five tracks',
  },
]

function MusicScreen({ onBack }) {
    const [selectedGenre, setSelectedGenre] = useState('ALL')
    const [favorites, setFavorites] = useState([])
    useEffect(() => {
  const saved = localStorage.getItem('neon-favorites')
  const [unlockedAchievements, setUnlockedAchievements] = useState([])

  if (saved) {
    setFavorites(JSON.parse(saved))
  }
}, [])
useEffect(() => {
  localStorage.setItem('neon-favorites', JSON.stringify(favorites))
}, [favorites])


    const filteredTracks = favoriteTracks.filter((track) => {
  return selectedGenre === 'ALL' || track.genre === selectedGenre
})
function toggleFavorite(trackId) {
  if (favorites.includes(trackId)) {
    setFavorites(favorites.filter(id => id !== trackId))
  } else {
    setFavorites([...favorites, trackId])
  }
}
  return (
    <main className="music-screen">
      <header className="music-header">
        <button onClick={onBack} className="music-back">
       ← BACK
       </button>
        <span>NEON JOURNAL</span>
        <span>UNDERGROUND RADIO</span>
      </header>

      <section className="music-title">
        <p>PLAYER COLLECTION // 001</p>
        <h1>MUSIC ROOM</h1>
      </section>

      <section className="playlist-section">
        <h2>MY PLAYLISTS</h2>

        <div className="playlist-card">
          <h3>2026</h3>
          <p>Spotify Playlist</p>

          <iframe
            title="2026 Spotify Playlist"
            src="https://open.spotify.com/embed/playlist/5aKELMn6FYfl8ztLozqF2O?utm_source=generator&theme=0"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
      </section>

<section className="favorites-section">
  <div className="favorites-heading">
    <p>PERSONAL ARCHIVE // 002</p>
    <h2>FAVORITE TRACKS</h2>
  </div>

  <div className="track-list">
    <div className="genre-filters">
  {['ALL', 'pop-punk', 'indie pop'].map((genre) => (
    <button
      key={genre}
      className={selectedGenre === genre ? 'active' : ''}
      onClick={() => setSelectedGenre(genre)}
    >
      {genre}
    </button>
  ))}
</div>
    {filteredTracks.map((track) => (
  <div className="track-card" key={track.id}>
<img
  className="track-artwork"
  src={track.artwork}
  alt={`${track.title} album artwork`}
/>

    <div className="track-info">
      <h3>{track.title}</h3>
      <p>{track.artist}</p>
      <p className="track-genre">{track.genre}</p>
    </div>

    <span className="track-label">
      {track.label}
    </span>
    <button
  className="favorite-button"
  onClick={() => toggleFavorite(track.id)}
>
  {favorites.includes(track.id) ? '♥' : '♡'}
</button>
{track.spotifyUrl && (
  <a
    href={track.spotifyUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="track-play"
    aria-label={`Listen to ${track.title} on Spotify`}
  >
    ▶ PLAY
  </a>
)}
  </div>
))}
  </div>
</section>

    </main>
  )
}

export default MusicScreen
