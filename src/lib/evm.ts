import type { Chain, PortfolioAsset, PortfolioResult } from "@/lib/types";
import { ProviderNotConfiguredError, type NftMetadata, type TokenMetadata } from "@/lib/providers";

type EvmChain = Exclude<Chain, "Solana">;

const ZERION_CHAINS: Record<EvmChain, string> = {
  Ethereum: "ethereum",
  Base: "base",
  Arbitrum: "arbitrum",
  Optimism: "optimism",
  "BNB Chain": "binance-smart-chain",
  Polygon: "polygon",
};

const ALCHEMY_NETWORKS: Partial<Record<EvmChain, string>> = {
  Ethereum: "eth-mainnet",
  Base: "base-mainnet",
  Arbitrum: "arb-mainnet",
  Optimism: "opt-mainnet",
  Polygon: "polygon-mainnet",
};

const SIMPLEHASH_CHAINS: Record<EvmChain, string> = {
  Ethereum: "ethereum",
  Base: "base",
  Arbitrum: "arbitrum",
  Optimism: "optimism",
  "BNB Chain": "bsc",
  Polygon: "polygon",
};

interface ZerionPosition {
  id: string;
  attributes?: {
    name?: string;
    value?: number;
    price?: number;
    quantity?: { float?: number };
    fungible_info?: { name?: string; symbol?: string; icon?: { url?: string } };
  };
}

export async function getEvmPortfolio(address: string, chain: EvmChain): Promise<PortfolioResult> {
  const apiKey = process.env.ZERION_API_KEY;
  if (!apiKey) {
    throw new ProviderNotConfiguredError("EVM lookup is not configured yet. Add ZERION_API_KEY or continue in manual mode.");
  }

  const chainId = ZERION_CHAINS[chain];
  const url = new URL(`https://api.zerion.io/v1/wallets/${address}/positions/`);
  url.searchParams.set("currency", "usd");
  url.searchParams.set("filter[chain_ids]", chainId);
  url.searchParams.set("filter[positions]", "only_simple");
  url.searchParams.set("sort", "-value");

  const response = await fetch(url, {
    headers: { Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}` },
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Zerion lookup failed with status ${response.status}.`);
  const payload = (await response.json()) as { data?: ZerionPosition[] };
  const assets: PortfolioAsset[] = (payload.data ?? []).map((position) => {
    const details = position.attributes?.fungible_info;
    return {
      id: position.id,
      name: details?.name ?? position.attributes?.name ?? "Unknown asset",
      symbol: details?.symbol ?? "—",
      type: "token",
      balance: position.attributes?.quantity?.float ?? 0,
      priceUsd: position.attributes?.price ?? null,
      valueUsd: position.attributes?.value ?? null,
      imageUrl: details?.icon?.url,
    };
  });

  return {
    address,
    chain,
    provider: "Zerion",
    totalValueUsd: assets.reduce((sum, asset) => sum + (asset.valueUsd ?? 0), 0),
    assets,
  };
}

export async function getTokenMetadata(chain: EvmChain, contractAddress: string): Promise<TokenMetadata> {
  const apiKey = process.env.ALCHEMY_API_KEY;
  const network = ALCHEMY_NETWORKS[chain];
  if (!apiKey || !network) throw new ProviderNotConfiguredError("Alchemy token metadata is not configured for this chain.");

  const response = await fetch(
    `https://${network}.g.alchemy.com/v2/${apiKey}/getTokenMetadata?contractAddress=${encodeURIComponent(contractAddress)}`,
    { cache: "no-store" },
  );
  if (!response.ok) throw new Error(`Alchemy metadata lookup failed with status ${response.status}.`);
  const data = (await response.json()) as { name?: string; symbol?: string; decimals?: number; logo?: string };
  return { name: data.name ?? "Unknown token", symbol: data.symbol ?? "—", decimals: data.decimals, imageUrl: data.logo };
}

export async function getNftMetadata(chain: EvmChain, contractAddress: string, tokenId: string): Promise<NftMetadata> {
  const apiKey = process.env.SIMPLEHASH_API_KEY;
  if (!apiKey) throw new ProviderNotConfiguredError("SimpleHash NFT metadata is not configured.");

  const response = await fetch(
    `https://api.simplehash.com/api/v0/nfts/${SIMPLEHASH_CHAINS[chain]}/${contractAddress}/${tokenId}`,
    { headers: { "X-API-KEY": apiKey }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`SimpleHash NFT lookup failed with status ${response.status}.`);
  const data = (await response.json()) as {
    name?: string;
    description?: string;
    image_url?: string;
    collection?: { name?: string };
  };
  return { name: data.name ?? `NFT #${tokenId}`, collection: data.collection?.name, imageUrl: data.image_url, description: data.description };
}

// TODO: Add Alchemy Portfolio API as an EVM balance fallback.
// TODO: Add Moralis for decoded wallet activity and realized PNL history.
// TODO: Expand Zerion normalization to include DeFi positions and NFTs.
// TODO: Add Reservoir as a marketplace-aware NFT pricing provider.
