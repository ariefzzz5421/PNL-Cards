"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Sparkles } from "lucide-react";
import { CardPreview } from "@/components/card-preview";
import { CARD_TEMPLATES, type TemplateCategory } from "@/lib/templates";
import { DEFAULT_CARD_DATA, type CardData } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Profit", "Loss", "Chain", "NFT", "Wild", "Minimal"] as const;
type GalleryFilter = (typeof FILTERS)[number];

interface TemplateGalleryProps {
  showHeading?: boolean;
  limit?: number;
}

export function TemplateGallery({ showHeading = true, limit }: TemplateGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const filtered = CARD_TEMPLATES.filter(
    (template) => filter === "All" || template.category === filter as TemplateCategory,
  );
  const templates = typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  const showFilters = typeof limit !== "number";

  return (
    <section id="templates" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading ? (
          <div className="mb-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.18em] text-primary">
                <Bot className="size-3.5" />
                Made by ChatGPT collection
              </p>
              <h2 className="text-balance text-3xl font-bold tracking-[-.045em] sm:text-5xl">
                Twenty visual systems. Pick your signal.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                From institutional receipts to chain-native neon, every layout has its own composition, texture, and data hierarchy.
              </p>
            </div>
            <Link href="/templates" className="group flex min-h-11 items-center gap-2 whitespace-nowrap text-sm font-medium text-foreground">
              Explore all 20
              <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        ) : null}

        {showFilters ? (
          <div className="mb-8 space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-primary/18 bg-primary/[.055] px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div className="site-grid pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-primary">Template collection</p>
                  <h2 className="mt-1 text-xl font-semibold tracking-[-.025em]">Made by ChatGPT</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Twenty original PNL designs created specifically for PNL Cards.</p>
                </div>
              </div>
              <span className="relative mt-4 inline-flex rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:mt-0">
                {CARD_TEMPLATES.length} designs
              </span>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">Filter by style</p>
              <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Filter template gallery">
                {FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={filter === item}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      filter === item
                        ? "border-primary/55 bg-primary/12 text-primary"
                        : "border-white/9 bg-white/[.025] text-muted-foreground hover:border-white/18 hover:text-foreground",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-2">
          {templates.map((template) => {
            const data: CardData = {
              ...DEFAULT_CARD_DATA,
              ...template.sample,
              template: template.id,
              aspect: "landscape",
            };

            return (
              <motion.article
                key={template.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl border border-white/8 bg-white/[.025] p-3 transition-[background-color,border-color] duration-200 hover:border-white/18 hover:bg-white/[.045] sm:p-4"
              >
                <div className="relative overflow-hidden rounded-[1.2rem]">
                  <div
                    className="template-gallery-glow pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-screen transition-opacity duration-200 group-hover:opacity-100"
                    style={{ "--gallery-accent": template.accent } as CSSProperties}
                  />
                  <CardPreview data={data} label={`${template.name} template preview`} />
                </div>
                <div className="flex items-start justify-between gap-4 px-1 pb-1 pt-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold tracking-tight">{template.name}</h3>
                      <span className="rounded-full border border-white/9 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        {template.category}
                      </span>
                      <span className="rounded-full border border-primary/15 bg-primary/[.055] px-2 py-0.5 font-mono text-[9px] tracking-wide text-primary/80">
                        {template.collection}
                      </span>
                    </div>
                    <p className="mt-1 max-w-md text-xs leading-5 text-muted-foreground">{template.description}</p>
                  </div>
                  <Link
                    href={`/builder?template=${template.id}`}
                    className="flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/10 px-3 text-xs font-medium text-foreground transition-[background-color,border-color] duration-150 hover:border-primary/35 hover:bg-primary/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Use
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
