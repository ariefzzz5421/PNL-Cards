import { Badge } from "@/components/ui/badge";
import type { Chain } from "@/lib/types";
import { cn } from "@/lib/utils";

const CHAIN_DOTS: Record<Chain, string> = {
  Ethereum: "bg-[#8b8cff]",
  Base: "bg-[#4979ff]",
  Arbitrum: "bg-[#5aa9ff]",
  Optimism: "bg-[#ff4052]",
  "BNB Chain": "bg-[#f5ba2a]",
  Polygon: "bg-[#a36bff]",
  Solana: "bg-[#5cffc8]",
};

export function ChainBadge({ chain, className }: { chain: Chain; className?: string }) {
  return <Badge variant="outline" className={cn("h-6 border-white/12 bg-white/5 text-[11px] text-white", className)}><span className={cn("size-1.5 rounded-full", CHAIN_DOTS[chain])} />{chain}</Badge>;
}
