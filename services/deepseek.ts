import OpenAI from "openai";
import type { AIService, ChatMessage } from "../types/types";

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY!,
  baseURL: "https://api.deepseek.com",
});

export const deepseekService: AIService = {
  name: "DeepSeek",

  async chat(messages: ChatMessage[]) {
    const stream = await deepseek.chat.completions.create({
      model: "deepseek-chat", // o deepseek-reasoner
      messages,
      temperature: 0.6,
      stream: true,
    });

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || "";
      }
    })();
  },
};
