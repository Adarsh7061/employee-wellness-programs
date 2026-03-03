const express = require("express");
const router = express.Router();
const { requireAdmin } = require("../middleware/auth");
const {
  createProgram,
  getAllPrograms,
  getProgramById,
  updateProgram,
  deleteProgram
} = require("../controllers/programController");

router.get("/", getAllPrograms);
router.get("/:id", getProgramById);
router.post("/", requireAdmin, createProgram);
router.patch("/:id", requireAdmin, updateProgram);
router.delete("/:id", requireAdmin, deleteProgram);

module.exports = router;
