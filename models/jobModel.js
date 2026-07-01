const mongoose = require("mongoose");
const { Schema } = mongoose;

const jobSchema = new Schema(
  {
    jobtitle: { type: String },
    location: { type: String },
    category: { type: String },
    jobtype: { type: String },
    description: { type: String },
    requirement: { type: String },
    salary: { type: Number },
    status: { type: String, default: "active" },
    userid: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
