import express from 'express';
import cors from 'cors';
import { getOpenLibraryShelf, OpenLibraryError } from '../../shared/openLibrary.js';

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

  try {
    const books = await getOpenLibraryShelf(username, shelf);
    res.json(books);
  } catch (error) {
    const statusCode = error instanceof OpenLibraryError ? error.statusCode : 502;
    const message = error instanceof Error ? error.message : 'Open Library request failed.';
    console.error('Open Library request failed:', error);
    res.status(statusCode).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});