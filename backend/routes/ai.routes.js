import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { analyzeApplicationBasicAI } from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/basic-analyze/:id", protect, analyzeApplicationBasicAI);

export default router;
