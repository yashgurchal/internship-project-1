const express = require("express");
const ProfileController = require("../controllers/profile.controller");
const {authMiddleware} = require("../middleware/auth.middleware");
const {authorize} = require("../middleware/auth.middleware");
const router = express.Router();


// profile routes
router.post("/student",authMiddleware,authorize("student") ,ProfileController.createStudentProfile)
router.post("/company",authMiddleware,authorize("company") , ProfileController.createCompanyProfile)
router.get("/me",authMiddleware,  ProfileController.getProfileByUserId)
router.patch("/me", authMiddleware, ProfileController.updateProfileByUserId)

module.exports = router;