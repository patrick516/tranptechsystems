// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

// DB connection
const connectDB = require("./src/config/db");

// Routes
const authRoutes = require("./src/routes/authRoutes");
const leadRoutes = require("./src/routes/leadRoutes");
const portfolioRoutes = require("./src/routes/portfolioRoutes");
const statsRoutes = require("./src/routes/statsRoutes");
const analyticsRoutes = require("./src/routes/analyticsRoutes");
const siteSettingsRoutes = require("./src/routes/siteSettingsRoutes");
const quoteRoutes = require("./src/routes/quoteRoutes");
const uploadRoutes = require("./src/routes/uploadRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim())
  : "*";

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Static files (e.g. portfolio images)
app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/settings", siteSettingsRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/upload", uploadRoutes);
// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    version: process.env.npm_package_version || "1.0.0",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// Graceful shutdown
const mongoose = require("mongoose");
const gracefulShutdown = () => {
  console.log("\n Received shutdown signal, gracefully shutting down...");
  mongoose.connection
    .close(false)
    .then(() => {
      console.log(" Database disconnected");
      process.exit(0);
    })
    .catch((error) => {
      console.error(" Error during shutdown:", error);
      process.exit(1);
    });
};

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);

// Start server
app.listen(PORT, () => {
  console.log("\n" + "=".repeat(50));
  console.log(` Server running on port ${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(` Health check: http://localhost:${PORT}/health`);
  console.log("=".repeat(50) + "\n");
});

module.exports = app;
