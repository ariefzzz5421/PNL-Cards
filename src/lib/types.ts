export const CHAINS = [
  "Ethereum",
  "Base",
  "Arbitrum",
  "Optimism",
  "BNB Chain",
  "Polygon",
  "Solana",
] as const;

export const TOKEN_STANDARDS = [
  "ERC-20",
  "ERC-721",
  "B20",
  "SPL",
  "Token-2022",
  "Manual",
] as const;

export const INPUT_TYPES = [
  "EVM Address",
  "Solana Address",
  "Screenshot",
  "Manual",
] as const;

export const CURRENCIES = ["USD", "IDR", "SOL", "ETH"] as const;

export const TEMPLATE_IDS = [
  "cyber-profit",
  "blood-loss",
  "clean-institutional",
  "nft-flip",
  "degen-meme",
  "solana-neon",
  "terminal-ledger",
  "gold-vault",
  "base-signal",
  "arbitrum-orbit",
  "optimism-redline",
  "polygon-wave",
  "bnb-black-gold",
  "liquid-metal",
  "market-ticker",
  "paper-receipt",
  "whale-alert",
  "pixel-pnl",
  "sunset-position",
  "zero-noise",
  "claude-blueprint",
  "claude-pass",
  "claude-orderbook",
  "claude-seal",
  "claude-aurora",
  "claude-telemetry",
  "claude-riso",
  "claude-contour",
] as const;

export type Chain = (typeof CHAINS)[number];
export type TokenStandard = (typeof TOKEN_STANDARDS)[number];
export type InputType = (typeof INPUT_TYPES)[number];
export type Currency = (typeof CURRENCIES)[number];
export type TemplateId = (typeof TEMPLATE_IDS)[number];
export type CardAspect = "landscape" | "square";

export function isTemplateId(value: string | undefined): value is TemplateId {
  return Boolean(value && TEMPLATE_IDS.includes(value as TemplateId));
}

export interface CardData {
  inputType: InputType;
  walletAddress: string;
  chain: Chain;
  tokenStandard: TokenStandard;
  assetName: string;
  symbol: string;
  entryValue: string;
  exitValue: string;
  fees: string;
  currency: Currency;
  note: string;
  screenshot: string | null;
  screenshotBlend: number;
  template: TemplateId;
  aspect: CardAspect;
}

export interface PortfolioAsset {
  id: string;
  name: string;
  symbol: string;
  type: "token" | "nft";
  balance: number;
  priceUsd: number | null;
  valueUsd: number | null;
  imageUrl?: string;
}

export interface PortfolioResult {
  address: string;
  chain: string;
  provider: string;
  totalValueUsd: number;
  assets: PortfolioAsset[];
}

export const DEFAULT_CARD_DATA: CardData = {
  inputType: "Manual",
  walletAddress: "0x71C8...4E91",
  chain: "Base",
  tokenStandard: "ERC-20",
  assetName: "Aerodrome",
  symbol: "AERO",
  entryValue: "2450",
  exitValue: "6830",
  fees: "32.40",
  currency: "USD",
  note: "Conviction through the volatility.",
  screenshot: null,
  screenshotBlend: 34,
  template: "cyber-profit",
  aspect: "landscape",
};
