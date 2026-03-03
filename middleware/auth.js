const mongoose = require("mongoose");
const User = require("../models/User");

exports.requireUserId = async (req, res, next) => {
  const userId = req.headers["x-user-id"];
  if (!userId) {
    return res.status(401).json({ message: "Not authenticated. Please log in." });
  }
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(401).json({ message: "Invalid session. Please log in again." });
  }
  try {
    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(401).json({ message: "User not found. Please log in again." });
    req.user = { id: user._id, role: user.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Authentication failed." });
  }
};

exports.requireAdmin = async (req, res, next) => {
  const userId = req.headers["x-user-id"];
  if (!userId) {
    return res.status(401).json({ message: "Not authenticated. Please log in." });
  }
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(401).json({ message: "Invalid session. Please log in again." });
  }
  try {
    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(401).json({ message: "User not found. Please log in again." });
    if (user.role !== "admin") return res.status(403).json({ message: "Access denied. Admins only." });
    req.user = { id: user._id, role: user.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Authentication failed." });
  }
};
