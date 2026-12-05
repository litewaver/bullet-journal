import CurrentDate from "../CurrentDate";
import { useLocalStorage } from "../../useLocalStorage";

const MOODS = [
  { id: 1, label: "Rough", emoji: "😞", color: "#5B6C9D" },
  { id: 2, label: "Low", emoji: "😕", color: "#7FA3B8" },
  { id: 3, label: "Okay", emoji: "😐", color: "#9DB383" },
  { id: 4, label: "Good", emoji: "🙂", color: "#E9B949" },
  { id: 5, label: "Great", emoji: "😄", color: "#F28B30" },
  { id: 6, label: "Angry", emoji: "😠", color: "#C8372D" },
  { id: 7, label: "Anxious", emoji: "😰", color: "#8E6BB5" },
  { id: 8, label: "Tired", emoji: "😴", color: "#8A8F9C" },
  { id: 9, label: "Excited", emoji: "🤩", color: "#E5679C" },
  { id: 10, label: "Calm", emoji: "😌", color: "#4FB5A5" },
];

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useLocalStorage(
    "dailyMood",
    ""
  );

  return (
    <section className="mood-tracker">

      <CurrentDate />

      <h2>HOW ARE YOU FEELING TODAY?</h2>

      <div className="mood-grid">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            type="button"
            onClick={() => setSelectedMood(mood.label)}
            className={`mood-button ${
              selectedMood === mood.label ? "selected" : ""
            }`}
            style={{
              "--mood-color": mood.color,
            }}
            aria-pressed={selectedMood === mood.label}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span>{mood.label}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <p>
          Today's mood: <strong>{selectedMood}</strong>
        </p>
      )}

    </section>
  );
}

export default MoodTracker;
