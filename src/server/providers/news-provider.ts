import "server-only";

import YahooFinance from "yahoo-finance2";

import type { Headline } from "@/lib/types";
import type { NewsDataProvider } from "@/server/providers/base";
import { mapYahooNewsToHeadline } from "@/server/transforms/yahoo";

let yahooClient: InstanceType<typeof YahooFinance> | null = null;

function getYahooClient() {
  if (!yahooClient) {
    yahooClient = new YahooFinance({ suppressNotices: ["yahooSurvey"] });
  }

  return yahooClient;
}

type ExternalNewsArticle = {
  title: string;
  description?: string;
  url: string;
  source?: { name?: string };
  publishedAt?: string;
  image?: string;
};

async function fetchExternalNews(url: string, sourceLabel: string): Promise<Headline[]> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`${sourceLabel} request failed`);
  }

  const payload = (await response.json()) as { articles?: ExternalNewsArticle[] };

  return (payload.articles ?? []).slice(0, 8).map((article, index) => ({
    id: `${sourceLabel}-${index}-${article.title}`,
    title: article.title,
    summary: article.description ?? `${sourceLabel} headline`,
    source: article.source?.name ?? sourceLabel,
    url: article.url,
    publishedAt: article.publishedAt ?? new Date().toISOString(),
    imageUrl: article.image,
  }));
}

export class HybridNewsProvider implements NewsDataProvider {
  async getMarketNews(): Promise<Headline[]> {
    const gnewsKey = process.env.GNEWS_API_KEY;
    const newsApiKey = process.env.NEWS_API_KEY;

    if (gnewsKey) {
      return fetchExternalNews(
        `https://gnews.io/api/v4/search?q=us%20stock%20market&lang=en&country=us&max=8&apikey=${gnewsKey}`,
        "GNews",
      );
    }

    if (newsApiKey) {
      return fetchExternalNews(
        `https://newsapi.org/v2/everything?q=us%20stock%20market&language=en&pageSize=8&sortBy=publishedAt&apiKey=${newsApiKey}`,
        "NewsAPI",
      );
    }

    const results = await getYahooClient().search("US stock market", {
      quotesCount: 0,
      newsCount: 8,
      region: "US",
      lang: "en-US",
    });

    return results.news.map((item) => mapYahooNewsToHeadline(item));
  }

  async getCompanyNews(symbol: string, companyName?: string): Promise<Headline[]> {
    const gnewsKey = process.env.GNEWS_API_KEY;
    const newsApiKey = process.env.NEWS_API_KEY;
    const query = encodeURIComponent(`${companyName ?? symbol} stock`);

    if (gnewsKey) {
      return fetchExternalNews(
        `https://gnews.io/api/v4/search?q=${query}&lang=en&country=us&max=6&apikey=${gnewsKey}`,
        "GNews",
      );
    }

    if (newsApiKey) {
      return fetchExternalNews(
        `https://newsapi.org/v2/everything?q=${query}&language=en&pageSize=6&sortBy=publishedAt&apiKey=${newsApiKey}`,
        "NewsAPI",
      );
    }

    const results = await getYahooClient().search(companyName ?? symbol, {
      quotesCount: 0,
      newsCount: 6,
      region: "US",
      lang: "en-US",
    });

    return results.news.map((item) => mapYahooNewsToHeadline(item));
  }
}
