import Link from "next/link";
import { categories, contact } from "@/lib/data";
import { CheckIcon, ArrowIcon } from "@/components/ui/icons";

const tel = contact.phone.replace(/[^0-9]/g, "");
const trust = ["Same-day on stock items", "Job-site delivery", "Contractor accounts"];

export function Hero() {
  const quick = categories.slice(0, 8);

  return (
    <section className="border-b border-line bg-white">
      <div className="container-px grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2">
        {/* Left: message */}
        <div>
          <span className="eyebrow">Commercial Plumbing &amp; Construction Supply</span>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            The material your crew needs, ready when they are.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/60">
            Pipe, fittings, valves, water heaters, fixtures and more — trade
            pricing, deep local inventory, and on-time job-site delivery across
            Northern California.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/materials" className="btn-primary">
              Browse Materials
            </Link>
            <Link href="/contact" className="btn-secondary">
              Request a Quote
            </Link>
            <a href={`tel:${tel}`} className="px-2 text-sm font-medium text-ink/70">
              or call <span className="font-semibold text-ink">{contact.phone}</span>
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-ink/70">
                <CheckIcon className="h-4 w-4 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: shop by category */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3.5">
            <span className="text-sm font-semibold text-ink">Shop by category</span>
            <Link href="/materials" className="text-sm font-medium text-brand hover:text-brand-dark">
              View all
            </Link>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2">
            {quick.map((c, i) => (
              <li key={c.slug} className={i % 2 === 0 ? "sm:border-r sm:border-line" : ""}>
                <Link
                  href={`/materials/${c.slug}`}
                  className="group flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-3">
                    <c.icon className="h-5 w-5 text-brand" />
                    <span className="text-sm font-medium text-ink">{c.name}</span>
                  </span>
                  <ArrowIcon className="h-4 w-4 text-ink/25 transition-colors group-hover:text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
