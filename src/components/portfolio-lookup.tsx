"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertCircle, ArrowRight, Coins, DatabaseZap, LoaderCircle, Search, WalletCards } from "lucide-react";
import { ChainBadge } from "@/components/chain-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { shortenAddress, validateAddress } from "@/lib/pnl";
import { CHAINS, type Chain, type PortfolioResult } from "@/lib/types";

type LookupMode = "evm" | "solana";

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

export function PortfolioLookup() {
  const [mode, setMode] = useState<LookupMode>("evm");
  const [address, setAddress] = useState("");
  const [chain, setChain] = useState<Exclude<Chain, "Solana">>("Ethereum");
  const [result, setResult] = useState<PortfolioResult | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  function changeMode(next: string) {
    setMode(next as LookupMode);
    setResult(null);
    setStatus("idle");
    setMessage("");
  }

  async function lookup() {
    if (!validateAddress(address, mode)) {
      setStatus("error");
      setMessage(mode === "evm" ? "Enter a complete 42-character 0x address." : "Enter a valid base58 Solana wallet address.");
      return;
    }

    setStatus("loading");
    setResult(null);
    setMessage("");
    try {
      const params = new URLSearchParams({ type: mode, address, chain: mode === "solana" ? "Solana" : chain });
      const response = await fetch(`/api/portfolio?${params.toString()}`);
      const payload = (await response.json()) as PortfolioResult & { message?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.message ?? "The wallet provider is unavailable. Manual mode still works.");
        return;
      }
      setResult(payload);
      setStatus("idle");
    } catch {
      setStatus("error");
      setMessage("The lookup request failed. Check your connection or use manual mode.");
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
      <Card className="border-white/8 bg-card/55 lg:sticky lg:top-24">
        <CardHeader className="border-b border-white/7"><Badge variant="outline" className="mb-2 w-fit border-primary/25 bg-primary/7 text-primary"><DatabaseZap /> Provider console</Badge><CardTitle className="text-lg">Read-only lookup</CardTitle></CardHeader>
        <CardContent className="space-y-5 p-5">
          <Tabs value={mode} onValueChange={changeMode}>
            <TabsList className="h-10 w-full"><TabsTrigger value="evm">EVM wallet</TabsTrigger><TabsTrigger value="solana">Solana</TabsTrigger></TabsList>
          </Tabs>
          <div className="space-y-2"><Label htmlFor="dashboard-wallet">Wallet address</Label><Input id="dashboard-wallet" value={address} onChange={(event) => setAddress(event.target.value.trim())} placeholder={mode === "evm" ? "0x..." : "Solana address"} className="h-10 font-mono text-xs" /></div>
          {mode === "evm" ? (
            <div className="space-y-2"><Label htmlFor="dashboard-chain">Chain</Label><Select value={chain} onValueChange={(value) => setChain(value as Exclude<Chain, "Solana">)}><SelectTrigger id="dashboard-chain" className="h-10 w-full"><SelectValue /></SelectTrigger><SelectContent>{CHAINS.filter((item) => item !== "Solana").map((item) => <SelectItem value={item} key={item}>{item}</SelectItem>)}</SelectContent></Select></div>
          ) : null}
          <Button onClick={lookup} disabled={status === "loading"} className="h-10 w-full">{status === "loading" ? <LoaderCircle className="animate-spin" /> : <Search />} Fetch portfolio</Button>
          <p className="flex gap-2 text-xs leading-5 text-muted-foreground"><WalletCards className="mt-0.5 size-3.5 shrink-0 text-primary" />Addresses are sent only to the selected provider through a server route.</p>
        </CardContent>
      </Card>

      <div className="min-w-0 space-y-5">
        {status === "loading" ? (
          <div className="space-y-4"><Skeleton className="h-40 rounded-2xl" /><div className="grid gap-3 sm:grid-cols-2">{[1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-28 rounded-2xl" />)}</div></div>
        ) : status === "error" ? (
          <Alert className="border-amber-400/16 bg-amber-400/[.045] p-5"><AlertCircle className="text-amber-300" /><AlertTitle>Portfolio data is unavailable</AlertTitle><AlertDescription className="mt-1 max-w-2xl">{message}<div className="mt-4"><Button asChild size="sm" variant="outline"><Link href="/builder">Continue manually <ArrowRight /></Link></Button></div></AlertDescription></Alert>
        ) : result ? (
          <>
            <Card className="overflow-hidden border-white/8 bg-[radial-gradient(circle_at_85%_20%,rgba(130,255,120,.11),transparent_30%),rgba(255,255,255,.025)]">
              <CardContent className="p-6 sm:p-8"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2"><ChainBadge chain={(result.chain in Object.fromEntries(CHAINS.map((item) => [item, true])) ? result.chain : "Ethereum") as Chain} /><Badge variant="outline" className="border-white/9 bg-white/[.025] text-[10px] text-muted-foreground">via {result.provider}</Badge></div><p className="mt-5 font-mono text-xs text-muted-foreground">{shortenAddress(result.address)}</p><p className="mt-2 text-4xl font-semibold tracking-[-.06em] sm:text-5xl">{formatUsd(result.totalValueUsd)}</p></div><div className="text-left sm:text-right"><p className="font-mono text-2xl font-semibold">{result.assets.length}</p><p className="text-xs text-muted-foreground">assets returned</p></div></div></CardContent>
            </Card>
            {result.assets.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {result.assets.slice(0, 12).map((asset) => (
                  <Card key={asset.id} className="border-white/8 bg-card/45 transition-colors hover:border-white/16"><CardContent className="flex items-center gap-4 p-4"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/9 bg-white/[.035] text-primary"><Coins className="size-4" /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{asset.name}</p><p className="mt-1 font-mono text-[10px] text-muted-foreground">{asset.balance.toLocaleString("en-US", { maximumFractionDigits: 4 })} {asset.symbol}</p></div><div className="text-right"><p className="font-mono text-sm">{asset.valueUsd === null ? "—" : formatUsd(asset.valueUsd)}</p><p className="mt-1 text-[10px] uppercase text-muted-foreground">{asset.type}</p></div></CardContent></Card>
                ))}
              </div>
            ) : <Card className="border-dashed border-white/10 bg-transparent"><CardContent className="p-10 text-center text-sm text-muted-foreground">No supported assets were returned for this address.</CardContent></Card>}
          </>
        ) : (
          <Card className="border-dashed border-white/10 bg-white/[.015]"><CardContent className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center"><span className="flex size-14 items-center justify-center rounded-2xl border border-white/9 bg-white/[.03] text-primary"><WalletCards className="size-5" /></span><h2 className="mt-5 text-lg font-medium">Portfolio data appears here</h2><p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Choose the network, enter a public address, and fetch its supported assets. If provider keys are absent, the app will guide you back to manual mode.</p></CardContent></Card>
        )}
      </div>
    </div>
  );
}
