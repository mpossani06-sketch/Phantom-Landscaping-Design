import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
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
          kicker="Material Category"
          title={cat.name}
          description={cat.blurb}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Materials", href: "/materials" },
            { label: cat.name },
          ]}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-safety ring-1 ring-white/15">
            <Icon className="h-8 w-8" />
          </span>
        </PageHeader>

        {/* Lines we carry */}
        <section className="bg-concrete py-24 sm:py-28">
          <div className="container-px">
            <Reveal className="max-w-2xl">
              <span className="kicker mb-5">Lines We Carry</span>
              <h2 className="section-title text-ink sm:text-5xl">
                {cat.name}, in stock
                <span className="block text-steel">and to order.</span>
              </h2>
              <p className="mt-6 text-lg text-ink/60">
                A representative list — sizes, schedules, and brands vary by job.
                Send your take-off or call the counter for exact specs and pricing.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item, i) => (
                <Reveal as="div" key={item} delay={0.03 * (i % 3)}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-ink/10 bg-white p-6">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-steel/10 text-steel">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="font-semibold text-ink">{item}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/contact?category=${encodeURIComponent(cat.name)}`}
                className="btn-primary"
              >
                Get a Quote on {cat.name}
              </Link>
              <Link href="/materials" className="btn-outline">
                All Materials
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Related categories */}
        <section className="bg-white py-20">
          <div className="container-px">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Related categories
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/materials/${r.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-concrete px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-steel/40 hover:text-steel"
                >
                  {r.name}
                  <ArrowIcon className="h-4 w-4 text-ink/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-steel" />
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
