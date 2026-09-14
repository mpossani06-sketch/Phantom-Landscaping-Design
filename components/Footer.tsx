import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, categories, contact, brand, socials } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  const topCategories = categories.slice(0, 6);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="texture-grain absolute inset-0" />

      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <Logo size={48} tone="dark" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              {brand.blurb}
            </p>
            <p className="mt-4 text-sm font-semibold text-safety-light">
              {brand.tagline}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-safety-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Materials */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
              Materials
            </h3>
            <ul className="mt-5 space-y-3">
              {topCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/materials/${c.slug}`} className="text-sm text-white/70 transition-colors hover:text-safety-light">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + social */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="transition-colors hover:text-safety-light">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-safety-light">
                  {contact.email}
                </a>
              </li>
              <li className="text-white/55">
                {contact.address.line1}
                <br />
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </li>
            </ul>

            {/* Social placeholders — link these to your real profiles */}
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-safety hover:text-safety-light"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {year} {brand.legal}. All rights reserved.</p>
          <p>{contact.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
