const fs = require("fs");

const pdfParse = require("pdf-parse");

const analyzeWithAI = require("../utils/gemini");
const uploadResume = async (req, res) => {
  try {

    // uploaded file path
    const filePath = req.file.path;

    // read pdf
    const dataBuffer = fs.readFileSync(filePath);

    // extract text
    const pdfData = await pdfParse(dataBuffer);

    // AI analysis
    const prompt = `
Analyze this resume and provide:

1. Skills detected
2. Missing skills
3. ATS score out of 100
4. Improvement suggestions

Resume:
${pdfData.text}
`;

const aiResponse = await analyzeWithAI(prompt);

    res.status(200).json({
      message: "Resume analyzed successfully 🚀",

      extractedText: pdfData.text,

      analysis: aiResponse,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  uploadResume,
};