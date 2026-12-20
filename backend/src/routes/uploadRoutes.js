// src/routes/uploadRoutes.js
const express = require("express");
const router = express.Router();
const {
  uploadImage,
  uploadCompanyProfile,
  deleteCompanyProfile,
} = require("../controllers/uploadController");
const upload = require("../middleware/upload");
const uploadDocument = require("../middleware/uploadDocument");
const { protect } = require("../middleware/auth");

router.post("/", protect, upload.single("image"), uploadImage);
router.post(
  "/company-profile",
  protect,
  uploadDocument.single("file"),
  uploadCompanyProfile,
);
router.delete("/company-profile", protect, deleteCompanyProfile);

module.exports = router;
