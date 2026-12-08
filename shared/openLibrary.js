const ALLOWED_SHELVES = new Set([
  'want-to-read',
  'currently-reading',
  'already-read',
])

export class OpenLibraryError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
  }
}

export async function getOpenLibraryShelf(username, shelf) {
  if (!ALLOWED_SHELVES.has(shelf)) {
    throw new OpenLibraryError('Unknown Open Library shelf.', 400)
  }

  const url = `https://openlibrary.org/people/${encodeURIComponent(username)}/books/${shelf}.json`
  const response = await fetch(url)
  if (!response.ok) {
    throw new OpenLibraryError(
      `Open Library returned HTTP ${response.status}.`,
      response.status,
    )
  }

  const data = await response.json()
  const entries = Array.isArray(data.reading_log_entries)
    ? data.reading_log_entries
    : []

  return entries
    .filter((entry) => entry?.work && typeof entry.work.key === 'string')
    .map(({ work, logged_date }) => ({
      id: work.key,
      title: work.title || 'Untitled book',
      authors: Array.isArray(work.author_names) ? work.author_names : [],
      cover: work.cover_id
        ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
        : null,
      added: logged_date,
    }))
}
