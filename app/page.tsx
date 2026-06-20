import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Configurator } from "@/components/Configurator";
import { Work } from "@/components/Work";
import { WhyPhantom } from "@/components/WhyPhantom";
import { Testimonials } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Configurator />
        <Work />
        <WhyPhantom />
        <Testimonials />
        <CTABand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
