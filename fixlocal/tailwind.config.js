/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#111827",
        cream: "#F8F5EF",
        trust: {
          DEFAULT: "#127C56",
          50: "#E7F6EF",
          100: "#D2EFE0",
          200: "#A6DFC1",
          500: "#127C56",
          600: "#0F6B4A",
          700: "#0B5739",
        },
        mint: "#E7F6EF",
        amber: {
          DEFAULT: "#F6A623",
          50: "#FFF6E5",
          500: "#F6A623",
          600: "#E0911A",
        },
        soft: "#E5E0D8",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(2.5rem, 5vw + 1rem, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-2": ["clamp(2rem, 3.5vw + 1rem, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "700" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17, 24, 39, 0.04), 0 1px 3px rgba(17, 24, 39, 0.05)",
        card: "0 4px 16px -4px rgba(17, 24, 39, 0.08), 0 2px 6px -2px rgba(17, 24, 39, 0.05)",
        cardHover: "0 12px 32px -8px rgba(17, 24, 39, 0.16), 0 6px 12px -4px rgba(17, 24, 39, 0.08)",
        glow: "0 8px 28px -6px rgba(18, 124, 86, 0.35)",
        amberGlow: "0 8px 28px -6px rgba(246, 166, 35, 0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(18,124,86,0.15), transparent 70%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
