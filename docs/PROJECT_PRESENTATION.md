# MarketPulse AI: Real-Time Market Intelligence, Built Like a Product

If you’ve ever wished Bloomberg-style market density was easier to read, faster to navigate, and practical for everyday investors, MarketPulse AI is that idea brought to life.

MarketPulse AI is a production-ready web app that combines live market data, live news flow, watchlists, search-driven exploration, and grounded AI summaries. It is designed as a modern, premium “terminal surface” that answers one question over and over:

**What’s happening right now, why is it happening, and what should I look at next?**

This document is written so you can use it as:
- A project presentation (overview + architecture + demo walkthrough)
- A GitHub project description (how it works + how to use)
- A long-form LinkedIn post (product story + learning + outcomes)

---

## 1. What MarketPulse AI Is

MarketPulse AI is a market intelligence platform with these core capabilities:

1. **Live market overview**
   - Top indices (S&P 500, Nasdaq, Dow, VIX)
   - Sector performance (proxy/ETF-based)
   - Top gainers/losers
   - A live news wire

2. **Company intelligence reports**
   - Real-time-ish quote (with pre/post-market awareness when available)
   - Range charts (1D/5D/1M/6M/1Y/MAX)
   - Company snapshot (market cap, P/E, volume, 52w range, sector/industry)
   - News feed + related companies
   - “Bull vs Bear” narrative and key drivers
   - A marketing/positioning insight section (differentiator)

3. **Global search**
   - Ticker lookup (`TSLA`, `AAPL`)
   - Company name lookup (“Tesla”, “Nvidia”)
   - Natural language questions (“Why is Tesla down?”, “What is happening in semiconductors?”)
   - Intelligent routing (redirects to company pages when appropriate)

4. **Watchlist**
   - Add/remove symbols
   - Local persistence (local storage)
   - Auto-refreshing quotes
   - One-line narrative cues

---

## 2. Why We Built It This Way (Product and Engineering Rationale)

### 2.1 Premium density without chaos
Most dashboards fail by being either:
- Too sparse (no signal density), or
- Too busy (unreadable visual noise)

MarketPulse AI is designed as a balanced terminal:
- Strong hierarchy
- Predictable layout
- Dark, black/white-first palette
- Restrained color (green/red for numbers only; dark blue as accent)

### 2.2 Provider-agnostic architecture
Market data APIs are brittle: rate limits, downtime, field gaps, inconsistent coverage.

So the UI does not depend on any single upstream payload shape.
Instead:
- Providers are wrapped behind adapters.
- Data is normalized into stable internal types.
- The UI consumes only normalized contracts.

This makes it realistic to swap providers later (Yahoo → Finnhub → paid feed) without rewriting the UI.

### 2.3 “Live” is polling + caching strategy, not hype
True streaming requires paid feeds and careful infra.
For a deployable public MVP, we define “live” as:
- Fast refresh intervals (e.g. 15–30s for key surfaces)
- Dynamic API routes (no static caching)
- UI that clearly reflects refresh timestamps

### 2.4 AI is augmentation, never a dependency
AI is used to improve comprehension, not to replace data:
- Output is concise, analyst-style, no hype
- Facts are separated from interpretation
- If AI fails or keys are missing, the app falls back to deterministic summaries

This keeps the experience robust and honest.

---

## 3. How It Works (Architecture in Human Terms)

### 3.1 The layers

1. **UI / Pages**
   - Dashboard: `/`
   - Markets: `/markets`
   - Company: `/company/[symbol]`
   - Watchlist: `/watchlist`
   - Search: `/search`

2. **API routes (`/api/*`)**
   - The backend-for-frontend layer
   - Validates inputs
   - Calls services
   - Returns normalized JSON

3. **Services**
   - Business logic: “get market overview”, “get company page data”
   - Handles caching and fallback logic

4. **Providers**
   - Data adapters for quotes/history/news/search
   - Provider failures do not crash the UI; we degrade gracefully

5. **AI layer**
   - Takes normalized market + headline context
   - Produces structured insight output (schema-validated)

### 3.2 The “normalize everything” rule
Upstream payloads are never shown directly in the UI.
Everything becomes app-native types: indices, quotes, movers, headlines, sector tiles.

That’s the main reason the product feels cohesive even when providers change.

---

## 4. How To Use It (Like a Terminal)

The most practical way to use MarketPulse AI is a loop:

1. **Start at the dashboard**
2. **Identify leadership and narrative**
3. **Click into a mover or a sector**
4. **Read a company report**
5. **Save to watchlist**
6. **Ask a follow-up question**

Below is the section-by-section guide.

---

## 5. Dashboard (`/`): What Each Section Tells You

### 5.1 Top Index Cards (S&P 500 / Nasdaq / Dow / VIX)
What it answers:
- “Which way is the market leaning?”
- “Is risk rising (VIX up) or easing (VIX down)?”

How to read:
- Price and % move are the headline.
- The sparkline is the “shape” of the session (trend vs chop).
- Green/red is only for direction, not decoration.

### 5.2 Live Index Trend (multi-line chart)
What it answers:
- “Are indices moving together or diverging?”
- “Is leadership concentrated (Nasdaq underperforms, Dow holds)?”

How to use:
- Look for divergence; that often signals rotation rather than broad risk-on/risk-off.

### 5.3 Macro Market Summary (AI Insight Card)
What it answers:
- “What happened today in plain language?”
- “What are the likely drivers?”

How to read:
- Facts: should match visible numbers or headlines.
- Interpretation: plausible explanation, not certainty.
- Confidence: a quality hint based on how complete the inputs were.

