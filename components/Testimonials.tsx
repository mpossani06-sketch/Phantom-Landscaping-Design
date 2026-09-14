import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="max-w-2xl">
          <span className="kicker mb-5">From The Field</span>
          <h2 className="section-title text-ink">
            Contractors who stopped
            <span className="block text-steel">chasing their material.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.name} delay={0.06 * i}>
              <blockquote className="flex h-full flex-col rounded-3xl border border-ink/10 bg-concrete p-8">
                <span aria-hidden="true" className="font-anton text-5xl leading-none text-safety">
                  &ldquo;
                </span>
                <p className="mt-2 flex-1 text-lg leading-relaxed text-ink/80">
                  {t.quote}
                </p>
                <figcaption className="mt-6 border-t border-ink/10 pt-5">
                  <span className="block font-display font-bold tracking-tight text-ink">
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink/50">{t.role}</span>
                </figcaption>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
