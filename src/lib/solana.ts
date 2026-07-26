import type { PortfolioAsset, PortfolioResult } from "@/lib/types";
import { ProviderNotConfiguredError } from "@/lib/providers";

interface HeliusAsset {
  id: string;
  content?: { metadata?: { name?: string; symbol?: string }; links?: { image?: string } };
  token_info?: { balance?: number; decimals?: number; price_info?: { price_per_token?: number; total_price?: number } };
  interface?: string;
}

export async function getSolanaPortfolio(address: string): Promise<PortfolioResult> {
  const apiKey = process.env.HELIUS_API_KEY;
  if (!apiKey) {
    throw new ProviderNotConfiguredError("Solana lookup is not configured yet. Add HELIUS_API_KEY or continue in manual mode.");
  }

  const response = await fetch(`https://mainnet.helius-rpc.com/?api-key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: "pnl-cards",
      method: "getAssetsByOwner",
      params: { ownerAddress: address, page: 1, limit: 100, displayOptions: { showFungible: true, showNativeBalance: true } },
    }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Helius lookup failed with status ${response.status}.`);
  const payload = (await response.json()) as { result?: { items?: HeliusAsset[] } };
  const assets: PortfolioAsset[] = (payload.result?.items ?? []).map((asset) => {
    const decimals = asset.token_info?.decimals ?? 0;
    const rawBalance = asset.token_info?.balance ?? 1;
    const balance = rawBalance / Math.pow(10, decimals);
    const price = asset.token_info?.price_info?.price_per_token ?? null;
    return {
      id: asset.id,
      name: asset.content?.metadata?.name ?? "Unknown Solana asset",
      symbol: asset.content?.metadata?.symbol ?? "—",
      type: asset.interface?.toLowerCase().includes("fungible") ? "token" : "nft",
      balance,
      priceUsd: price,
      valueUsd: asset.token_info?.price_info?.total_price ?? (price === null ? null : balance * price),
      imageUrl: asset.content?.links?.image,
    };
  });

  return {
    address,
    chain: "Solana",
    provider: "Helius",
    totalValueUsd: assets.reduce((sum, asset) => sum + (asset.valueUsd ?? 0), 0),
    assets: assets.sort((a, b) => (b.valueUsd ?? 0) - (a.valueUsd ?? 0)),
  };
}

// TODO: Add Helius pagination and compressed NFT handling.
// TODO: Enrich SPL and Token-2022 assets with Birdeye price history.
