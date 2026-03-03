const express = require("express");
const router = express.Router();
const { requireUserId } = require("../middleware/auth");
const {
  createAssessment,
  getMyAssessments,
  getAssessmentById
} = require("../controllers/assessmentController");

router.post("/", requireUserId, createAssessment);
router.get("/", requireUserId, getMyAssessments);
router.get("/:id", requireUserId, getAssessmentById);

module.exports = router;
