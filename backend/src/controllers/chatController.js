const Chat = require("../models/Chat");
const analyzeWithAI = require("../utils/gemini");

const chatWithAI = async (req, res) => {

  try {

    const { message } = req.body;

    const aiResponse =
      await analyzeWithAI(message);

      await Chat.create({
        userId: req.user.id,
        question: message,
        answer: aiResponse,
      });

    res.status(200).json({
      reply: aiResponse,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};




const getChatHistory = async (
  req,
  res
) => {

  try {

    const chats =
      await Chat.find({
        userId: req.user.id,
      })
      .sort({ createdAt: 1 });

    res.status(200).json({
      chats,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


const deleteChatHistory = async (
  req,
  res
) => {

  try {

    await Chat.deleteMany({
      userId: req.user.id,
    });

    res.status(200).json({
      message: "Chat deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  chatWithAI,
  getChatHistory,
  deleteChatHistory,
};