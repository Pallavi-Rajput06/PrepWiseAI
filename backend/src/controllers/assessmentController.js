const analyzeWithAI =
require("../utils/gemini");

const Assessment = require("../models/Assessment");


const generateAssessment =
async (req, res) => {

  try {

    const {
      topic
    } = req.body;

    const prompt = `
Generate 10 MCQ interview questions for ${topic}.

Return ONLY valid JSON.

Format:

[
 {
   "question":"Question",
   "options":[
      "Option A",
      "Option B",
      "Option C",
      "Option D"
   ],
   "answer":"Correct Option"
 }
]
`;

    const aiResponse =
      await analyzeWithAI(prompt);

    const cleanResponse =
      aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    const questions =
      JSON.parse(cleanResponse);

    res.status(200).json({
      questions,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

const saveAssessment =
async (req, res) => {

  try {

    const {
      topic,
      score,
      percentage,
      questions,
      userAnswers,
    } = req.body;

    const assessment =
      await Assessment.create({

        userId:
          req.user.id,

        topic,

        score,

        percentage,

        questions,

        userAnswers,

      });

    res.status(201).json({
      assessment,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        error.message,
    });

  }

};

const getAssessmentHistory =
async (req, res) => {

  try {

    const history =
      await Assessment.find({

        userId:
          req.user.id,

      })

      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      history,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

const getAssessmentDashboard =
async (req, res) => {

  try {

    const assessments =
      await Assessment.find({
        userId: req.user.id,
      })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      assessments,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


module.exports = {
	generateAssessment,
	saveAssessment,
	getAssessmentHistory,
  getAssessmentDashboard,
  };