import express from 'express';
import cors from 'cors';



// Create our Express application
const app = express();

// Define our server port
const PORT = 3001;

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test endpoint
app.get("/api/health", (req, res) => {
    res.json({
        status: "online",
        message: "Bullet Journal API is running!",
        timestamp: new Date()
    });
});



app.get('/api/books/:username/:shelf', async (req, res) => {
  const { username, shelf } = req.params;
  const allowed = ['want-to-read', 'currently-reading', 'already-read'];

  if (!allowed.includes(shelf)) {
    return res.status(400).json({ error: 'Unknown shelf' });
  }

  try {
    const url = `https://openlibrary.org/people/${encodeURIComponent(username)}/books/${shelf}.json`;
    const response = await fetch(url);

    if (!response.ok) {
      console.log('Open Library replied', response.status, url);
      return res.status(response.status).json({ error: 'Could not load shelf' });
    }

    const data = await response.json();
    const books = (data.reading_log_entries ?? []).map(({ work, logged_date }) => ({
      id: work.key,
      title: work.title,
      authors: work.author_names ?? [],
      cover: work.cover_id
        ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
        : null,
      added: logged_date,
    }));

    res.json(books);
  } catch (error) {
    console.log('Sync failed:', error);
    res.status(500).json({ error: 'Sync failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});