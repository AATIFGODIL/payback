// Example data only. Tallwood Group and everyone in it are fictional.

export const company = {
  name: "Tallwood Group",
  month: "September 2026",
  workingDays: 21,
  cfo: { name: "Rachel Ng", title: "CFO" },
};

export type Tool = {
  name: string;
  monthlyCost: number;
  activeDays: number; // out of company.workingDays
  lastUsed: string;
};

export type Suggestion = {
  title: string;
  detail: string;
  monthlySaving: number;
};

export type Summary = {
  usage: string;
  cost: string;
  results: string;
  rightTools: string;
  waste: string;
};

export type Analysis = {
  summary: Summary;
  suggestions: Suggestion[];
  email: { subject: string; body: string };
};

export type Person = {
  id: string;
  name: string;
  firstName: string;
  role: string;
  team: string;
  avatar: string;
  tools: Tool[];
  roleAverageCost: number;
  output: string;
  facts: string[];
  // Savings are worked out from the tracking data by code. The AI writes the words around them.
  opportunities: Suggestion[];
  example: Analysis;
};

export const summaryLabels: { key: keyof Summary; label: string }[] = [
  { key: "usage", label: "Usage" },
  { key: "cost", label: "Cost" },
  { key: "results", label: "Results" },
  { key: "rightTools", label: "Right tools" },
  { key: "waste", label: "Waste" },
];

const sign = `Thanks,\n${company.cfo.name}\n${company.cfo.title}, ${company.name}`;

