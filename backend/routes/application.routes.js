import express from "express";
import {
  applyJob,
  getMyApplications,
  getJobApplications,
  updateStatus,
} from "../controllers/application.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

// Apply job (WITH resume upload)
router.post(
  "/apply/:jobId",
  protect,
  upload.single("resume"),
  applyJob
);


// Jobseeker - my applications
router.get("/me", protect, getMyApplications);
// Recruiter - job applications
router.get("/job/:jobId", protect, getJobApplications);
// Update application status
router.patch("/:id/status", protect, updateStatus);
router.post(
  "/apply/:jobId",
  protect,
  upload.single("resume"),
  applyJob
);

export default router;
