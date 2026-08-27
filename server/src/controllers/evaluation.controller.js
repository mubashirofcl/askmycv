const { askDirect } = require("../services/direct.service");
const { askRag } = require("../services/rag.service");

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

module.exports = {
  compare,
};
