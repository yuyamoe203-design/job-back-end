const Job = require("../../models/jobModel");
const User = require("../../models/userModel");

const createJob = async (req, res, next) => {
  const {
    jobtitle,
    location,
    category,
    jobtype,
    description,
    requirement,
    salary,
    userid,
  } = req.body;

  try {
    const user = await User.findById(userid);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.status === "closed") {
      return res.status(403).json({
        message: "Your account is closed. You cannot create job posts.",
      });
    }

    const postJob = await Job.create({
      jobtitle,
      location,
      category,
      jobtype,
      description,
      requirement,
      salary,
      userid,
    });

    res.status(201).json({ message: "Job create", data: postJob });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", data: error.message });
  }
};

const getJob = async (req, res, next) => {
  const userId = req.params.id;
  // console.log("param userId:", req.params.id);
  try {
    const job = await Job.find({ userid: userId }).populate("userid", "name ");
    const jobCount = await Job.countDocuments({ userid: userId });
    // console.log("job userId:", job);
    return res
      .status(200)
      .json({ message: "Get job Method", data: job, jobCount });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};
const getAllJob = async (req, res, next) => {
  try {
    const job = await Job.find();

    return res.status(200).json({ message: "Get name Method", data: job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const deleteJob = async (req, res, next) => {
  const jobId = req.params.id;
  try {
    const job = await Job.findByIdAndDelete(jobId);
    const jobData = job?.toObject();
    return res.status(200).json({ message: " user delete", data: job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const updateStatusById = async (req, res, next) => {
  const jobId = req.params.id;
  // console.log(req.params.jobid);
  const newData = req.body;
  try {
    const job = await Job.findByIdAndUpdate(jobId, newData, { new: true });
    return res.status(201).json({ message: "Job Update", data: job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const getJobByJobId = async (req, res, next) => {
  const jobId = req.params.id;
  // console.log("param userId:", req.params.id);
  try {
    const job = await Job.findById(jobId);

    // console.log("job userId:", job);
    return res.status(200).json({ message: "Get job Method", data: job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

const updateJobById = async (req, res, next) => {
  const jobId = req.params.id;
  const newData = req.body;

  try {
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const updatejob = await Job.findByIdAndUpdate(jobId, newData, {
      new: true,
    });
    return res.status(201).json({ message: "Job Update", data: updatejob });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", data: error.message });
  }
};

module.exports = {
  createJob,
  getJob,
  deleteJob,
  getAllJob,
  updateStatusById,
  getJobByJobId,
  updateJobById,
};
