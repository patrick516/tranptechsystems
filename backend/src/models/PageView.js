// src/models/PageView.js
const mongoose = require("mongoose");

const pageViewSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    referrer: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
    visitorId: {
      type: String,
      trim: true,
      maxlength: 64,
      index: true,
    },
    userAgent: {
      type: String,
      trim: true,
      maxlength: 300,
    },
  },
  { timestamps: true },
);

pageViewSchema.index({ createdAt: 1 });
pageViewSchema.index({ path: 1, createdAt: 1 });

module.exports = mongoose.model("PageView", pageViewSchema);
