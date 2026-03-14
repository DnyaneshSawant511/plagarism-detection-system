import express from "express";
import { createSubmission, getSubmissionsByTest, getSubmissionById } from "../controllers/submissionController.js";
import auth from "../middleware/authMiddleware.js"; // <-- Fixed import

const router = express.Router();

// PUBLIC ROUTE: Candidates can submit tests without being logged in
router.post("/", createSubmission);

// PROTECTED ROUTES: Only admins can view submissions
router.get("/:testId", auth, getSubmissionsByTest);
router.get("/detail/:id", auth, getSubmissionById);

export default router;