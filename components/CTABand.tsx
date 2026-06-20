"use client";

import { motion } from "framer-motion";

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-turf py-20 text-bone sm:py-28">
      <div className="texture-grain absolute inset-0" />
      {/* Oversized ghost word for depth */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none font-anton text-[6rem] leading-none text-white/10 sm:text-[12rem] lg:text-[16rem]"
      >
        POUR IT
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
            Ready to break ground on your backyard?
          </h2>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href="#build" className="btn-light">
              Start Your Build
            </a>
            <a
              href="#work"
              className="btn border border-bone/50 text-bone hover:bg-bone/10 hover:-translate-y-0.5"
            >
              See Our Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
