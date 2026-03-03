const express = require("express");
const router = express.Router();
const { requireUserId } = require("../middleware/auth");
const {
  submitFeedback,
  getProgramFeedback
} = require("../controllers/feedbackController");

router.post("/program/:programId", requireUserId, submitFeedback);
router.get("/program/:programId", getProgramFeedback);

module.exports = router;
