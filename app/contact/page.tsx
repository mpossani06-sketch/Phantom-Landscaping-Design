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
  const requested = searchParams?.category;
  const defaultCategory =
    requested && categoryOptions.includes(requested) ? requested : "";

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Contact & quote"
          title="Let's get your job supplied"
          description="Counter open to contractors and the trade. Send a list for a same-day quote, or reach the counter directly — whatever's fastest for your crew."
          crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
        <Contact defaultCategory={defaultCategory} />
      </main>
      <Footer />
    </>
  );
}
