import { processSteps } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function OrderProcess() {
  return (
    <section id="how-to-order" className="border-b border-line bg-white">
      <div className="container-px py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">How to order</span>
          <h2 className="section-title mt-3">From take-off to truck in four steps</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.number}>
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-sm font-bold text-white">
                {Number(step.number)}
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
