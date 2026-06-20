const words = [
  "Concrete Driveways",
  "Custom Patios",
  "Walkways & Pathways",
  "Concrete Slabs",
  "Backyard Transformations",
  "Landscape Design",
  "Stamped Concrete",
  "Retaining Walls",
];

/**
 * Infinite scrolling keyword strip. The list is duplicated and the track is
 * translated -50% (see `animate-marquee` in tailwind.config) for a seamless loop.
 */
export function Marquee() {
  const row = [...words, ...words];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-charcoal-900 py-5">
      <div className="flex w-max animate-marquee">
        {row.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-display text-base font-bold uppercase tracking-tight text-bone/60 sm:text-lg"
          >
            {word}
            <span className="text-turf-light" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
      {/* Fade edges into the dark background */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal-900 to-transparent" />
    </div>
  );
}
