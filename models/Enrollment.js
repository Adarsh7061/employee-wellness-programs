const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program",
      required: true
    },
    status: {
      type: String,
      enum: ["enrolled", "completed"],
      default: "enrolled"
    },
    progressPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  { timestamps: true }
);

// Prevent duplicate enrollments
enrollmentSchema.index({ user: 1, program: 1 }, { unique: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);
