"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center"><AlertTriangle className="size-7 text-destructive" /><h1 className="mt-5 text-2xl font-semibold">The interface hit an unexpected error.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Your wallet and card data were not submitted anywhere. Try rendering this page again.</p><Button onClick={reset} className="mt-6"><RotateCcw /> Try again</Button></main>;
}
