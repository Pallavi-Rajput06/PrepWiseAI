const express = require("express");
const AuthMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
  generateQuestions,
  evaluateAnswer,
  getInterviewHistory,
  getDashboardData
} = require("../controllers/interviewController");

router.post(
  "/generate",
  generateQuestions
);

router.post(
  "/evaluate",
  AuthMiddleware,
  evaluateAnswer
);

router.get(
  "/history",
  AuthMiddleware,
  getInterviewHistory
);

router.get(
  "/dashboard",
  AuthMiddleware,
  getDashboardData
);

module.exports = router;