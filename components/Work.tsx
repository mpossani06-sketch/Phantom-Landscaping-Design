"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { beforeAfterImages } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

export function Work() {
  const slides = beforeAfterImages;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length],
  );

  // Gentle autoplay; pauses on hover/focus.
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  return (
    <section id="work" className="edge-top relative bg-bone py-24 sm:py-32">
      <div className="container-px">
        <div className="max-w-3xl">
          <span className="kicker mb-5">Our Work</span>
          <h2 className="section-title text-charcoal">
            Before. After. <span className="text-turf">Real.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-charcoal/60">
            Real Phantom projects across Northern California. Slide through a few
            recent transformations.
          </p>
        </div>

        <Reveal className="mt-12">
          <div
            className="relative overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-charcoal/[0.04]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Track — all slides in the DOM, translated by index (no animation gating) */}
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {slides.map((img, i) => (
                <div key={img.src} className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[16/10]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1100px"
                    className="object-contain"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>

            {/* Prev / next */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg ring-1 ring-charcoal/10 transition-transform hover:scale-105"
            >
              <ArrowIcon className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg ring-1 ring-charcoal/10 transition-transform hover:scale-105"
            >
              <ArrowIcon className="h-5 w-5" />
            </button>

            {/* Counter */}
            <span className="absolute right-4 top-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-semibold text-bone">
              {index + 1} / {slides.length}
            </span>
          </div>

          {/* Dots */}
          <div className="mt-5 flex justify-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-turf" : "w-2 bg-charcoal/20 hover:bg-charcoal/40"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
