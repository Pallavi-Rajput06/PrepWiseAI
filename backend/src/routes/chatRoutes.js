const express = require("express");
const AuthMiddleware =
require("../middleware/authMiddleware");
const router = express.Router();

const {
  chatWithAI,
  getChatHistory,
  deleteChatHistory
} = require("../controllers/chatController");

router.post(
  "/",
  AuthMiddleware,
  chatWithAI
);

router.get(
  "/history",
  AuthMiddleware,
  getChatHistory
);

router.delete(
  "/delete",
  AuthMiddleware,
  deleteChatHistory
);


module.exports = router;