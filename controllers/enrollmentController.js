const Enrollment = require("../models/Enrollment");
const Program = require("../models/Program");

exports.enroll = async (req, res) => {
  try {
    const { programId } = req.params;
    const userId = req.user.id;

    const program = await Program.findById(programId);
    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }

    const existing = await Enrollment.findOne({ user: userId, program: programId });
    if (existing) {
      return res.status(400).json({ message: "Already enrolled in this program" });
    }

    const enrollment = await Enrollment.create({
      user: userId,
      program: programId,
      status: "enrolled",
      progressPercentage: 0
    });

    const populated = await Enrollment.findById(enrollment._id)
      .populate("program")
      .populate("user", "name email");

    res.status(201).json({
      message: "Enrolled successfully",
      enrollment: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id })
      .populate("program")
      .sort({ createdAt: -1 });

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const { enrollmentId } = req.params;
    const { progressPercentage, status } = req.body;

    const enrollment = await Enrollment.findOne({
      _id: enrollmentId,
      user: req.user.id
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (progressPercentage !== undefined) {
      enrollment.progressPercentage = Math.min(100, Math.max(0, progressPercentage));
    }
    if (status) {
      if (!["enrolled", "completed"].includes(status)) {
        return res.status(400).json({ message: "Status must be 'enrolled' or 'completed'" });
      }
      enrollment.status = status;
    }

    // Auto-complete when progress hits 100
    if (enrollment.progressPercentage === 100) {
      enrollment.status = "completed";
    }

    await enrollment.save();

    const populated = await Enrollment.findById(enrollment._id)
      .populate("program")
      .populate("user", "name email");

    res.json({ message: "Progress updated", enrollment: populated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.unenroll = async (req, res) => {
  try {
    const { enrollmentId } = req.params;

    const enrollment = await Enrollment.findOneAndDelete({
      _id: enrollmentId,
      user: req.user.id
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json({ message: "Unenrolled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
