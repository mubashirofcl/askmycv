const mongoose = require("mongoose");

const sourceSchema = new mongoose.Schema(
  {
    type: String,
    section: String,
    project: String,
    score: Number,
  },
  { _id: false }
);

const evaluationSchema = new mongoose.Schema(
  {
    testCaseId: {
      type: String,
      required: true,
    },

    question: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    expectedAnswer: {
      type: String,
      default: null,
    },

    actualAnswer: {
      type: String,
      default: "",
    },

    expectedSource: {
      type: String,
      default: null,
    },

    actualSources: {
      type: [sourceSchema],
      default: [],
    },

    retrievalPassed: {
      type: Boolean,
      default: false,
    },

    answerPassed: {
      type: Boolean,
      default: false,
    },

    classification: {
      type: String,
      enum: [
        "passed",
        "context_failure",
        "generation_failure",
        "logic_failure",
      ],
      default: "logic_failure",
    },

    inputTokens: {
      type: Number,
      default: 0,
    },

    outputTokens: {
      type: Number,
      default: 0,
    },

    totalTokens: {
      type: Number,
      default: 0,
    },

    latencyMs: {
      type: Number,
      default: 0,
    },

    promptVersion: {
      type: String,
      default: "v1",
    },

    runId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Evaluation", evaluationSchema);