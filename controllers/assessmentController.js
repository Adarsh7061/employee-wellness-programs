const Assessment = require("../models/Assessment");

exports.createAssessment = async (req, res) => {
  try {
    const { physicalHealthScore, mentalHealthScore, stressLevel, notes } = req.body;

    if (!physicalHealthScore || !mentalHealthScore || !stressLevel) {
      return res.status(400).json({ message: "physicalHealthScore, mentalHealthScore, and stressLevel are required" });
    }

    const assessment = await Assessment.create({
      user: req.user.id,
      physicalHealthScore,
      mentalHealthScore,
      stressLevel,
      notes: notes || ""
    });

    const populated = await Assessment.findById(assessment._id).populate("user", "name email");

    res.status(201).json({
      message: "Assessment saved successfully",
      assessment: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAssessmentById = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate("user", "name email");

    if (!assessment) {
      return res.status(404).json({ message: "Assessment not found" });
    }

    res.json(assessment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
