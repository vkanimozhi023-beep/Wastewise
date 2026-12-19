const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config({
 path: path.join(__dirname, "config", ".env")
});
console.log("SERVER FILE RUNNING");
const authRoutes = require('./routes/authRoutes');
console.log("AUTH ROUTES:", authRoutes.stack.map(r => r.route?.path));
const reportRoutes = require('./routes/reportRoutes');

// Database connection
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.get("/check", (req, res) => {
  res.send("SERVER WORKING");
});
app.use("/api/auth",authRoutes);
app.get("/api/auth/test", (req, res) => {
  res.send("AUTH TEST SUCCESS");
});
console.log("AUTH ROUTES:", authRoutes.stack.map(r => r.route?.path));
app.use("/api/reports",reportRoutes);



// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to WasteWise - Smart Waste Management System"
  });
});

// Health Check Route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "WasteWise API is running successfully"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.get("/check", (req, res) => {
  res.send("SERVER WORKING");
});

const startServer = async () => {
  try {
    await connectDB();
    app.get("/check", (req, res) => {
  res.send("SERVER WORKING");
});
    app.listen(PORT, () => {
      console.log(`WasteWise Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();