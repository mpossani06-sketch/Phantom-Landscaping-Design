import Image from "next/image";
import { nav, services, contact } from "@/lib/data";

const socials = ["Instagram", "Facebook", "Yelp", "Google"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-bone">
      <div className="texture-grain absolute inset-0" />

      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4">
              <span className="inline-flex h-16 w-16 overflow-hidden rounded-2xl ring-1 ring-white/10">
                <Image
                  src="/logo.png"
                  alt="Phantom Landscaping and Design logo"
                  width={64}
                  height={64}
                  className="h-16 w-16 object-cover"
                />
              </span>
              <span>
                <span className="block font-display text-xl font-extrabold uppercase tracking-tight">
                  Phantom
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-sand">
                  Landscaping &amp; Design
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/55">
              Premium concrete and outdoor design across Northern California.
              Driveways, patios, walkways, slabs, and modern landscape design.
              Built beautiful. Built to last.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-bold uppercase tracking-widest text-bone/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-bone/70 transition-colors hover:text-turf-light">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-bone/40">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-bone/70 transition-colors hover:text-turf-light">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + social */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-bone/40">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              <li>
                <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="transition-colors hover:text-turf-light">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-turf-light">
                  {contact.email}
                </a>
              </li>
              <li className="text-bone/55">{contact.serviceArea}</li>
            </ul>

            {/* Social placeholders — link these to your real profiles */}
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-bone/70 transition-colors hover:border-turf hover:text-turf-light"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-bone/45 sm:flex-row sm:items-center">
          <p>© {year} Phantom Landscaping and Design. All rights reserved.</p>
          <p>Licensed &amp; insured-ready · Serving Northern California</p>
        </div>
      </div>
    </footer>
  );
}