export const people: Person[] = [
  {
    id: "marcus-webb",
    name: "Marcus Webb",
    firstName: "Marcus",
    role: "Support lead",
    team: "Customer support",
    avatar: "/avatars/marcus.svg",
    tools: [
      { name: "Support bot (Claude API)", monthlyCost: 3850, activeDays: 21, lastUsed: "Today" },
      { name: "ChatGPT Business", monthlyCost: 30, activeDays: 14, lastUsed: "2 days ago" },
    ],
    roleAverageCost: 3880,
    output: "The support bot resolved 11,200 tickets without a person, at $0.34 each. A ticket handled by a person costs about $7.80.",
    facts: [
      "The bot sends the same 6,000-word instructions with every message and doesn't use prompt caching.",
      "58% of messages are simple yes/no questions, all answered by the largest model.",
    ],
    opportunities: [
      {
        title: "Turn on prompt caching for the support bot",
        detail: "It sends the same 6,000-word instructions with every message. Caching them cuts that part of the bill sharply.",
        monthlySaving: 1400,
      },
      {
        title: "Send simple questions to a smaller model",
        detail: "58% of messages are simple yes/no questions. A smaller model answers these for much less.",
        monthlySaving: 620,
      },
    ],
    example: {
      summary: {
        usage: "Runs the support bot around the clock, and uses ChatGPT on most working days.",
        cost: "$3,880 this month. Almost all of it, $3,850, is the support bot.",
        results: "The bot resolved 11,200 tickets on its own, at $0.34 each. A person costs about $7.80 per ticket.",
        rightTools: "58% of questions are simple yes/no ones, but every one goes to the largest, most expensive model.",
        waste: "The bot resends the same 6,000-word instructions with every message instead of caching them.",
      },
      suggestions: [],
      email: {
        subject: "Two changes that would cut the support bot's cost by half",
        body: `Hi Marcus,\n\nThe support bot is doing great work: 11,200 tickets resolved this month at $0.34 each. We found two changes that would cut its cost by about half, with little change for customers:\n\n1. Turn on prompt caching. The bot sends the same 6,000-word instructions with every message.\n2. Send simple yes/no questions to a smaller model. That's 58% of messages.\n\nTogether these would save about $2,020 a month. Could you and the engineering team look at this next sprint?\n\n${sign}`,
      },
    },
  },
  {
    id: "aisha-rahman",
    name: "Aisha Rahman",
    firstName: "Aisha",
    role: "Data scientist",
    team: "Engineering",
    avatar: "/avatars/aisha.svg",
    tools: [
      { name: "Claude API (experiments)", monthlyCost: 2960, activeDays: 18, lastUsed: "Today" },
      { name: "Cursor", monthlyCost: 40, activeDays: 17, lastUsed: "Yesterday" },
    ],
    roleAverageCost: 620,
    output: "Shipped the new demand forecast model to production this month.",
    facts: [
      "A test key ran all weekend on 12–13 Sep and cost $860.",
      "Overnight analysis jobs run at full price instead of through batch processing, which costs half as much.",
    ],
    opportunities: [
      {
        title: "Put a spending cap on test keys",
        detail: "A test key ran all weekend on 12–13 Sep and cost $860. A cap stops runaway runs automatically.",
        monthlySaving: 860,
      },
      {
        title: "Run overnight jobs through batch processing",
        detail: "Batch processing costs half as much for work that doesn't need an instant answer.",
        monthlySaving: 700,
      },
    ],
    example: {
      summary: {
        usage: "Uses the Claude API for experiments on most working days, plus Cursor for code.",
        cost: "$3,000 this month, about 5 times the engineering average of $620.",
        results: "Shipped the new demand forecast model to production this month.",
        rightTools: "Overnight analysis jobs pay full price when they could run in batch mode for half the cost.",
        waste: "A test key ran all weekend on 12–13 Sep and cost $860.",
      },
      suggestions: [],
      email: {
        subject: "Two quick fixes for your experiment costs",
        body: `Hi Aisha,\n\nCongratulations on shipping the demand forecast model. While reviewing our AI costs, we found two easy fixes for your experiments:\n\n1. Put a spending cap on test keys. One ran all weekend on 12–13 Sep and cost $860.\n2. Run overnight analysis jobs through batch processing. It costs half as much for work that doesn't need an instant answer.\n\nTogether these would save about $1,560 a month. Let me know if you'd like help setting them up.\n\n${sign}`,
      },
    },
  },
  {
    id: "sophie-clarke",
    name: "Sophie Clarke",
    firstName: "Sophie",
    role: "Marketing lead",
    team: "Marketing",
    avatar: "/avatars/sophie.svg",
    tools: [
      { name: "Campaign generator (OpenAI API)", monthlyCost: 481, activeDays: 16, lastUsed: "Today" },
      { name: "Jasper", monthlyCost: 69, activeDays: 4, lastUsed: "9 days ago" },
      { name: "Midjourney", monthlyCost: 60, activeDays: 0, lastUsed: "51 days ago" },
      { name: "ChatGPT Business", monthlyCost: 30, activeDays: 19, lastUsed: "Today" },
    ],
    roleAverageCost: 210,
    output: "Published 22 campaign pieces with AI help.",
    facts: [
      "Jasper and ChatGPT are both used for writing copy.",
      "Midjourney hasn't been opened in 51 days.",
      "The campaign generator uses the largest model for social posts under 50 words.",
    ],
    opportunities: [
      {
        title: "Cancel Jasper",
        detail: "ChatGPT already covers copywriting and is used almost every day. Jasper was used on 4 days.",
        monthlySaving: 69,
      },
      {
        title: "Cancel Midjourney",
        detail: "It hasn't been opened in 51 days.",
        monthlySaving: 60,
      },
      {
        title: "Use a smaller model for social posts",
        detail: "The campaign generator uses the largest model for posts under 50 words.",
        monthlySaving: 290,
      },
    ],
    example: {
      summary: {
        usage: "Uses ChatGPT almost every day. Jasper was used on 4 days, and Midjourney not at all in 51 days.",
        cost: "$640 this month, about 3 times the marketing average of $210.",
        results: "Published 22 campaign pieces with AI help.",
        rightTools: "Pays for two writing tools, Jasper and ChatGPT, that do the same job.",
        waste: "The campaign generator uses the largest model for posts under 50 words.",
      },
      suggestions: [],
      email: {
        subject: "Three ways to trim your AI tools",
        body: `Hi Sophie,\n\n22 campaign pieces this month is a great result. We reviewed our AI tools and found three ways to spend less without slowing you down:\n\n1. Cancel Jasper. ChatGPT covers the same copywriting, and you use it almost every day.\n2. Cancel Midjourney. It hasn't been opened in 51 days.\n3. Switch the campaign generator to a smaller model for short social posts.\n\nTogether these would save about $419 a month.\n\n${sign}`,
      },
    },
  },
  {
    id: "tom-gallagher",
    name: "Tom Gallagher",
    firstName: "Tom",
    role: "Software engineer",
    team: "Engineering",
    avatar: "/avatars/tom.svg",
    tools: [
      { name: "Codex", monthlyCost: 1831, activeDays: 21, lastUsed: "Today" },
      { name: "GitHub Copilot", monthlyCost: 39, activeDays: 0, lastUsed: "34 days ago" },
    ],
    roleAverageCost: 620,
    output: "Merged 3 pull requests with AI help. The engineering average is 9.",
    facts: [
      "An agent ran overnight on 10 Sep and cost $310 before it was stopped.",
      "GitHub Copilot hasn't been opened in 34 days.",
    ],
    opportunities: [
      {
        title: "Cancel the GitHub Copilot seat",
        detail: "Codex already covers the same work, and Copilot hasn't been opened in 34 days.",
        monthlySaving: 39,
      },
      {
        title: "Set a nightly spending limit on agents",
        detail: "One overnight run on 10 Sep cost $310. A $50 limit would have stopped it early.",
        monthlySaving: 260,
      },
      {
        title: "Spend a week pairing with Priya",
        detail: "Priya merged 38 pull requests with AI help this month, at $56 each.",
        monthlySaving: 0,
      },
    ],
    example: {
      summary: {
        usage: "Uses Codex every working day. Hasn't opened GitHub Copilot in 34 days.",
        cost: "$1,870 this month, about 3 times the engineering average of $620.",
        results: "Merged 3 pull requests with AI help. The engineering average is 9.",
        rightTools: "Pays for two coding assistants that do the same job, and only uses one.",
        waste: "An agent ran overnight on 10 Sep and cost $310 before anyone noticed.",
      },
      suggestions: [],
      email: {
        subject: "A few ways to get more from your AI tools",
        body: `Hi Tom,\n\nThanks for being one of our most active Codex users. We looked at how our AI tools were used this month and found a few easy wins for you:\n\n1. Cancel your GitHub Copilot seat. Codex covers the same work, and Copilot hasn't been opened in 34 days.\n2. Set a nightly spending limit on agents. One overnight run on 10 Sep cost $310.\n3. Spend a week pairing with Priya. Her setup is working really well.\n\nTogether these would save about $299 a month. Happy to chat if any of this doesn't fit how you work.\n\n${sign}`,
      },
    },
  },
  {
    id: "grace-kim",
    name: "Grace Kim",
    firstName: "Grace",
    role: "HR advisor",
    team: "People and culture",
    avatar: "/avatars/grace.svg",
    tools: [{ name: "Microsoft Copilot", monthlyCost: 45, activeDays: 0, lastUsed: "60 days ago" }],
    roleAverageCost: 60,
    output: "No AI use recorded this month.",
    facts: ["Microsoft Copilot hasn't been opened in 60 days."],
    opportunities: [
      {
        title: "Offer training, or free up the Copilot seat",
        detail: "Copilot hasn't been opened in 60 days. A short session might make it useful. If not, the seat can go to someone else.",
        monthlySaving: 45,
      },
    ],
    example: {
      summary: {
        usage: "Hasn't opened Microsoft Copilot in 60 days.",
        cost: "$45 this month, all of it for a seat that isn't used.",
        results: "No AI use recorded this month.",
        rightTools: "Only has Copilot, and isn't using it yet.",
        waste: "A $45 Copilot seat that hasn't been used in 60 days.",
      },
      suggestions: [],
      email: {
        subject: "Is Copilot useful for you?",
        body: `Hi Grace,\n\nYour Copilot seat hasn't been used in 60 days. That's completely fine, but we want to make sure it's worth having.\n\nWould a short training session help? If not, we'll pass the seat to someone else and save $45 a month.\n\n${sign}`,
      },
    },
  },
  {
    id: "hannah-lee",
    name: "Hannah Lee",
    firstName: "Hannah",
    role: "Finance analyst",
    team: "Finance",
    avatar: "/avatars/hannah.svg",
    tools: [
      { name: "Microsoft Copilot", monthlyCost: 45, activeDays: 19, lastUsed: "Today" },
      { name: "ChatGPT Business", monthlyCost: 30, activeDays: 2, lastUsed: "16 days ago" },
    ],
    roleAverageCost: 70,
    output: "Used Copilot in Excel on 112 reports this month.",
    facts: ["ChatGPT was used on 2 days this month."],
    opportunities: [
      {
        title: "Cancel the ChatGPT seat",
        detail: "Copilot covers the same work and is used almost every day. ChatGPT was used on 2 days.",
        monthlySaving: 30,
      },
    ],
    example: {
      summary: {
        usage: "Uses Microsoft Copilot almost every working day. ChatGPT on just 2 days.",
        cost: "$75 this month, in line with the finance average of $70.",
        results: "Used Copilot in Excel on 112 reports this month.",
        rightTools: "Copilot does the job. ChatGPT mostly sits unused.",
        waste: "One ChatGPT seat that's barely used.",
      },
      suggestions: [],
      email: {
        subject: "One small change to your AI tools",
        body: `Hi Hannah,\n\nYou're getting great use out of Copilot: 112 reports this month. Since ChatGPT was only used on 2 days, we'd like to cancel that seat and keep Copilot. That saves $30 a month.\n\nIf you rely on ChatGPT for something Copilot can't do, just let me know.\n\n${sign}`,
      },
    },
  },
  {
    id: "james-oconnor",
    name: "James O'Connor",
    firstName: "James",
    role: "Sales manager",
    team: "Sales",
    avatar: "/avatars/james.svg",
    tools: [
      { name: "Microsoft Copilot", monthlyCost: 45, activeDays: 3, lastUsed: "6 days ago" },
      { name: "ChatGPT Business", monthlyCost: 30, activeDays: 0, lastUsed: "42 days ago" },
    ],
    roleAverageCost: 80,
    output: "Drafted 4 proposals with Copilot.",
    facts: ["ChatGPT hasn't been opened in 42 days.", "Copilot was used on 3 days."],
    opportunities: [
      {
        title: "Cancel the ChatGPT seat",
        detail: "It hasn't been opened in 42 days.",
        monthlySaving: 30,
      },
      {
        title: "Book a 30-minute Copilot session",
        detail: "Copilot was used on 3 days. Most of the sales team uses it daily for proposals and follow-up emails.",
        monthlySaving: 0,
      },
    ],
    example: {
      summary: {
        usage: "Used Copilot on 3 days this month. Hasn't opened ChatGPT in 42 days.",
        cost: "$75 this month, close to the sales average of $80.",
        results: "Drafted 4 proposals with Copilot.",
        rightTools: "Has two assistants but barely uses either.",
        waste: "The ChatGPT seat hasn't been used in 42 days.",
      },
      suggestions: [],
      email: {
        subject: "Getting more from Copilot",
        body: `Hi James,\n\nWe noticed ChatGPT hasn't been opened in 42 days, so we'd like to cancel that seat. That saves $30 a month.\n\nMost of the sales team uses Copilot every day for proposals and follow-up emails. Would a 30-minute session on how they use it help? Happy to set it up.\n\n${sign}`,
      },
    },
  },
  {
    id: "priya-raman",
    name: "Priya Raman",
    firstName: "Priya",
    role: "Senior engineer",
    team: "Engineering",
    avatar: "/avatars/priya.svg",
    tools: [
      { name: "Claude Code", monthlyCost: 2100, activeDays: 21, lastUsed: "Today" },
      { name: "Cursor", monthlyCost: 40, activeDays: 20, lastUsed: "Today" },
    ],
    roleAverageCost: 620,
    output: "Merged 38 pull requests with AI help, at $56 each. The engineering average is 9, at $69 each.",
    facts: ["Highest output in Engineering this month."],
    opportunities: [
      {
        title: "Share her setup with the team",
        detail: "Her cost per merged pull request is $56, below the team average of $69. A short demo could help others.",
        monthlySaving: 0,
      },
    ],
    example: {
      summary: {
        usage: "Uses Claude Code and Cursor almost every working day.",
        cost: "$2,140 this month, the highest in Engineering, and it pays off.",
        results: "Merged 38 pull requests with AI help, more than 4 times the engineering average of 9.",
        rightTools: "Claude Code for bigger changes, Cursor for quick edits. Both earn their place.",
        waste: "No waste found this month.",
      },
      suggestions: [],
      email: {
        subject: "Your AI setup is working. Would you share it?",
        body: `Hi Priya,\n\nYour results stand out: 38 pull requests merged with AI help this month, at $56 each, below the team average of $69.\n\nWould you be up for a 20-minute demo of your setup for the engineering team? It could help others get the same results.\n\n${sign}`,
      },
    },
  },
  {
    id: "leo-martin",
    name: "Leo Martin",
    firstName: "Leo",
    role: "Product designer",
    team: "Product",
    avatar: "/avatars/leo.svg",
    tools: [
      { name: "Midjourney", monthlyCost: 60, activeDays: 18, lastUsed: "Today" },
      { name: "ChatGPT Business", monthlyCost: 30, activeDays: 20, lastUsed: "Today" },
    ],
    roleAverageCost: 95,
    output: "Created 64 design concepts with AI help.",
    facts: [],
    opportunities: [],
    example: {
      summary: {
        usage: "Uses Midjourney and ChatGPT almost every working day.",
        cost: "$90 this month, in line with the product average of $95.",
        results: "Created 64 design concepts with AI help.",
        rightTools: "Each tool has a clear job: Midjourney for images, ChatGPT for writing.",
        waste: "No waste found this month.",
      },
      suggestions: [],
      email: {
        subject: "Thanks for making great use of your AI tools",
        body: `Hi Leo,\n\nJust a quick note: you're getting great value from Midjourney and ChatGPT. 64 design concepts this month, with no waste at all.\n\nThanks for setting a great example.\n\n${sign}`,
      },
    },
  },
];

