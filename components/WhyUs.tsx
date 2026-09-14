import { valueProps } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="texture-grain absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-[24rem] w-[24rem] -translate-y-1/2 rounded-full bg-steel/15 blur-3xl" />

      <div className="container-px relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <span className="kicker kicker-dark mb-5">Why Phantom</span>
          <h2 className="section-title">
            Anybody can sell
            <span className="block text-safety">a box of fittings.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/60">
            What keeps a job on schedule is the part they don&apos;t print in the
            catalog — the count being right, the truck being on time, and the
            price holding from quote to counter.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {valueProps.map((v, i) => (
            <Reveal as="div" key={v.title} delay={0.05 * i} className="bg-ink">
              <div className="h-full p-8">
                <span className="font-anton text-2xl text-steel-light">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {v.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
