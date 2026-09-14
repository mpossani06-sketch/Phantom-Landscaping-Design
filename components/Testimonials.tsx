import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-paper">
      <div className="container-px py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">From the field</span>
          <h2 className="section-title mt-3">Trusted by contractors</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card flex flex-col p-6">
              <p className="flex-1 leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</p>
              <figcaption className="mt-5 border-t border-line pt-4">
                <span className="block text-sm font-semibold text-ink">{t.name}</span>
                <span className="mt-0.5 block text-sm text-ink/50">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
