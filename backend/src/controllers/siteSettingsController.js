// src/controllers/siteSettingsController.js
const asyncHandler = require("../utils/asyncHandler");
const SiteSettings = require("../models/SiteSettings");

// Ensures a single settings document always exists
const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

// @desc    Get site settings (public - used by website footer/contact)
// @route   GET /api/settings
const getSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();

  res.status(200).json({
    success: true,
    settings,
  });
});

// Fields an admin may change through PUT /api/settings.
// `companyProfile` is intentionally excluded — it is only set by the
// document upload endpoint so a stray payload can't overwrite the file.
const UPDATABLE_FIELDS = [
  "contactEmail",
  "contactPhone",
  "address",
  "socials",
  "bankDetails",
];

// @desc    Update site settings (admin only)
// @route   PUT /api/settings
const updateSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();

  for (const field of UPDATABLE_FIELDS) {
    if (field in req.body) {
      settings[field] = req.body[field];
    }
  }
  await settings.save();

  res.status(200).json({
    success: true,
    settings,
  });
});

module.exports = { getSettings, updateSettings };
