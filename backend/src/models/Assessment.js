const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },

    score: {
      type: Number,
      default: 0,
    },

	percentage: {
		type: Number,
		default: 0,
	  },
	  
	  userAnswers: {
		type: Object,
	  },

    questions: [
      {
        question: String,
        options: [String],
        answer: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Assessment",
  assessmentSchema
);