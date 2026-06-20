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

// SEO + OpenGraph. Swap siteUrl/handles for the real domain before launch.
const siteUrl = "https://phantomlandscaping.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Phantom Landscaping and Design | Outdoor Transformations in California",
    template: "%s | Phantom Landscaping and Design",
  },
  description:
    "Custom concrete driveways, patios, walkways, and slabs — plus modern landscape design across Northern California. Built beautiful. Built to last.",
  keywords: [
    "concrete driveways",
    "custom patios",
    "concrete walkways",
    "concrete slabs",
    "concrete contractor Northern California",
    "Northern California concrete",
    "landscape design Northern California",
    "backyard transformation",
    "Phantom Landscaping",
  ],
  authors: [{ name: "Phantom Landscaping and Design" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Phantom Landscaping and Design",
    title: "Phantom Landscaping and Design | Concrete & Outdoor Design",
    description:
      "Custom concrete driveways, patios, walkways, and slabs — plus modern landscape design across California. We don't just pour concrete, we craft outdoor spaces.",
    images: [
      {
        // Swap for a real branded OG image (1200x630) in /public
        url: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "A finished modern backyard with artificial turf and concrete hardscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phantom Landscaping and Design",
    description:
      "Artificial turf, concrete hardscapes, and modern landscape design across California.",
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
