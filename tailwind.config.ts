import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#181614",
        "ink-soft": "#37312b",
        ivory: "#f7f1e7",
        bone: "#eee3d0",
        champagne: "#d8c195",
        gilt: "#b9975b",
        stone: "#9a927f",
        fog: "#d8d1c3",
        olive: "#5d6755",
        tide: "#365c62",
        merlot: "#6f3837",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        "soft-gold": "0 28px 80px rgba(74, 56, 34, 0.18)",
        "deep-panel": "0 35px 110px rgba(0, 0, 0, 0.34)",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      keyframes: {
        "slow-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        "menu-in": {
          from: { opacity: "0", transform: "translateY(-10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slow-float": "slow-float 9s ease-in-out infinite",
        "menu-in": "menu-in 240ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
