const express = require("express");
const router = express.Router();
const {
  checkExisting,
  createRegistration,
  updateFileDetails,
  getRegistrations,
  getRegistrationById,
} = require("../controllers/registrationController");

router.post("/check", checkExisting);
router.post("/", createRegistration);
router.put("/file", updateFileDetails);
router.get("/", getRegistrations);
router.get("/:id", getRegistrationById);

module.exports = router;
