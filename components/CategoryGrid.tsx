import Link from "next/link";
import { categories } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

type CategoryGridProps = {
  /** Section eyebrow */
  kicker?: string;
  /** Section heading */
  title?: React.ReactNode;
  /** Supporting paragraph under the heading */
  intro?: string;
  /** Limit the number of cards (e.g. a home-page preview) */
  limit?: number;
  /** Show a "view all" link back to the full catalog */
  showViewAll?: boolean;
  /** Background tone */
  tone?: "light" | "concrete";
};

export function CategoryGrid({
  kicker = "What We Stock",
  title,
  intro,
  limit,
  showViewAll = false,
  tone = "concrete",
}: CategoryGridProps) {
  const shown = limit ? categories.slice(0, limit) : categories;

  return (
    <section
      id="materials"
      className={`py-24 sm:py-32 ${tone === "light" ? "bg-white" : "bg-concrete"}`}
    >
      <div className="container-px">
        <Reveal className="max-w-2xl">
          <span className="kicker mb-5">{kicker}</span>
          {title && <h2 className="section-title text-ink">{title}</h2>}
          {intro && <p className="mt-6 text-lg text-ink/60">{intro}</p>}
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((cat, i) => (
            <Reveal as="article" key={cat.slug} delay={0.04 * (i % 3)}>
              <Link
                href={`/materials/${cat.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-steel/40 hover:shadow-xl hover:shadow-steel/10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-steel/10 text-steel transition-colors duration-300 group-hover:bg-steel group-hover:text-white">
                  <cat.icon className="h-7 w-7" />
                </span>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-ink">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">
                  {cat.tagline}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-ink/40">
                    {cat.items.length} lines
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-steel">
                    View
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {showViewAll && (
          <Reveal className="mt-12 flex justify-center">
            <Link href="/materials" className="btn-outline">
              View All Materials
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
