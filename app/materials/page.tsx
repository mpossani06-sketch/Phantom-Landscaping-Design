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
          kicker="The Catalog"
          title={
            <>
              Everything the job
              <span className="block text-safety">runs through.</span>
            </>
          }
          description="Twelve categories of plumbing and construction material, stocked deep and priced for the trade. Pick a category for the lines we carry, then send a list for a same-day quote."
          crumbs={[{ label: "Home", href: "/" }, { label: "Materials" }]}
        />
        <CategoryGrid
          kicker="All Categories"
          title={
            <>
              Pick a category to
              <span className="block text-steel">see the lines.</span>
            </>
          }
          tone="concrete"
        />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
