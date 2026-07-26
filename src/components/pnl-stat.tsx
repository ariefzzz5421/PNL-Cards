import { cn } from "@/lib/utils";

export function PnlStat({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="pnl-card__metric-label">{label}</div>
      <div className="pnl-card__metric-value truncate">{value}</div>
    </div>
  );
}
