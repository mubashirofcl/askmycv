const { generateEmbedding } = require("./embedding.service");
const { retrieveRelevantChunks } = require("./retrieval.service");
const { filterRelevantChunks } = require("../utils/relevance");
const { generateAnswer } = require("./llm.service");
const { buildRagPrompt } = require("../prompts/rag.prompt");

const askRag = async (question) => {
  const queryVector = await generateEmbedding(question);
  const chunks = await retrieveRelevantChunks(queryVector);
  const relevantChunks = filterRelevantChunks(chunks);

  if (relevantChunks.length === 0) {
    return {
      answer: "I couldn't find that information in the provided CV.",
      sources: [],
    };
  }

  const context = relevantChunks
    .map((chunk, index) => {
      return `
SOURCE ${index + 1}
Type: ${chunk.type}
Section: ${chunk.section || "General"}
Project: ${chunk.project || "General"}

Content:
${chunk.content}
`;
    })
    .join("\n");

  const prompt = buildRagPrompt({
    context,
    question,
  });

  const answer = await generateAnswer([
    {
      role: "system",
      content: "You are a professional portfolio assistant.",
    },
    {
      role: "user",
      content: prompt,
    },
  ]);

  const sources = relevantChunks.map((chunk) => ({
    type: chunk.type,
    section: chunk.section,
    project: chunk.project,
    score: chunk.score,
    content: chunk.content,
  }));

  return {
    answer,
    sources,
  };
};

module.exports = {
  askRag,
};
