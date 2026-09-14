import { processSteps } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function OrderProcess() {
  return (
    <section id="how-to-order" className="bg-concrete py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="max-w-2xl">
          <span className="kicker mb-5">How To Order</span>
          <h2 className="section-title text-ink">
            From take-off to
            <span className="block text-steel">truck in four steps.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="article" key={step.number} delay={0.05 * i}>
              <div className="relative flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-7">
                <span className="font-anton text-5xl leading-none text-concrete-dark">
                  {step.number}
                </span>
                <div className="absolute right-6 top-7 h-2.5 w-2.5 rounded-full bg-safety" />
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
