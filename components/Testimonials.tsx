"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/data";

function Stars() {
  return (
    <div className="flex gap-0.5 text-sand" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section className="edge-top bg-white py-24 sm:py-32">
      <div className="container-px">
        <div className="max-w-3xl">
          <span className="kicker mb-5">Word of Mouth</span>
          <h2 className="section-title text-charcoal">
            Neighbors keep{" "}
            <span className="text-turf">asking who did it.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-3xl border border-charcoal/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-turf/40 hover:shadow-xl hover:shadow-black/5"
            >
              <div>
                <Stars />
                <blockquote className="mt-5 text-lg leading-relaxed text-charcoal/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-charcoal/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-turf/10 font-display text-lg font-bold text-turf">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-charcoal">{t.name}</span>
                  <span className="block text-sm text-charcoal/55">{t.city}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
