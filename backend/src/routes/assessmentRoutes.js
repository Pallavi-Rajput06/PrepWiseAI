const express = require("express");

const router =
  express.Router();

const authMiddleware =
require("../middleware/authMiddleware");


const {
	generateAssessment,
	saveAssessment,
	getAssessmentHistory,
	getAssessmentDashboard,
  } = require(
	"../controllers/assessmentController"
  );
router.post(
  "/generate",
  authMiddleware,
  generateAssessment
);

router.post(
	"/save",
	authMiddleware,
	saveAssessment
  );
  
  router.get(
	"/history",
	authMiddleware,
	getAssessmentHistory
  );


  router.get(
	"/dashboard",
	authMiddleware,
	getAssessmentDashboard
  );


module.exports =
router;