// The example analysis uses the code-worked suggestions directly.
for (const p of people) p.example.suggestions = p.opportunities;

export function monthlyCost(p: Person) {
  return p.tools.reduce((sum, t) => sum + t.monthlyCost, 0);
}

export function monthlySaving(p: Person) {
  return p.opportunities.reduce((sum, o) => sum + o.monthlySaving, 0);
}

export function getPerson(id: string) {
  return people.find((p) => p.id === id);
}

export function totals() {
  const spend = people.reduce((s, p) => s + monthlyCost(p), 0);
  const saving = people.reduce((s, p) => s + monthlySaving(p), 0);
  const suggestions = people.reduce((s, p) => s + p.opportunities.length, 0);
  const tools = new Set(people.flatMap((p) => p.tools.map((t) => t.name))).size;
  return { spend, saving, suggestions, tools, people: people.length };
}

export const money = (n: number) => `$${n.toLocaleString("en-AU")}`;

// ---- Teams, filters and chart helpers ----

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Monthly AI budget each team planned for September (example data). Adds up to $10,500.
export const teamBudgets: Record<string, number> = {
  Engineering: 6000,
  "Customer support": 3200,
  Marketing: 700,
  Product: 150,
  Finance: 150,
  Sales: 150,
  "People and culture": 150,
};

