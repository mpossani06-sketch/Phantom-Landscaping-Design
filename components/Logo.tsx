import Image from "next/image";

type LogoProps = {
  /** Pixel size of the square badge mark */
  size?: number;
  /** Show the "Phantom / Landscaping & Design" wordmark beside the badge */
  showWordmark?: boolean;
  /** "dark" tints the wordmark for dark backgrounds (e.g. footer) */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Brand lockup — the logo badge (public/logo.png) plus an optional wordmark.
 * The badge has a dark background baked in, so it's cropped into a rounded
 * chip with a subtle ring to read as an intentional mark on any surface.
 */
export function Logo({
  size = 46,
  showWordmark = true,
  tone = "light",
  className = "",
}: LogoProps) {
  const wordmark = tone === "dark" ? "text-bone" : "text-charcoal";

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="inline-flex shrink-0 overflow-hidden rounded-xl ring-1 ring-black/10 shadow-md shadow-black/20">
        <Image
          src="/logo.png"
          alt="Phantom Landscaping and Design logo"
          width={size}
          height={size}
          className="object-cover"
          priority
        />
      </span>

      {showWordmark && (
        <span className="leading-none">
          <span className={`block font-display text-lg font-extrabold uppercase tracking-tight ${wordmark}`}>
            Phantom
          </span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-turf">
            Landscaping &amp; Design
          </span>
        </span>
      )}
    </span>
  );
}
