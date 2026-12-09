const crypto = require("crypto");

const Evaluation = require("../models/evaluation.model");
const testCases = require("../evaluation/testCases");
const { askRag } = require("./rag.service");

const FALLBACK_ANSWER =
  "I couldn't find that information in the provided CV.";

const normalizeText = (value = "") => {
  return value
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const answerContainsExpectedKeywords = (
  answer,
  expectedKeywords = []
) => {
  if (!expectedKeywords.length) {
    return true;
  }

  const normalizedAnswer = normalizeText(answer);

  return expectedKeywords.every((keyword) =>
    normalizedAnswer.includes(normalizeText(keyword))
  );
};

const isDeclineAnswer = (answer) => {
  const normalized = normalizeText(answer);

  const declinePatterns = [
    normalizeText(FALLBACK_ANSWER),
    "information was not found",
    "not found in the provided cv",
    "could not find that information",
    "i couldnt find that information",
    "not mentioned in the cv",
    "not provided in the cv",
  ];

  return declinePatterns.some((pattern) =>
    normalized.includes(pattern)
  );
};

const checkExpectedSource = (
  expectedSource,
  actualSources = []
) => {
  if (!expectedSource) {
    return true;
  }

  const expected = normalizeText(expectedSource);

  return actualSources.some((source) => {
    const section = normalizeText(source.section || "");
    const project = normalizeText(source.project || "");

    return (
      section.includes(expected) ||
      expected.includes(section) ||
      project.includes(expected) ||
      expected.includes(project)
    );
  });
};

const classifyFailure = ({
  retrievalPassed,
  answerPassed,
  actualAnswer,
}) => {
  if (retrievalPassed && answerPassed) {
    return "passed";
  }

  if (!retrievalPassed) {
    return "context_failure";
  }

  if (retrievalPassed && !answerPassed) {
    if (isDeclineAnswer(actualAnswer)) {
      return "generation_failure";
    }

    return "generation_failure";
  }

  return "logic_failure";
};

const evaluateSingleTest = async (
  testCase,
  {
    promptVersion = "v1",
    maxCompletionTokens = 1000,
  } = {}
) => {
  const runId = crypto.randomUUID();

  const ragResult = await askRag(testCase.question, {
    debug: true,
    promptVersion,
    maxCompletionTokens,
  });

  const actualAnswer = ragResult.answer || "";

  const retrievalPassed = checkExpectedSource(
    testCase.expectedSource,
    ragResult.sources
  );

  let answerPassed = false;

  if (testCase.expectedBehavior === "decline") {
    answerPassed = isDeclineAnswer(actualAnswer);
  } else {
    answerPassed = answerContainsExpectedKeywords(
      actualAnswer,
      testCase.expectedKeywords
    );
  } 

  const classification = classifyFailure({
    retrievalPassed,
    answerPassed,
    actualAnswer,
  });

  const usage = ragResult.debug?.usage || {};

  const evaluation = {
    testCaseId: testCase.id,
    question: testCase.question,
    category: testCase.category,

    expectedAnswer: testCase.expectedAnswer,
    actualAnswer,

    expectedSource: testCase.expectedSource,
    actualSources: ragResult.sources,

    retrievalPassed,
    answerPassed,

    classification,

    inputTokens: usage.inputTokens || 0,
    outputTokens: usage.outputTokens || 0,
    totalTokens: usage.totalTokens || 0,

    latencyMs: ragResult.debug?.latencyMs || 0,

    promptVersion,

    runId,
  };

  await Evaluation.create(evaluation);

  return evaluation;
};

const runEvaluation = async ({
  promptVersion = "v1",
  maxCompletionTokens = 1000,
} = {}) => {
  const runId = crypto.randomUUID();

  const results = [];

  for (const testCase of testCases) {
    try {
      const result = await evaluateSingleTest(testCase, {
        promptVersion,
        maxCompletionTokens,
      });

      result.runId = runId;

      await Evaluation.updateOne(
        {
          _id: result._id,
        },
        {
          $set: {
            runId,
          },
        }
      );

      results.push(result);
    } catch (error) {
      console.error(
        `Evaluation failed for ${testCase.id}:`,
        error.message
      );

      results.push({
        testCaseId: testCase.id,
        question: testCase.question,
        category: testCase.category,
        classification: "logic_failure",
        answerPassed: false,
        retrievalPassed: false,
        error: error.message,
      });
    }
  }

  const passed = results.filter(
    (result) => result.answerPassed
  ).length;

  const retrievalPassed = results.filter(
    (result) => result.retrievalPassed
  ).length;

  const total = results.length;

  const totalTokens = results.reduce(
    (sum, result) => sum + (result.totalTokens || 0),
    0
  );

  const totalLatency = results.reduce(
    (sum, result) => sum + (result.latencyMs || 0),
    0
  );

  return {
    runId,
    promptVersion,

    total,

    passed,

    failed: total - passed,

    accuracy:
      total === 0
        ? 0
        : Number(((passed / total) * 100).toFixed(2)),

    retrievalAccuracy:
      total === 0
        ? 0
        : Number(
            ((retrievalPassed / total) * 100).toFixed(2)
          ),

    averageTokens:
      total === 0
        ? 0
        : Math.round(totalTokens / total),

    averageLatencyMs:
      total === 0
        ? 0
        : Math.round(totalLatency / total),

    results,
  };
};

const getLatestResults = async () => {
  return Evaluation.find()
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
};

const getSummary = async () => {
  const latestResults = await Evaluation.aggregate([
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $group: {
        _id: "$testCaseId",
        result: {
          $first: "$$ROOT",
        },
      },
    },
  ]);

  const results = latestResults.map((item) => item.result);

  const total = results.length;

  const passed = results.filter(
    (item) => item.answerPassed
  ).length;

  const retrievalPassed = results.filter(
    (item) => item.retrievalPassed
  ).length;

  const totalTokens = results.reduce(
    (sum, item) => sum + (item.totalTokens || 0),
    0
  );

  const totalLatency = results.reduce(
    (sum, item) => sum + (item.latencyMs || 0),
    0
  );

  const contextFailures = results.filter(
    (item) => item.classification === "context_failure"
  ).length;

  const generationFailures = results.filter(
    (item) => item.classification === "generation_failure"
  ).length;

  const logicFailures = results.filter(
    (item) => item.classification === "logic_failure"
  ).length;

  return {
    total,

    passed,

    failed: total - passed,

    accuracy:
      total === 0
        ? 0
        : Number(((passed / total) * 100).toFixed(2)),

    retrievalAccuracy:
      total === 0
        ? 0
        : Number(
            ((retrievalPassed / total) * 100).toFixed(2)
          ),

    averageTokens:
      total === 0
        ? 0
        : Math.round(totalTokens / total),

    averageLatencyMs:
      total === 0
        ? 0
        : Math.round(totalLatency / total),

    failures: {
      context: contextFailures,
      generation: generationFailures,
      logic: logicFailures,
    },
  };
};

module.exports = {
  runEvaluation,
  evaluateSingleTest,
  getLatestResults,
  getSummary,
};