import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";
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
  { stat: "1:1", label: "Account reps" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="About"
          title="In the business of no callbacks"
          description={`${brand.name} is a commercial plumbing and construction materials supplier. We keep the shelves deep, the counter sharp, and the trucks on time — because a missing fitting is a stalled crew.`}
          crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        {/* Story */}
        <section className="bg-white">
          <div className="container-px grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">Our approach</span>
              <h2 className="section-title mt-3">Supply is a service, not a shelf</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/65">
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
            </div>

            <div className="card p-7">
              <h3 className="text-lg font-semibold text-ink">Who we serve</h3>
              <ul className="mt-5 space-y-3">
                {serves.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span className="text-ink/80">{s}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-ink">{s.stat}</div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/45">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service area */}
        <section className="border-t border-line bg-paper">
          <div className="container-px py-12">
            <div className="flex flex-col items-start gap-5 rounded-lg border border-line bg-white p-7 sm:flex-row sm:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                <PinIcon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-ink">Service area</h2>
                <p className="mt-1.5 max-w-2xl text-ink/60">
                  {contact.serviceArea}. Will-call pickup at our counter, plus
                  scheduled and hot-shot delivery to job sites across the region.
                  Outside the area? Call us — we ship stock items.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
