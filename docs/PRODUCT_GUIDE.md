# MarketPulse AI Product Guide

This document is the "how it works" and "how to use it" guide for MarketPulse AI: what we built, why we made certain choices, how the data flows, and how to interpret each screen like a practical terminal.

## 1. What This App Is

MarketPulse AI is a market intelligence web app with:
- A terminal-style dashboard for the current U.S. market session.
- A markets overview page for breadth, sectors, movers, volatility, and headlines.
- A company report page for price action, context, and news.
- A watchlist with near-real-time quote refresh.
- A search surface that routes ticker/company/natural-language queries to the best view.

It is intentionally built as a deployable MVP that still behaves like a product:
- It never "blank screens" when a provider fails.
- It uses provider fallbacks so the UI stays usable without keys.
- It keeps facts separate from interpretation for AI output.

## 2. Key Product Ideas (Why It’s Built This Way)

### 2.1 Server-driven, normalized data
All upstream provider responses are normalized into app-defined types (quotes, headlines, sector tiles). The UI never consumes raw Yahoo/Finnhub/News payloads. This keeps the UI stable if a provider changes shape.

### 2.2 “Live” means refresh, not streaming
By default, the app uses polling (e.g. 15–30 second refresh) and manual navigation, rather than websockets. This is deliberate:
- Works on free APIs with rate limits.
- Easier to deploy and operate.
- Predictable performance on slower machines.

### 2.3 Fallback-first UX
When live data fails, the app uses curated mock data rather than a broken page. The UI is designed to clearly show when it is using fallback.

### 2.4 AI is optional and never required
AI summaries are an enhancement. If `OPENAI_API_KEY` is not configured or the call fails, the app generates a grounded deterministic fallback summary from market structure and headlines.

## 3. Data Providers, Accuracy, and Freshness

### 3.1 Providers
The code is organized so the provider can be swapped later:
- Market/quotes/history/search: `yahoo-finance2` via a provider adapter.
- News: GNews or NewsAPI if keys exist; otherwise Yahoo News search.
- Peers: Finnhub if configured (fallback), otherwise Yahoo/mocks.

### 3.2 Why prices may differ from brokers
Free endpoints often show:
- Delays (especially outside regular hours).
- Session-dependent fields (regular vs pre/post market).
- Occasional missing fields or partial updates.

The app attempts to use pre-market or post-market fields when Yahoo reports the session is `PRE`/`POST`, but accuracy still depends on upstream reliability.

### 3.3 “Live” refresh vs caching
There are two layers:
- UI polling (client): TanStack Query polls key endpoints.
- Server caching (optional): some services have short revalidation windows to avoid hammering providers.

The "live" API routes used for dashboards are configured to be dynamic and not statically cached by Next.

## 4. How To Run It (Local)

From the project root:
- `npm install`
- `npm run dev`
- Open `http://localhost:3000`

If your computer lags in dev mode, use production mode:
- `npm run build`
- `npm start`

If build fails with out-of-memory, increase Node heap for that terminal session:
- PowerShell: `$env:NODE_OPTIONS="--max-old-space-size=6144"`

## 5. How To Use the App (Screen-by-Screen)

### 5.1 Top Navigation (Global)
What it gives you:
- Primary routes: Dashboard, Markets, Companies (search), Watchlist, Search.
- "Market pulse" badge and timestamp: a quick indicator of the overall tone and last refresh.

How to read it:
- If the timestamp is old, the upstream API may be slow or you may be seeing fallback.
- The sentiment badge is a lightweight heuristic based on index performance, not a prediction.

### 5.2 Dashboard (`/`)
Goal: a single surface that answers, quickly:
- What is happening right now?
- Where is leadership?
- What is driving the tape?
- What should I click next?

Sections:
1. Top Index Cards (S&P 500, Nasdaq, Dow, VIX)
   - Price: current session price.
   - Change and %: direction of the move (green up, red down).
   - Sparkline: short intraday trend, used for "shape" not precision.
   - MarketState: whether Yahoo labels this REGULAR/PRE/POST, etc.

2. Live Index Trend (multi-line chart)
   - Shows relative movement from the start of the chart window.
   - Use it for "who is leading" and "divergence" (e.g. Nasdaq down while Dow flat).
   - If the lines look flat, the upstream chart series may be sparse or the session is quiet.

3. Macro Market Summary (AI Insight Card)
   - Summary: a short, analyst-style paragraph.
   - Facts: grounded bullet points tied to indices/sectors/headlines.
   - Interpretation: what those facts might imply, without claiming certainty.
   - Key Drivers: the most likely forces behind the tape.
   - Confidence: a quality hint (high/medium/low), not a probability.

4. Live Wire (news feed)
   - Auto-refreshes and lists the headline flow.
   - Use it to identify the narrative that could be moving the market.
   - Click "Open source" to verify headlines in their original context.

5. Recent Developments (cards)
   - A more “digest” style view of the biggest narrative threads.
   - Use it when you want context without scrolling through every headline.

6. Sector Heatmap (tiles)
   - Proxy tiles (ETF-based) show sector direction and leadership.
   - Click a sector to route into a sector query in Search.

Right rail:
1. Watchlist
   - Your saved symbols, refreshed on an interval.
   - Intended for fast checking: “what is my list doing right now?”

2. Top Movers
   - Gainers/Losers toggle.
   - Each symbol links to its company page for details.

3. Sector Performance
   - Compact list view of sector direction.
   - Each sector links to a pre-filled sector question.

### 5.3 Markets (`/markets`)
Goal: a broader “tape read” view:
- Confirm index direction and volatility.
- Understand sector leadership and laggards.
- Identify movers and headline catalysts.

