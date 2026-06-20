"use client";

import { motion, useReducedMotion } from "framer-motion";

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
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-32 pb-16 sm:pt-40 sm:pb-20"
    >
      {/* soft brand wash */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-turf/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-sand/10 blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-px relative"
      >
        <motion.span variants={item(reduce)} className="kicker mb-6">
          Concrete &amp; Outdoor Design · Northern California
        </motion.span>

        <motion.h1
          variants={item(reduce)}
          className="max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-charcoal sm:text-7xl"
        >
          Design your space,
          <span className="block text-turf">down to the finish.</span>
        </motion.h1>

        <motion.p
          variants={item(reduce)}
          className="mt-7 max-w-xl text-lg text-charcoal/60 sm:text-xl"
        >
          Build your driveway, patio, or backyard right here — pick the finish,
          color, and size, watch it come together, and get an instant ballpark.
          Built beautiful. Built to last.
        </motion.p>

        <motion.div
          variants={item(reduce)}
          className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a href="#build" className="btn-primary">
            Start Your Build
          </a>
          <a href="#work" className="btn-outline">
            See Our Work
          </a>
        </motion.div>

        <motion.div
          variants={item(reduce)}
          className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-charcoal/10 pt-8"
        >
          {[
            { stat: "250+", label: "Projects Poured" },
            { stat: "5★", label: "Local Reputation" },
            { stat: "Decades", label: "Built To Last" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
                {s.stat}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-charcoal/45">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
