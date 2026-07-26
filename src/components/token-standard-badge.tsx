import { Badge } from "@/components/ui/badge";
import type { TokenStandard } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TokenStandardBadge({ standard, className }: { standard: TokenStandard; className?: string }) {
  return <Badge variant="outline" className={cn("h-6 border-white/12 bg-white/5 font-mono text-[10px] text-white/75", className)}>{standard}</Badge>;
}
