import Link from "next/link";
import { Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/7 py-12 sm:py-16">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:px-8">
        <p className="max-w-[28ch] text-3xl font-bold leading-none tracking-[-.04em] sm:text-5xl">
          The trade happened. Make the receipt worth sharing.
        </p>
        <div className="flex flex-col gap-4 border-t border-white/8 pt-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 whitespace-nowrap text-foreground"><Sparkles className="size-4 text-primary" /> PNL Cards</div>
          <p>Open source · Read-only wallet data · No custody</p>
          <div className="flex gap-5"><Link href="/builder" className="whitespace-nowrap hover:text-foreground">Builder</Link><Link href="/templates" className="whitespace-nowrap hover:text-foreground">Templates</Link></div>
        </div>
      </div>
    </footer>
  );
}
