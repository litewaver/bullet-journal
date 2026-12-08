
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Initialize environment variables
dotenv.config();

// Create our Express application
const app = express();

// Define our server port
const PORT = 3000;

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

// Start server
app.listen(PORT, () => {
    console.log(`Journal API running at http://localhost:${PORT}`);
});
