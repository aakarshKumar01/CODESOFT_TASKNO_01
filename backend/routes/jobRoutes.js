const express = require("express");
const Job = require("../models/Job");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();

// @route  GET /api/jobs?search=keyword&location=city
router.get("/", async (req, res) => {
  try {
    const { search, location } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/jobs/mine  (employer's own postings)
router.get("/mine", protect, requireRole("employer"), async (req, res) => {
  const jobs = await Job.find({ employer: req.user.id }).sort({ createdAt: -1 });
  res.json(jobs);
});

// @route  GET /api/jobs/:id
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  POST /api/jobs  (employer only)
router.post("/", protect, requireRole("employer"), async (req, res) => {
  try {
    const { title, company, location, description, salary } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    const job = await Job.create({ title, company, location, description, salary, employer: req.user.id });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  PUT /api/jobs/:id  (employer only, must own the job)
router.put("/:id", protect, requireRole("employer"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({ message: "You don't own this job posting" });
    }
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  DELETE /api/jobs/:id  (employer only, must own the job)
router.delete("/:id", protect, requireRole("employer"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({ message: "You don't own this job posting" });
    }
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
