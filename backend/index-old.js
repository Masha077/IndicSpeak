const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const apiRoutes = require('./routes/api');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for frontend
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api', apiRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'IndicSpeak Backend is running smoothly.' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n=========================================`);
  console.log(`🚀 Backend Server Started Successfully!`);
  console.log(`=========================================`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Available API Routes:`);
  console.log(` - POST /api/chat`);
  console.log(` - POST /api/translate`);
  console.log(` - POST /api/pronunciation/evaluate`);
  console.log(` - POST /api/text-to-speech`);
  console.log(` - POST /api/speech-to-text`);
  console.log(`=========================================\n`);
});
