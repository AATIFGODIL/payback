import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { company, getPerson, monthlyCost, monthlySaving, type Analysis } from "@/lib/data";

export const maxDuration = 60;

const Result = z.object({
  summary: z.object({
    usage: z.string(),
    cost: z.string(),
    results: z.string(),
    rightTools: z.string(),
    waste: z.string(),
  }),
  suggestions: z.array(z.object({ title: z.string(), detail: z.string(), monthlySaving: z.number() })),
  email: z.object({ subject: z.string(), body: z.string() }),
});

const SYSTEM = `You are the analyst inside Payback, a tool that helps a CFO understand how each employee uses company-paid AI tools.
You receive one employee's tracked usage data. Write for the CFO in plain, friendly Australian English.

Rules:
- Use only facts and numbers in the data. Never invent a number, date or tool.
- summary: one or two short sentences for each of the five headings (usage, cost, results, rightTools, waste). Compare cost with roleAverageCost. If there is nothing to report under a heading, say so plainly (for example "No waste found this month.").
- suggestions: exactly one per item in "opportunities", in the same order, keeping each monthlySaving exactly as given. You may reword the title and detail, but keep the meaning.
- email: from the CFO to the employee. Warm and encouraging, never blaming. Start with something they are doing well, then list the suggestions as a numbered list, then the total monthly saving if it is above zero. Sign it "Thanks,\\n${company.cfo.name}\\n${company.cfo.title}, ${company.name}".
- Sentence case. No exclamation marks. No jargon.`;

export async function POST(req: Request) {
  const { id } = (await req.json()) as { id: string };
  const person = getPerson(id);
  if (!person) return Response.json({ error: "Person not found." }, { status: 404 });

  const fallback = (reason: string) =>
    Response.json({ source: "example", reason, analysis: person.example satisfies Analysis });

  if (!process.env.ANTHROPIC_API_KEY) return fallback("No API key set.");

  const data = {
    month: company.month,
    workingDays: company.workingDays,
    name: person.name,
    firstName: person.firstName,
    role: person.role,
    team: person.team,
    tools: person.tools,
    totalMonthlyCost: monthlyCost(person),
    roleAverageCost: person.roleAverageCost,
    results: person.output,
    trackedFacts: person.facts,
    opportunities: person.opportunities,
    totalMonthlySaving: monthlySaving(person),
  };

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.parse({
      model: "claude-opus-5",
      max_tokens: 4000,
      output_config: { effort: "low", format: betaZodOutputFormat(Result) },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(data, null, 2) }],
    });

    if (response.stop_reason === "refusal" || !response.parsed_output) return fallback("No result from the model.");

    const analysis = response.parsed_output;
    // Numbers always come from code, never from the model.
    analysis.suggestions = person.opportunities.map((o, i) => ({
      title: analysis.suggestions[i]?.title ?? o.title,
      detail: analysis.suggestions[i]?.detail ?? o.detail,
      monthlySaving: o.monthlySaving,
    }));
    return Response.json({ source: "ai", analysis });
  } catch (err) {
    console.error("analyze failed", err);
    return fallback("The AI request failed.");
  }
}
