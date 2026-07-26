import type { CardData, TemplateId } from "@/lib/types";

export type TemplateCategory = "Profit" | "Loss" | "Chain" | "NFT" | "Wild" | "Minimal";
export type TemplateCollection = "Made by ChatGPT";
export type TemplateLayout =
  | "terminal"
  | "slash"
  | "report"
  | "collectible"
  | "poster"
  | "neon"
  | "ledger"
  | "vault"
  | "signal"
  | "orbit"
  | "redline"
  | "wave"
  | "black-gold"
  | "metal"
  | "ticker"
  | "receipt"
  | "alert"
  | "pixel"
  | "sunset"
  | "minimal";

export interface CardTemplate {
  id: TemplateId;
  name: string;
  eyebrow: string;
  description: string;
  accent: string;
  soft: string;
  lossAccent: string;
  lossSoft: string;
  collection: TemplateCollection;
  category: TemplateCategory;
  layout: TemplateLayout;
  sample: Partial<CardData>;
}

const TEMPLATE_DEFINITIONS: Omit<CardTemplate, "collection">[] = [
  {
    id: "cyber-profit",
    name: "Cyber Profit",
    eyebrow: "Electric green",
    description: "Terminal energy with luminous data and a sharp profit curve.",
    accent: "#85ff7a",
    soft: "rgba(133, 255, 122, .32)",
    lossAccent: "#ff4559",
    lossSoft: "rgba(255, 69, 89, .3)",
    category: "Profit",
    layout: "terminal",
    sample: { assetName: "Aerodrome", symbol: "AERO", entryValue: "2450", exitValue: "6830", fees: "32.4", chain: "Base", tokenStandard: "ERC-20" },
  },
  {
    id: "blood-loss",
    name: "Blood Loss",
    eyebrow: "Brutalist red",
    description: "A cinematic loss card that turns hard lessons into strong content.",
    accent: "#ff3b4e",
    soft: "rgba(255, 59, 78, .34)",
    lossAccent: "#ff3046",
    lossSoft: "rgba(255, 48, 70, .36)",
    category: "Loss",
    layout: "slash",
    sample: { assetName: "Hyperliquid", symbol: "HYPE", entryValue: "8400", exitValue: "5120", fees: "74", chain: "Arbitrum", tokenStandard: "ERC-20", note: "The stop was the strategy." },
  },
  {
    id: "clean-institutional",
    name: "Clean Institutional",
    eyebrow: "Editorial white",
    description: "Restrained typography and report-grade structure for serious traders.",
    accent: "#d4ff5c",
    soft: "rgba(212, 255, 92, .18)",
    lossAccent: "#a7212c",
    lossSoft: "rgba(167, 33, 44, .18)",
    category: "Minimal",
    layout: "report",
    sample: { assetName: "Ethereum", symbol: "ETH", entryValue: "12800", exitValue: "17420", fees: "41", chain: "Ethereum", tokenStandard: "ERC-20", note: "Position closed according to plan." },
  },
  {
    id: "nft-flip",
    name: "NFT Flip",
    eyebrow: "Gallery frame",
    description: "A collectible-first layout built for art, mint, and floor-price stories.",
    accent: "#b48cff",
    soft: "rgba(180, 140, 255, .3)",
    lossAccent: "#ff6b8d",
    lossSoft: "rgba(255, 107, 141, .28)",
    category: "NFT",
    layout: "collectible",
    sample: { assetName: "Onchain Summer", symbol: "0482", entryValue: "0.42", exitValue: "1.76", fees: "0.08", currency: "ETH", chain: "Base", tokenStandard: "ERC-721", note: "Minted early. Sold into strength." },
  },
  {
    id: "degen-meme",
    name: "Degen Meme",
    eyebrow: "High velocity",
    description: "Loud type, playful stickers, and maximum timeline stopping power.",
    accent: "#f7ff55",
    soft: "rgba(247, 255, 85, .28)",
    lossAccent: "#ff2346",
    lossSoft: "rgba(255, 35, 70, .26)",
    category: "Wild",
    layout: "poster",
    sample: { assetName: "Brett", symbol: "BRETT", entryValue: "690", exitValue: "4420", fees: "18", chain: "Base", tokenStandard: "ERC-20", note: "The timeline called it luck." },
  },
  {
    id: "solana-neon",
    name: "Solana Neon",
    eyebrow: "Purple spectrum",
    description: "A liquid neon card tuned for SPL and Token-2022 trades.",
    accent: "#55ffd8",
    soft: "rgba(85, 255, 216, .3)",
    lossAccent: "#ff5e92",
    lossSoft: "rgba(255, 94, 146, .28)",
    category: "Chain",
    layout: "neon",
    sample: { assetName: "Jupiter", symbol: "JUP", entryValue: "1800", exitValue: "3970", fees: "11", chain: "Solana", tokenStandard: "SPL", note: "Liquidity found its way home." },
  },
  {
    id: "terminal-ledger",
    name: "Terminal Ledger",
    eyebrow: "Command line",
    description: "Dense monospace reporting for traders who prefer signal over decoration.",
    accent: "#74f59a",
    soft: "rgba(116, 245, 154, .25)",
    lossAccent: "#ff7070",
    lossSoft: "rgba(255, 112, 112, .24)",
    category: "Profit",
    layout: "ledger",
    sample: { assetName: "Pendle", symbol: "PENDLE", entryValue: "3200", exitValue: "5810", fees: "28", chain: "Arbitrum", tokenStandard: "ERC-20", note: "Thesis executed. Position archived." },
  },
  {
    id: "gold-vault",
    name: "Gold Vault",
    eyebrow: "Private desk",
    description: "Black-gold luxury with a right-biased wealth statement.",
    accent: "#f2c66d",
    soft: "rgba(242, 198, 109, .24)",
    lossAccent: "#ff766f",
    lossSoft: "rgba(255, 118, 111, .22)",
    category: "Profit",
    layout: "vault",
    sample: { assetName: "Bitcoin", symbol: "BTC", entryValue: "24000", exitValue: "31680", fees: "95", chain: "Ethereum", tokenStandard: "B20", note: "Capital protected. Upside realized." },
  },
  {
    id: "base-signal",
    name: "Base Signal",
    eyebrow: "Onchain blue",
    description: "Bold Base-blue blocks and a broadcast-style signal panel.",
    accent: "#7ca7ff",
    soft: "rgba(124, 167, 255, .28)",
    lossAccent: "#ff7080",
    lossSoft: "rgba(255, 112, 128, .25)",
    category: "Chain",
    layout: "signal",
    sample: { assetName: "Virtuals", symbol: "VIRTUAL", entryValue: "1450", exitValue: "4740", fees: "22", chain: "Base", tokenStandard: "ERC-20", note: "Base season, documented." },
  },
  {
    id: "arbitrum-orbit",
    name: "Arbitrum Orbit",
    eyebrow: "Orbital data",
    description: "Circular data rails and asymmetric depth for Arbitrum positions.",
    accent: "#69c4ff",
    soft: "rgba(105, 196, 255, .27)",
    lossAccent: "#ff6f83",
    lossSoft: "rgba(255, 111, 131, .24)",
    category: "Chain",
    layout: "orbit",
    sample: { assetName: "GMX", symbol: "GMX", entryValue: "2800", exitValue: "4490", fees: "34", chain: "Arbitrum", tokenStandard: "ERC-20", note: "Rotation caught before the crowd." },
  },
  {
    id: "optimism-redline",
    name: "Optimism Redline",
    eyebrow: "OP stack",
    description: "A sharp red-and-paper composition inspired by protocol launch graphics.",
    accent: "#ff5c68",
    soft: "rgba(255, 92, 104, .25)",
    lossAccent: "#b80f26",
    lossSoft: "rgba(184, 15, 38, .22)",
    category: "Chain",
    layout: "redline",
    sample: { assetName: "Velodrome", symbol: "VELO", entryValue: "920", exitValue: "2580", fees: "15", chain: "Optimism", tokenStandard: "ERC-20", note: "Incentives mapped. Exit planned." },
  },
  {
    id: "polygon-wave",
    name: "Polygon Wave",
    eyebrow: "Violet flow",
    description: "Curved bands and a flowing split layout for Polygon trades.",
    accent: "#c69cff",
    soft: "rgba(198, 156, 255, .28)",
    lossAccent: "#ff7096",
    lossSoft: "rgba(255, 112, 150, .25)",
    category: "Chain",
    layout: "wave",
    sample: { assetName: "Polymarket", symbol: "POLY", entryValue: "1700", exitValue: "3620", fees: "19", chain: "Polygon", tokenStandard: "ERC-20", note: "The market repriced the thesis." },
  },
  {
    id: "bnb-black-gold",
    name: "BNB Black Gold",
    eyebrow: "Chain reserve",
    description: "High-contrast yellow geometry with a compact reserve ledger.",
    accent: "#ffd84f",
    soft: "rgba(255, 216, 79, .25)",
    lossAccent: "#ff695f",
    lossSoft: "rgba(255, 105, 95, .24)",
    category: "Chain",
    layout: "black-gold",
    sample: { assetName: "PancakeSwap", symbol: "CAKE", entryValue: "2100", exitValue: "4980", fees: "31", chain: "BNB Chain", tokenStandard: "B20", note: "Yield rotated into strength." },
  },
  {
    id: "liquid-metal",
    name: "Liquid Metal",
    eyebrow: "Chrome market",
    description: "Reflective silver surfaces with a centered, sculptural PNL figure.",
    accent: "#d9f1ff",
    soft: "rgba(217, 241, 255, .24)",
    lossAccent: "#ff7a89",
    lossSoft: "rgba(255, 122, 137, .22)",
    category: "Minimal",
    layout: "metal",
    sample: { assetName: "Lido", symbol: "LDO", entryValue: "3900", exitValue: "6240", fees: "43", chain: "Ethereum", tokenStandard: "ERC-20", note: "A clean close after the catalyst." },
  },
  {
    id: "market-ticker",
    name: "Market Ticker",
    eyebrow: "Breaking trade",
    description: "Full-width chart, headline ticker, and exchange-floor urgency.",
    accent: "#86ffbd",
    soft: "rgba(134, 255, 189, .24)",
    lossAccent: "#ff6b6b",
    lossSoft: "rgba(255, 107, 107, .24)",
    category: "Profit",
    layout: "ticker",
    sample: { assetName: "Ethena", symbol: "ENA", entryValue: "5100", exitValue: "9010", fees: "68", chain: "Ethereum", tokenStandard: "ERC-20", note: "Headline move, disciplined exit." },
  },
  {
    id: "paper-receipt",
    name: "Paper Receipt",
    eyebrow: "Trade receipt",
    description: "A tactile receipt layout with dashed rules and accounting detail.",
    accent: "#244d3d",
    soft: "rgba(36, 77, 61, .16)",
    lossAccent: "#9e2f39",
    lossSoft: "rgba(158, 47, 57, .16)",
    category: "Minimal",
    layout: "receipt",
    sample: { assetName: "Aave", symbol: "AAVE", entryValue: "6700", exitValue: "9340", fees: "52", chain: "Ethereum", tokenStandard: "ERC-20", note: "Receipt saved for the next review." },
  },
  {
    id: "whale-alert",
    name: "Whale Alert",
    eyebrow: "Large position",
    description: "Warning-band composition for oversized wins and painful drawdowns.",
    accent: "#ff9f43",
    soft: "rgba(255, 159, 67, .28)",
    lossAccent: "#ff4747",
    lossSoft: "rgba(255, 71, 71, .28)",
    category: "Loss",
    layout: "alert",
    sample: { assetName: "Dogwifhat", symbol: "WIF", entryValue: "13500", exitValue: "8240", fees: "122", chain: "Solana", tokenStandard: "SPL", note: "Size was the mistake. Logged." },
  },
  {
    id: "pixel-pnl",
    name: "Pixel PNL",
    eyebrow: "Arcade proof",
    description: "Hard pixel edges and scoreboard hierarchy without losing data clarity.",
    accent: "#8dff6b",
    soft: "rgba(141, 255, 107, .25)",
    lossAccent: "#ff5c7a",
    lossSoft: "rgba(255, 92, 122, .24)",
    category: "Wild",
    layout: "pixel",
    sample: { assetName: "Pepe", symbol: "PEPE", entryValue: "420", exitValue: "3290", fees: "12", chain: "Ethereum", tokenStandard: "ERC-20", note: "High score, low time preference." },
  },
  {
    id: "sunset-position",
    name: "Sunset Position",
    eyebrow: "Warm close",
    description: "A cinematic orange horizon with a calm centered close statement.",
    accent: "#ffbd78",
    soft: "rgba(255, 189, 120, .26)",
    lossAccent: "#ff6f73",
    lossSoft: "rgba(255, 111, 115, .23)",
    category: "Profit",
    layout: "sunset",
    sample: { assetName: "Celestia", symbol: "TIA", entryValue: "4600", exitValue: "8120", fees: "47", chain: "Arbitrum", tokenStandard: "ERC-20", note: "Closed before sunset. No round trip." },
  },
  {
    id: "zero-noise",
    name: "Zero Noise",
    eyebrow: "Pure hierarchy",
    description: "Near-monochrome typography for screenshots that need absolute clarity.",
    accent: "#f4f4ef",
    soft: "rgba(244, 244, 239, .15)",
    lossAccent: "#ff7373",
    lossSoft: "rgba(255, 115, 115, .2)",
    category: "Minimal",
    layout: "minimal",
    sample: { assetName: "Maker", symbol: "MKR", entryValue: "7200", exitValue: "10440", fees: "66", chain: "Ethereum", tokenStandard: "ERC-20", note: "Nothing extra. Just the result." },
  },
];

export const CARD_TEMPLATES: CardTemplate[] = TEMPLATE_DEFINITIONS.map((template) => ({
  ...template,
  collection: "Made by ChatGPT",
}));

export function getTemplate(id: TemplateId) {
  return CARD_TEMPLATES.find((template) => template.id === id) ?? CARD_TEMPLATES[0];
}
