import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <div className="min-h-screen"><SiteHeader /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center"><p className="font-mono text-xs uppercase tracking-[.2em] text-primary">404 · Position not found</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em]">This route never entered.</h1><p className="mt-4 text-sm leading-6 text-muted-foreground">Return to the studio and turn a real position into something worth sharing.</p><Button asChild className="mt-7"><Link href="/"><ArrowLeft /> Back home</Link></Button></main></div>;
}
