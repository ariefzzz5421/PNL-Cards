import type { Chain, PortfolioResult } from "@/lib/types";

export interface PortfolioProvider {
  getEvmPortfolio(address: string, chain: Exclude<Chain, "Solana">): Promise<PortfolioResult>;
  getSolanaPortfolio(address: string): Promise<PortfolioResult>;
}

export interface TokenMetadata {
  name: string;
  symbol: string;
  decimals?: number;
  imageUrl?: string;
}

export interface NftMetadata {
  name: string;
  collection?: string;
  imageUrl?: string;
  description?: string;
}

export interface PriceQuote {
  priceUsd: number;
  provider: string;
}

export class ProviderNotConfiguredError extends Error {
  code = "PROVIDER_NOT_CONFIGURED";

  constructor(message: string) {
    super(message);
    this.name = "ProviderNotConfiguredError";
  }
}
