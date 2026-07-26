import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TemplateGallery } from "@/components/template-gallery";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "20 PNL Card Templates", description: "Explore 20 open-source crypto PNL card templates." };

export default function TemplatesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="relative border-b border-white/7 py-16 sm:py-24"><div className="site-grid pointer-events-none absolute inset-0" /><div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h1 className="max-w-4xl text-balance text-4xl font-bold tracking-[-.055em] sm:text-6xl">Twenty ways to show the same truth.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">Browse institutional, chain-native, NFT, profit, loss, and degen visual systems. Open any template directly in the builder.</p><Button asChild className="mt-8 h-11 rounded-full px-6"><Link href="/builder">Open builder <ArrowRight /></Link></Button></div></section>
        <TemplateGallery showHeading={false} />
      </main>
      <SiteFooter />
    </div>
  );
}
