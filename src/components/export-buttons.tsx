"use client";

import type { RefObject } from "react";
import { useState } from "react";
import { toBlob, toPng } from "html-to-image";
import { Check, Clipboard, Download, LoaderCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ExportButtonsProps {
  targetRef: RefObject<HTMLDivElement | null>;
  filename: string;
  onReset: () => void;
  disabled?: boolean;
}

export function ExportButtons({ targetRef, filename, onReset, disabled }: ExportButtonsProps) {
  const [status, setStatus] = useState<"idle" | "downloading" | "copied" | "error">("idle");

  async function downloadImage() {
    if (!targetRef.current) return;
    setStatus("downloading");
    try {
      const dataUrl = await toPng(targetRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: "#07090b" });
      const anchor = document.createElement("a");
      anchor.download = `${filename || "pnl-card"}.png`;
      anchor.href = dataUrl;
      anchor.click();
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  async function copyImage() {
    if (!targetRef.current || !("ClipboardItem" in window) || !navigator.clipboard?.write) return;
    setStatus("downloading");
    try {
      const blob = await toBlob(targetRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: "#07090b" });
      if (!blob) throw new Error("Image generation failed");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button onClick={downloadImage} disabled={disabled || status === "downloading"} className="h-10 flex-1 rounded-xl sm:flex-none sm:px-5">
        {status === "downloading" ? <LoaderCircle className="animate-spin" /> : <Download />}
        Download PNG
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button onClick={copyImage} variant="outline" size="icon-lg" disabled={disabled || typeof ClipboardItem === "undefined"} aria-label="Copy card image">
            {status === "copied" ? <Check className="text-primary" /> : <Clipboard />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{status === "copied" ? "Copied" : "Copy image"}</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild><Button onClick={onReset} variant="ghost" size="icon-lg" aria-label="Reset form"><RotateCcw /></Button></TooltipTrigger>
        <TooltipContent>Reset builder</TooltipContent>
      </Tooltip>
      {status === "error" ? <span className="w-full text-xs text-destructive">Export failed. Try downloading again.</span> : null}
    </div>
  );
}
