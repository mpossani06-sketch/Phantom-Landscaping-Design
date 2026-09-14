"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-steel py-20 text-white sm:py-28">
      <div className="texture-grain absolute inset-0" />
      {/* Oversized ghost word for depth */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none font-anton text-[6rem] leading-none text-white/10 sm:text-[11rem] lg:text-[15rem]"
      >
        STOCKED
      </span>

      <div className="container-px relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-2xl text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl">
            Send us the list. We&apos;ll have it ready.
          </h2>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-light">
              Request a Quote
            </Link>
            <Link
              href="/materials"
              className="btn border border-white/50 text-white hover:bg-white/10 hover:-translate-y-0.5"
            >
              Browse Materials
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
