import { valueProps } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <section id="why" className="bg-paper">
      <div className="container-px py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Why Phantom</span>
          <h2 className="section-title mt-3">More than a box of fittings</h2>
          <p className="mt-4 text-lg text-ink/60">
            What keeps a job on schedule is the part that isn&apos;t in the
            catalog — the count being right, the truck on time, and the price
            holding from quote to counter.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {valueProps.map((v) => (
            <div key={v.title} className="border-t-2 border-brand/70 pt-5">
              <h3 className="text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
