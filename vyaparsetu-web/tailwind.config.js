/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          royalBlue: "#0B3B8C",
          skyBlue: "#2A69C9",
          skyLight: "#6CA0E8",
          midnightNavy: "#061128",
          charcoal: "#0F1115",
          slateMuted: "#6B7280",
          offWhite: "#F8F9FA",
          pureWhite: "#FFFFFF",
          hairline: "#E5E7EB",
          pillBlack: "#0A0A0A",
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      backgroundImage: {
        "hero-sky": "linear-gradient(180deg, #0B3B8C 0%, #2A69C9 55%, #6CA0E8 100%)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gentleFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "gentle-float": "gentleFloat 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};