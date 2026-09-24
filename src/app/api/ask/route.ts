import Anthropic from "@anthropic-ai/sdk";
import { askContext, exampleAnswers } from "@/lib/ask";

export const maxDuration = 60;

const SYSTEM = `You are Payback's analyst. A CFO is asking about how their company uses AI tools, using this month's tracking data (JSON below the question).

Rules:
- Use only the data. Never invent a number, person, tool or reason. If the data can't answer the question, say so in one sentence and suggest what it can answer.
- Start with a one-sentence direct answer that includes the key number.
- Then up to 4 bullet points, each starting with "- ", naming people by full name with dollar amounts.
- Optionally one short closing sentence. Keep the whole answer under 90 words.
- If the CFO is viewing one team, focus on that team unless the question is about the whole company.
- Plain, friendly Australian English. Sentence case. No markdown headings, no bold, no exclamation marks. Amounts in AUD like $1,234.`;

const plain = (text: string, source: "ai" | "example") =>
  new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "x-source": source } });

export async function POST(req: Request) {
  const { question, team } = (await req.json()) as { question: string; team?: string };
  const example = exampleAnswers[question.trim()];

  if (!process.env.ANTHROPIC_API_KEY) {
    return plain(example ?? "Live answers need an API key. Try one of the suggested questions for now.", "example");
  }

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: "claude-opus-5",
    max_tokens: 1500,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM,
    messages: [
      {
        role: "user",
        content: `Question: ${question}\n\nTracking data:\n${JSON.stringify(askContext(team))}`,
      },
    ],
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      stream.on("text", (text) => {
        sent = true;
        controller.enqueue(encoder.encode(text));
      });
      try {
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" && !sent) {
          controller.enqueue(encoder.encode("I can't answer that one. Try asking about spend, savings or tool use."));
        }
      } catch (err) {
        console.error("ask failed", err);
        if (!sent) controller.enqueue(encoder.encode(example ?? "The AI request failed. Try again in a moment."));
      }
      controller.close();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "x-source": "ai" } });
}
