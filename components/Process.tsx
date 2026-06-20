"use client";

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/lib/data";

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section
      id="process"
      className="edge-top relative overflow-hidden bg-charcoal-900 py-24 text-bone sm:py-32"
    >
      <div className="texture-grain absolute inset-0" />

      <div className="container-px relative">
        <div className="max-w-3xl">
          <span className="kicker mb-5">How It Works</span>
          <h2 className="section-title">
            Four steps from{" "}
            <span className="text-turf-light">tired to transformed.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative bg-charcoal-900 p-8 transition-colors duration-300 hover:bg-charcoal-800 lg:p-9"
            >
              <span className="block font-anton text-6xl leading-none text-white/10 transition-colors duration-300 group-hover:text-turf/50 sm:text-7xl">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/55">
                {step.description}
              </p>
              {/* Accent bar grows on hover */}
              <span className="mt-6 block h-1 w-10 rounded-full bg-turf transition-all duration-300 group-hover:w-20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
