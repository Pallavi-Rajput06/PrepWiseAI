require("dotenv").config();

const analyzeResume = require("./utils/gemini");

const testAI = async () => {
  
  try {

    const result = await analyzeResume(`
      Payal
      React Developer
      Skills: React, Node.js, MongoDB, Express.js
      Projects: E-commerce website
    `);

    console.log(result);

  } catch (error) {

    console.log(error);
  }
};

testAI();