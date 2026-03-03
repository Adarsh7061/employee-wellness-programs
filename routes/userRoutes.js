const express = require("express");
const router = express.Router();
const { requireUserId } = require("../middleware/auth");
const { registerUser, loginUser, getProfile } = require("../controllers/userController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", requireUserId, getProfile);

module.exports = router;
