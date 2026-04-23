import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FBF7F1",
          50: "#FEFCF9",
          100: "#FBF7F1",
          200: "#F4EDE2",
        },
        rose: {
          dust: "#D9A6A1",
          blush: "#EBC9C3",
          petal: "#F4DCD7",
          mauve: "#B67A74",
        },
        sage: {
          DEFAULT: "#8A9A7B",
          light: "#B7C2A7",
          deep: "#5F6D54",
        },
        champagne: {
          DEFAULT: "#C9A76B",
          light: "#E3C999",
          dark: "#8F7342",
        },
        ink: {
          DEFAULT: "#2B1F1A",
          soft: "#4A3A32",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(75, 45, 35, 0.25)",
        petal: "0 10px 40px -10px rgba(182, 122, 116, 0.35)",
      },
      backgroundImage: {
        "grain":
          "radial-gradient(rgba(75,45,35,0.05) 1px, transparent 1px)",
      },
      keyframes: {
        "slow-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(0,-10px,0) scale(1.02)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bloom: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "slow-drift": "slow-drift 8s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        bloom: "bloom 1.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
