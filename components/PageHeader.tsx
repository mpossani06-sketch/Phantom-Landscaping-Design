import Link from "next/link";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/**
 * Light page header used at the top of subpages: breadcrumb + title on a pale
 * band with a bottom hairline.
 */
export function PageHeader({ eyebrow, title, description, crumbs, children }: PageHeaderProps) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="container-px py-12 sm:py-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/45">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-brand">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-ink/70">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span className="text-ink/25" aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && <span className="eyebrow">{eyebrow}</span>}

        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl text-lg text-ink/60">{description}</p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}
