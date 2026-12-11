import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#091525",
          light: "#10223A",
          lighter: "#183152",
          deep: "#050C16",
        },
        gold: {
          DEFAULT: "#D4B478",
          light: "#E5CD9F",
          dark: "#B59355",
          muted: "rgba(212, 180, 120, 0.25)",
        },
        ivory: {
          DEFAULT: "#F5F0E6",
          light: "#FAF7F2",
          dark: "#E8E0D0",
        },
        charcoal: {
          DEFAULT: "#232323",
          light: "#4A4A4A",
        },
        silver: {
          DEFAULT: "#B9BEC5",
          light: "#D5D9DF",
          dark: "#858C96",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4B478 0%, #F0D9AC 50%, #B59355 100%)",
        "navy-radial": "radial-gradient(circle at 50% 0%, #162B47 0%, #091525 70%)",
      },
      animation: {
        "spin-slow": "spin 60s linear infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
