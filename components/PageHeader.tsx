import Link from "next/link";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  kicker?: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/**
 * Dark blueprint header used at the top of every subpage. Keeps the fixed
 * navbar readable (light text over a dark ground) across the whole site.
 */
export function PageHeader({ kicker, title, description, crumbs, children }: PageHeaderProps) {
  return (
    <header className="blueprint texture-grain relative overflow-hidden pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
      <div className="pointer-events-none absolute -top-24 right-0 h-[26rem] w-[26rem] rounded-full bg-steel/20 blur-3xl" />

      <div className="container-px relative">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/45">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-safety-light">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/70">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {kicker && <span className="kicker kicker-dark mb-5">{kicker}</span>}

        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mt-6 max-w-2xl text-lg text-white/65">{description}</p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
