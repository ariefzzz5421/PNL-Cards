import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PNL Cards — Crypto PNL Card Generator",
    template: "%s · PNL Cards",
  },
  description: "Create and download premium crypto PNL cards with 28 share-ready templates for EVM, Solana, tokens, and NFTs. Export PNG, JPG, WebP, or SVG up to 4×.",
  metadataBase: new URL("https://pnl-cards-six.vercel.app"),
  openGraph: {
    title: "PNL Cards",
    description: "Turn crypto results into cards people stop for.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
