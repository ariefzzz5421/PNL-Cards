"use client";

import { useState } from "react";
import { ImagePlus, LoaderCircle, Search, ShieldCheck, WalletCards } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { TemplateSelector } from "@/components/template-selector";
import { calculatePnl } from "@/lib/pnl";
import { CHAINS, CURRENCIES, INPUT_TYPES, TOKEN_STANDARDS, type CardData, type Chain, type Currency, type InputType, type TokenStandard } from "@/lib/types";

interface CardBuilderFormProps {
  value: CardData;
  onChange: (next: CardData) => void;
  onLookup: () => void;
  lookupStatus: "idle" | "loading" | "success" | "empty" | "error";
  lookupMessage?: string;
}

function FormField({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={htmlFor} className="text-xs text-foreground/80">{label}</Label>
        {hint ? <span className="text-[10px] text-muted-foreground">{hint}</span> : null}
      </div>
      {children}
    </div>
  );
}

export function CardBuilderForm({ value, onChange, onLookup, lookupStatus, lookupMessage }: CardBuilderFormProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const calculation = calculatePnl(value);

  function update<K extends keyof CardData>(key: K, nextValue: CardData[K]) {
    onChange({ ...value, [key]: nextValue });
  }

  function handleScreenshot(file?: File) {
    setUploadError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Choose a PNG, JPG, or WebP image.");
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setUploadError("Image must be smaller than 6 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => update("screenshot", String(reader.result));
    reader.readAsDataURL(file);
  }

  const needsAddress = value.inputType === "EVM Address" || value.inputType === "Solana Address";

  return (
    <div className="space-y-7">
      <section className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-sm font-semibold">Source</p><p className="mt-1 text-xs text-muted-foreground">Choose where this card starts.</p></div>
          <ShieldCheck className="size-4 text-primary" />
        </div>
        <FormField label="Input type" htmlFor="input-type">
          <Select value={value.inputType} onValueChange={(next) => update("inputType", next as InputType)}>
            <SelectTrigger id="input-type" className="h-10 w-full bg-white/[.035]"><SelectValue /></SelectTrigger>
            <SelectContent>{INPUT_TYPES.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
          </Select>
        </FormField>

        {needsAddress ? (
          <div className="space-y-3 rounded-xl border border-white/8 bg-white/[.025] p-3">
            <FormField label="Wallet address" htmlFor="wallet-address" hint="Read-only">
              <div className="flex gap-2">
                <Input id="wallet-address" value={value.walletAddress} onChange={(event) => update("walletAddress", event.target.value)} placeholder={value.inputType === "EVM Address" ? "0x..." : "Solana address"} className="h-10 font-mono text-xs" />
                <Button type="button" variant="secondary" className="h-10" onClick={onLookup} disabled={lookupStatus === "loading"}>
                  {lookupStatus === "loading" ? <LoaderCircle className="animate-spin" /> : <Search />}<span className="hidden sm:inline">Lookup</span>
                </Button>
              </div>
            </FormField>
            {lookupStatus !== "idle" && lookupStatus !== "loading" ? (
              <Alert variant={lookupStatus === "error" ? "destructive" : "default"} className="border-white/8 bg-background/60">
                <WalletCards />
                <AlertTitle>{lookupStatus === "success" ? "Wallet loaded" : lookupStatus === "empty" ? "No assets found" : "Manual mode is ready"}</AlertTitle>
                <AlertDescription>{lookupMessage}</AlertDescription>
              </Alert>
            ) : null}
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Chain" htmlFor="chain">
            <Select value={value.chain} onValueChange={(next) => update("chain", next as Chain)}>
              <SelectTrigger id="chain" className="h-10 w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{CHAINS.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
            </Select>
          </FormField>
          <FormField label="Standard" htmlFor="standard">
            <Select value={value.tokenStandard} onValueChange={(next) => update("tokenStandard", next as TokenStandard)}>
              <SelectTrigger id="standard" className="h-10 w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{TOKEN_STANDARDS.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
            </Select>
          </FormField>
        </div>
      </section>

      <Separator className="bg-white/8" />

      <section className="space-y-4">
        <div><p className="text-sm font-semibold">Position data</p><p className="mt-1 text-xs text-muted-foreground">These values power the live calculation.</p></div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_90px] gap-3 sm:grid-cols-[minmax(0,1fr)_110px]">
          <FormField label="Asset name" htmlFor="asset-name"><Input id="asset-name" value={value.assetName} onChange={(event) => update("assetName", event.target.value)} placeholder="Ethereum" className="h-10" /></FormField>
          <FormField label="Symbol" htmlFor="symbol"><Input id="symbol" value={value.symbol} onChange={(event) => update("symbol", event.target.value.toUpperCase())} placeholder="ETH" className="h-10 font-mono" /></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <FormField label="Entry value" htmlFor="entry-value"><Input id="entry-value" inputMode="decimal" value={value.entryValue} onChange={(event) => update("entryValue", event.target.value)} aria-invalid={value.entryValue !== "" && (!Number.isFinite(Number(value.entryValue)) || Number(value.entryValue) <= 0)} className="h-10 font-mono" /></FormField>
          <FormField label="Exit value" htmlFor="exit-value"><Input id="exit-value" inputMode="decimal" value={value.exitValue} onChange={(event) => update("exitValue", event.target.value)} aria-invalid={value.exitValue !== "" && (!Number.isFinite(Number(value.exitValue)) || Number(value.exitValue) < 0)} className="h-10 font-mono" /></FormField>
          <FormField label="Fees" htmlFor="fees"><Input id="fees" inputMode="decimal" value={value.fees} onChange={(event) => update("fees", event.target.value)} aria-invalid={value.fees !== "" && (!Number.isFinite(Number(value.fees)) || Number(value.fees) < 0)} className="h-10 font-mono" /></FormField>
        </div>
        <FormField label="Currency" htmlFor="currency">
          <Select value={value.currency} onValueChange={(next) => update("currency", next as Currency)}>
            <SelectTrigger id="currency" className="h-10 w-full"><SelectValue /></SelectTrigger>
            <SelectContent>{CURRENCIES.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
          </Select>
        </FormField>
        {!calculation.isValid ? <p className="text-xs text-destructive">Enter a positive entry value and valid non-negative exit and fee values.</p> : null}
        <FormField label="Caption" htmlFor="caption" hint={`${value.note.length}/120`}>
          <Textarea id="caption" value={value.note} maxLength={120} onChange={(event) => update("note", event.target.value)} placeholder="What made this trade work?" className="min-h-20 resize-none" />
        </FormField>
      </section>

      <Separator className="bg-white/8" />

      <section className="space-y-4">
        <div><p className="text-sm font-semibold">Visual style</p><p className="mt-1 text-xs text-muted-foreground">Every theme exports exactly as previewed.</p></div>
        <TemplateSelector value={value.template} onChange={(template) => update("template", template)} />
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant={value.aspect === "landscape" ? "secondary" : "outline"} className="h-10" onClick={() => update("aspect", "landscape")}>16:9 · Social</Button>
          <Button type="button" variant={value.aspect === "square" ? "secondary" : "outline"} className="h-10" onClick={() => update("aspect", "square")}>1:1 · Square</Button>
        </div>
        <FormField label="Screenshot background" htmlFor="screenshot" hint="Optional · max 6 MB">
          <label htmlFor="screenshot" className="flex min-h-20 cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-white/14 bg-white/[.025] px-4 text-xs text-muted-foreground transition-colors hover:border-primary/35 hover:bg-primary/5">
            <ImagePlus className="size-4 text-primary" />{value.screenshot ? "Replace background image" : "Upload PNG, JPG, or WebP"}
          </label>
          <Input id="screenshot" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => handleScreenshot(event.target.files?.[0])} />
        </FormField>
        {value.screenshot ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">Background blend</span><span className="font-mono">{value.screenshotBlend}%</span></div>
            <Input type="range" min="10" max="75" value={value.screenshotBlend} onChange={(event) => update("screenshotBlend", Number(event.target.value))} className="h-2 cursor-pointer border-0 p-0 accent-primary" />
            <Button type="button" variant="ghost" size="sm" onClick={() => update("screenshot", null)} className="text-muted-foreground">Remove image</Button>
          </div>
        ) : null}
        {uploadError ? <p className="text-xs text-destructive">{uploadError}</p> : null}
      </section>
    </div>
  );
}
