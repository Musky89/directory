/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#111827",
          900: "#0A0F1A",
          800: "#111827",
          700: "#1F2937",
          600: "#374151",
        },
        cream: {
          DEFAULT: "#F8F5EF",
          50: "#FBF9F4",
          100: "#F8F5EF",
          200: "#F0EBE0",
        },
        trust: {
          DEFAULT: "#127C56",
          50: "#E7F6EF",
          100: "#D2EFE0",
          200: "#A6DFC1",
          300: "#6FCFA1",
          400: "#3EB57E",
          500: "#127C56",
          600: "#0F6B4A",
          700: "#0B5739",
          800: "#073F28",
          900: "#04281A",
        },
        mint: "#E7F6EF",
        amber: {
          DEFAULT: "#F6A623",
          50: "#FFF6E5",
          100: "#FDE9C0",
          200: "#FAD382",
          300: "#F8BC4D",
          400: "#F6AC30",
          500: "#F6A623",
          600: "#E0911A",
          700: "#B17112",
        },
        soft: "#E5E0D8",
        ink: "#0A0F1A",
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
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3.25rem, 7vw + 0.5rem, 6.5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.04em", fontWeight: "800" },
        ],
        "display-1": [
          "clamp(2.5rem, 5vw + 1rem, 5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "800" },
        ],
        "display-2": [
          "clamp(2rem, 3.5vw + 1rem, 3.5rem)",
          { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "700" },
        ],
        "display-3": [
          "clamp(1.5rem, 2vw + 0.75rem, 2.25rem)",
          { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17, 24, 39, 0.04), 0 1px 3px rgba(17, 24, 39, 0.05)",
        card: "0 4px 16px -4px rgba(17, 24, 39, 0.08), 0 2px 6px -2px rgba(17, 24, 39, 0.05)",
        cardHover:
          "0 18px 40px -12px rgba(17, 24, 39, 0.18), 0 8px 16px -6px rgba(17, 24, 39, 0.08)",
        cardLg:
          "0 24px 60px -16px rgba(17, 24, 39, 0.20), 0 12px 24px -8px rgba(17, 24, 39, 0.10)",
        glow: "0 12px 32px -8px rgba(18, 124, 86, 0.45)",
        glowLg: "0 20px 50px -12px rgba(18, 124, 86, 0.55)",
        amberGlow: "0 12px 32px -6px rgba(246, 166, 35, 0.50)",
        innerSoft: "inset 0 1px 0 rgba(255,255,255,0.6)",
        phone:
          "0 50px 100px -20px rgba(17,24,39,0.35), 0 30px 60px -30px rgba(17,24,39,0.25), 0 0 0 1px rgba(17,24,39,0.05)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(at 20% 10%, rgba(18,124,86,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(246,166,35,0.18) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(231,246,239,0.6) 0px, transparent 50%)",
        meshDark:
          "radial-gradient(at 20% 0%, rgba(18,124,86,0.40) 0px, transparent 50%), radial-gradient(at 80% 100%, rgba(246,166,35,0.25) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(58,148,108,0.30) 0px, transparent 50%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        floatySlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0)" },
          "50%": { transform: "translateY(-12px) rotate(0.4deg)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        typing: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        sheen: {
          "0%": { transform: "translateX(-100%) skewX(-12deg)" },
          "100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        floatySlow: "floatySlow 9s ease-in-out infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
        pulseRing: "pulseRing 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite",
        shimmer: "shimmer 2.5s linear infinite",
        marquee: "marquee 38s linear infinite",
        typing: "typing 1.2s ease-in-out infinite",
        riseIn: "riseIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        fadeIn: "fadeIn 0.6s ease-out both",
        slowSpin: "slowSpin 30s linear infinite",
        sheen: "sheen 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
