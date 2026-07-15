const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { uploadToCloud } = require("../utils/googleDrive");
const { updateFileDetails } = require("../controllers/registrationController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [".pdf", ".pptx", ".ppt"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF and PPT/PPTX files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const teamId = req.body.teamId;
    const email = req.body.email;

    if (!teamId && !email) {
      return res.status(400).json({ success: false, message: "Team ID or email required" });
    }

    const result = await uploadToCloud(req.file);

    await updateFileDetails({
      body: { teamId, email, fileName: result.fileName, fileUrl: result.fileUrl },
    }, { json: () => {} });

    res.json({
      success: true,
      fileName: result.fileName,
      fileUrl: result.fileUrl,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ success: false, message: error.message || "Upload failed" });
  }
});

module.exports = router;
