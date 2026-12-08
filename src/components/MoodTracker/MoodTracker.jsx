import { useState } from 'react'
import CurrentDate from "../CurrentDate";
import { useLocalStorage } from "../../useLocalStorage";
import "../../styles/MoodTracker.css";


const MOODS = [
  { emoji: "🥰", name: "Loved" },
  { emoji: "😊", name: "Happy" },
  { emoji: "🥺", name: "Sensitive" },
  { emoji: "😭", name: "Sad" },
  { emoji: "😴", name: "Tired" },
  { emoji: "🫧", name: "Peaceful" },
  { emoji: "😵‍💫", name: "Overwhelmed" },
  { emoji: "🤍", name: "Calm" },
  { emoji: "✨", name: "Inspired" },
  { emoji: "😔", name: "Lonely" },
  { emoji: "😡", name: "Angry" },
  { emoji: "😱", name: "Anxious" },
  { emoji: "⚪", name: "Gray" },
  { emoji: "💖", name: "Cherished" },
  { emoji: "😎", name: "Cool" },
  { emoji: "😇", name: "Blessed" },
  { emoji: "😤", name: "Frustrated" },
  { emoji: "😌", name: "Relieved" },
  { emoji: "😕", name: "Confused" }
];

function MoodTracker({ onBack }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedMood, setSelectedMood] = useLocalStorage(
    "dailyMood",
    ""
  );
  function handleMoodClick(mood) {
    setSelectedMood(mood.name);
    setShowConfetti(
      ["Loved", "Happy", "Inspired"].includes(mood.name)
    );
}
  

  return (
    <section className="mood-tracker">
      <header className="mood-tracker-header">
        <button type="button" className="music-back" onClick={onBack}>
          ← BACK
        </button>
        <CurrentDate />
      </header>

        <p className="mood-subtitle">
          Take a breath. Pick the feeling that finds you today.
        </p>

      <div className="mood-grid">
        {MOODS.map((mood) => (
          <button
            key={mood.name}
            type="button"
            onClick={() => handleMoodClick(mood)}
            className={`mood-button ${
              selectedMood === mood.name ? "selected" : ""
            }`}
            style={{
              "--mood-color": mood.color,
            }}
            aria-pressed={selectedMood === mood.name}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span>{mood.name}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <p>
          Today's mood: <strong>{selectedMood}</strong>
        </p>
      )}
{showConfetti && (
  <div
    className="confetti"
    aria-hidden="true"
    onAnimationEnd={() => setShowConfetti(false)}
  >
    {["🎉", "💖", "✨", "🌟", "🎀", "💜"].map((piece, i) => (
      <span key={piece + i} style={{ left: `${i * 18}%` }}>{piece}</span>
    ))}
  </div>
)}
    </section>
  );
}

export default MoodTracker;
