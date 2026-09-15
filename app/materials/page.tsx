import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { CategoryGrid } from "@/components/CategoryGrid";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Materials",
  description:
    "Browse Phantom Supply Co.'s plumbing and construction materials — pipe, fittings, valves, water heaters, fixtures, drainage, fire protection, and more.",
};

export default function MaterialsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Catalog"
          title="Everything the job runs through"
          description="Twelve categories of plumbing and construction material, stocked deep and priced for the trade. Pick a category for the product lines we carry, then send a list for a same-day quote."
          crumbs={[{ label: "Home", href: "/" }, { label: "Materials" }]}
        />
        <CategoryGrid eyebrow="All categories" title="Browse by category" tone="paper" />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
