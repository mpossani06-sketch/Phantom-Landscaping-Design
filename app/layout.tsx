import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Anton } from "next/font/google";
import "./globals.css";

/**
 * Typography — bold expressive display face paired with a clean body face.
 * Loaded via next/font for zero layout shift and self-hosting.
 *  - Display: Bricolage Grotesque (oversized, tight, heavy)
 *  - Impact:  Anton (use .font-anton on a heading for max punch)
 *  - Body:    Inter
 */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// SEO + OpenGraph. Swap siteUrl for the real domain before launch.
const siteUrl = "https://phantomsupplyco.com"; // TODO: real domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Phantom Supply Co. | Commercial Plumbing & Construction Supply",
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
      "Your crew shows up — so does the material. Trade pricing, deep local inventory, and on-time job-site delivery for commercial contractors.",
    // TODO: add a real branded OG image (1200x630) at /public/og.png and
    // reference it here before launch.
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
    <html
      lang="en"
      className={`${bricolage.variable} ${anton.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
