import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Restrained supply-house palette: neutrals + ONE blue accent.
        // (Tailwind's default gray scale is still available for everything else.)
        brand: {
          DEFAULT: "#1C5C99", // professional blue — used sparingly
          dark: "#154A7E",
          tint: "#EEF3F8", // pale blue background wash
        },
        ink: "#1A1D21", // near-black text / dark surfaces
        paper: "#F5F6F7", // light gray section background
        line: "#E4E7EA", // hairline borders
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
