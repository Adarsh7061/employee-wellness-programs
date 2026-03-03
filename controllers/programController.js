const Program = require("../models/Program");
const Feedback = require("../models/Feedback");

exports.createProgram = async (req, res) => {
  try {
    const { title, description, type, startDate, endDate } = req.body;

    if (!title || !description || !type) {
      return res.status(400).json({ message: "title, description, and type are required" });
    }

    const program = await Program.create({
      title,
      description,
      type,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      createdBy: req.user.id
    });

    const populated = await Program.findById(program._id).populate("createdBy", "name email");

    res.status(201).json({
      message: "Program created successfully",
      program: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPrograms = async (req, res) => {
  try {
    const { type, search } = req.query;
    let filter = {};

    if (type) filter.type = type;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const programs = await Program.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProgramById = async (req, res) => {
  try {
    const program = await Program.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }

    const feedbacks = await Feedback.find({ program: program._id })
      .populate("user", "name");

    const avgRating = feedbacks.length
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
      : null;

    res.json({
      ...program.toObject(),
      feedbacks,
      averageRating: avgRating ? parseFloat(avgRating) : null,
      totalReviews: feedbacks.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProgram = async (req, res) => {
  try {
    // Only allow safe fields to be updated
    const { title, description, type, startDate, endDate } = req.body;
    const updates = {};
    if (title) updates.title = title;
    if (description) updates.description = description;
    if (type) updates.type = type;
    if (startDate) updates.startDate = new Date(startDate);
    if (endDate) updates.endDate = new Date(endDate);

    const program = await Program.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate("createdBy", "name email");

    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }

    res.json({ message: "Program updated", program });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndDelete(req.params.id);

    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }

    res.json({ message: "Program deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
