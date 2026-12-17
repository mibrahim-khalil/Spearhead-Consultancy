import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

// Load .env variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Connect to Database first, then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✓ Server is running on http://localhost:${PORT}`);
  });
});