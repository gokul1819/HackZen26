require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const registrationRoutes = require("./routes/registration");
const uploadRoutes = require("./routes/upload");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/register", registrationRoutes);
app.use("/api/upload", uploadRoutes);

// Standalone check endpoint
const { checkExisting } = require("./controllers/registrationController");
app.post("/api/check", checkExisting);

// Root endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "HackZen'26 Backend API is running" });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "HackZen'26 API is running" });
});

const { validateConnection } = require("./utils/googleSheet");

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ success: false, message: "File size exceeds 10MB limit" });
  }
  res.status(500).json({ success: false, message: "Something went wrong!" });
});

app.listen(PORT, async () => {
  console.log(`\nServer running on http://localhost:${PORT}`);
  try {
    await validateConnection();
  } catch (err) {
    console.error("\n!!! STARTUP CHECK FAILED !!!");
    console.error(err.message);
    console.error("\nThe server will continue running, but registration will fail until the issue is fixed.\n");
  }
});

module.exports = app;
