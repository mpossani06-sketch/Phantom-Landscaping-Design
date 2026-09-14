import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";
import { CheckIcon, ArrowIcon } from "@/components/ui/icons";
import { categories } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const cat = categories.find((c) => c.slug === params.slug);
  if (!cat) return { title: "Materials" };
  return {
    title: cat.name,
    description: `${cat.name} from Phantom Supply Co. — ${cat.blurb}`,
  };
}

export default function CategoryPage({ params }: { params: Params }) {
  const cat = categories.find((c) => c.slug === params.slug);
  if (!cat) notFound();

  const related = categories.filter((c) => c.slug !== cat.slug).slice(0, 6);
  const Icon = cat.icon;

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Material category"
          title={cat.name}
          description={cat.blurb}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Materials", href: "/materials" },
            { label: cat.name },
          ]}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-md bg-white text-brand ring-1 ring-line">
            <Icon className="h-7 w-7" />
          </span>
        </PageHeader>

        {/* Lines we carry */}
        <section className="bg-white">
          <div className="container-px py-16 sm:py-20">
            <div className="max-w-2xl">
              <span className="eyebrow">Product lines</span>
              <h2 className="section-title mt-3">{cat.name} — in stock and to order</h2>
              <p className="mt-4 text-lg text-ink/60">
                A representative list. Sizes, schedules, and brands vary by job —
                send your take-off or call the counter for exact specs and pricing.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-md border border-line bg-white p-4">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact?category=${encodeURIComponent(cat.name)}`} className="btn-primary">
                Get a quote on {cat.name}
              </Link>
              <Link href="/materials" className="btn-secondary">
                All materials
              </Link>
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="border-t border-line bg-paper">
          <div className="container-px py-12">
            <h2 className="text-lg font-semibold text-ink">Related categories</h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/materials/${r.slug}`}
                  className="group inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand/50 hover:text-brand"
                >
                  {r.name}
                  <ArrowIcon className="h-4 w-4 text-ink/30 transition-colors group-hover:text-brand" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
