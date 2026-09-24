# Payback

A CFO dashboard for company AI spend. It shows how each person uses AI tools, what they cost, and what could be saved. The AI writes a summary and suggestions for each person, and the CFO can email them.

All data is fictional example data (Tallwood Group).

## Run locally

```bash
npm install
echo "ANTHROPIC_API_KEY=your-key" > .env.local   # optional: without it, pre-written example summaries are shown
npm run dev
```

Open http://localhost:3000.

## How it works

- `src/lib/data.ts`: example tracking data for 9 people. Every number and saving is worked out in code.
- `src/app/api/analyze/route.ts`: sends one person's tracking data to Claude, which writes the 5 summary points (usage, cost, results, right tools, waste), the suggestions and the email. Falls back to the example text if there's no key.
- `src/app/(app)/page.tsx`: the dashboard, with charts, Ask Payback and a team filter.
- `src/app/(app)/people/page.tsx`: everyone, with their tools, spend and suggestions.
- `src/app/(app)/people/[id]`: a person's profile and the email preview.
- `src/app/pitch`: the pitch deck (arrow keys, F for full screen, N for notes).
