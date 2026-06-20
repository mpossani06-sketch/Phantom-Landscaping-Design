"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services, alsoOffering } from "@/lib/data";
import { ArrowIcon } from "@/components/ui/icons";

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="edge-top relative bg-charcoal-950 py-24 sm:py-32"
    >
      <div className="container-px">
        <div className="max-w-3xl">
          <span className="kicker mb-5">What We Build</span>
          <h2 className="section-title text-bone">
            Concrete that moves dirt —{" "}
            <span className="text-turf-light">and the needle.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-bone/60">
            From poured driveways to custom patios, walkways, and full backyard
            builds — engineered to look incredible and hold up for decades.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  service.featured
                    ? "bg-gradient-to-br from-turf to-turf-dark text-bone shadow-glow"
                    : "border border-white/10 bg-charcoal-800 text-bone hover:border-turf/50 hover:bg-charcoal-700"
                }`}
              >
                <div className="texture-grain pointer-events-none absolute inset-0" />

                <div className="relative">
                  <span
                    className={`mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                      service.featured
                        ? "bg-bone/15 text-bone"
                        : "bg-turf/15 text-turf-light"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>

                  <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-sm text-sm leading-relaxed ${
                      service.featured ? "text-bone/80" : "text-bone/55"
                    }`}
                  >
                    {service.benefit}
                  </p>
                </div>

                <a
                  href="#contact"
                  className={`relative mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-wider ${
                    service.featured ? "text-bone" : "text-turf-light"
                  }`}
                >
                  Get a quote
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Also offering — keeps turf + extras visible without burying the core */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-bone/40">
            Also offering
          </span>
          {alsoOffering.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-charcoal-800 px-4 py-2 text-sm font-medium text-bone/75"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
