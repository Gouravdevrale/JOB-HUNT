import Job from "../models/Job.js";
import asyncHandler from "../utils/asyncHandler.js";

// ✅ POST JOB (Recruiter only)
export const postJob = asyncHandler(async (req, res) => {
  if (req.user.role !== "recruiter") {
    res.status(403);
    throw new Error("Only recruiters can post jobs");
  }

  const { title, description, company, location, salary } = req.body;

  if (!title || !description || !company || !location) {
    res.status(400);
    throw new Error("All required fields must be filled");
  }

  const job = await Job.create({
    title,
    description,
    company,
    location,
    salary,
    postedBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    data: job,
  });
});

// ✅ GET ALL JOBS (Pagination + Search)
export const getAllJobs = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;

  const keyword = req.query.keyword
    ? {
        title: { $regex: req.query.keyword, $options: "i" },
      }
    : {};

  const count = await Job.countDocuments({ ...keyword });

  const jobs = await Job.find({ ...keyword })
    .populate("postedBy", "name email")
    .limit(limit)
    .skip(limit * (page - 1));

  res.json({
    success: true,
    jobs,
    page,
    pages: Math.ceil(count / limit),
  });
});

// ✅ GET MY JOBS (Recruiter Dashboard)
export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ postedBy: req.user._id });

  res.json({
    success: true,
    data: jobs,
  });
});
