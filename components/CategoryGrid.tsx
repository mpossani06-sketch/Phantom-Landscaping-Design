import Link from "next/link";
import { categories } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

type CategoryGridProps = {
  eyebrow?: string;
  title?: string;
  intro?: string;
  limit?: number;
  showViewAll?: boolean;
  tone?: "white" | "paper";
};

export function CategoryGrid({
  eyebrow = "What we stock",
  title,
  intro,
  limit,
  showViewAll = false,
  tone = "paper",
}: CategoryGridProps) {
  const shown = limit ? categories.slice(0, limit) : categories;

  return (
    <section id="materials" className={tone === "white" ? "bg-white" : "bg-paper"}>
      <div className="container-px py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">{eyebrow}</span>
          {title && <h2 className="section-title mt-3">{title}</h2>}
          {intro && <p className="mt-4 text-lg text-ink/60">{intro}</p>}
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((cat) => (
            <Link
              key={cat.slug}
              href={`/materials/${cat.slug}`}
              className="group card flex flex-col p-6 transition-colors hover:border-brand/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <cat.icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-semibold text-ink">{cat.name}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/55">
                {cat.tagline}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="text-xs font-medium uppercase tracking-wide text-ink/40">
                  {cat.items.length} product lines
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-brand">
                  View
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {showViewAll && (
          <div className="mt-8">
            <Link href="/materials" className="btn-secondary">
              View all materials
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
