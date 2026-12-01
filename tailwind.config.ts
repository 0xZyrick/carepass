import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        brand: {
          50: "#EAF7F2",
          100: "#D3EEC1",
          200: "#A9DFC6",
          300: "#75C9AC",
          400: "#45AF91",
          500: "#1B9E7A",
          600: "#128765",
          700: "#0F6B52",
          800: "#0D5542",
          900: "#0A3E31",
          950: "#062820",
        },
        ink: {
          DEFAULT: "#0B1F1A",
          soft: "#334A42",
          mute: "#5F7269",
          faint: "#8FA096",
        },
        canvas: { DEFAULT: "#F2F5F3", 2: "#E6ECE8" },
        line: { DEFAULT: "#DCE4DF", strong: "#C2CEC7" },
        sun: { 50: "#FDF6E5", 100: "#FBEAC0", 400: "#E8A93C", 600: "#9C6606" },
        rose: { 50: "#FDEDEA", 100: "#F8D4CE", 500: "#DE5847", 700: "#A92F22" },
        iris: { 50: "#EEEFFD", 500: "#6C63F0", 700: "#4A41C4" },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        display: ['"Bricolage Grotesque Variable"', "Georgia", "serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,26,.04), 0 12px 32px -18px rgba(11,31,26,.16)",
        pop: "0 2px 6px rgba(11,31,26,.06), 0 32px 64px -20px rgba(11,31,26,.30)",
        glow: "0 10px 36px -10px rgba(27,158,122,.55)",
        rail: "inset 3px 0 0 0 theme(colors.brand.500)",
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "scale-in": {
          from: { opacity: "0", transform: "scale(.94)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "sheet-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        ring: {
          "0%": { transform: "scale(.8)", opacity: ".6" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        scan: {
          "0%": { top: "6%" },
          "50%": { top: "88%" },
          "100%": { top: "6%" },
        },
        draw: { to: { strokeDashoffset: "0" } },
      },
      animation: {
        "fade-up": "fade-up .55s cubic-bezier(.2,.7,.2,1) both",
        "fade-in": "fade-in .3s ease both",
        "scale-in": "scale-in .28s cubic-bezier(.2,.8,.2,1) both",
        "sheet-up": "sheet-up .34s cubic-bezier(.2,.8,.2,1) both",
        "float": "float 6s ease-in-out infinite",
        "ring": "ring 2s ease-out infinite",
        "scan": "scan 2.6s ease-in-out infinite",
        "draw": "draw .6s .1s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
