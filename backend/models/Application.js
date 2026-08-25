const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    coverLetter: { type: String },
    resumePath: { type: String, required: true },
    status: { type: String, enum: ["submitted", "reviewed", "rejected", "accepted"], default: "submitted" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
