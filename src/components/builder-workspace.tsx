"use client";

import { useRef, useState } from "react";
import { CardBuilderForm } from "@/components/card-builder-form";
import { CardPreview } from "@/components/card-preview";
import { ExportPanel } from "@/components/export-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { calculatePnl, validateAddress } from "@/lib/pnl";
import { getTemplate } from "@/lib/templates";
import { DEFAULT_CARD_DATA, type CardData, type PortfolioResult, type TemplateId } from "@/lib/types";

type LookupStatus = "idle" | "loading" | "success" | "empty" | "error";

export function BuilderWorkspace({ initialTemplate }: { initialTemplate?: TemplateId }) {
  const initialData = initialTemplate ? { ...DEFAULT_CARD_DATA, template: initialTemplate } : DEFAULT_CARD_DATA;
  const [data, setData] = useState<CardData>(initialData);
  const [lookupStatus, setLookupStatus] = useState<LookupStatus>("idle");
  const [lookupMessage, setLookupMessage] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const calculation = calculatePnl(data);
  const activeTemplate = getTemplate(data.template);
  const canExport = calculation.isValid && data.assetName.trim() !== "" && data.symbol.trim() !== "";

  function handleChange(next: CardData) {
    setData(next);
    if (next.walletAddress !== data.walletAddress || next.inputType !== data.inputType || next.chain !== data.chain) {
      setLookupStatus("idle");
      setLookupMessage("");
    }
  }

  async function handleLookup() {
    const type = data.inputType === "Solana Address" ? "solana" : "evm";
    if (!validateAddress(data.walletAddress, type)) {
      setLookupStatus("error");
      setLookupMessage(type === "evm" ? "Enter a valid 0x EVM address. Manual card generation is still available." : "Enter a valid base58 Solana address. Manual card generation is still available.");
      return;
    }

    setLookupStatus("loading");
    setLookupMessage("");
    try {
      const params = new URLSearchParams({ type, address: data.walletAddress, chain: data.chain });
      const response = await fetch(`/api/portfolio?${params.toString()}`);
      const payload = (await response.json()) as PortfolioResult & { message?: string };
      if (!response.ok) {
        setLookupStatus("error");
        setLookupMessage(payload.message ?? "Wallet lookup is unavailable. Continue in manual mode.");
        return;
      }
      if (payload.assets.length === 0) {
        setLookupStatus("empty");
        setLookupMessage("No supported assets were returned. You can still enter the position manually.");
        return;
      }

      const firstAsset = payload.assets[0];
      setData((current) => ({
        ...current,
        assetName: firstAsset.name,
        symbol: firstAsset.symbol,
        exitValue: firstAsset.valueUsd && firstAsset.valueUsd > 0 ? firstAsset.valueUsd.toFixed(2) : current.exitValue,
        tokenStandard: type === "solana" ? "SPL" : firstAsset.type === "nft" ? "ERC-721" : "ERC-20",
      }));
      setLookupStatus("success");
      setLookupMessage(`${payload.assets.length} assets loaded through ${payload.provider}. The highest-value asset is now in the card.`);
    } catch {
      setLookupStatus("error");
      setLookupMessage("The provider could not be reached. Your manual inputs are unchanged.");
    }
  }

  function reset() {
    setData(initialData);
    setLookupStatus("idle");
    setLookupMessage("");
  }

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[430px_minmax(0,1fr)]">
      <Card className="min-w-0 overflow-hidden border-white/8 bg-card/80">
        <CardHeader className="border-b border-white/7 px-5 py-5">
          <div className="flex items-center justify-between gap-4">
            <div><Badge variant="outline" className="mb-2 border-primary/25 bg-primary/7 text-primary">Live builder</Badge><CardTitle className="text-base">Build your story</CardTitle></div>
            <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">NO SIGN-IN</span>
          </div>
        </CardHeader>
        <CardContent className="p-5"><CardBuilderForm value={data} onChange={handleChange} onLookup={handleLookup} lookupStatus={lookupStatus} lookupMessage={lookupMessage} /></CardContent>
      </Card>

      <div className="min-w-0 space-y-4 xl:sticky xl:top-24">
        <div className="glass-panel overflow-hidden rounded-2xl border border-white/8 p-3 sm:p-5 lg:p-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div><p className="text-sm font-medium">{activeTemplate.name}</p><p className="mt-1 text-xs text-muted-foreground">What you see is what you export.</p></div>
            <span className="rounded-full border border-white/9 bg-white/[.035] px-2.5 py-1 font-mono text-[10px] text-muted-foreground">{data.aspect === "square" ? "1080 × 1080" : "1600 × 900"}</span>
          </div>
          <div className="mx-auto w-full max-w-4xl"><CardPreview ref={cardRef} data={data} /></div>
        </div>
        <div className="space-y-4 rounded-2xl border border-white/8 bg-card/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Ready to share?</p>
              <p className="mt-1 text-xs text-muted-foreground">Pick a format and resolution — the export matches the preview exactly.</p>
            </div>
            <span className="rounded-full border border-white/9 bg-white/[.035] px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
              {activeTemplate.collection}
            </span>
          </div>
          <ExportPanel
            targetRef={cardRef}
            filename={`${data.symbol.toLowerCase() || "crypto"}-pnl-card`}
            aspect={data.aspect}
            onReset={reset}
            disabled={!canExport}
          />
        </div>
      </div>
    </div>
  );
}
