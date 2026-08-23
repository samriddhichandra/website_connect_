import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f5ff",
          100: "#e0eaff",
          200: "#c2d4ff",
          300: "#96b3ff",
          400: "#6386ff",
          500: "#3d5eff",
          600: "#2438f5",
          700: "#1c2ad1",
          800: "#1c26a8",
          900: "#1c2685",
          950: "#131850",
        },
        accent: {
          50: "#effffb",
          100: "#c8fff2",
          200: "#92ffe6",
          300: "#52f7d6",
          400: "#1de4c0",
          500: "#06c7a7",
          600: "#00a087",
          700: "#04806e",
          800: "#086559",
          900: "#0b534a",
        },
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d5d9e2",
          300: "#b0b8c9",
          400: "#8590aa",
          500: "#66718f",
          600: "#525b77",
          700: "#434a61",
          800: "#3a3f52",
          900: "#131625",
          950: "#0b0d17",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at top, var(--tw-gradient-stops))",
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        marquee: "marquee 30s linear infinite",
        blob: "blob 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "42% 58% 65% 35% / 45% 42% 58% 55%" },
          "50%": { borderRadius: "58% 42% 35% 65% / 55% 65% 35% 45%" },
        },
      },
      boxShadow: {
        soft: "0 2px 8px rgba(19, 22, 37, 0.04), 0 12px 32px rgba(19, 22, 37, 0.06)",
        glow: "0 0 0 1px rgba(61,94,255,0.08), 0 8px 40px rgba(61,94,255,0.20)",
      },
    },
  },
  plugins: [],
};
export default config;
