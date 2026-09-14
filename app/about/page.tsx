import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon, PinIcon } from "@/components/ui/icons";
import { brand, contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Phantom Supply Co. is a commercial plumbing and construction materials supplier built around one thing: keeping contractors' crews productive.",
};

const serves = [
  "Mechanical & plumbing contractors",
  "General contractors",
  "Fire-protection contractors",
  "Multifamily & commercial developers",
  "Facility & maintenance teams",
  "Site & utility contractors",
];

const stats = [
  { stat: "12", label: "Material categories" },
  { stat: "Same-day", label: "On stock items" },
  { stat: "1:1", label: "Dedicated account reps" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          kicker="About"
          title={
            <>
              We&apos;re in the business
              <span className="block text-safety">of no-callbacks.</span>
            </>
          }
          description={`${brand.name} is a commercial plumbing and construction materials supplier. We keep the shelves deep, the counter sharp, and the trucks on time — because a missing fitting is a stalled crew.`}
          crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        {/* Story */}
        <section className="bg-concrete py-24 sm:py-32">
          <div className="container-px grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <span className="kicker mb-5">Our Approach</span>
              <h2 className="section-title text-ink sm:text-5xl">
                Supply is a service,
                <span className="block text-steel">not a shelf.</span>
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/65">
                <p>
                  Most jobs don&apos;t slip because of the big items — they slip
                  because a case of fittings, a box of hangers, or the right valve
                  didn&apos;t show up when the crew did. We built {brand.short} to
                  close that gap.
                </p>
                <p>
                  That means stocking to real local demand, quoting honestly and
                  holding the number, and running deliveries we actually hit —
                  staged where the work is happening, not dumped at the gate. When
                  something&apos;s long-lead, you hear the date before you commit
                  the crew.
                </p>
                <p>
                  Behind the counter are people who&apos;ve been on the tools. Ask
                  for the right part and you&apos;ll get it — plus the two you
                  forgot and the heads-up on the substitution that would&apos;ve
                  drawn a red tag.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[2rem] border border-ink/10 bg-white p-8 sm:p-10">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  Who we serve
                </h3>
                <ul className="mt-6 space-y-4">
                  {serves.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-steel/10 text-steel">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-ink/80">{s}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <div className="font-anton text-3xl leading-none text-ink">
                        {s.stat}
                      </div>
                      <div className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-ink/45">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Service area */}
        <section className="bg-white py-20">
          <div className="container-px">
            <Reveal className="flex flex-col items-start gap-6 rounded-[2rem] border border-ink/10 bg-concrete p-8 sm:flex-row sm:items-center sm:p-10">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-safety/15 text-safety-dark">
                <PinIcon className="h-7 w-7" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                  Service area
                </h2>
                <p className="mt-2 max-w-2xl text-ink/60">
                  {contact.serviceArea}. Will-call pickup at our counter, plus
                  scheduled and hot-shot delivery to job sites across the region.
                  Outside the area? Call us — we ship stock items.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
