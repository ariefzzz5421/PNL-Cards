"use client";

import type { RefObject } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { toBlob, toJpeg, toPng, toSvg } from "html-to-image";
import { Check, Clipboard, Download, LoaderCircle, RotateCcw, Share2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const CARD_BACKGROUND = "#07090b";

const FORMATS = [
  { id: "png", label: "PNG", hint: "Lossless. Best for X, Telegram, and Discord.", extension: "png" },
  { id: "jpg", label: "JPG", hint: "Smallest file. No transparency.", extension: "jpg" },
  { id: "webp", label: "WebP", hint: "Lossless quality at roughly half the size.", extension: "webp" },
  { id: "svg", label: "SVG", hint: "Vector. Scales to any size for print.", extension: "svg" },
] as const;

const SCALES = [
  { id: 1, label: "1×", hint: "1600 × 900" },
  { id: 2, label: "2×", hint: "3200 × 1800" },
  { id: 3, label: "3×", hint: "4800 × 2700" },
  { id: 4, label: "4×", hint: "6400 × 3600" },
] as const;

type FormatId = (typeof FORMATS)[number]["id"];
type ScaleId = (typeof SCALES)[number]["id"];
type Status = "idle" | "working" | "done" | "copied" | "shared" | "error";

interface ExportPanelProps {
  targetRef: RefObject<HTMLDivElement | null>;
  filename: string;
  aspect: "landscape" | "square";
  onReset: () => void;
  disabled?: boolean;
}

function baseDimensions(aspect: "landscape" | "square") {
  return aspect === "square" ? { width: 1080, height: 1080 } : { width: 1600, height: 900 };
}

export function ExportPanel({ targetRef, filename, aspect, onReset, disabled }: ExportPanelProps) {
  const [format, setFormat] = useState<FormatId>("png");
  const [scale, setScale] = useState<ScaleId>(2);
  const [transparent, setTransparent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const resetTimer = useRef<number | undefined>(undefined);

  // Share support never changes for the life of the page, so there is nothing
  // to subscribe to — this only defers the check past hydration.
  const canShare = useSyncExternalStore(
    () => () => {},
    () => typeof navigator !== "undefined" && typeof navigator.canShare === "function",
    () => false,
  );

  const activeFormat = FORMATS.find((item) => item.id === format) ?? FORMATS[0];
  const base = baseDimensions(aspect);
  const busy = status === "working";
  // JPG has no alpha channel, so a transparent export is not possible there.
  const transparentAvailable = format !== "jpg";
  const useTransparent = transparent && transparentAvailable;

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function flash(next: Status, text = "") {
    setStatus(next);
    setMessage(text);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 2400);
  }

  function options() {
    return {
      cacheBust: true,
      pixelRatio: scale,
      backgroundColor: useTransparent ? undefined : CARD_BACKGROUND,
    };
  }

  async function render() {
    const node = targetRef.current;
    if (!node) throw new Error("The card is not ready yet.");
    if (format === "jpg") return toJpeg(node, { ...options(), quality: 0.96, backgroundColor: CARD_BACKGROUND });
    if (format === "svg") return toSvg(node, { cacheBust: true });
    if (format === "webp") {
      const blob = await toBlob(node, { ...options(), type: "image/webp" });
      if (!blob) throw new Error("WebP encoding failed.");
      return URL.createObjectURL(blob);
    }
    return toPng(node, options());
  }

  async function download() {
    if (!targetRef.current) return;
    setStatus("working");
    setMessage("");
    try {
      const url = await render();
      const anchor = document.createElement("a");
      anchor.download = `${filename || "pnl-card"}@${scale}x.${activeFormat.extension}`;
      anchor.href = url;
      anchor.click();
      if (url.startsWith("blob:")) window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      flash("done", `Saved as ${activeFormat.label} at ${scale}×.`);
    } catch {
      flash("error", "Export failed. Try a lower scale or a different format.");
    }
  }

  async function copy() {
    const node = targetRef.current;
    if (!node) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      flash("error", "This browser cannot copy images. Download instead.");
      return;
    }
    setStatus("working");
    setMessage("");
    try {
      // The clipboard only accepts PNG, whatever format is selected for download.
      const blob = await toBlob(node, options());
      if (!blob) throw new Error("Image generation failed.");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      flash("copied", "Card copied to your clipboard.");
    } catch {
      flash("error", "Copy failed. Download the image instead.");
    }
  }

  async function share() {
    const node = targetRef.current;
    if (!node) return;
    setStatus("working");
    setMessage("");
    try {
      const blob = await toBlob(node, options());
      if (!blob) throw new Error("Image generation failed.");
      const file = new File([blob], `${filename || "pnl-card"}.png`, { type: "image/png" });
      if (!navigator.canShare?.({ files: [file] })) {
        flash("error", "Sharing is not available here. Download the image instead.");
        return;
      }
      await navigator.share({ files: [file], title: "My PNL card" });
      flash("shared", "Shared.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setStatus("idle");
        return;
      }
      flash("error", "Sharing failed. Download the image instead.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset className="min-w-0">
          <legend className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">Format</legend>
          <div className="grid grid-cols-4 gap-1.5">
            {FORMATS.map((item) => (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-pressed={format === item.id}
                    onClick={() => setFormat(item.id)}
                    className={cn(
                      "min-h-9 rounded-lg border text-[11px] font-medium transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      format === item.id
                        ? "border-primary/55 bg-primary/12 text-primary"
                        : "border-white/9 bg-white/[.025] text-muted-foreground hover:border-white/20 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                </TooltipTrigger>
                <TooltipContent>{item.hint}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">
            Resolution{format === "svg" ? " · vector" : ""}
          </legend>
          <div className="grid grid-cols-4 gap-1.5">
            {SCALES.map((item) => (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-pressed={scale === item.id}
                    disabled={format === "svg"}
                    onClick={() => setScale(item.id)}
                    className={cn(
                      "min-h-9 rounded-lg border text-[11px] font-medium transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-35",
                      scale === item.id && format !== "svg"
                        ? "border-primary/55 bg-primary/12 text-primary"
                        : "border-white/9 bg-white/[.025] text-muted-foreground hover:border-white/20 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  {base.width * item.id} × {base.height * item.id}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[.02] px-3 py-2.5">
        <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={useTransparent}
            disabled={!transparentAvailable}
            onChange={(event) => setTransparent(event.target.checked)}
            className="size-4 accent-primary disabled:opacity-35"
          />
          Transparent background
          {!transparentAvailable ? <span className="font-mono text-[10px] opacity-60">JPG has no alpha</span> : null}
        </label>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {format === "svg" ? "vector · scalable" : `${base.width * scale} × ${base.height * scale}`}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={download} disabled={disabled || busy} className="h-11 flex-1 rounded-xl sm:flex-none sm:px-6">
          {busy ? <LoaderCircle className="animate-spin" /> : status === "done" ? <Check /> : <Download />}
          {busy ? "Rendering…" : `Download ${activeFormat.label}`}
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button onClick={copy} variant="outline" size="icon-lg" disabled={disabled || busy} aria-label="Copy card image">
              {status === "copied" ? <Check className="text-primary" /> : <Clipboard />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Copy as PNG</TooltipContent>
        </Tooltip>
        {canShare ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={share} variant="outline" size="icon-lg" disabled={disabled || busy} aria-label="Share card image">
                {status === "shared" ? <Check className="text-primary" /> : <Share2 />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Share</TooltipContent>
          </Tooltip>
        ) : null}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button onClick={onReset} variant="ghost" size="icon-lg" aria-label="Reset form">
              <RotateCcw />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Reset builder</TooltipContent>
        </Tooltip>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "flex min-h-4 items-center gap-1.5 text-xs",
          status === "error" ? "text-destructive" : "text-muted-foreground",
        )}
      >
        {status === "error" ? <TriangleAlert className="size-3.5 shrink-0" /> : null}
        {message}
      </p>
    </div>
  );
}
