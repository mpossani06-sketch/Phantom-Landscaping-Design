"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { brand } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = (reduce: boolean | null) => ({
  hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
});

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="blueprint texture-grain relative overflow-hidden pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      {/* depth washes */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[30rem] w-[30rem] rounded-full bg-steel/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-safety/10 blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-px relative"
      >
        <motion.span variants={item(reduce)} className="kicker kicker-dark mb-6">
          Commercial Plumbing &amp; Construction Supply
        </motion.span>

        <motion.h1
          variants={item(reduce)}
          className="max-w-4xl font-display text-5xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl"
        >
          Your crew shows up.
          <span className="block text-safety">So does the material.</span>
        </motion.h1>

        <motion.p
          variants={item(reduce)}
          className="mt-7 max-w-xl text-lg text-white/65 sm:text-xl"
        >
          {brand.blurb}
        </motion.p>

        <motion.div
          variants={item(reduce)}
          className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link href="/materials" className="btn-safety">
            Browse Materials
          </Link>
          <Link href="/contact" className="btn-ghost">
            Request a Quote
          </Link>
        </motion.div>

        <motion.div
          variants={item(reduce)}
          className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-8"
        >
          {[
            { stat: "12", label: "Material Categories" },
            { stat: "Same-Day", label: "On Stock Items" },
            { stat: "N. Cal", label: "Job-Site Delivery" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-anton text-3xl leading-none text-white sm:text-4xl">
                {s.stat}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/45">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
