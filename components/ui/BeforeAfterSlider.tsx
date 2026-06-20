"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
};

/**
 * Draggable before/after comparison slider.
 * Drag the handle (or use the arrow keys when focused) to wipe between the
 * "before" and "after" photos. Swap the src props with your real project
 * pairs — ideally /public/images/<project>-before.jpg and -after.jpg.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className = "",
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50); // % revealed of the "after" image
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
  };

  return (
    <div
      ref={containerRef}
      className={`group relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl bg-charcoal ${className}`}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      {/* AFTER (base layer, full) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className="object-cover"
        draggable={false}
      />
      <span className="absolute right-4 top-4 z-20 rounded-full bg-turf px-3 py-1 text-xs font-bold uppercase tracking-wider text-bone shadow-lg">
        After
      </span>

      {/* BEFORE (clipped from the left up to `pos`) */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover grayscale brightness-[0.78] contrast-[0.95]"
          draggable={false}
        />
        <span className="absolute left-4 top-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-bone shadow-lg backdrop-blur">
          Before
        </span>
      </div>

      {/* Handle */}
      <div
        role="slider"
        aria-label="Reveal before and after"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        className="absolute inset-y-0 z-30 flex w-10 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
        style={{ left: `${pos}%` }}
      >
        {/* Divider line */}
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-bone shadow-[0_0_0_1px_rgba(0,0,0,0.2)]" />
        {/* Grabber */}
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-bone text-charcoal shadow-xl ring-2 ring-turf transition-transform group-hover:scale-105">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
