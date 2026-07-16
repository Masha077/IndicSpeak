require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "50mb" }));

// Import API routes
const apiRoutes = require("./routes/api");

// Use routes
app.use("/api", apiRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("IndicSpeak Backend Running");
});

// Start server
app.listen(5000, () => {
  console.log("Backend started on http://localhost:5000");
});