"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { nav, contact } from "@/lib/data";

const tel = contact.phone.replace(/[^0-9]/g, "");

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-ink text-white/70 md:block">
        <div className="container-px flex h-9 items-center justify-between text-xs">
          <span>{contact.serviceArea}</span>
          <div className="flex items-center gap-5">
            <a href={`tel:${tel}`} className="font-medium text-white transition-colors hover:text-brand-tint">
              {contact.phone}
            </a>
            <span className="text-white/25">|</span>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contractor accounts
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white">
        <nav className="container-px flex h-16 items-center justify-between sm:h-[72px]">
          <Link href="/" aria-label="Phantom Supply Co. — home">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => {
              const target = item.href.split("#")[0];
              const active =
                item.href === pathname ||
                (target !== "/" && pathname.startsWith(target));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm font-medium transition-colors ${
                      active ? "text-brand" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${tel}`} className="text-sm font-semibold text-ink">
              {contact.phone}
            </a>
            <Link href="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-50 flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <div className="flex w-6 flex-col items-end gap-1.5">
              <span className={`h-0.5 bg-current transition-all duration-300 ${open ? "w-6 translate-y-2 rotate-45" : "w-6"}`} />
              <span className={`h-0.5 bg-current transition-all duration-300 ${open ? "w-6 opacity-0" : "w-4"}`} />
              <span className={`h-0.5 bg-current transition-all duration-300 ${open ? "w-6 -translate-y-2 -rotate-45" : "w-5"}`} />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-line bg-white lg:hidden"
          >
            <ul className="container-px flex flex-col py-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-3.5 text-base font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="flex flex-col gap-3 py-4">
                <a href={`tel:${tel}`} className="btn-secondary w-full">
                  Call {contact.phone}
                </a>
                <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