### 5.4 Live Wire (News Feed)
What it answers:
- “What is the market talking about right now?”
- “Which story is dominating the flow?”

How to use:
- Click sources to validate.
- Treat it like a tape: headline flow often precedes narrative shifts.

### 5.5 Recent Developments (Digest Cards)
What it answers:
- “Give me the top 3–6 story threads without scrolling.”

How to use:
- Great when you want context quickly before you click into companies.

### 5.6 Sector Heatmap (Proxy Tiles)
What it answers:
- “Where is leadership?”
- “Which sector is the drag?”

Important note:
- This MVP uses proxy tiles (ETF-based) for broad coverage and reliability.
- If you want constituent-level heatmaps later, we can integrate a richer feed.

### 5.7 Right Rail: Watchlist / Movers / Sector Performance
What it answers:
- Watchlist: “How are my names doing?”
- Movers: “Which names are being singled out?”
- Sector list: “Which sectors are confirming the move?”

How to use:
- Use Movers to choose which company report to read next.
- Use Watchlist as your “personal tape”.

---

## 6. Markets (`/markets`): The Broader View

Markets is the “zoomed out” dashboard:
- Indices + VIX together
- Sector heatmap and sector list
- Movers
- Live Wire headlines

Fast workflow:
1. Confirm indices + VIX
2. Check sector leadership
3. Identify movers
4. Validate narrative in headlines

---

## 7. Company Report (`/company/[symbol]`): How To Analyze One Name

### 7.1 Header
What it gives:
- Company identity (name, exchange)
- Sector/industry context
- Watchlist toggle

### 7.2 Price panel + range chart
What it answers:
- “How big is the move?”
- “Is this a trend or a spike?”
- “Is there extended session action?”

Range guidance:
- 1D: intraday move shape
- 5D: short-term context
- 1M: “recent regime”
- 6M/1Y/MAX: longer narrative arc

### 7.3 Snapshot metrics
What it answers:
- “Is this a high-volume event?”
- “Is valuation a concern (P/E)?"
- “Where is it in the 52-week range?”

### 7.4 “What is happening and why it matters” (AI Insight)
What it answers:
- “What is the likely reason this is moving?”
- “Why does the move matter in context?”

How to read:
- Use it as a hypothesis generator, then verify using news and numbers.

### 7.5 Bull vs Bear and Key Drivers
What it answers:
- “What’s the active debate?”
- “What are the top forces that could explain the move?”

### 7.6 News and Related Companies
What it answers:
- “What catalysts exist?”
- “Who are the peers and how do I pivot quickly?”

### 7.7 Marketing and Positioning Insight
What it answers:
- “How is the public narrative forming?”
- “What’s the perception / messaging angle implied by the headlines?”

This is intentionally not a generic “AI summary”. It is designed as a differentiator.

---

## 8. Watchlist (`/watchlist`): How To Use It Well

Watchlist is local-first:
- Add symbols you care about
- Refresh quotes on an interval
- Use it as your personal scan list

Best practice:
- Keep 5–20 symbols max
- Use it to choose what to open (company page) rather than reading everything at once

---

## 9. Search (`/search`): How It Routes and How To Ask Better Questions

Search supports:
- Tickers: `TSLA`
- Company names: “Tesla”
- Questions: “Why is Tesla down?”
- Sector questions: “What is happening in semiconductors?”

Routing behavior:
- Clear ticker/company -> redirect to company report
- Natural language -> structured answer + related symbols + headlines

If a query is too vague:
- Use a ticker, or
- Add 1–2 anchor terms: “TSLA down”, “NVDA margin”, “AAPL demand”

---

## 10. “Accuracy” Notes (What to Tell the Public)

Free data sources can be delayed or inconsistent, especially:
- Pre-market / post-market
- Low liquidity symbols
- Provider outages and rate limiting

MarketPulse AI handles this responsibly:
- It surfaces what it has, with timestamps.
- It falls back gracefully instead of hallucinating.
- AI output is grounded and separated into facts vs interpretation.

---

## 11. What Makes This Repo “Public-Ready”

This project was built like a product, not a toy:
- Structured services + provider adapters
- Normalized data contracts
- Robust fallback behavior (no broken blank panels)
- Accessible dark UI with consistent hierarchy
- Loading/empty/error states
- Live refresh via polling (deployable without complex infra)

---

## 12. Suggested Demo Script (2–3 minutes)

1. Open `/` and point out:
   - index cards + live trend chart
   - macro summary + live wire
   - movers and sectors
2. Click a mover and open `/company/TSLA`:
   - show range chart toggles
   - show snapshot, insight, bull/bear, key drivers, news
3. Add it to watchlist:
   - show `/watchlist` and quote refresh
4. Search: “Why is Tesla down?”
   - show structured answer + headlines + related symbols

---

## 13. Short LinkedIn Post Version (Copy/Paste)

I built MarketPulse AI: a premium market intelligence web app inspired by Bloomberg-style terminals, but cleaner and more usable for everyday users.

It combines live market data (indices, sectors, movers), live news flow, company intelligence reports, global search, and grounded AI summaries. The AI layer is optional and always separates facts from interpretation, with deterministic fallbacks when data is missing.

Key engineering goals:
- Provider-agnostic architecture (easy to swap data sources later)
- Normalized data contracts powering the entire UI
- Live refresh via polling and dynamic routes (deployable MVP without streaming infra)
- Robust empty/error/fallback states so nothing breaks publicly

If you want a demo walkthrough or the repo link, message me and I’ll share it.

