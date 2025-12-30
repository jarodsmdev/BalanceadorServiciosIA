import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIService, ChatMessage } from "../types/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const geminiService: AIService = {
  name: "Gemini",

  async chat(messages: ChatMessage[]) {
    const model = genAI.getGenerativeModel({
      model: "gemini-3-pro-preview"
    });

    // Gemini NO usa roles OpenAI directamente → los adaptamos
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const result = await model.generateContent({ contents });

    return (async function* () {
        yield `\n==== GEMINI SERVICE ====\n`;
        yield result.response.text();
      })();
  },
};
