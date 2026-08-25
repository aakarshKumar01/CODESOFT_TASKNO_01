const express = require("express");
const multer = require("multer");
const path = require("path");
const Application = require("../models/Application");
const Job = require("../models/Job");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();

// Store resumes in /uploads with a unique filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".doc", ".docx"];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF or Word documents are allowed"));
    }
  },
});

// @route  POST /api/applications/:jobId  (candidate only)
router.post(
  "/:jobId",
  protect,
  requireRole("candidate"),
  upload.single("resume"),
  async (req, res) => {
    try {
      const job = await Job.findById(req.params.jobId);
      if (!job) return res.status(404).json({ message: "Job not found" });
      if (!req.file) return res.status(400).json({ message: "Resume file is required" });

      const existing = await Application.findOne({ job: job._id, candidate: req.user.id });
      if (existing) return res.status(400).json({ message: "You already applied to this job" });

      const application = await Application.create({
        job: job._id,
        candidate: req.user.id,
        coverLetter: req.body.coverLetter,
        resumePath: `/uploads/${req.file.filename}`,
      });

      // NOTE: This is where you'd send a real email via nodemailer/SendGrid etc.
      // For simplicity this demo just returns a success flag the frontend can show.
      res.status(201).json({ application, notified: true });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// @route  GET /api/applications/mine  (candidate's own applications)
router.get("/mine", protect, requireRole("candidate"), async (req, res) => {
  const applications = await Application.find({ candidate: req.user.id })
    .populate("job", "title company location")
    .sort({ createdAt: -1 });
  res.json(applications);
});

// @route  GET /api/applications/job/:jobId  (employer viewing applicants for their job)
router.get("/job/:jobId", protect, requireRole("employer"), async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (job.employer.toString() !== req.user.id) {
    return res.status(403).json({ message: "You don't own this job posting" });
  }
  const applications = await Application.find({ job: job._id })
    .populate("candidate", "name email")
    .sort({ createdAt: -1 });
  res.json(applications);
});

module.exports = router;
