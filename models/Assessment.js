const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    physicalHealthScore: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    mentalHealthScore: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    stressLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    notes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);