export const teams = Array.from(new Set(people.map((p) => p.team)))
  .map((name) => {
    const members = people.filter((p) => p.team === name);
    return {
      name,
      slug: slug(name),
      count: members.length,
      spend: members.reduce((s, p) => s + monthlyCost(p), 0),
      budget: teamBudgets[name] ?? 0,
    };
  })
  .sort((a, b) => b.spend - a.spend);

export function peopleInTeam(teamSlug?: string) {
  const team = teams.find((t) => t.slug === teamSlug);
  return { team, members: team ? people.filter((p) => p.team === team.name) : people };
}

export const toolLabel = (name: string) => name.replace(/ \(.+\)/, "");

// Example trend: each month's spend as a share of September's.
export const trendMonths = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const trendShare = [0.58, 0.66, 0.73, 0.8, 0.88, 1];
// Example plan: each month's budget as a share of September's.
const planShare = [7200, 7900, 8500, 9100, 9800, 10500].map((v) => v / 10500);

export function stats(members: Person[]) {
  const spend = members.reduce((s, p) => s + monthlyCost(p), 0);
  const saving = members.reduce((s, p) => s + monthlySaving(p), 0);
  const suggestions = members.reduce((s, p) => s + p.opportunities.length, 0);
  const allTools = members.flatMap((p) => p.tools);
  const unused = allTools.filter((t) => t.activeDays === 0);
  const plan = Array.from(new Set(members.map((p) => p.team))).reduce((sum, t) => sum + (teamBudgets[t] ?? 0), 0);
  const trend = trendShare.map((share, i) => ({
    month: trendMonths[i],
    spend: Math.round(spend * share),
    plan: Math.round(plan * planShare[i]),
  }));
  const lastMonth = trend[trend.length - 2].spend;

  const byTool = new Map<string, number>();
  for (const t of allTools) byTool.set(toolLabel(t.name), (byTool.get(toolLabel(t.name)) ?? 0) + t.monthlyCost);

  return {
    spend,
    plan,
    overPlan: spend - plan,
    saving,
    suggestions,
    toolCount: allTools.length,
    unusedCount: unused.length,
    unusedCost: unused.reduce((s, t) => s + t.monthlyCost, 0),
    changePct: lastMonth ? Math.round(((spend - lastMonth) / lastMonth) * 100) : 0,
    trend,
    byTool: [...byTool.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value),
  };
}
