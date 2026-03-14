import Submission from "../models/Submission.js";
import Test from "../models/Test.js";

export const createSubmission = async (req, res) => {
  try {
    // 1. Extract testCode (sent from React) instead of testId
    const { 
      testCode, 
      userName, 
      code, 
      pasteCount, 
      multiFaceCount, 
      absenceCount,
      tabSwitchCount // <-- NEW: Extracted from the request
    } = req.body;

    // 2. Find the test in the database using the testCode
    const test = await Test.findOne({ testCode });
    if (!test) {
      return res.status(404).json({ message: "Invalid test Code" });
    }

    // 3. Save all the telemetry data, using the database's internal test._id
    const submission = new Submission({
      testId: test._id, // Mongoose needs the ObjectId here
      userName,
      code,
      pasteCount,
      multiFaceCount,
      absenceCount,
      tabSwitchCount, // <-- NEW: Saved to the database
    });

    await submission.save();
    res.status(201).json(submission);
  } catch (err) {
    console.error("Submission Error:", err);
    res.status(500).json({ message: "Error creating submission", error: err.message });
  }
};

export const getSubmissionsByTest = async (req, res) => {
  try {
    const submissions = await Submission.find({ testId: req.params.testId });
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching submissions", error: err.message });
  }
};

export const getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id).populate("testId");
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }
    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: "Error fetching submission", error: err.message });
  }
};