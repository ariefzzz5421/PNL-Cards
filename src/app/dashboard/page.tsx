import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioLookup } from "@/components/portfolio-lookup";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Wallet Dashboard", description: "Look up an EVM or Solana portfolio through server-side providers." };

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"><div><h1 className="max-w-3xl text-3xl font-bold tracking-[-.05em] sm:text-5xl">Read the wallet. Build the receipt.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">EVM lookups use Zerion and Solana lookups use Helius when server keys are configured. Manual generation never depends on either provider.</p></div><div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link href="/templates">Browse 28 templates</Link></Button><Button asChild><Link href="/builder">Open builder <ArrowRight /></Link></Button></div></div>
        <PortfolioLookup />
      </main>
      <SiteFooter />
    </div>
  );
}
