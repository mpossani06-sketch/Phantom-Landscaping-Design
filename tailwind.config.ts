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
        // Brand palette — concrete-dark with one bold accent
        charcoal: {
          DEFAULT: "#161616", // concrete / near-black
          950: "#0c0c0c", // matches the logo background
          900: "#111111",
          800: "#1c1c1c",
          700: "#262626",
          600: "#363636",
        },
        bone: {
          DEFAULT: "#F5F2EC", // off-white
          dark: "#EAE5DA",
        },
        turf: {
          DEFAULT: "#1F7A3D", // primary accent — rich turf green
          light: "#2C9E51",
          dark: "#155C2C",
        },
        sand: {
          DEFAULT: "#C9A66B", // secondary accent — warm sand
          light: "#D8BC8B",
          dark: "#A9874E",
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
        glow: "0 0 60px -15px rgba(31, 122, 61, 0.45)",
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
        marquee: "marquee 32s linear infinite",
      },
      backgroundImage: {
        "grain":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
