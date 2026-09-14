import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/**
 * Typography — one clean, highly legible sans across the whole site.
 * Loaded via next/font for zero layout shift and self-hosting.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// SEO + OpenGraph. Swap siteUrl for the real domain before launch.
const siteUrl = "https://phantomsupplyco.com"; // TODO: real domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Phantom Supply Co. | Commercial Plumbing & Construction Supply",
    template: "%s | Phantom Supply Co.",
  },
  description:
    "Commercial plumbing and construction materials supplier. Pipe, fittings, valves, water heaters, fixtures, and more — trade pricing, deep local stock, and on-time job-site delivery.",
  keywords: [
    "plumbing supply",
    "construction supply",
    "wholesale plumbing materials",
    "pipe fittings valves",
    "commercial plumbing supplier",
    "contractor supply house",
    "job-site delivery",
    "will-call plumbing supply",
    "Northern California plumbing supply",
  ],
  authors: [{ name: "Phantom Supply Co." }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Phantom Supply Co.",
    title: "Phantom Supply Co. | Commercial Plumbing & Construction Supply",
    description:
      "Trade pricing, deep local inventory, and on-time job-site delivery for commercial contractors.",
    // TODO: add a real branded OG image (1200x630) at /public/og.png.
  },
  twitter: {
    card: "summary_large_image",
    title: "Phantom Supply Co.",
    description:
      "Commercial plumbing & construction materials — trade pricing, deep stock, on-time delivery.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
