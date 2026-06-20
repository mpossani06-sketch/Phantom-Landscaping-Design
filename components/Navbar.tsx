"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { nav } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-charcoal/10 bg-white/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-px flex h-20 items-center justify-between">
        <a href="#home" aria-label="Phantom Landscaping and Design — home">
          <Logo size={44} />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative text-sm font-semibold text-charcoal/70 transition-colors hover:text-charcoal"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-turf transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href="#build" className="btn-primary">
            Start a Build
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full text-charcoal lg:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <div className="flex w-6 flex-col items-end gap-1.5">
            <span className={`h-0.5 bg-charcoal transition-all duration-300 ${open ? "w-6 translate-y-2 rotate-45" : "w-6"}`} />
            <span className={`h-0.5 bg-charcoal transition-all duration-300 ${open ? "w-6 opacity-0" : "w-4"}`} />
            <span className={`h-0.5 bg-charcoal transition-all duration-300 ${open ? "w-6 -translate-y-2 -rotate-45" : "w-5"}`} />
          </div>
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-charcoal/10 bg-white lg:hidden"
          >
            <ul className="container-px flex flex-col gap-2 pb-8 pt-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-charcoal/10 py-4 font-display text-2xl font-bold uppercase tracking-tight text-charcoal"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-4">
                <a href="#build" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Start a Build
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
