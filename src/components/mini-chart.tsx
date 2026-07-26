"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export function MiniChart({ positive = true, className }: { positive?: boolean; className?: string }) {
  const id = useId().replaceAll(":", "");
  const gradientId = `${id}-${positive ? "chart-up" : "chart-down"}`;
  const stroke = positive ? "#83ff7a" : "#ff4559";
  const points = positive
    ? "0,88 36,76 70,81 104,49 142,57 180,30 218,39 260,8"
    : "0,20 35,31 72,26 105,55 143,46 181,72 221,67 260,92";

  return (
    <svg viewBox="0 0 260 100" fill="none" aria-hidden="true" className={cn("h-auto w-full", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor={stroke} stopOpacity=".28" />
          <stop offset="1" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 50, 80].map((y) => <path key={y} d={`M0 ${y}H260`} stroke="currentColor" strokeOpacity=".09" strokeDasharray="3 5" />)}
      <polygon points={`${points} 260,100 0,100`} fill={`url(#${gradientId})`} />
      <polyline points={points} stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
