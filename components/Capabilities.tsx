import { capabilities } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-line bg-white">
      <div className="container-px py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">How we supply</span>
          <h2 className="section-title mt-3">Built around your schedule</h2>
          <p className="mt-4 text-lg text-ink/60">
            Material is only useful when it&apos;s on the job at the right time.
            Everything we do keeps your crew productive.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <div key={cap.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                <cap.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">{cap.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
