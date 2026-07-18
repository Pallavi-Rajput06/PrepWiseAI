const analyzeWithAI = require("../utils/gemini");
const Interview = require("../models/Interview");



const generateQuestions = async (req, res) => {
  
  try {

    const {
      domain,
      difficulty,
      experience,
    } = req.body;

    const prompt = `
Generate 5 interview questions.

Domain: ${domain}
Difficulty: ${difficulty}
Experience Level: ${experience}

Return clean numbered questions only.
    `;

    const aiResponse = await analyzeWithAI(prompt);
    res.status(200).json({
      message: "Questions generated successfully 🚀",

      questions: aiResponse,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};




const evaluateAnswer = async (req, res) => {

  try {

    const {
      domain,
      question,
      answer,
    } = req.body;

    const prompt = `
You are a professional technical interviewer.

Evaluate the following answer.

Question:
${question}

Answer:
${answer}

Return ONLY valid JSON in this format:

{
  "technical": "score/10",
  "communication": "score/10",
  "confidence": "score/10",
  "strengths": [
    "strength 1",
    "strength 2"
  ],
  "weaknesses": [
    "weakness 1",
    "weakness 2"
  ],
  "suggestions": [
    "suggestion 1",
    "suggestion 2"
  ]
}

Do not return anything except JSON.
`;

const aiResponse = await analyzeWithAI(prompt);

const cleanResponse = aiResponse
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

  let parsedResponse;

  try {
  
    parsedResponse =
      JSON.parse(cleanResponse);
  
  } catch (err) {
  
    console.log(
      "JSON Parse Error:",
      cleanResponse
    );
  
    return res.status(500).json({
      message:
        "AI returned invalid JSON",
    });
  }

  const newInterview =
  await Interview.create({

    userId:
      req.user.id,

    domain,

    question,

    answer,

    feedback: parsedResponse,
  });

    res.status(200).json({
      message: "Answer evaluated successfully 🚀",

      feedback: parsedResponse,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};



const getInterviewHistory = async (
  req,
  res
) => {

  try {

    const interviews =
  await Interview.find({
    userId: req.user.id,
  })

  .sort({ createdAt: -1 });

    res.status(200).json({
      interviews,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getDashboardData = async (
  req,
  res
) => {

  try {

    // total interviews
    const totalInterviews =
  await Interview.countDocuments({
    userId: req.user.id,
  });
    // recent interviews
    const recentInterviews =
      await Interview.find({
        userId: req.user.id,
      })

      .sort({ createdAt: -1 })

      .limit(5);

    // fetch all interviews
    const allInterviews =
      await Interview.find(
        {
          userId: req.user.id,
        }
      );

    // average technical score
    let averageScore = 0;

    if (allInterviews.length > 0) {

      const total =
        allInterviews.reduce(
          (sum, item) => {

            const score =
              parseInt(
                item.feedback.technical
              );

            return sum + score;

          },
          0
        );

      averageScore =
        (
          total /
          allInterviews.length
        ).toFixed(1);
    }

    res.status(200).json({

      totalInterviews,

      averageScore,

      recentInterviews,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  generateQuestions,
  evaluateAnswer,
  getInterviewHistory,
  getDashboardData
};