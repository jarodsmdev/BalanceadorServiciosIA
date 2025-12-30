import OpenAI from "openai";
import type { AIService, ChatMessage } from "../types/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const openaiService: AIService = {
  name: "OpenAI",

  async chat(messages: ChatMessage[]) {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini", // rápido y barato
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
