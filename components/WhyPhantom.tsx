"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { valueProps } from "@/lib/data";
import { aboutImage } from "@/lib/images";
import { CheckIcon } from "@/components/ui/icons";

export function WhyPhantom() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="edge-top relative bg-white py-24 sm:py-32"
    >
      <div className="container-px grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Visual */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-last lg:order-first"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-charcoal/10">
            <Image
              src={aboutImage}
              alt="A finished Phantom concrete and outdoor design project"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 to-transparent" />
          </div>
          {/* Floating tagline card */}
          <div className="absolute -bottom-6 -right-2 max-w-[15rem] rounded-2xl bg-turf p-6 text-bone shadow-glow sm:right-6">
            <p className="font-display text-xl font-bold uppercase leading-tight tracking-tight">
              Built beautiful.
              <span className="block text-charcoal">Built to last.</span>
            </p>
          </div>
        </motion.div>

        {/* Copy + value props */}
        <div>
          <span className="kicker mb-5">Why Phantom</span>
          <h2 className="section-title text-charcoal sm:text-5xl">
            Concrete crews who design like it matters.
          </h2>
          <p className="mt-6 max-w-lg text-lg text-charcoal/60">
            Phantom is a premium outdoor transformation company. We obsess over
            clean lines, proper base prep, and a process that respects your time
            and your budget.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {valueProps.map((vp, i) => (
              <motion.li
                key={vp.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-turf text-bone">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="font-display text-base font-bold uppercase tracking-tight text-charcoal">
                    {vp.title}
                  </h3>
                </div>
                <p className="pl-9 text-sm leading-relaxed text-charcoal/60">
                  {vp.description}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
