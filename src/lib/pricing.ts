import { ProviderNotConfiguredError, type PriceQuote } from "@/lib/providers";

export async function getPrice(symbolOrAddress: string): Promise<PriceQuote> {
  const apiKey = process.env.BIRDEYE_API_KEY;
  if (!apiKey) throw new ProviderNotConfiguredError("Birdeye pricing is not configured.");

  const response = await fetch(
    `https://public-api.birdeye.so/defi/price?address=${encodeURIComponent(symbolOrAddress)}`,
    { headers: { "X-API-KEY": apiKey, "x-chain": "solana" }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`Birdeye price lookup failed with status ${response.status}.`);
  const payload = (await response.json()) as { data?: { value?: number } };
  if (!Number.isFinite(payload.data?.value)) throw new Error("Birdeye did not return a usable price.");
  return { priceUsd: payload.data!.value!, provider: "Birdeye" };
}

// TODO: Support symbol resolution before calling Birdeye.
// TODO: Add provider fallback and short-lived server cache for pricing.
