const analyzeWithAI = async (prompt) => {

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },

      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );

  const data = await response.json();

  if (!data.choices) {
    console.log(data);

    throw new Error(
      "OpenRouter response error"
    );
  }

  return data.choices[0].message.content;
};

module.exports = analyzeWithAI;