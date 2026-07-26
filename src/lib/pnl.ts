import type { CardData, Currency } from "@/lib/types";

export interface PnlCalculation {
  entry: number;
  exit: number;
  fees: number;
  pnl: number;
  roi: number;
  isProfit: boolean;
  isValid: boolean;
}

function parseAmount(value: string) {
  if (value.trim() === "") return Number.NaN;
  return Number(value.replace(/,/g, ""));
}

export function calculatePnl(data: Pick<CardData, "entryValue" | "exitValue" | "fees">): PnlCalculation {
  const entry = parseAmount(data.entryValue);
  const exit = parseAmount(data.exitValue);
  const fees = parseAmount(data.fees || "0");
  const isValid = [entry, exit, fees].every(Number.isFinite) && entry > 0 && exit >= 0 && fees >= 0;
  const pnl = isValid ? exit - entry - fees : 0;
  const roi = isValid ? (pnl / entry) * 100 : 0;

  return { entry, exit, fees, pnl, roi, isProfit: pnl >= 0, isValid };
}

export function formatMoney(value: number, currency: Currency, compact = false) {
  if (!Number.isFinite(value)) return "—";
  if (currency === "USD" || currency === "IDR") {
    return new Intl.NumberFormat(currency === "IDR" ? "id-ID" : "en-US", {
      style: "currency",
      currency,
      notation: compact ? "compact" : "standard",
      maximumFractionDigits: currency === "IDR" ? 0 : 2,
    }).format(value);
  }

  return `${value.toLocaleString("en-US", { maximumFractionDigits: 4 })} ${currency}`;
}

export function shortenAddress(address: string) {
  if (!address || address.length < 12) return address || "Manual entry";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function validateAddress(address: string, kind: "evm" | "solana") {
  if (kind === "evm") return /^0x[a-fA-F0-9]{40}$/.test(address);
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
}
