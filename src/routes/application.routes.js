const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const { applyInternship, viewApplication, ViewApplicationDetails, applicants, changStatus } = require("../controllers/application.controller")

const router = express.Router();

// apply internship
router.post("/:internshipId", authMiddleware, applyInternship);

// View your applications
router.get("/my-applications", authMiddleware, viewApplication);

//View application details
router.get("/:id", authMiddleware, ViewApplicationDetails);

// view application details for company
router.get("/:internshipId", authMiddleware, applicants);

router.patch("/:id/status", authMiddleware, changStatus)


module.exports = router;