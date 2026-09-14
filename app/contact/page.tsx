import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { categoryOptions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description:
    "Request a quote from Phantom Supply Co. Send a take-off or material list and get itemized pricing and availability the same business day.",
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  // Only prefill if the incoming category matches a real dropdown option.
  const requested = searchParams?.category;
  const defaultCategory =
    requested && categoryOptions.includes(requested) ? requested : "";

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          kicker="Contact & Quote"
          title={
            <>
              Let&apos;s get your job
              <span className="block text-safety">supplied.</span>
            </>
          }
          description="Counter open to contractors and the trade. Send a list for a same-day quote, or reach the counter directly — whatever's fastest for your crew."
          crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
        <Contact defaultCategory={defaultCategory} />
      </main>
      <Footer />
    </>
  );
}
