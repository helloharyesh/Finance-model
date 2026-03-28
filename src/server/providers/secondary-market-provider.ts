import "server-only";

export class SecondaryMarketProvider {
  private get token() {
    return process.env.FINNHUB_API_KEY;
  }

  async getPeerSymbols(symbol: string): Promise<string[]> {
    if (!this.token) {
      return [];
    }

    const response = await fetch(
      `https://finnhub.io/api/v1/stock/peers?symbol=${encodeURIComponent(symbol)}&token=${this.token}`,
      {
        headers: { "Content-Type": "application/json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as string[];
    return payload.filter((item) => item !== symbol.toUpperCase()).slice(0, 5);
  }
}
