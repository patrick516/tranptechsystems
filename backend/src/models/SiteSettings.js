// src/models/SiteSettings.js
const mongoose = require("mongoose");

const siteSettingsSchema = new mongoose.Schema(
  {
    contactEmail: { type: String, trim: true, default: "" },
    contactPhone: { type: String, trim: true, default: "" },
    address: { type: String, trim: true, default: "" },
    socials: {
      linkedin: { type: String, trim: true, default: "" },
      github: { type: String, trim: true, default: "" },
      twitter: { type: String, trim: true, default: "" },
      facebook: { type: String, trim: true, default: "" },
    },
    bankDetails: {
      bankName: { type: String, trim: true, default: "" },
      accountName: { type: String, trim: true, default: "" },
      accountNumber: { type: String, trim: true, default: "" },
    },
    // Public "Download Company Profile" document on the About page
    companyProfile: {
      url: { type: String, trim: true, default: "" },
      publicId: { type: String, trim: true, default: "" },
      fileName: { type: String, trim: true, default: "" },
      fileType: { type: String, trim: true, default: "" },
      size: { type: Number, default: 0 },
      uploadedAt: { type: Date },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
