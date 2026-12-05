
const STORAGE_KEY = "bulletJournalMusic";

// Load saved music
export function loadMusic() {
  const savedMusic = localStorage.getItem(STORAGE_KEY);

  if (savedMusic === null) {
    return [];
  }

  return JSON.parse(savedMusic);
}

// Save music
export function saveMusic(songs) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(songs)
  );
}
