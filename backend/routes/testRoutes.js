import { Router } from "express";
import { createTest, getTests, getTestById, getTestByCode, executeCode } from "../controllers/testController.js";
import auth from "../middleware/authMiddleware.js";

const router = Router();

// PUBLIC ROUTES (Candidates don't need a login token for these)
router.post("/execute", executeCode);
router.get("/code/:code", getTestByCode);

// PROTECTED ROUTES (Only Admins can access these)
router.post("/", auth, createTest);
router.get("/", auth, getTests);
router.get("/:id", auth, getTestById);

export default router;