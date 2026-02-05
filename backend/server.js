import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import jobRoutes from "./routes/job.routes.js";
import applicationRoutes from "./routes/application.routes.js";
import aiRoutes from "./routes/ai.routes.js";

import { notFound, errorHandler } from "./middleware/error.middleware.js";



dotenv.config();
connectDB();

const app = express();
// 🔐 Security Middlewares
app.use(helmet());
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

// Middleware
app.use(cors());
app.use(express.json());


// Static folder for uploads ✅
app.use("/uploads", express.static(path.resolve("uploads")));


// Routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});


//Job Routes
app.use("/api/jobs", jobRoutes);

//Application Routes
app.use("/api/applications", applicationRoutes);

//Matcher
app.use("/api/ai", aiRoutes);

// ❌ Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

