const {
  askDirect,
} = require("../services/direct.service");

const {
  askRag,
} = require("../services/rag.service");

const {
  runEvaluation,
  getLatestResults,
  getSummary,
} = require("../services/evaluation.service");

const {
  default: testCases,
} = require("../evaluation/testCases");

const compare = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const directAnswer = await askDirect(question);

    const ragResult = await askRag(question);

    res.json({
      success: true,
      question,
      withoutContext: directAnswer,
      withContext: ragResult.answer,
      sources: ragResult.sources,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Evaluation failed",
    });
  }
};

const getTestCases = async (req, res) => {
  try {
    const cases = require("../evaluation/testCases");

    res.json({
      success: true,
      total: cases.length,
      testCases: cases,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load test cases",
    });
  }
};

const run = async (req, res) => {
  try {
    const {
      promptVersion = "v1",
      maxCompletionTokens = 1000,
    } = req.body || {};

    const result = await runEvaluation({
      promptVersion,
      maxCompletionTokens,
    });

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Evaluation run failed:", error);

    res.status(500).json({
      success: false,
      message: "Evaluation run failed",
    });
  }
};

const results = async (req, res) => {
  try {
    const data = await getLatestResults();

    res.json({
      success: true,
      results: data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch evaluation results",
    });
  }
};

const summary = async (req, res) => {
  try {
    const data = await getSummary();

    res.json({
      success: true,
      summary: data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch evaluation summary",
    });
  }
};

module.exports = {
  compare,
  getTestCases,
  run,
  results,
  summary,
};