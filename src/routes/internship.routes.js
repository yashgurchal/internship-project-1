const {authMiddleware} = require("../middleware/auth.middleware");
const express = require("express");
const router = express.Router();
const InternshipController = require("../controllers/internship.controller");

// router for create internship
router.post("/create", authMiddleware, InternshipController.createInternship);

// router for get internship
router.get("/all", authMiddleware, InternshipController.getInternship);

// router for  get internship by id
router.get("/:id", authMiddleware , InternshipController.getInternshipById );

// router for delete internship
router.delete("/:id", authMiddleware, InternshipController.deleteInternship);

// router for update profile
router.patch("/:id",authMiddleware, InternshipController.updateInternship);


module.exports = router;