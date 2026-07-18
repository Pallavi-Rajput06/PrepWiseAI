const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,
    },

    domain: {
      type: String,

      required: true,
    },

    question: {
      type: String,

      required: true,
    },

    answer: {
      type: String,

      required: true,
    },

    feedback: {
      type: Object,

      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Interview",
  interviewSchema
);