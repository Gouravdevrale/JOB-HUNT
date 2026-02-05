import Application from "../models/Application.js";
import Job from "../models/Job.js";

// ✅ APPLY JOB (Jobseeker)
export const applyJob = async (req, res) => {
  if (req.user.role !== "jobseeker") {
    return res.status(403).json({ message: "Only jobseekers can apply" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "Resume is required" });
  }

  const job = await Job.findById(req.params.jobId);
  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  const alreadyApplied = await Application.findOne({
    job: job._id,
    applicant: req.user._id,
  });

  if (alreadyApplied) {
    return res.status(400).json({ message: "Already applied" });
  }

  const application = await Application.create({
    job: job._id,
    applicant: req.user._id,
    resume: req.file.path,
  });

  res.status(201).json(application);
};


// ✅ GET MY APPLICATIONS (Jobseeker)
export const getMyApplications = async (req, res) => {
  const applications = await Application.find({
    applicant: req.user._id,
  }).populate("job");

  res.json(applications);
};

// ✅ GET APPLICATIONS FOR A JOB (Recruiter)
export const getJobApplications = async (req, res) => {
  const job = await Job.findById(req.params.jobId);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  if (job.postedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }

  const applications = await Application.find({
    job: job._id,
  }).populate("applicant", "name email");

  res.json(applications);
};

// ✅ UPDATE APPLICATION STATUS (Recruiter)
export const updateStatus = async (req, res) => {
  const application = await Application.findById(req.params.id).populate("job");

  if (!application) {
    return res.status(404).json({ message: "Application not found" });
  }

  if (application.job.postedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }

  application.status = req.body.status || application.status;
  await application.save();

  res.json(application);
};

