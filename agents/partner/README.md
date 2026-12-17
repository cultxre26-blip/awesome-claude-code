# Partner: your AI business partner and company strategist

An [eve](https://eve.dev/docs) agent that acts as a candid co-founder for important decisions. It's seeded with the context for **Nest And Numbers**, and you can edit that for any business.

## What it does

- **Decision partner**: restates the decision, says whether it can be undone, lays out options, does the math, names the biggest risk, and gives **one** recommendation with a confidence level.
- **Money math in code**: the `unit_economics` tool calculates MRR, ARR, LTV, LTV:CAC, CAC payback, break-even, runway and a monthly projection, so the agent never makes up numbers.
- **Decision journal**: the `decisions` memory keeps every decision you make (why, expected result, review date) and brings it into every conversation.
- **Second opinions**: the `skeptic` subagent argues against big, hard-to-undo moves, and the `analyst` subagent checks the numbers in base, conservative and upside cases.
- **Skills** it loads when needed: `decision-memo`, `pricing-and-monetization`, `go-to-market`, `financial-model`, `devils-advocate`.
- **Weekly board meeting** (Mondays 8:00 New York time): reviews the journal, flags decisions due for review, picks this week's top 3 priorities, and saves them so Partner opens your next chat with them.

## Layout

```text
agent/
├── agent.ts                      # model + reasoning
├── instructions.md               # who Partner is and how it decides
├── instructions/business.md      # YOUR company context: keep this updated
├── tools/unit_economics.ts       # typed financial calculator
├── lib/unit-economics.ts         # the math (plain TypeScript)
├── memory/decisions.ts           # decision journal
├── skills/*.md                   # load-on-demand playbooks
├── subagents/skeptic/            # devil's advocate
├── subagents/analyst/            # numbers-only analyst
├── schedules/weekly-board-meeting.md
└── channels/eve.ts               # HTTP/REPL access + auth
```

## Run it

Needs Node.js 24+ and access to Vercel AI Gateway (link a Vercel project, or set an AI Gateway key in `.env.local`).

```bash
npm install
npm exec -- eve dev
```

To fire the weekly review on demand while the dev server runs:

```bash
curl -X POST http://localhost:2000/eve/v1/dev/schedules/weekly-board-meeting
```

## Make it yours

1. Fill in the real numbers in `agent/instructions/business.md` (MRR, churn, cash, burn, team).
2. Change the weekly time in `agent/schedules/weekly-board-meeting.md` (`cron` and `timezone`).

## Deploy

```bash
npm exec -- eve link
npm exec -- eve deploy
```

Before deploying:
- Replace `placeholderAuth()` in `agent/channels/eve.ts` with real sign-in (Auth.js, Clerk and similar). The decision journal is one shared journal for a single owner, so only you should be able to reach the agent.
- Run `eve add memory/file` and choose **Install and set up** so the journal is stored in a private Vercel Blob store. Without it, `eve dev` keeps memory in process memory only, and it's lost when the server restarts.

## Later add-ons

- **Slack or email channel**: talk to Partner in Slack, and have the weekly review posted there (switch the schedule to the handler form that sends to a channel).
- **Live data**: a connection to Stripe or your Supabase database so the numbers come from your real metrics.
