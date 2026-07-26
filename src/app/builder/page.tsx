import type { Metadata } from "next";
import { BuilderWorkspace } from "@/components/builder-workspace";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isTemplateId } from "@/lib/types";

export const metadata: Metadata = { title: "Card Builder", description: "Build and export a custom crypto PNL card." };

export default async function BuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const { template } = await searchParams;
  const initialTemplate = isTemplateId(template) ? template : undefined;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1500px] overflow-x-clip px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-9"><h1 className="max-w-3xl text-3xl font-bold tracking-[-.05em] sm:text-5xl">Build the card. Own the timeline.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Enter the position, choose from 28 visual systems, and export PNG, JPG, WebP, or SVG at up to 4×. No account or database required.</p></div>
        <BuilderWorkspace initialTemplate={initialTemplate} />
      </main>
      <SiteFooter />
    </div>
  );
}
