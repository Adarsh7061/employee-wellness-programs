const Feedback = require("../models/Feedback");
const Enrollment = require("../models/Enrollment");

exports.submitFeedback = async (req, res) => {
  try {
    const { programId } = req.params;
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const enrollment = await Enrollment.findOne({
      user: req.user.id,
      program: programId
    });

    if (!enrollment) {
      return res.status(400).json({ message: "You must enroll in a program before giving feedback" });
    }

    let feedback = await Feedback.findOne({ user: req.user.id, program: programId });

    if (feedback) {
      feedback.rating = rating;
      feedback.comment = comment || feedback.comment;
      await feedback.save();
    } else {
      feedback = await Feedback.create({
        user: req.user.id,
        program: programId,
        rating,
        comment: comment || ""
      });
    }

    const populated = await Feedback.findById(feedback._id)
      .populate("user", "name")
      .populate("program", "title");

    res.json({
      message: "Feedback submitted successfully",
      feedback: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProgramFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ program: req.params.programId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    const avgRating = feedbacks.length
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
      : null;

    res.json({
      feedbacks,
      averageRating: avgRating ? parseFloat(avgRating) : null,
      totalReviews: feedbacks.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
