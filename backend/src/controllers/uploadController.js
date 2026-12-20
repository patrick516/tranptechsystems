// src/controllers/uploadController.js
const path = require("path");
const asyncHandler = require("../utils/asyncHandler");
const ErrorResponse = require("../utils/errorResponse");
const cloudinary = require("../config/cloudinary");
const SiteSettings = require("../models/SiteSettings");

const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

const documentsFolder = () =>
  `${process.env.CLOUDINARY_FOLDER || "tranptech"}/documents`;

// Human-readable, extension-preserving public id so the delivered URL keeps
// e.g. `.pdf` (browsers then render it inline instead of downloading blindly).
const buildPublicId = (originalName = "") => {
  const ext = path
    .extname(originalName)
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, "");
  const base =
    path
      .basename(originalName, path.extname(originalName))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "company-profile";
  const unique = `${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 5)}`;
  return `${base}-${unique}${ext}`;
};

// @desc    Upload an image to Cloudinary (admin only)
// @route   POST /api/upload?folder=portfolio
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ErrorResponse("No image file provided", 400);
  }

  const subfolder = req.query.folder || "general";
  const folderPath = `${process.env.CLOUDINARY_FOLDER}/${subfolder}`;

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: folderPath, resource_type: "image" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      },
    );
    stream.end(req.file.buffer);
  });

  res.status(200).json({
    success: true,
    url: result.secure_url,
  });
});

// @desc    Upload the public Company Profile document (admin only)
// @route   POST /api/upload/company-profile
const uploadCompanyProfile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ErrorResponse("No document file provided", 400);
  }

  const settings = await getOrCreateSettings();

  const result = await new Promise((resolve, reject) => {
    const publicId = `${documentsFolder()}/${buildPublicId(
      req.file.originalname,
    )}`;

    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        resource_type: "raw",
      },
      (error, uploaded) => {
        if (error) reject(error);
        else resolve(uploaded);
      },
    );
    stream.end(req.file.buffer);
  });

  // Replace: drop the previous document from Cloudinary (best effort)
  const previousId = settings.companyProfile?.publicId;
  if (previousId && previousId !== result.public_id) {
    try {
      await cloudinary.uploader.destroy(previousId, {
        resource_type: "raw",
      });
    } catch (cleanupError) {
      console.warn("Could not remove previous company profile:", cleanupError.message);
    }
  }

  settings.companyProfile = {
    url: result.secure_url,
    publicId: result.public_id,
    fileName: req.file.originalname,
    fileType: req.file.mimetype || "",
    size: req.file.size,
    uploadedAt: new Date(),
  };
  await settings.save();

  res.status(200).json({
    success: true,
    settings,
  });
});

// @desc    Remove the Company Profile document (admin only)
// @route   DELETE /api/upload/company-profile
const deleteCompanyProfile = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();
  const existing = settings.companyProfile;

  if (!existing?.publicId) {
    throw new ErrorResponse("No company profile document uploaded yet", 404);
  }

  try {
    await cloudinary.uploader.destroy(existing.publicId, {
      resource_type: "raw",
    });
  } catch (cleanupError) {
    console.warn("Could not remove company profile from Cloudinary:", cleanupError.message);
  }

  settings.companyProfile = {
    url: "",
    publicId: "",
    fileName: "",
    fileType: "",
    size: 0,
    uploadedAt: null,
  };
  await settings.save();

  res.status(200).json({
    success: true,
    settings,
  });
});

module.exports = {
  uploadImage,
  uploadCompanyProfile,
  deleteCompanyProfile,
};
