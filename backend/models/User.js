const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["employer", "candidate"], required: true },
    company: { type: String }, // used for employers
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
