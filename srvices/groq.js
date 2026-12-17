
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_API_KEY,
  dangerouslyAllowBrowser: true,
});
console.log(
  "API Key Loaded:",
  Boolean(import.meta.env.VITE_API_KEY)
);

export async function getGroqChatCompletion(message) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
  });

  return chatCompletion.choices[0]?.message?.content || "";
}


export async function getGroqChatStream(message, onChunk) {
  const stream = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
    stream: true,
  });

  let fullReply = "";

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";

    if (content) {
      fullReply += content;
      onChunk(content);
    }
  }

  return fullReply;
}