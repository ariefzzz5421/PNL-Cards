import Link from "next/link";
import { ArrowRight, BadgeCheck, ImageDown, Layers3, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TemplateGallery } from "@/components/template-gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const SUPPORTED = ["EVM", "Solana", "ERC-20", "ERC-721", "B20", "SPL", "Token-2022"];

const FEATURES = [
  { icon: WalletCards, title: "Any crypto story", body: "Start with an EVM or Solana address, upload a screenshot, or stay fully manual." },
  { icon: Layers3, title: "Twenty-eight distinct templates", body: "Institutional, chain-native, NFT, meme, and experimental layouts—each with its own composition." },
  { icon: ImageDown, title: "Export on your terms", body: "PNG, JPG, WebP, or vector SVG at up to 4× density—identical to the preview, every time." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <SiteHeader />
      <main>
        <section className="relative border-b border-white/6 pb-24 pt-16 sm:pt-24 lg:pb-32 lg:pt-32">
          <div className="site-grid pointer-events-none absolute inset-0" />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
            <div className="relative z-10">
              <Badge variant="outline" className="mb-6 h-7 border-primary/25 bg-primary/7 px-3 text-primary"><Sparkles /> 28 share-ready templates · 8 new</Badge>
              <h1 className="text-balance text-5xl font-bold leading-[.98] tracking-[-.065em] sm:text-6xl lg:text-7xl">Turn crypto results into <span className="text-primary">cards people stop for.</span></h1>
              <p className="mt-7 max-w-xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">Create clean, viral, and customizable PNL cards for ERC-20, ERC-721, B20, SPL, and Token-2022 assets.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-11 rounded-full px-6 shadow-[0_0_34px_rgba(125,255,119,.18)]"><Link href="/builder">Create Card <ArrowRight /></Link></Button>
                <Button asChild size="lg" variant="outline" className="h-11 rounded-full px-6"><Link href="#templates">View Templates</Link></Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">{SUPPORTED.map((item) => <Badge key={item} variant="outline" className="border-white/9 bg-white/[.025] text-[10px] text-muted-foreground"><BadgeCheck className="text-primary/70" />{item}</Badge>)}</div>
            </div>
            <HeroVisual />
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl"><p className="font-mono text-xs uppercase tracking-[.18em] text-primary">Built for clarity</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">From wallet data to a shareable story.</h2></div>
            <div className="grid gap-4 md:grid-cols-12">{FEATURES.map(({ icon: Icon, title, body }, index) => <Card key={title} className={index === 0 ? "border-white/8 bg-card/55 md:col-span-5" : index === 1 ? "border-white/8 bg-card/55 md:col-span-4" : "border-white/8 bg-card/55 md:col-span-3"}><CardContent className="p-6"><span className="mb-8 flex size-10 items-center justify-center rounded-xl border border-white/9 bg-white/[.035] text-primary"><Icon className="size-4" /></span><h3 className="font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></CardContent></Card>)}</div>
          </div>
        </section>

        <TemplateGallery limit={6} />

        <section className="px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-primary/16 bg-[radial-gradient(circle_at_80%_20%,rgba(132,255,123,.14),transparent_28%),linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,.02))] px-6 py-16 sm:px-12 sm:py-20">
            <div className="site-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative max-w-2xl"><ShieldCheck className="mb-6 size-6 text-primary" /><h2 className="text-balance text-3xl font-semibold tracking-[-.05em] sm:text-5xl">Your wallet stays yours. Your story looks exceptional.</h2><p className="mt-5 text-sm leading-6 text-muted-foreground sm:text-base">Read-only wallet lookups, server-side provider keys, and manual mode that always works.</p><Button asChild className="mt-8 h-11 rounded-full px-6"><Link href="/builder">Open the builder <ArrowRight /></Link></Button></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
