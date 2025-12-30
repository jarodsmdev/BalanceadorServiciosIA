import { cerebrasService } from "./services/cerebras.ts";
import { deepseekService } from "./services/deepseek.ts";
import { geminiService } from "./services/gemini.ts";
import { groqService } from "./services/groq.ts";
import { openaiService } from "./services/openai.ts";
import type { AIService, ChatMessage } from "./types/types.ts";

const services: AIService[] = [
  groqService,
  cerebrasService,
  geminiService,
  deepseekService,
  openaiService
];

let currentServiceIndex = 0;

// Balanceador 'Round Robin' simple entre servicios AI
function getNextService() {
  const service = services[currentServiceIndex];
  currentServiceIndex = (currentServiceIndex + 1) % services.length;
  return service;
}

const server = Bun.serve({
  port: process.env.PORT ?? 3000,
  async fetch(request) {
    const { pathname } = new URL(request.url);

    if (request.method === "POST" && pathname === "/chat") {
      try {
        const { messages } = (await request.json()) as {
          messages: ChatMessage[];
        };
        const service = getNextService();
        const stream = await service?.chat(messages);

        console.log(`Usando el servicio AI: ${service?.name}`);

        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
          },
        });
      } catch (err) {
        const e = err instanceof Error ? err.message : String(err);

        return new Response(
          JSON.stringify({
            error: "CHAT_FAILED",
            message: e,
          }),
          { status: 500 }
        );
      }
    }
    return new Response("Not Found", { status: 404 });
  },
});

const color = {
  red: (s: string) => `\x1b[31m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[0m`,
};

console.log(`
================================================
 █████╗ ██╗    ██████╗ ███████╗███████╗████████╗
██╔══██╗██║    ██╔══██╗██╔════╝██╔════╝╚══██╔══╝
███████║██║    ██████╔╝█████╗  ███████╗   ██║
██╔══██║██║    ██╔══██╗██╔══╝  ╚════██║   ██║
██║  ██║██║    ██║  ██║███████╗███████║   ██║
╚═╝  ╚═╝╚═╝    ╚═╝  ╚═╝╚══════╝╚══════╝   ╚═╝
================================================`);
console.log(
  color.red("[✔]"),
  color.green("API REST ejecutándose en"),
  color.yellow(server.url.toString())
);
