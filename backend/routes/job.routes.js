import express from "express";
import {
  postJob,
  getAllJobs,
  getMyJobs,
} from "../controllers/job.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/post", protect, postJob);
router.get("/all", getAllJobs);
router.get("/my-jobs", protect, getMyJobs);

export default router;
