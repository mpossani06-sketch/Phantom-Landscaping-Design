import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Capabilities } from "@/components/Capabilities";
import { CategoryGrid } from "@/components/CategoryGrid";
import { WhyUs } from "@/components/WhyUs";
import { OrderProcess } from "@/components/OrderProcess";
import { Testimonials } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Capabilities />
        <CategoryGrid
          kicker="What We Stock"
          title={
            <>
              Twelve categories,
              <span className="block text-steel">one supply house.</span>
            </>
          }
          intro="From the pipe in the ground to the trim on the wall — the materials a commercial job runs through, stocked deep and priced for the trade."
          limit={6}
          showViewAll
          tone="concrete"
        />
        <WhyUs />
        <OrderProcess />
        <Testimonials />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
