import { company, monthlyCost, monthlySaving, people, stats, teams } from "@/lib/data";

export const suggestedQuestions = [
  "Where can we save the most?",
  "Who has tools they aren't using?",
  "Which team spends the most, and is it worth it?",
  "Who is getting the most out of AI?",
];

// Pre-written answers for the suggested questions, used when there's no API key or the request fails.
export const exampleAnswers: Record<string, string> = {
  "Where can we save the most?": `$4,403 a month could be saved, about $52,836 a year. Most of it is in three places:
- Marcus Webb's support bot: $2,020 a month by turning on prompt caching and sending simple questions to a smaller model
- Aisha Rahman's experiments: $1,560 a month from a spending cap on test keys and batch processing
- Sophie Clarke: $419 a month by cancelling Jasper and Midjourney and using a smaller model for social posts
Those three make up $3,999, or 91% of the total.`,
  "Who has tools they aren't using?": `4 paid tools weren't used at all this month, costing $174 a month:
- Sophie Clarke: Midjourney, $60, last opened 51 days ago
- Grace Kim: Microsoft Copilot, $45, last opened 60 days ago
- Tom Gallagher: GitHub Copilot, $39, last opened 34 days ago
- James O'Connor: ChatGPT Business, $30, last opened 42 days ago
Hannah Lee's ChatGPT seat was also only used on 2 days.`,
  "Which team spends the most, and is it worth it?": `Engineering spends the most: $7,010 this month across 3 people, 59% of all AI spend.
- Priya Raman: $2,140, 38 pull requests merged at $56 each
- Aisha Rahman: $3,000, shipped the demand forecast model, with $1,560 a month to save
- Tom Gallagher: $1,870, 3 pull requests merged, with $299 a month to save
Most of it is paying off. The gaps are Aisha's experiment costs and Tom's low output for his spend.`,
  "Who is getting the most out of AI?": `Priya Raman stands out: 38 pull requests merged with AI help at $56 each, below the engineering average of $69.
- Marcus Webb's support bot resolved 11,200 tickets at $0.34 each, against about $7.80 for a person
- Hannah Lee used Copilot on 112 reports for $75 a month
- Leo Martin created 64 design concepts for $90 a month, with no waste`,
};

export function askContext(teamSlug?: string) {
  const s = stats(people);
  return {
    company: company.name,
    month: company.month,
    workingDaysInMonth: company.workingDays,
    currentlyViewingTeam: teams.find((t) => t.slug === teamSlug)?.name ?? "All teams",
    totals: { monthlySpend: s.spend, couldBeSavedPerMonth: s.saving, unusedTools: s.unusedCount, unusedToolCost: s.unusedCost },
    monthlyTrend: s.trend,
    teams: teams.map((t) => ({ name: t.name, people: t.count, monthlySpend: t.spend })),
    people: people.map((p) => ({
      name: p.name,
      role: p.role,
      team: p.team,
      monthlySpend: monthlyCost(p),
      averageForRole: p.roleAverageCost,
      tools: p.tools,
      results: p.output,
      trackedFacts: p.facts,
      suggestions: p.opportunities,
      couldBeSavedPerMonth: monthlySaving(p),
    })),
  };
}
