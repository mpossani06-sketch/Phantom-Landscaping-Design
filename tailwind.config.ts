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
        // Brand palette — industrial "trade counter" system.
        // Steel-black base, one confident blue, one safety-orange accent.
        ink: {
          DEFAULT: "#14181D", // steel near-black (primary dark surface)
          950: "#0A0D11", // deepest — hero / blueprint ground
          900: "#10141A",
          800: "#191E25",
          700: "#232932",
          600: "#313842",
        },
        concrete: {
          DEFAULT: "#F4F3EF", // warm off-white background
          dark: "#E6E3DB",
        },
        steel: {
          DEFAULT: "#0E5C9C", // primary accent — trade blue
          light: "#2E82C4",
          dark: "#0A4272",
        },
        safety: {
          DEFAULT: "#EE6C1A", // secondary accent — safety orange
          light: "#F79246",
          dark: "#C0530C",
        },
      },
      fontFamily: {
        // Wired up via next/font CSS variables in app/layout.tsx
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        anton: ["var(--font-anton)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        "ultra-tight": "-0.06em",
      },
      maxWidth: {
        container: "1240px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(14, 92, 156, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee: "marquee 34s linear infinite",
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
