// src/routes/analyticsRoutes.js
const express = require("express");
const router = express.Router();
const {
  trackPageView,
  getAnalyticsSummary,
} = require("../controllers/analyticsController");
const { protect } = require("../middleware/auth");

// Public beacon from the marketing site — kept intentionally lightweight.
router.post("/track", trackPageView);

// Admin-only analytics
router.get("/summary", protect, getAnalyticsSummary);

module.exports = router;