Key additions:
- Volatility & Risk: a compact VIX panel to keep risk regime in view.
- Economic Calendar: currently a polished placeholder (explicitly labelled).

How to analyze markets quickly:
1. Start with indices and VIX: direction + risk regime.
2. Check sector heatmap: where leadership is concentrated.
3. Scan movers: which names are getting singled out.
4. Confirm headlines: what narrative is likely driving price action.

### 5.4 Company Report (`/company/[symbol]`)
Goal: feel like a premium “one name” intelligence report:

Sections:
1. Header
   - Exchange label, company name, sector/industry, and the ticker pill.
   - Watchlist toggle (adds/removes symbol).

2. Price Panel + Range Chart
   - Main price and daily change.
   - Extended session (if available): pre/post market hint.
   - Range selector: 1D/5D/1M/6M/1Y/MAX changes the chart window.

3. Company Snapshot
   - Market cap, P/E, volume, average volume, 52-week range, sector/industry.
   - The description is the baseline company context.

4. “What is happening and why it matters” (AI Insight)
   - Read this as: a grounded explanation of what might be moving the name and why it matters in context.
   - Use citations to confirm which headlines were used.

5. Bull vs Bear
   - Two-sided narrative framing: a quick view of the active debate.
   - Not investment advice; a structured way to think about upside vs risk.

6. Key Drivers
   - Concrete factors that could explain the move.
   - If these look generic, you likely need better live news coverage (add a news key).

7. Recent News + Related Companies
   - News: verify catalysts and timing.
   - Peers: quick navigation into adjacent names.

8. Marketing and positioning insight
   - Differentiator section: perception, messaging, positioning in the current headline context.

### 5.5 Watchlist (`/watchlist`)
Goal: persistent, fast quote checking.

How it works:
- Watchlist is stored locally (browser local storage).
- Each symbol refreshes its quote on an interval.
- You can add tickers via the input box.

How to use it:
- Keep 5–15 symbols you care about.
- Use it to prioritize which company pages to open.

### 5.6 Search (`/search`)
Goal: one global entry point. It routes based on intent:
- If query is a ticker or company match: redirects to company page.
- If query is natural language: shows a structured answer surface.

Examples that should work:
- `TSLA` -> redirects to `/company/TSLA`
- `Tesla` -> routes into TSLA context
- `Why is Tesla down?` -> search answer + related symbols + relevant headlines
- `Compare Apple and Microsoft` -> compare-oriented answer with related symbols
- `What is happening in semiconductors?` -> sector lens answer

If Search returns “nothing”:
- Upstream search may be limited, or the query is too vague.
- Try a ticker or a simpler query: `TSLA down`, `NVDA news`, `AAPL earnings`.

## 6. How To Analyze Like a “Terminal”

Use this workflow:
1. Start dashboard indices: direction and pace.
2. Check Live Index Trend: divergence and leadership.
3. Read top 3 headlines: identify narrative.
4. Confirm sector: risk-on/risk-off and rotation.
5. Click a mover: open company report for the name that matters.
6. Use company page: chart shape + news flow + key drivers.
7. Decide next action: add to watchlist, compare, or explore sector.

What not to do:
- Don’t treat the AI summary as the source of truth. Use it as a fast hypothesis generator.
- Don’t assume “live” means tick-by-tick; it is interval refresh unless you add a streaming provider later.

## 7. AI Insight Rules (Grounded Output)

The AI layer:
- Receives normalized market data + headlines.
- Produces structured output: summary + facts + interpretation + drivers + confidence + citations.
- Falls back to deterministic summaries if AI is unavailable.

How to interpret:
- Facts: should match on-screen numbers or cited headlines.
- Interpretation: a reasoned read, not a guarantee.
- Confidence: a quality hint about completeness and clarity of inputs.

## 8. Troubleshooting and Common Issues

### 8.1 “Prices are inaccurate”
Likely causes:
- Provider delay or session mismatch (pre/post-market reporting).
- Missing pre/post fields from Yahoo for that symbol.
- Rate limiting or intermittent provider errors.

What to do:
- Refresh and compare with a second source.
- Add a structured quote provider (Finnhub) if you need tighter accuracy.

### 8.2 “Graphs are static”
Likely causes:
- Quiet session (small movement).
- Sparse chart points from upstream.
- History fetch failing and falling back to a smaller dataset.

What to do:
- Switch range to `1D` or `5D`.
- Try a highly liquid symbol (AAPL/MSFT/TSLA/NVDA).

### 8.3 “Search gave me nothing”
Likely causes:
- Query not mapping to a ticker/company.
- Upstream search returned empty.

What to do:
- Try ticker symbols.
- Use simpler wording: `TSLA down`, `NVDA up`, `semiconductors outlook`.

### 8.4 “Yahoo chart schema errors”
Yahoo can return malformed data intermittently. The provider adapter attempts to handle this by disabling strict validation for chart calls and falling back safely.

## 9. Environment Variables (Optional, Recommended)

Configured in `.env.local`:
- `OPENAI_API_KEY`: enables AI summaries (optional).
- `OPENAI_MODEL`: choose model id (optional).
- `GNEWS_API_KEY`: live market/news coverage.
- `NEWS_API_KEY`: alternative live news coverage.
- `FINNHUB_API_KEY`: structured peer data / enrichments (optional).

## 10. Where to Look in Code (Architecture Map)

If you want to extend the app:
- UI composition:
  - `src/features/dashboard/*`
  - `src/features/markets/*`
  - `src/features/company/*`
  - `src/features/search/*`
  - `src/features/watchlist/*`
- Normalized contracts:
  - `src/lib/types/index.ts`
- Provider adapters:
  - `src/server/providers/*`
- Services (business logic):
  - `src/server/services/*`
- API routes:
  - `src/app/api/*`

