import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, categories, contact, brand, socials } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  const topCategories = categories.slice(0, 6);

  return (
    <footer className="bg-ink text-white">
      <div className="container-px py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              {brand.blurb}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/40">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Materials */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/40">Materials</h3>
            <ul className="mt-4 space-y-2.5">
              {topCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/materials/${c.slug}`} className="text-sm text-white/70 transition-colors hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/40">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="transition-colors hover:text-white">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="text-white/55">
                {contact.address.line1}
                <br />
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="rounded border border-white/15 px-2.5 py-1 text-xs font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {year} {brand.legal}. All rights reserved.</p>
          <p>{contact.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
