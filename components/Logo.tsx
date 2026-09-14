type LogoProps = {
  /** Pixel size of the square badge mark */
  size?: number;
  /** Show the "Phantom / Supply Co." wordmark beside the badge */
  showWordmark?: boolean;
  /** "dark" tints the wordmark for dark backgrounds (e.g. footer / hero) */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Brand lockup — a monogram badge (the "P" mark) plus an optional wordmark.
 * Fully self-contained (CSS + the loaded display font), so there's no image
 * dependency. Swap the badge glyph or colors here to rebrand.
 */
export function Logo({
  size = 44,
  showWordmark = true,
  tone = "light",
  className = "",
}: LogoProps) {
  const wordmark = tone === "dark" ? "text-white" : "text-ink";

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span
        className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-steel shadow-md shadow-steel/30 ring-1 ring-white/10"
        style={{ width: size, height: size }}
      >
        {/* safety-orange corner tab */}
        <span className="absolute right-0 top-0 h-1/3 w-1/3 bg-safety" />
        <span
          className="relative font-anton leading-none text-white"
          style={{ fontSize: size * 0.6 }}
        >
          P
        </span>
      </span>

      {showWordmark && (
        <span className="leading-none">
          <span
            className={`block font-display font-extrabold uppercase tracking-tight ${wordmark}`}
            style={{ fontSize: size * 0.4 }}
          >
            Phantom
          </span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-safety">
            Supply Co.
          </span>
        </span>
      )}
    </span>
  );
}
