const words = [
  "PVC & CPVC",
  "Copper Type L / M / K",
  "PEX-A / PEX-B",
  "Cast-Iron DWV",
  "Ball & Gate Valves",
  "Backflow Preventers",
  "Water Heaters",
  "Grooved Fire Pipe",
  "Pipe Hangers & Strut",
  "Fixtures & Faucets",
];

/**
 * Infinite scrolling material strip. The list is duplicated and the track is
 * translated -50% (see `animate-marquee` in tailwind.config) for a seamless loop.
 */
export function Marquee() {
  const row = [...words, ...words];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-950 py-5">
      <div className="flex w-max animate-marquee">
        {row.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-display text-base font-bold uppercase tracking-tight text-white/55 sm:text-lg"
          >
            {word}
            <span className="text-safety" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
      {/* Fade edges into the dark background */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
