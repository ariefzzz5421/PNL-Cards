"use client";

import { motion } from "framer-motion";
import { CardPreview } from "@/components/card-preview";
import { DEFAULT_CARD_DATA } from "@/lib/types";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      <div className="absolute -inset-8 rounded-full bg-primary/8 blur-3xl" />
      <motion.div initial={false} className="relative">
        <CardPreview data={DEFAULT_CARD_DATA} label="Cyber Profit PNL card example" />
      </motion.div>
      <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="glass-panel absolute -bottom-16 right-3 z-10 rounded-xl border border-white/10 px-4 py-3 shadow-2xl sm:right-8">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">Export quality</p><p className="mt-1 text-sm font-semibold">2× pixel density</p>
      </motion.div>
      <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }} className="glass-panel absolute -left-2 -top-16 z-10 hidden rounded-xl border border-white/10 px-4 py-3 shadow-2xl sm:block">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground">Live calculation</p><p className="mt-1 text-sm font-semibold text-primary">ROI +177.45%</p>
      </motion.div>
    </div>
  );
}
