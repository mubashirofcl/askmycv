const groq = require("../config/groq");

const generateAnswer = async (messages) => {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages,
    reasoning_effort: "low",
    max_completion_tokens: 1000,
  });

  return completion.choices[0].message.content;
};

module.exports = {
  generateAnswer,
};
