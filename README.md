# MarketPulse AI

MarketPulse AI is a premium, dark-mode market intelligence application built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Recharts, TanStack Query, Zustand, and an OpenAI-compatible insight layer.

It is designed to feel closer to a polished financial product than a generic dashboard: live index cards, macro summaries, movers, sector heatmaps, company report pages, watchlists, search-driven exploration, and grounded AI commentary all sit behind normalized server-side services and resilient provider fallbacks.

## Features

- Real-time-style market dashboard for U.S. equities and macro context
- Yahoo Finance-first market data adapter with graceful mock fallback
- News aggregation with Yahoo search news by default, plus GNews or NewsAPI support
- AI-generated market, company, and search summaries with deterministic fallback behavior
- Company intelligence pages with range charts, snapshot metrics, bull vs bear framing, peers, and business-positioning insight
- Search that routes exact matches to company pages and broader questions to a structured answer surface
- Local-persisted watchlist with add/remove flows and live quote refresh
- Loading, empty, and error states across major sections
- Vercel-ready environment variable setup with no hardcoded secrets

## Architecture

### Stack

- Frontend: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, Recharts
- Client state and data: Zustand, TanStack Query
- Backend: Next.js route handlers and server-side service layer
- AI: OpenAI-compatible client via the official `openai` SDK
- Testing: Vitest + Testing Library

### App shape

```text
src/
  app/
    api/
    company/[symbol]/
    markets/
    search/
    watchlist/
  components/
    cards/
    charts/
    layout/
    providers/
    search/
    shell/
    states/
  features/
    company/
    dashboard/
    markets/
    search/
    watchlist/
  lib/
    api/
    constants/
    store/
    types/
    validations/
  server/
    ai/
    cache/
    mocks/
    providers/
    services/
    transforms/
  tests/
    components/
    unit/
```

### Data flow

1. App pages call server services for initial render.
2. Services use provider abstractions rather than raw upstream payloads.
3. Providers try live data first, then fall back to demo data when live calls fail or keys are missing.
4. Route handlers expose normalized `/api/*` contracts to the client.
5. Client components use TanStack Query for refresh and cache coordination.
6. AI summaries are generated from normalized data and recent headlines, then validated before rendering.

### Provider strategy

- Primary market data: `YahooFinanceProvider`
- News: `HybridNewsProvider` using Yahoo search news, GNews, or NewsAPI
- Secondary market fallback: `SecondaryMarketProvider` with Finnhub peers
- Safety net: `MockMarketProvider`

## Setup

## Product Guide

See `docs/PRODUCT_GUIDE.md` for a detailed walkthrough of how MarketPulse AI works, how to use each section, how the data flows, and how to interpret the screens like a premium terminal.

### Requirements

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Environment

Create a local `.env.local` from the example file:

```bash
copy .env.example .env.local
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | No | Enables AI insight generation |
| `OPENAI_BASE_URL` | No | Custom OpenAI-compatible endpoint |
| `OPENAI_MODEL` | No | Model name for summaries |
| `GNEWS_API_KEY` | No | Live financial news fallback |
| `NEWS_API_KEY` | No | Alternative live financial news source |
| `FINNHUB_API_KEY` | No | Company peer lookup fallback |
| `NEXT_PUBLIC_APP_URL` | No | Useful for deployment metadata or external callbacks |

If no external keys are configured, the app still runs using Yahoo-compatible endpoints and curated demo fallback data.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run test
npm run test:run
```

## Screenshots

Add your own screenshots after running the app:

```text
docs/
  screenshots/
    dashboard.png
    markets.png
    company.png
    watchlist.png
    search.png
```

## Notes on AI behavior

- AI is additive, not required for the interface to function.
- Every major AI response has a deterministic fallback.
- Prompts are written to avoid hype and separate facts from interpretation.
- If live data is thin, the UI surfaces that clearly instead of pretending certainty.

## Testing

Included test coverage covers:

- formatting utilities
- search intent parsing
- AI schema validation
- component rendering for core cards

Run the full suite with:

```bash
npm run test:run
```

## Deployment

This project is ready to deploy on Vercel:

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add the environment variables you want to enable.
4. Deploy.

The app will still render a polished experience even if only partial live-data credentials are available.

## Future roadmap

- Authentication and cloud-synced watchlists
- Economic calendar and earnings calendar integrations
- Server-side user workspaces and saved searches
- More advanced chart overlays and technical indicators
- Streaming market updates
- Multi-asset coverage across crypto, fixed income, FX, and commodities
