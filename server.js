require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const userRoutes = require("./routes/userRoutes");
const programRoutes = require("./routes/programRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

app.use(cors({
  origin: ["http://localhost:4200", "http://127.0.0.1:4200"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept", "x-user-id"],
  credentials: true
}));

// Body parsing MUST come before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("Employee Wellness Backend Running..."));

app.use("/api/users", userRoutes);
app.use("/api/programs", programRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/feedback", feedbackRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/employee_wellness";

mongoose.connect(MONGO_URI).then(async () => {
  console.log("MongoDB Connected Successfully");

  // Create demo admin if not exists
  try {
    const existing = await User.findOne({ email: "admin@company.com" });
    if (!existing) {
      await User.create({ name: "Demo Admin", email: "admin@company.com", password: "admin123", role: "admin" });
      console.log("Demo admin created: admin@company.com / admin123");
    }
  } catch (err) {
    console.warn("Demo user setup skipped:", err.message);
  }

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => {
  console.error("MongoDB Connection Error:", err.message);
  process.exit(1);
});
