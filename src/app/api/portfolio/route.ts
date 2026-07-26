import { NextRequest, NextResponse } from "next/server";
import { getEvmPortfolio } from "@/lib/evm";
import { ProviderNotConfiguredError } from "@/lib/providers";
import { getSolanaPortfolio } from "@/lib/solana";
import { CHAINS, type Chain } from "@/lib/types";
import { validateAddress } from "@/lib/pnl";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");
  const address = request.nextUrl.searchParams.get("address")?.trim() ?? "";
  const requestedChain = request.nextUrl.searchParams.get("chain") ?? "Ethereum";

  if (type !== "evm" && type !== "solana") {
    return NextResponse.json({ message: "Type must be evm or solana." }, { status: 400 });
  }
  if (!validateAddress(address, type)) {
    return NextResponse.json({ message: `Invalid ${type === "evm" ? "EVM" : "Solana"} address.` }, { status: 400 });
  }

  try {
    if (type === "solana") return NextResponse.json(await getSolanaPortfolio(address));

    const chain = requestedChain as Chain;
    if (!CHAINS.includes(chain) || chain === "Solana") {
      return NextResponse.json({ message: "Choose a supported EVM chain." }, { status: 400 });
    }
    return NextResponse.json(await getEvmPortfolio(address, chain));
  } catch (error) {
    if (error instanceof ProviderNotConfiguredError) {
      return NextResponse.json({ code: error.code, message: error.message, manualFallback: true }, { status: 503 });
    }
    const message = error instanceof Error ? error.message : "Wallet lookup failed.";
    return NextResponse.json({ message, manualFallback: true }, { status: 502 });
  }
}
