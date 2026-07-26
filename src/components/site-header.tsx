"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/builder", label: "Builder" },
  { href: "/templates", label: "Templates" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-50 h-20">
      <div className="fixed left-1/2 top-3 flex h-14 w-[calc(100%-1rem)] max-w-3xl -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-background/88 px-2.5 backdrop-blur-xl sm:px-3">
        <Link href="/" className="flex min-h-11 items-center gap-2 whitespace-nowrap px-1.5 font-bold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-full border border-primary/30 bg-primary/12 text-primary">
            <Sparkles className="size-4" />
          </span>
          <span>PNL <span className="text-primary">Cards</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm" className={cn("whitespace-nowrap text-muted-foreground", pathname === item.href && "bg-white/7 text-foreground")}>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="h-9 rounded-full px-4">
            <Link href="/builder">Create <ArrowUpRight /></Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Open navigation">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="border-white/10 bg-background/96 p-6">
            <SheetTitle className="mb-8 text-left">PNL Cards</SheetTitle>
            <SheetDescription className="sr-only">Navigate between the PNL Cards pages.</SheetDescription>
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <SheetClose key={item.href} asChild>
                  <Button asChild variant={pathname === item.href ? "secondary" : "ghost"} className="h-11 justify-start px-4">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4 h-11">
                  <Link href="/builder">Create Card <ArrowUpRight /></Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
