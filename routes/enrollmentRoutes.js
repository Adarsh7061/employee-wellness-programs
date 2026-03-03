const express = require("express");
const router = express.Router();
const { requireUserId } = require("../middleware/auth");
const {
  enroll,
  getMyEnrollments,
  updateProgress,
  unenroll
} = require("../controllers/enrollmentController");

router.post("/program/:programId", requireUserId, enroll);
router.get("/my-enrollments", requireUserId, getMyEnrollments);
router.patch("/:enrollmentId", requireUserId, updateProgress);
router.delete("/:enrollmentId", requireUserId, unenroll);

module.exports = router;
