import { capabilities } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-white py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="max-w-2xl">
          <span className="kicker mb-5">How We Supply</span>
          <h2 className="section-title text-ink">
            A supply house that
            <span className="block text-steel">runs on your schedule.</span>
          </h2>
          <p className="mt-6 text-lg text-ink/60">
            Material is only useful when it&apos;s on the job at the right time.
            Everything we do is built around keeping your crew productive.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <Reveal as="article" key={cap.title} delay={0.04 * (i % 3)}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-concrete p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-safety/15 text-safety-dark">
                  <cap.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-ink">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {cap.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
