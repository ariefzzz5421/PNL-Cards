"use client";

import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Bot, Check } from "lucide-react";
import { CARD_TEMPLATES, type TemplateCategory } from "@/lib/templates";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Profit", "Loss", "Chain", "NFT", "Wild", "Minimal"] as const;
type TemplateFilter = (typeof FILTERS)[number];

export function TemplateSelector({ value, onChange }: { value: TemplateId; onChange: (value: TemplateId) => void }) {
  const [filter, setFilter] = useState<TemplateFilter>("All");
  const visibleTemplates = CARD_TEMPLATES.filter(
    (template) => filter === "All" || template.category === filter as TemplateCategory,
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/15 bg-primary/[.045] px-3 py-2.5">
        <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-foreground">
          <Bot className="size-3.5 shrink-0 text-primary" />
          <span className="truncate">Made by ChatGPT</span>
        </span>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          {CARD_TEMPLATES.length} designs
        </span>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1" aria-label="Filter card templates">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              "min-h-9 shrink-0 whitespace-nowrap rounded-full border px-3 text-[11px] font-medium transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              filter === item
                ? "border-primary/50 bg-primary/12 text-primary"
                : "border-white/8 bg-white/[.025] text-muted-foreground hover:border-white/18 hover:text-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {visibleTemplates.map((template) => {
          const selected = value === template.id;
          return (
            <motion.button
              key={template.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => onChange(template.id)}
              aria-pressed={selected}
              className={cn(
                "group relative min-h-28 overflow-hidden rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                selected
                  ? "border-primary/60 bg-primary/9"
                  : "border-white/9 bg-white/[.025] hover:border-white/20 hover:bg-white/[.045]",
              )}
            >
              <span
                className={cn("template-swatch", `swatch-${template.id}`)}
                style={{ "--template-accent": template.accent } as CSSProperties}
              >
                <span className="template-swatch__grid" />
                <span className="template-swatch__amount" />
                <span className="template-swatch__roi" />
                <span className="template-swatch__chart" />
              </span>
              <span className="block text-xs font-medium leading-tight">{template.name}</span>
              <span className="mt-1 block text-[10px] text-muted-foreground">{template.eyebrow}</span>
              {selected ? (
                <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" />
                </span>
              ) : null}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
