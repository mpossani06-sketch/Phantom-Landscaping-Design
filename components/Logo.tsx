type LogoProps = {
  /** Pixel size of the square badge mark */
  size?: number;
  /** Show the "Phantom Supply Co." wordmark beside the badge */
  showWordmark?: boolean;
  /** "dark" tints the wordmark for dark backgrounds (e.g. footer) */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Brand lockup — a simple monogram badge plus wordmark. One color, no image
 * dependency. Swap the glyph or color here to rebrand.
 */
export function Logo({
  size = 38,
  showWordmark = true,
  tone = "light",
  className = "",
}: LogoProps) {
  const wordColor = tone === "dark" ? "text-white" : "text-ink";
  const subColor = tone === "dark" ? "text-white/50" : "text-ink/50";

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-md bg-brand font-bold text-white"
        style={{ width: size, height: size, fontSize: size * 0.52 }}
      >
        P
      </span>

      {showWordmark && (
        <span className="leading-none">
          <span className={`block text-[15px] font-bold tracking-tight ${wordColor}`}>
            Phantom Supply Co.
          </span>
          <span className={`mt-1 block text-[10px] font-medium uppercase tracking-[0.14em] ${subColor}`}>
            Plumbing &amp; Construction Supply
          </span>
        </span>
      )}
    </span>
  );
}
